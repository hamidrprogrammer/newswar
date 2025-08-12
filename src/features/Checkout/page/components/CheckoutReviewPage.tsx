// new project/features/Checkout/page/components/CheckoutReviewPage.tsx
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect, useCallback, useMemo } from "react";
import * as S from "./CheckoutReviewPage.styles";
import {
  useChangeInvoiceContactGroupMutation,
  useGetUserProfileQuery,
  useValidateVatNumberMutation,
} from "@/features/user/hooks/useUserQueries";
import { OrderSummary } from "./OrderSummary";
import { useCreateOrderFromBasketMutation } from "../../hooks/useCheckoutMutations";
import type { CreateOrderFromBasketPayload } from "@/core/types/api/checkout";
import type { UserInvoiceContactGroup } from "@/core/types/api/user";
import { useNavigate } from "react-router-dom";
import { AddressSelectionModal } from "@/lib/shared/components/AddressSelectionModal/AddressSelectionModal";
import { LoginPrompt } from "@/lib/shared/components/LoginPrompt/LoginPrompt";
import {
  useGetContactGroupAddress,
  useListContactGroupsQuery,
} from "@/features/contactGroups/hooks/useContactGroupQueries";
import {
  ContactGroupDetailResponse,
  ListContactGroupsParams,
  ContactGroup,
} from "@/core/types/api/contactGroup"; // Import ContactGroup type
import { AddressFormModal } from "@/features/contactGroups/components/addresses/AddressFormModal"; // Import AddressFormModal
import { useSettingsStore } from "@/features/settings/stores/settingsStore";
import AdyenDropIn from "@/lib/shared/components/adyen";
import { NavbarProduct } from "@/lib/shared/layouts/NavbarWeb/NavbarProduct";
import { useListProductVariationsQuery } from "@/features/shop/hooks/useProductQueries";
import { ListProductVariationsParams } from "@/core/types/api/shop";
import { ProductUnavailableDialog } from "./ProductUnavailableDialog";
import { set } from "date-fns";
import { useSetCouponMutation } from "@/features/coupons/hooks/useCouponQueries"; // Import the new hook
import { showToast } from "@/lib/shared/stores/toastStore"; // Import showToast for feedback
import { ApiError } from "@/core/httpClient/httpClient"; // Import ApiError for type checking
import { useQueryClient } from "@tanstack/react-query"; // Import useQueryClient
import { useCouponStore } from "@/features/coupons/stores/couponStore"; // Import the new coupon store
import { useCartStore } from "@/features/cart/store/cartStore";
import { useGetCheckoutSummaryQuery } from "../../hooks/useCheckoutQueries";

import * as RadioGroup from "@radix-ui/react-radio-group";
import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import ProductListCardTablet from "./ProductListCardTablet";
import { CheckoutHeader } from "./CheckoutHeader";
import Footer from "@/lib/shared/layouts/FooterWeb/FooterWeb";

