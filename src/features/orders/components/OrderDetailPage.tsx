/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  useGetOrderSaleDetailQuery,
  useGeneratePaymentLinkMutation,
} from "../hooks/useOrderQueries";
import * as S from "./OrderDetailPage.styles";
import {
  FiArrowLeft,
  FiRefreshCw,
  FiDownload,
  FiCreditCard,
  FiLink, // آیکون جدید
} from "react-icons/fi";
import { format } from "date-fns";
import AdyenDropIn from "../../../lib/shared/components/adyen";
import { ProductListItem } from "./ProductListItem";
import "aos/dist/aos.css";
import AOS from "aos";
import { useGetConfigDataQuery } from "@/features/settings/hooks/useSettingsQueries";
import { showToast } from "@/lib/shared/stores/toastStore";
import { useCartStore } from "@/features/cart/store/cartStore";

interface OrderOrderDetailProps {
  orderId: number;
  onBack: () => void;
}
export const OrderDetailPage: React.FC<OrderOrderDetailProps> = ({
  onBack,
  orderId,
}) => {
  const navigate = useNavigate();

  const [showAdyen, setShowAdyen] = useState<boolean>(false);
  const [generateLinkResponse, setGenerateLinkResponse] = useState<any>(null);

  const {
    data: response,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetOrderSaleDetailQuery(orderId!);
  const { data } = useGetConfigDataQuery({
    countryId: response?.data?.deliveryContactGroup?.country?.id,
    deliveryContactGroupId: response?.data?.deliveryContactGroup?.id,
  });
  const generatePaymentLinkMutation = useGeneratePaymentLinkMutation();
  const order = response?.data;
  const { addItem, addItemSub } = useCartStore();
  const handleLinkToSubscription = () => {
    if (order?.order_subscription_id) {
      window.location.href = `/account/subscriptions?id=${order.order_subscription_id}`;
      // به صفحه اشتراک‌ها می‌رویم و ID اشتراک را در state پاس می‌دهیم
    }
  };
  useEffect(() => {
    AOS.init({
      duration: 600,
      once: true,
    });
  }, []);

  const handleGenerateLink = () => {
    if (!orderId) return;
    generatePaymentLinkMutation.mutate(orderId, {
      onSuccess: (res) => {
        const responseData = res.data;
        setGenerateLinkResponse(responseData);
        if (responseData?.session_data) setShowAdyen(true);
      },
      onError: (err) =>
        showToast(`Could not generate payment link: ${err.message}`, "error"),
    });
  };

  const handleBuyAgain = () => {
    if (!order || !order.orderSalePositions) {
      showToast("No items found to buy again.", "error"); //
      return;
    }

    let itemsAddedCount = 0;
    order.orderSalePositions.forEach((pos) => {
      // اطمینان از اینکه آیتم یک محصول است و نه مثلاً هزینه حمل و نقل یا مالیات
      if (pos.productVariation) {
        const product = pos.productVariation;
        const quantity = String(pos.quantity); // تعداد را به string تبدیل می‌کنیم

        // بررسی می‌کنیم که آیا محصول اشتراکی است یا خیر
        if (
          Array.isArray(product.subscriptionPrices) &&
          product.subscriptionPrices.length > 0
        ) {
          addItemSub(product, quantity); // اضافه کردن محصول اشتراکی
        } else {
          addItem(product, quantity); // اضافه کردن محصول معمولی
        }
        itemsAddedCount++;
      }
    });

    if (itemsAddedCount > 0) {
      showToast(`Added ${itemsAddedCount} item(s) to your cart!`, "success"); //
      navigate("/basket"); // انتقال به صفحه سبد خرید پس از افزودن آیتم‌ها
    } else {
      showToast("No products were added to the cart.", "info"); //
    }
  };

  // A more user-friendly loading/error state
  if (isLoading)
    return <S.StatusMessage>Loading order details...</S.StatusMessage>;
  if (isError)
    return (
      <S.StatusMessage>Error loading order: {error?.message}</S.StatusMessage>
    );
  if (!order) return <S.StatusMessage>Order not found.</S.StatusMessage>;

  const currencyFormat = (value: number) =>
    new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: order.currency.iso3,
    }).format(value);
  const products = order.orderSalePositions.filter(
    (p) => p.productVariation && p.order_position_type_id !== 3
  );
  const shipping = order.orderSalePositions.find(
    (p) => p.description === "Shipping"
  );
  const duty = order.orderSalePositions.find((p) =>
    p.description?.includes("Duties")
  );
  const tax = order.orderSalePositions.find((p) =>
    p.description?.includes("VAT")
  );
  const hasTax = order?.deliveryContactGroup?.country?.iso2 === "US";
  const countryId = order?.deliveryContactGroup?.country?.id;

  return (
   <S.PageWrapper>
  {/* Top bar */}
  <S.TopBar data-aos="fade-down">
    <S.BackPill onClick={() => onBack()}>Back</S.BackPill>
    <S.PageTitle>Order Details</S.PageTitle>
  </S.TopBar>

  {/* Summary strip (5 columns, border bottom) */}
  <S.SummaryRow data-aos="fade-up">
    <S.InfoCol>
      <S.Label>Order ID</S.Label>
      <S.Value>#{orderId}</S.Value>
    </S.InfoCol>

    <S.InfoCol>
      <S.Label>Issued On</S.Label>
      <S.Value>{format(new Date(order.order_date), 'PPP')}</S.Value>
    </S.InfoCol>

    <S.InfoCol>
      <S.Label>Status</S.Label>
      <S.Value danger={order.orderStatus.name?.toLowerCase()==='canceled'}>
        {order.orderStatus.name}
      </S.Value>
    </S.InfoCol>

    <S.InfoCol>
      <S.Label>Paid</S.Label>
      <S.Value>{currencyFormat(order.total_payment)}</S.Value>
    </S.InfoCol>

    <S.InfoCol>
      <S.Label>Pending</S.Label>
      <S.Value>{currencyFormat(order.total_pending)}</S.Value>
    </S.InfoCol>
  </S.SummaryRow>

  {/* Main 2-col content */}
  <S.MainGrid>
    {/* Left: Products + Addresses */}
    <div>
      <S.Card data-aos="fade-up">
        <S.CardTitle>Products ({products.length})</S.CardTitle>
        <S.ProductList>
          {products.map((item) => (
            <ProductListItem
              key={item.id}
              item={item}
              currencyIso={order.currency.iso3}
            />
          ))}
        </S.ProductList>
      </S.Card>

      <S.AddressGrid>
        <S.Card data-aos="fade-up" data-aos-delay="100">
          <S.CardTitle>Billing Address</S.CardTitle>
          <S.AddressText
            dangerouslySetInnerHTML={{
              __html: order.invoiceContactGroup.address?.address_complete ?? '',
            }}
          />
        </S.Card>

        <S.Card data-aos="fade-up" data-aos-delay="200">
          <S.CardTitle>Delivery Address</S.CardTitle>
          <S.AddressText
            dangerouslySetInnerHTML={{
              __html: order.deliveryContactGroup.address?.address_complete ?? '',
            }}
          />
        </S.Card>
      </S.AddressGrid>
    </div>

    {/* Right: Order Summary */}
    <S.Card data-aos="fade-left" data-aos-delay="150">
      <S.SummaryCardTitle>Order Summary</S.SummaryCardTitle>

      <S.PriceRow><span>Products Net</span><span>{currencyFormat(order.product_variations_net_value)}</span></S.PriceRow>
      <S.PriceRow><span>{hasTax ? 'Product Tax' : 'Product VAT'}</span><span>{currencyFormat(order.product_variations_vat_value)}</span></S.PriceRow>
      {tax && <S.PriceRow><span>{tax.description}</span><span>{currencyFormat(tax.gross_amount)}</span></S.PriceRow>}
      {duty && <S.PriceRow><span>{duty.description}</span><span>{currencyFormat(duty.gross_amount)}</span></S.PriceRow>}
      <S.PriceRow><span>Sub Total</span><span>{currencyFormat(order.product_variations_net_value + order.product_variations_vat_value)}</span></S.PriceRow>
      {shipping && <S.PriceRow><span>Shipping</span><span>{currencyFormat(order.gross_shipping_cost)}</span></S.PriceRow>}

      <S.Divider />

      <S.TotalRow>
        <span>Total Price</span>
        <span>{currencyFormat(order.total_gross_amount)}</span>
      </S.TotalRow>

      <S.SmallNote>
        {!hasTax ? '*inkl. ges. MwSt.' : '*Inc Tax'}&nbsp;(
        {data?.data?.default_vat}% = {currencyFormat(order.product_variations_vat_value)})
      </S.SmallNote>

      <S.SidebarActions>
        {order.orderStatus.id === 3 &&
          order.paymentMethod?.is_link_generatable &&
          !showAdyen && (
            <S.PrimaryPill onClick={handleGenerateLink} disabled={generatePaymentLinkMutation.isPending}>
              {generatePaymentLinkMutation.isPending ? 'Generating…' : 'Pay Now'}
            </S.PrimaryPill>
          )}

        <S.PrimaryPill onClick={handleBuyAgain}>Buy Again</S.PrimaryPill>
      </S.SidebarActions>

      {showAdyen && generateLinkResponse && (
        <>
          <S.Divider />
          <S.SummaryCardTitle>Complete Your Payment</S.SummaryCardTitle>
          <div style={{ marginTop: 8 }}>
            <AdyenDropIn
              clientKey={generateLinkResponse?.client_key}
              id={generateLinkResponse?.id}
              session={generateLinkResponse?.session_data}
              testMode={generateLinkResponse?.test_mode}
              onCallBack={() => refetch()}
            />
          </div>
        </>
      )}
    </S.Card>
  </S.MainGrid>
</S.PageWrapper>
  );
};
