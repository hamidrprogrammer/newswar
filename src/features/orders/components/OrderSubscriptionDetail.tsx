import React, { useEffect, useState ,useMemo} from 'react';
import { useGeneratePaymentLinkMutation, useGenerateSubPaymentLinkMutation, useGetOrderSubscriptionQuery, useSetContactGroupForSubscriptionMutation, useUpdateDeliveryContactGroupForSubscriptionMutation, useUpdateInvoiceContactGroupForSubscriptionMutation } from '../hooks/useOrderQueries';
import * as S from './OrderDetailPage.styles'; // Reusing the same styles
import { FiArrowLeft, FiCopy, FiCreditCard, FiEdit } from 'react-icons/fi';
import { format } from 'date-fns';
import { SubscriptionProductListItem } from './SubscriptionProductListItem'; // Using the new component
import AOS from 'aos';
import 'aos/dist/aos.css';
import AdyenDropIn from '@/lib/shared/components/adyen';
import { showToast } from '@/lib/shared/stores/toastStore';
import { ContactGroup, CreateContactGroupPayload } from '@/core/types/api/contactGroup';
import { AddressFormModal } from '@/features/contactGroups/components/addresses/AddressFormModal';
import { AddressSelectionModal } from '@/lib/shared/components/AddressSelectionModal/AddressSelectionModal';
import { useListContactGroupsQuery } from '@/features/contactGroups/hooks/useContactGroupQueries';

interface OrderSubscriptionDetailProps {
  subscriptionId?: number;
  onBack: () => void;
}

