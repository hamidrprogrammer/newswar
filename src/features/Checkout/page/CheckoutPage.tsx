// src/pages/CheckoutPage.tsx

import React, { useEffect } from "react";
import {
  PageTitle,
  TopBar,
  PageLayout,
  LeftSection,
  RightSection,
  PageContainer,
  Back
} from "./components/Layout";
import { ItemList } from "./components/ItemList";
import { TopActions } from "./components/TopActions";
import { OrderSummary } from "./components/OrderSummary";
import { BulkAddBasketPayload } from "@/core/types/api/checkout";
import { useBulkAddBasketMutation } from "../hooks/useCheckoutMutations";
import { useCartStore } from "@/features/cart/store/cartStore";
import { useNavigate } from "react-router-dom";
import { useGetUserProfileQuery } from "@/features/user/hooks/useUserQueries";
import { NavbarProduct } from "@/lib/shared/layouts/NavbarWeb/NavbarProduct";
import { useAuthStore } from "@/features/auth/stores/authStore";
import { useSettingsStore } from "@/features/settings/stores/settingsStore";
import { usePriceCalculations } from "@/core/hooks/usePriceCalculations";
import Footer from "@/lib/shared/layouts/FooterWeb/FooterWeb";

const CheckoutPage: React.FC = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated); //
  const navigate = useNavigate();
  const selectedCountryId = useSettingsStore(
    (state) => state.selectedCountryId
  );
  const {
    totalPrice,
    shippingPrice,
    couponPrice,
    totalPayment,
    totalNetPrice,
    totalVat,
    freeItemsValue,
    allitemsarefree,
    // You can add an isLoading property to usePriceCalculations if it does async work.
    // For now, we'll manage it locally.
  } = usePriceCalculations({
    countryId: selectedCountryId ?? 0,
   
  });
  // استفاده از useEffect برای بررسی وضعیت لاگین هنگام بارگذاری کامپوننت
  // useEffect(() => {
  //   // اگر کاربر لاگین نکرده باشد، او را به صفحه لاگین هدایت کن
  //   if (!isAuthenticated) {
  //     navigate("/login"); // هدایت به صفحه لاگین
  //   }
  // }, [isAuthenticated, navigate]);
  const { mutate: bulkAdd, isPending: isAdding } = useBulkAddBasketMutation();
  const { data: userProfileData, isLoading: isUserLoading } =
    useGetUserProfileQuery({
      enabled: isAuthenticated,
            refetchOnWindowFocus: false, // <-- این خط اضافه شده است

    });
  const userProfile = userProfileData?.data;

  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const nav = useNavigate(); // your 'nav'

  const handleBulkAddClick = () => {
    if (!isAuthenticated) {
      navigate("/login"); // هدایت به صفحه لاگین
      return;
    }
    // This payload matches the --data-raw from your cURL command.
    // You can make these values dynamic as needed.
    const data = userProfile?.baskets?.user;
   const payload: BulkAddBasketPayload = {
  ...(data?.invoiceContactGroup?.id && {
    delivery_contact_group_id: data.invoiceContactGroup.id,
  }),
  items: items.map((item) => ({
    product_variation_id: item.id,
    order_position_type: "Product Variation",
    count: parseInt(item.quantity),
    instead_of_discount: false,
    ...(item?.subscriptionPrices?.length
      ? { subscription_interval_days: item.subscriptionPrices[0].interval_days }
      : {}),
  })),
};

    bulkAdd(payload, {
      onSuccess: () => {
        nav("/CheckoutPageReview"); // 🔁 Replace with your target page
      },
      onError: (error) => {
        console.error("Bulk add failed:", error);
        // Optionally show an error message to the user
      },
    });
  };
  return (
    <Back>
      <NavbarProduct />

      <PageContainer>
        <TopBar>
          <PageTitle>{"Your bag total is "+ totalPayment.string}</PageTitle>
          {/* Optional: Add a logo or other elements here */}
        </TopBar>
        <PageLayout>
          <LeftSection>
            <ItemList />
          </LeftSection>
          <RightSection>
            <TopActions
              items={items}
              onClearCart={() => {
                clearCart();
              }}
            />
            <OrderSummary
              isHide={false}
              deliveryContactGroup={null}
              isLoading={isAdding}
              onCheckout={function (): void {
                handleBulkAddClick();
              }}
               title='Next Step'

              deliveryContactGroupId={0}
              countryId={selectedCountryId}
              summary={{
   total_products_net_price: totalNetPrice.number,
    total_products_net_price_string: totalNetPrice.string,

    total_products_gross_price: totalPrice.number,
    total_products_gross_price_string: totalPrice.string,

    total_vat_price: totalVat.number,
    total_vat_price_string: totalVat.string,

    shipping_net_price: shippingPrice.number, // اگر VAT داری، اینجا باید بدون VAT حساب بشه
    shipping_net_price_string: shippingPrice.string, 

    shipping_gross_price: shippingPrice.number,
    shipping_gross_price_string: shippingPrice.string,

    total_price: totalPayment.number,
    total_price_string: totalPayment.string,

      // یا از کانفیگ بگیر
    country_id: selectedCountryId??0,

  }}
            />
          </RightSection>
        </PageLayout>
      </PageContainer>
      <Footer/>
    </Back>
  );
};

export default CheckoutPage;