// Utility to find address by ID safely
const findAddressById = (
  id: number | null,
  addresses: UserInvoiceContactGroup[]
): UserInvoiceContactGroup | null => {
  if (!id) return null;
  return addresses.find((addr) => addr.id === id) || null;
};
const AddressSkeletonLoader = () => (
  <S.SkeletonCard>
    <S.SkeletonLine width="60%" height="24px" />
    <S.SkeletonLine width="90%" />
    <S.SkeletonLine width="80%" />
    <S.SkeletonLine width="50%" />
    <S.SkeletonLine height="30px" style={{ marginTop: "16px" }} />
  </S.SkeletonCard>
);
export const CheckoutReviewPage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient(); // Initialize useQueryClient
  const { setAppliedCoupon, clearAppliedCoupon } = useCouponStore(); // Get setters from coupon store

  // ۱. Fetch user profile
  const { data: userProfileData, isLoading: isUserLoading } =
    useGetUserProfileQuery({
      refetchOnWindowFocus: false,
      retry: false,
    });
  const [selectedBillingAddress, setSelectedBillingAddress] = useState();
  const [selectedDeliveryAddress, setSelectedDeliveryAddress] = useState();

  const userProfile = userProfileData?.data;
  const [clientKey, setClientKey] = useState<string | undefined>("2");
  const [session, setSession] = useState<string | undefined>("");
  const [testMode, setTestMode] = useState<boolean>(true);
  const [idAyden, setIdAyden] = useState<string>("");
  const [isHide, setIshide] = useState<boolean>(false);

  // New state variables for the additional inputs
  const [storeCreditCode, setStoreCreditCode] = useState<string>("");
  const [vatNumber, setVatNumber] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  // const [isApplyingStoreCredit, setIsApplyingStoreCredit] = useState(false); // State for the "Set" button loading - removed, using mutation isPending

  // ۲. Extract invoice contact group ID safely to pass to address query hook
  const invoiceContactGroupId = userProfile?.invoiceContactGroup?.id ?? null;
  const [selectedBillingAddressId, setSelectedBillingAddressId] = useState<
    number | null
  >(null);
  const [selectedDeliveryAddressId, setSelectedDeliveryAddressId] = useState<
    number | null
  >(null);
  const [isBillingModalOpen, setBillingModalOpen] = useState<boolean>(false);
  const [isDeliveryModalOpen, setDeliveryModalOpen] = useState<boolean>(false);

  const { data: checkoutSummaryData, isLoading: isSummaryLoading } =
    useGetCheckoutSummaryQuery(
      {
        deliveryContactGroupId: selectedDeliveryAddressId ?? undefined,
        countryId: selectedDeliveryAddress?.country?.id ?? undefined,
      },
      {
        enabled:
          !!selectedDeliveryAddressId ||
          !!selectedDeliveryAddress?.country?.id,
      }
    );

  // State for Add/Edit Address Modal
  const [isAddressFormModalOpenDilivery, setIsAddressFormModalOpenDilivery] =
    useState<boolean>(false);

  const [isAddressFormModalOpen, setIsAddressFormModalOpen] =
    useState<boolean>(false);
  const [addressToEdit, setAddressToEdit] = useState<ContactGroup | null>(null); // To store address data for editing
  const [addressSearchQuery, setAddressSearchQuery] = useState(""); // <-- State برای جستجو
    const [vatValidationStatus, setVatValidationStatus] = useState<'valid' | 'invalid' | null>(null);

  const { mutate: validateVat, isPending: isValidatingVat } = useValidateVatNumberMutation({
        onSuccess: (data) => {
            showToast(data.data.message, data.data.is_vat_valid ? 'success' : 'error');
            setVatValidationStatus(data.data.is_vat_valid ? 'valid' : 'invalid');
        },
        onError: (error) => {
            showToast(error.message, 'error');
            setVatValidationStatus('invalid');
        }
      });
  // ۳. Fetch addresses using the invoiceContactGroupId
  // Hook called unconditionally at top-level
  const {
    data: contactGroupAddressesData,
    isLoading: isAddressLoading,
    refetch: refetchAddresses,
  } = useListContactGroupsQuery({
    page: 1,
    per_page: 100,
    isArchive: false,
    search: addressSearchQuery, // <-- پاس دادن عبارت جستجو به API
  });
  // ۴. Extract all addresses or empty array
  const allAddresses: ContactGroup[] = useMemo(
    () => contactGroupAddressesData?.data || [],
    [contactGroupAddressesData]
  );

  const listParamsVariations = useMemo(
    (): ListProductVariationsParams => ({
      page: 1,
      per_page: 12,
      isArchive: false,
      deliveryContactGroupId: selectedDeliveryAddressId?.toString(),
      countryId: selectedDeliveryAddress?.country?.id?.toString(),
    }),
    []
  );
  const { data: updatedVariationsData, isSuccess } =
    useListProductVariationsQuery(
      {
        countryId: selectedDeliveryAddress?.country?.id?.toString(),
        deliveryContactGroupId: selectedDeliveryAddressId?.toString() ?? "0",
        isArchive: false,
      },
      {
        staleTime: 300000, // Cache for 5 minutes
        refetchOnWindowFocus: false,
      }
    );

  // START: Add state for dialog visibility
  const [isProductUnavailableDialogOpen, setProductUnavailableDialogOpen] =
    useState(false);

  useEffect(() => {
    setIshide(false);

    if (isSuccess) {
      if (cartItems?.length > 0) {
        const availableVariationIds =
          updatedVariationsData?.data?.map((v) => v.id) ?? [];
        const allItemsAvailable = cartItems?.every((item) =>
          availableVariationIds?.includes(item.id)
        );
        // const unavailableItems = cartItems.filter(item => !availableVariationIds.has(item.id));
        console.log("allItemsAvailable");
        cartItems?.forEach((item) => {
          if (!availableVariationIds?.includes(item.id)) {
            if (item.id) {
              removeItem(item.id);
            }
          }
        });

        if (!allItemsAvailable) {
          setProductUnavailableDialogOpen(true);
          setIshide(true);
        } else if (updatedVariationsData?.data) {
          setIshide(false);

          // Also update items with potentially new prices/taxes for the new location
          // updateItems(productVariationsData.data);
        }
      }
    }
  }, [isSuccess, updatedVariationsData]);
  const { mutate } = useChangeInvoiceContactGroupMutation({
    onError: (error) => {
      console.error("Failed to change invoice contact group:", error.message);
    },
  });

  const handleClearCartAndRedirect = () => {
    clearCart();
    navigate("/");
  };
  const onHandleChangeInvoice = (
    invoice_contact_group_id: number,
    event?: React.MouseEvent
  ) => {
    if (event) event.preventDefault();
    mutate(
      { invoice_contact_group_id },
      {
        onSuccess: () => {
          setSelectedBillingAddressId(invoice_contact_group_id);
          setBillingModalOpen(false);
          const selectedAddress = allAddresses?.find(
            (addr) => addr.id === invoice_contact_group_id
          );
          setSelectedBillingAddress(selectedAddress);
          useSettingsStore
            .getState()
            .setSelectedCountryId(selectedAddress?.country?.id ?? 52);
        },
      }
    );
  };

  const onHandleChangeDelivery = (delivery_contact_group_id: number) => {
    setSelectedDeliveryAddressId(delivery_contact_group_id);
    setDeliveryModalOpen(false);
    const selectedAddress = allAddresses?.find(
      (addr) => addr.id === delivery_contact_group_id
    );
    setSelectedDeliveryAddress(selectedAddress);
  };

  // ۶. Initialize default selected addresses when userProfile or addresses change
  useEffect(() => {
    if (userProfile && allAddresses.length > 0) {
      const defaultId =
        userProfile.invoice_contact_group_id ?? allAddresses[0]?.id ?? null;
      const selectedAddress = allAddresses?.find(
        (addr) => addr.id === defaultId
      );
      if (selectedAddress && !selectedDeliveryAddress) {
        setSelectedBillingAddress(selectedAddress);
        setSelectedDeliveryAddress(selectedAddress);
        setSelectedBillingAddressId(defaultId);
        setSelectedDeliveryAddressId(defaultId);
      }
    }
  }, [userProfile, allAddresses]);

  // ۷. Get cart items from store
  const { items: cartItems, clearCart, removeItem } = useCartStore();

  // ۸. Mutation hook to create order
  const { mutate: createOrder, isPending: isCreatingOrder } =
    useCreateOrderFromBasketMutation({
      onSuccess: (response) => {
        setClientKey(response?.data?.client_key);
        setTestMode(response?.data?.test_mode);
        setSession(response?.data?.session_data);
        setIdAyden(response?.data?.id);
        setIshide(true);
      },
      onError: (error) => {},
    });

  // Hook to set coupon
  const { mutate: setCouponMutation, isPending: isApplyingStoreCredit } =
    useSetCouponMutation({
      //
      onSuccess: (data) => {
        showToast(
          data.message || "Store credit applied successfully!",
          "success"
        ); //
        setAppliedCoupon(data.data); // Store coupon details in Zustand
        queryClient.invalidateQueries({ queryKey: ["cart", "summary"] }); //
        queryClient.invalidateQueries({
          queryKey: ["checkout", "orderSummary"],
        }); // Example if you have a specific query for order summary
        queryClient.invalidateQueries({ queryKey: ["user", "profile"] }); // If user profile also shows coupon info
      },
      onError: (error) => {
        let errorMessage = "Failed to apply store credit.";
        if (error instanceof ApiError && error.errors) {
          //
          const apiError = error.errors as any;
          if (apiError.data && apiError.data.message) {
            //
            errorMessage = apiError.data.message; //
          } else if (
            apiError.code &&
            Array.isArray(apiError.code) &&
            apiError.code.length > 0
          ) {
            //
            errorMessage = apiError.code[0]; //
          }
        }
        showToast(errorMessage, "error"); //
        clearAppliedCoupon(); // Clear applied coupon on error
      },
    });

  // Handler for setting store credit
  const handleSetStoreCredit = () => {
    if (!storeCreditCode) {
      showToast("Please enter a store credit code.", "warning");
      return;
    }
    if (selectedBillingAddressId === null) {
      showToast(
        "Please select a billing address first to apply store credit.",
        "warning"
      );
      return;
    }

    setCouponMutation({
      code: storeCreditCode,
      invoice_contact_group_id: selectedBillingAddressId,
    });
  };

  // ۹. Handler for checkout button, wrapped in useCallback for stable reference
  const handleCheckout = useCallback(() => {
    if (isCreatingOrder) {
      setIshide(true);
    }
    if (isCreatingOrder) return;

    if (!selectedBillingAddressId || !selectedDeliveryAddressId) {
      showToast("Please select billing and delivery addresses.", "info");

      return;
    }

    const payload: CreateOrderFromBasketPayload = {
      invoice_contact_group_id: selectedBillingAddressId,
      delivery_contact_group_id: selectedDeliveryAddressId,
      payment_method_id: 31, // Using the ID from your cURL command
      description: description, // Pass the description
      wallet_coin_amount: 0,
      is_change_sponsor: false,
      data: {
        vat_number: vatNumber, // Pass the VAT number
      },
    };

    createOrder(payload);
  }, [
    selectedBillingAddressId,
    selectedDeliveryAddressId,
    createOrder,
    isCreatingOrder,
    description,
    vatNumber,
  ]);

  // Handler for opening the address form modal to add a new address
  const handleAddNewAddress = () => {
    setAddressToEdit(null); // Clear any existing data for a new address
    setIsAddressFormModalOpen(true);
  };
  const handleAddNewAddressDilivery = () => {
    setAddressToEdit(null); // Clear any existing data for a new address
    setIsAddressFormModalOpenDilivery(true);
  };
  const handleEditAddressDilivery = (address: ContactGroup) => {
    setAddressToEdit(address);
    setIsAddressFormModalOpenDilivery(true);
  };
  // Handler for opening the address form modal to edit an existing address
  const handleEditAddress = (address: ContactGroup) => {
    setAddressToEdit(address);
    setIsAddressFormModalOpen(true);
  };

  // Callback for when the address form modal is closed
  const onAddressFormModalClose = (newAddress?: ContactGroup) => {
    console.log(newAddress);

    setIsAddressFormModalOpen(false);
    if (newAddress?.id) {
      setSelectedBillingAddress(newAddress);
      setSelectedBillingAddressId(newAddress?.id);
    }

    setAddressToEdit(null);
  };
  const onAddressFormModalCloseDilivery = (newAddress?: ContactGroup) => {
    // console.log(newAddress);

    setIsAddressFormModalOpenDilivery(false);
    if (newAddress?.id) {
      setSelectedDeliveryAddressId(newAddress?.id);
      setSelectedDeliveryAddress(newAddress);
    }

    setAddressToEdit(null);
  };
  const isLoading = isUserLoading || isAddressLoading;
  const configData = useSettingsStore.getState().configDataMain;
  console.log("configDataششش");

  console.log(configData);

  const [landmarkExpressDelivery, setLandmarkExpressDelivery] =
    useState("express");
  // if (isUserLoading || isAddressLoading) return <p>Loading Your Information...</p>;

  const stripHtmlTags = (htmlString: string): string => {
    return htmlString.replace(/<[^>]*>/g, "");
  };

  return (
    <>
      <NavbarProduct />
      <S.Background>
              <CheckoutHeader price={checkoutSummaryData?.data?.total_products_gross_price_string}/>

      
     
      <S.CheckoutPageWrapper className="Checkout">
        <S.MainContent>
          <S.AddressRow>
            {isLoading ? (
              <AddressSkeletonLoader />
            ) : (
               <S.AddressCard>
  <S.CardHeader>
    <S.CardTitle>Billing Address</S.CardTitle>

    {selectedBillingAddress && (
      <S.EditLink onClick={() => handleEditAddress(selectedBillingAddress)}>
        Edit
      </S.EditLink>
    )}
  </S.CardHeader>

  {selectedBillingAddress ? (
    <S.AddressDetails>
      <span>{selectedBillingAddress.full_name}</span>
      <span>
        {stripHtmlTags(selectedBillingAddress.address?.address_complete ?? "")}
      </span>
      <span>
        {selectedBillingAddress.address?.postal_code}{" "}
        {selectedBillingAddress.address?.city}
      </span>
      <span>{selectedBillingAddress.country?.name}</span>
    </S.AddressDetails>
  ) : (
    <p>No delivery address selected.</p>
  )}

  <S.ActionsContainer>
    <S.ChangeAddressButton onClick={() => setDeliveryModalOpen(true)}>
      {selectedBillingAddress ? "Choose Another" : "Select Address"}
    </S.ChangeAddressButton>

    {/* این‌ها را حذف نکردیم؛ فقط کنار دکمه آوردیم */}
    <S.IconTray>
     
      <S.IconButton onClick={handleAddNewAddressDilivery} title="Add New Address">
        <S.AddIcon />
      </S.IconButton>
    </S.IconTray>
  </S.ActionsContainer>
</S.AddressCard>
              // <S.AddressCard>
                
              //   <div>
              //     <S.CardTitle>Billing Address</S.CardTitle>
              //     {selectedBillingAddress ? (
              //       <S.AddressDetails>
              //         <span>{selectedBillingAddress.full_name}</span>
              //         <span>
              //           {stripHtmlTags(
              //             selectedBillingAddress.address?.address_complete ?? ""
              //           )}
              //         </span>
              //         <span>
              //           {selectedBillingAddress.address?.postal_code}{" "}
              //           {selectedBillingAddress.address?.city}
              //         </span>
              //         <span>{selectedBillingAddress.country?.name}</span>
              //       </S.AddressDetails>
              //     ) : (
              //       <p>No billing address selected.</p>
              //     )}
              //   </div>

              //   <S.ActionsContainer>
              //     <S.ChangeAddressButton
              //       onClick={() => setBillingModalOpen(true)}
              //     >
              //       {selectedBillingAddress
              //         ? "Choose Another"
              //         : "Select Address"}
              //     </S.ChangeAddressButton>

              //     {selectedBillingAddress && (
              //       <S.IconButton
              //         onClick={() => handleEditAddress(selectedBillingAddress)}
              //         title="Edit Address"
              //       >
              //         <S.EditIcon />
              //       </S.IconButton>
              //     )}

              //     <S.IconButton
              //       onClick={handleAddNewAddress}
              //       title="Add New Address"
              //     >
              //       <S.AddIcon />
              //     </S.IconButton>
              //   </S.ActionsContainer>
              // </S.AddressCard>
            )}

            {isLoading ? (
              <AddressSkeletonLoader />
            ) : (
             <S.AddressCard>
  <S.CardHeader>
    <S.CardTitle>Delivery Address</S.CardTitle>

    {selectedDeliveryAddress && (
      <S.EditLink onClick={() => handleEditAddressDilivery(selectedDeliveryAddress)}>
        Edit
      </S.EditLink>
    )}
  </S.CardHeader>

  {selectedDeliveryAddress ? (
    <S.AddressDetails>
      <span>{selectedDeliveryAddress.full_name}</span>
      <span>
        {stripHtmlTags(selectedDeliveryAddress.address?.address_complete ?? "")}
      </span>
      <span>
        {selectedDeliveryAddress.address?.postal_code}{" "}
        {selectedDeliveryAddress.address?.city}
      </span>
      <span>{selectedDeliveryAddress.country?.name}</span>
    </S.AddressDetails>
  ) : (
    <p>No delivery address selected.</p>
  )}

  <S.ActionsContainer>
    <S.ChangeAddressButton onClick={() => setDeliveryModalOpen(true)}>
      {selectedDeliveryAddress ? "Choose Another" : "Select Address"}
    </S.ChangeAddressButton>

    {/* این‌ها را حذف نکردیم؛ فقط کنار دکمه آوردیم */}
    <S.IconTray>
     
      <S.IconButton onClick={handleAddNewAddressDilivery} title="Add New Address">
        <S.AddIcon />
      </S.IconButton>
    </S.IconTray>
  </S.ActionsContainer>
</S.AddressCard>
            )}
          </S.AddressRow>

          {/* Shipping Profile */}

          {!configData?.data?.countries_has_shipping_service &&
            !configData?.data?.countries_has_shipping_service.includes(
              selectedDeliveryAddress?.country?.id!
            ) && (
             <S.RadioOptionsSection>
  <S.CardTitle>Shipping Service:</S.CardTitle>

  <S.RadioInputGroup>
    <S.RadioGroupWrapper>
      <form>
        <S.RadioGroupRoot
          value={landmarkExpressDelivery}
          onValueChange={setLandmarkExpressDelivery}
        >
          <S.RadioItemWrapper>
            <S.RadioGroupItem value="standard" id="standard">
              <S.RadioGroupIndicator />
            </S.RadioGroupItem>
            <S.Label htmlFor="standard">Standard</S.Label>
          </S.RadioItemWrapper>

          <S.RadioItemWrapper>
            <S.RadioGroupItem
              value="express"
              id="express"
              disabled={
                configData?.data?.states_has_only_standard_shipping?.includes(
                  selectedDeliveryAddress?.country?.id!
                )
              }
            >
              <S.RadioGroupIndicator />
            </S.RadioGroupItem>
            <S.Label htmlFor="express">Express</S.Label>
          </S.RadioItemWrapper>
        </S.RadioGroupRoot>
      </form>
    </S.RadioGroupWrapper>
  </S.RadioInputGroup>
</S.RadioOptionsSection>
            )}

          {/* New: Additional options section */}
          <S.OptionsSection>
            <S.CardTitle>Additional Options</S.CardTitle>

            <S.InputGroup>
              <S.InputLabel htmlFor="storeCreditCode">
                Use a Store Credit Code
              </S.InputLabel>
              <S.InputWithButton>
                <S.StyledInput
                  id="storeCreditCode"
                  type="text"
                  value={storeCreditCode}
                  onChange={(e) => setStoreCreditCode(e.target.value)}
                  placeholder="Enter store credit code"
                  disabled={isApplyingStoreCredit}
                />
                <S.SetButton
                  onClick={handleSetStoreCredit}
                  disabled={isApplyingStoreCredit}
                >
                  {isApplyingStoreCredit ? "Applying..." : "Set"}
                </S.SetButton>
              </S.InputWithButton>
            </S.InputGroup>

            <S.InputGroup>
              <S.InputLabel htmlFor="vatNumber">
                VAT Number (European Union only)
              </S.InputLabel>
                               <S.InputWithButton>

              <S.StyledInput
                id="vatNumber"
                type="text"
                value={vatNumber}
                onChange={(e) => setVatNumber(e.target.value)}
                placeholder="Enter VAT number"
              />
               {vatValidationStatus === 'valid' && <FiCheckCircle color="green" size={20} />}
                           {vatValidationStatus === 'invalid' && <FiXCircle color="red" size={20} />}
          <S.SetButton
                  onClick={() => validateVat(vatNumber)}
                  disabled={isValidatingVat}
                >
                  {isValidatingVat ? "Applying..." : "Set"}
                </S.SetButton>
                 </S.InputWithButton>
            </S.InputGroup>

            <S.InputGroup>
              <S.InputLabel htmlFor="description">Description</S.InputLabel>
              <S.StyledTextArea
                id="description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add a note or description for your order"
              />
            </S.InputGroup>
          </S.OptionsSection>

          <S.ShoppingCartSection>
            <S.SectionTitle>Your Shopping Cart</S.SectionTitle>
            {cartItems?.length > 0 ? (
              cartItems?.map((item) => (

                <>
                {item.subscription?<>
                
                <ProductListCardTablet
  productLabel={item.name}
  imageUrl={
                      item?.productVariationFiles?.[0]?.content_hash
                        ? `https://imagedelivery.net/27K6Yc6t29u6bZ_lbtodBw/${item.productVariationFiles[0].content_hash}/public`
                        : "https://via.placeholder.com/150"
                    }
  articleNumber={item.number}
  intervalDays={item?.subscriptionPrices[0]?.interval_days}
  lastOrderDate="June 24th, 2025"
  nextOrderDate="July 23rd, 2025"
  // onEditDate={() => setOpenEditDate(true)}
  netPrice={""}
  quantity={item.quantity}
  // onUpdateQuantity={() => openQtyModal()}
  discount={item.subscriptionPrices[0].user_discount_string}
  totalPrice={item?.subscriptionPrices[0]
                            ?.gross_value_after_discount_string}
  showArticle={item.number}
/> </>:

<ProductListCardTablet
  productLabel={item.name}
  imageUrl={
                      item?.productVariationFiles?.[0]?.content_hash
                        ? `https://imagedelivery.net/27K6Yc6t29u6bZ_lbtodBw/${item.productVariationFiles[0].content_hash}/public`
                        : "https://via.placeholder.com/150"
                    }
  articleNumber={item.number}

  // onEditDate={() => setOpenEditDate(true)}
  netPrice={""}
  quantity={item.quantity}
  // onUpdateQuantity={() => openQtyModal()}
  discount={item.sale_price?.user_discount_string}
  totalPrice={item?.sale_price?.gross_value_after_discount_string}
  showArticle={item.number}
/>
                // <S.CartItemCard key={item.id}>
                //   <S.CartItemImage
                //     src={
                //       item?.productVariationFiles?.[0]?.content_hash
                //         ? `https://imagedelivery.net/27K6Yc6t29u6bZ_lbtodBw/${item.productVariationFiles[0].content_hash}/public`
                //         : "https://via.placeholder.com/150"
                //     }
                //     alt={"product" + item.name}
                //   />
                //   <S.CartItemInfo>
                //     <S.CartItemName>{item.name}</S.CartItemName>
                //     <S.CartItemArticle>
                //       Article Number: {item.number}
                //     </S.CartItemArticle>
                //     <S.CartItemQuantity>
                //       Quantity: {item.quantity}
                //     </S.CartItemQuantity>
                //   </S.CartItemInfo>
                //   {Array.isArray(item.subscriptionPrices) &&
                //   item.subscriptionPrices.length > 0 ? (
                //     <>
                //       <S.CartItemPrice>
                //         {item?.subscriptionPrices[0]?.interval_days} Days{" "}
                //       </S.CartItemPrice>
                //       <S.CartItemPrice>
                //         {
                //           item?.subscriptionPrices[0]
                //             ?.gross_value_after_discount_string
                //         }
                //       </S.CartItemPrice>
                //     </>
                //   ) : (
                //     <S.CartItemPrice>
                //       {item?.sale_price?.gross_value_after_discount_string}
                //     </S.CartItemPrice>
                //   )}
                // </S.CartItemCard>
                }
                </>
              ))
            ) : (
              <p>Your cart is empty.</p>
            )}
          </S.ShoppingCartSection>
        </S.MainContent>

        <S.Sidebar>
          <AdyenDropIn
            clientKey={clientKey}
            testMode={testMode}
            id={idAyden}
            session={session}
            onCallBack={() => {
              clearCart();
              navigate("/account/orders");
            }}
          />
          <div style={{ height: 33 }} />
          <OrderSummary
            onCheckout={handleCheckout}
            // Disable button if dialog is open
            isLoading={isCreatingOrder || isProductUnavailableDialogOpen}
            isHide={
              isHide ||
              selectedDeliveryAddressId == null ||
              !(Array.isArray(cartItems) && cartItems.length > 0)
            }
            deliveryContactGroup={selectedDeliveryAddress}
            deliveryContactGroupId={selectedDeliveryAddressId}
            title="Checkout Now"
            countryId={selectedDeliveryAddress?.country?.id ?? 0}
            summary={checkoutSummaryData?.data}
            isSummaryLoading={isSummaryLoading}
          />
        </S.Sidebar>
      </S.CheckoutPageWrapper>

      <AddressSelectionModal
        isOpen={isBillingModalOpen}
        onClose={() => setBillingModalOpen(false)}
        addresses={allAddresses}
        onSearchChange={setAddressSearchQuery} // <-- پاس دادن تابع برای آپدیت جستجو
        selectedAddressId={selectedBillingAddressId}
        onSelectAddress={(invoice_contact_group_id, event) => {
          if (event) event.preventDefault();
          onHandleChangeInvoice(invoice_contact_group_id);
        }}
        searchQuery={addressSearchQuery} // <-- پاس دادن مقدار فعلی جستجو
        title="Select Billing Address"
      />
      <AddressSelectionModal
        isOpen={isDeliveryModalOpen}
        onSearchChange={setAddressSearchQuery} // <-- پاس دادن تابع برای آپدیت جستجو
        searchQuery={addressSearchQuery} // <-- پاس دادن مقدار فعلی جستجو
        onClose={() => setDeliveryModalOpen(false)}
        addresses={allAddresses}
        selectedAddressId={selectedDeliveryAddressId}
        onSelectAddress={(delivery_contact_group_id, event) => {
          if (event) event.preventDefault();
          onHandleChangeDelivery(delivery_contact_group_id);
        }}
        title="Select Delivery Address"
      />

      {/* New Address Add/Edit Modal */}
      <AddressFormModal
        isOpen={isAddressFormModalOpen}
        onClose={onAddressFormModalClose}
        initialData={addressToEdit}
      />
      <AddressFormModal
        isOpen={isAddressFormModalOpenDilivery}
        onClose={onAddressFormModalCloseDilivery}
        initialData={addressToEdit}
      />

      <ProductUnavailableDialog
        isOpen={isProductUnavailableDialogOpen}
        onClose={() => {
          setIshide(false);

          setProductUnavailableDialogOpen(false);
        }}
        onConfirm={handleClearCartAndRedirect}
        onChangeAddress={() => {
          setProductUnavailableDialogOpen(false);
          // Directly open the delivery address modal
          setDeliveryModalOpen(true);
        }}
        delivery_contact_group_id={selectedDeliveryAddressId}
        availableProducts={updatedVariationsData?.data}
      />
    </S.Background>
    <Footer/>
    </>
  );
};

export default CheckoutReviewPage;