export const OrderSubscriptionDetail: React.FC<OrderSubscriptionDetailProps> = ({ subscriptionId, onBack }) => {
    const { data: response, isLoading, isError, error ,refetch} = useGetOrderSubscriptionQuery(subscriptionId);
  const [addressSearchQuery, setAddressSearchQuery] = useState(""); // <-- State برای جستجو
 const [selectedDeliveryAddressId, setSelectedDeliveryAddressId] = useState<
    number | null
  >(null);
  const [setTypeAddress, setSetTypeAddress] = useState("");
    useEffect(() => {
        AOS.init({
            duration: 600,
            once: true,
        });
    }, []);
        const [isSelectionModalOpen, setSelectionModalOpen] = useState(false);
const setContactGroupMutation = useSetContactGroupForSubscriptionMutation({
        onSuccess: () => {
            showToast("Contact group set for subscription successfully!", "success");
            setSelectionModalOpen(false);
            refetch();
        },
        onError: (err) => showToast(`Error setting contact group: ${err.message}`, "error")
    });
    const handleSelectAddress = (contactGroupId: number) => {
        setContactGroupMutation.mutate({ subscriptionId, contactGroupId ,setTypeAddress});
    };
const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState<ContactGroup | null>(null);
    const [addressType, setAddressType] = useState<'invoice' | 'delivery' | null>(null);

    const subscription = response?.data;
 const [generateLinkResponse, setGenerateLinkResponse] = useState<any>(null);
     const generatePaymentLinkMutation = useGenerateSubPaymentLinkMutation();
     const [showAdyen, setShowAdyen] = useState<boolean>(false);
   const updateInvoiceAddressMutation = useUpdateInvoiceContactGroupForSubscriptionMutation({
        onSuccess: () => {
            showToast("Billing address updated successfully!", "success");
            refetch();
        },
        onError: (err) => showToast(`Error updating billing address: ${err.message}`, "error")
    });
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
 const allAddresses: ContactGroup[] = useMemo(
    () => contactGroupAddressesData?.data || [],
    [contactGroupAddressesData]
  );
    const updateDeliveryAddressMutation = useUpdateDeliveryContactGroupForSubscriptionMutation({
        onSuccess: () => {
            showToast("Delivery address updated successfully!", "success");
            refetch();
        },
        onError: (err) => showToast(`Error updating delivery address: ${err.message}`, "error")
    });
       const handleEditAddress = (type: 'invoice' | 'delivery') => {
        const addressData = type === 'invoice'
            ? subscription?.invoiceContactGroup
            : subscription?.deliveryContactGroup;
        setAddressType(type);
        setEditingAddress(addressData ?? null);
        setIsModalOpen(true);
    };

    const handleModalClose = (newAddress?: ContactGroup) => {
        setIsModalOpen(false);
        console.log(newAddress);
         console.log(addressType);
        if (newAddress?.id && addressType) {
             const addressPayload: any = {
      title: "Standard",
      address1: newAddress.address?.address1,
      address2: newAddress.address?.address2,
      city: newAddress.address?.city,
      postal_code: newAddress.address?.postal_code,
      state: newAddress.address?.state,
      first_name:  newAddress.first_name,
      last_name:newAddress.last_name,
    };
    
    if (newAddress.address?.state_id) {
      addressPayload.state_id = parseInt(newAddress.address?.state_id.toString());
      addressPayload.state =newAddress.address?.state
    }
             const payload: CreateContactGroupPayload = {
                  user_id: newAddress.user_id,
                  title: "Standard",
                  first_name: newAddress.first_name,
                  last_name: newAddress.last_name,
                  company_name: newAddress.company_name,
                  country_id: Number(newAddress.country_id),
                  addresses: [addressPayload],
                  phones: newAddress.phones,
                  
                  translate: {
              de: {
                title:"Standard",
                locale: "de",
              },
            }
                };
            const mutation = addressType === 'invoice'
                ? updateInvoiceAddressMutation
                : updateDeliveryAddressMutation;
            
            mutation.mutate({ subscriptionId, payload });
        }
    };
    if (isLoading) return <S.StatusMessage>Loading Subscription Details...</S.StatusMessage>;
    if (isError) return <S.StatusMessage>Error: {error?.message}</S.StatusMessage>;
    if (!subscription) return <S.StatusMessage>Subscription not found.</S.StatusMessage>;

    const currencyFormat = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: subscription.currency?.iso3 ?? 'EUR' }).format(value);
    const handleGenerateLink = () => {
        if (!subscription) return;
        generatePaymentLinkMutation.mutate(subscription.id??0, {
            onSuccess: (res) => {
                const responseData = res.data;
                setGenerateLinkResponse(responseData);
                if (responseData?.session_data) setShowAdyen(true);
            },
            onError: (err) =>  showToast(`Could not generate payment link: ${err.message}`,'error')
        });
    };
    return (
         <>
       <S.PageWrapper>
  {/* Top bar */}
  <S.TopBar data-aos="fade-down">
    <S.OutlinePillT onClick={onBack}>Back</S.OutlinePillT>
    <S.PageTitle>Order Details</S.PageTitle> {/* Figma title string */}
  </S.TopBar>

  {/* Summary row */}
  <S.SubSummaryRow data-aos="fade-up">
    <S.SubInfoCol>
      <S.SubLabel>Subscription ID</S.SubLabel>
      <S.SubValue>#{subscription.id}</S.SubValue>
    </S.SubInfoCol>

    <S.SubInfoCol>
      <S.SubLabel>Number</S.SubLabel>
      <S.SubValue>{subscription.number}</S.SubValue>
    </S.SubInfoCol>

    <S.SubInfoCol>
      <S.SubLabel>Issued On</S.SubLabel>
      <S.SubValue>{format(new Date(subscription.created_at!), 'PPP')}</S.SubValue>
    </S.SubInfoCol>

    <S.SubInfoCol>
      <S.SubLabel>Status</S.SubLabel>
      <S.SubValue status>{subscription.orderStatus?.name ?? 'Subscription'}</S.SubValue>
    </S.SubInfoCol>

    {/* Change Payment Method pill */}
    <S.SubInfoCol style={{ width: 300, height: 39, display: 'flex', alignItems: 'center' }}>
      <S.OutlinePillT onClick={handleGenerateLink}>Change Payment Method</S.OutlinePillT>
    </S.SubInfoCol>
  </S.SubSummaryRow>

  {/* Payment modal */}
  {showAdyen && generateLinkResponse && (
    <S.Card style={{ maxWidth: 1085, marginInline: 'auto' }}>
      <S.CardTitle>Complete Your Payment</S.CardTitle>
      <AdyenDropIn
        clientKey={generateLinkResponse?.client_key}
        id={generateLinkResponse?.id}
        session={generateLinkResponse?.session_data}
        testMode={generateLinkResponse?.test_mode}
        onCallBack={() => refetch()}
      />
    </S.Card>
  )}

  {/* Main 2-col */}
  <S.MainGrid>
    {/* Left column: Product list + Addresses */}
    <div>
      <S.Card data-aos="fade-up">
        <S.CardTitle>Product List</S.CardTitle>
        <S.ProductList>
          {subscription.positions?.map((item) => (
            <SubscriptionProductListItem
              key={item.id}
              item={item}
              currencyIso={subscription.currency?.iso3 ?? 'EUR'}
              refetch={refetch}
            />
          ))}
        </S.ProductList>
      </S.Card>

      <S.AddressGrid>
        <S.Card data-aos="fade-up" data-aos-delay="100">
          <S.CardTitle>
            Billing Address
            {/* right-aligned inline links */}
            <span style={{ marginLeft: 'auto', display: 'inline-flex', gap: 30,paddingLeft:10 }}>
            
              <S.CyanLink onClick={() => { setSelectionModalOpen(true); setSetTypeAddress('invoice_contact_group_id'); }}>
                Set Contact Group
              </S.CyanLink>
              
              <S.CyanLink onClick={() => handleEditAddress('invoice')}>Edit</S.CyanLink>
            </span>
          </S.CardTitle>
          <S.AddressDetails
            dangerouslySetInnerHTML={{ __html: subscription.invoiceContactGroup?.address?.address_complete ?? '' }}
          />
        </S.Card>

        <S.Card data-aos="fade-up" data-aos-delay="200">
          <S.CardTitle>
            Delivery Address
            <span style={{ marginLeft: 'auto', display: 'inline-flex',  gap: 10,paddingLeft:10  }}>
              <S.CyanLink onClick={() => { setSelectionModalOpen(true); setSetTypeAddress('delivery_contact_group_id'); }}>
                Set Contact Group
              </S.CyanLink>
              <S.CyanLink onClick={() => handleEditAddress('delivery')}>Edit</S.CyanLink>
            </span>
          </S.CardTitle>
          <S.AddressDetails
            dangerouslySetInnerHTML={{ __html: subscription.deliveryContactGroup?.address?.address_complete ?? '' }}
          />
        </S.Card>
      </S.AddressGrid>
    </div>

    {/* Right column: Overview (Order Summary) + Pause/Skip pills */}
    <S.RightColumn>
      <S.Card data-aos="fade-left" data-aos-delay="300">
        <S.CardTitle>Order Summary</S.CardTitle>

        <S.PriceDetails>
          <S.PriceRow><span>Products Net</span><span>{currencyFormat(subscription.total_net_amount ?? 0)}</span></S.PriceRow>
          <S.PriceRow><span>Products VAT</span><span>{currencyFormat(subscription.total_vat_amount ?? 0)}</span></S.PriceRow>
          <S.PriceRow><span>Sub Total</span><span>{currencyFormat(subscription.total_gross_amount ?? 0)}</span></S.PriceRow>
          <S.PriceRow><span>Shipping</span><span>{currencyFormat(subscription.gross_shipping_cost ?? 0)}</span></S.PriceRow>
        </S.PriceDetails>

        <S.TotalRow>
          <span>Total Price</span>
          <span>{currencyFormat((subscription.total_gross_amount ?? 0) + (subscription.gross_shipping_cost ?? 0))}</span>
        </S.TotalRow>

        <S.RightActionsRow>
          <S.OutlinePillT>Pause Sub</S.OutlinePillT>
          <S.OutlinePillT>Skip Month</S.OutlinePillT>
        </S.RightActionsRow>
      </S.Card>
    </S.RightColumn>
  </S.MainGrid>
</S.PageWrapper>
         {isModalOpen && (
                <AddressFormModal
                    isOpen={isModalOpen}
                    onClose={handleModalClose}
                    initialData={editingAddress}
                />
            )}
         
            <AddressSelectionModal
                    isOpen={isSelectionModalOpen}
                    onSearchChange={setAddressSearchQuery} // <-- پاس دادن تابع برای آپدیت جستجو
                    searchQuery={addressSearchQuery} // <-- پاس دادن مقدار فعلی جستجو
                    onClose={() => setSelectionModalOpen(false)}
                    addresses={allAddresses}
                    selectedAddressId={selectedDeliveryAddressId}
                    onSelectAddress={(delivery_contact_group_id, event) => {
                      if (event) event.preventDefault();
                      handleSelectAddress(delivery_contact_group_id);
                    }}
                    title="Select Delivery Address"
                  />
             </>
    );
};