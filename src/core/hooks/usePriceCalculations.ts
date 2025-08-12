/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-explicit-any */
// gmni/core/hooks/usePriceCalculations.ts

import { useEffect, useMemo } from "react";
import { useAuthStore } from "@/features/auth/stores/authStore";
import { useSettingsStore } from "@/features/settings/stores/settingsStore";
import { CartItem, useCartStore } from "@/features/cart/store/cartStore";
import { useGetConfigDataQuery } from "@/features/settings/hooks/useSettingsQueries";
import { useGetUserProfileQuery } from "@/features/user/hooks/useUserQueries";
import { useListProductVariationsQuery } from "@/features/shop/hooks/useProductQueries";
import { useCouponStore } from "@/features/coupons/stores/couponStore";

const intlCurrency = (value: number, currencyCode: string = "EUR") => {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: currencyCode,
  }).format(value);
};

interface PriceCalculationsProps {
  walletBalance?: number;
  deliveryContactGroupId?: number;
  countryId?: number;
  landmark?: any;
}

export const usePriceCalculations = ({
  walletBalance = 0,
  countryId,
  deliveryContactGroupId,
  landmark,
}: PriceCalculationsProps) => {
  const selectedCountryId = countryId;
  const { appliedCoupon } = useCouponStore();
  const { items, updateItems } = useCartStore();
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated); //
  
   const { data: userProfileResponse, isLoading: isUserLoading } =
      useGetUserProfileQuery({
        enabled: isAuthenticated,
              refetchOnWindowFocus: false, // <-- این خط اضافه شده است
  
      });
  
  const user = userProfileResponse?.data;
  const coupon = appliedCoupon;
  const { data: configResponse, isLoading: isConfigLoading } =
    useGetConfigDataQuery(
      {
        countryId: countryId?.toString(),
        deliveryContactGroupId: deliveryContactGroupId,
      },
      { enabled: !!selectedCountryId || !!items }
    );

    // ذخیره کردن در Zustand
const setConfig = useSettingsStore((state) => state.setConfig);

useEffect(() => {
  if (configResponse) {
    setConfig(configResponse);
  }
}, [configResponse]);

  const itemIds = useMemo(
    () => items.map((item) => item.id).filter(Boolean) as (string | number)[],
    [items]
  );

  const { data: updatedVariationsData, isSuccess } =
    useListProductVariationsQuery(
      {
        ids: itemIds,
        countryId: selectedCountryId?.toString(),
        deliveryContactGroupId: deliveryContactGroupId?.toString() ?? "0",
        isArchive: false,
      },
      { staleTime: 300000, refetchOnWindowFocus: false }
    );

  useEffect(() => {
    if (isSuccess && updatedVariationsData?.data) {
      updateItems(updatedVariationsData.data);
    }
  }, [isSuccess, updatedVariationsData, updateItems]);

  const config = configResponse?.data;

  const calculations = useMemo(() => {
    const initialResult = {
        totalPrice: { number: 0, string: intlCurrency(0, "EUR") },
        shippingPrice: { number: 0, string: intlCurrency(0, "EUR") },
        totalPayment: { number: 0, string: intlCurrency(0, "EUR") },
        totalNetPrice: { number: 0, string: intlCurrency(0, "EUR") },
        couponPrice: { number: 0, string: intlCurrency(0, "EUR") },
        freeItemsValue: { number: 0, string: intlCurrency(0, "EUR") },
        totalVat: { number: 0, string: intlCurrency(0, "EUR") },
        allitemsarefree: false,
        qv: 0,
    };
    if (isUserLoading || isConfigLoading || !config || !items) {
      return initialResult;
    }

    const iso3 = items[0]?.sale_price?.iso3 ?? "EUR";
    
    // *** START: REVISED LOGIC ***

    // 1. First, calculate the total value of free items
    const freeItemsDiscount = items.reduce((acc, item) => {
        const isPotentiallyFree = (item.subscription && item.subscriptionPrices?.[0]?.free_on_first_time === true) || 
                                  (item.sale_price?.free_on_first_time === true);
        const quantity = parseInt(item.quantity, 10);

        if (isPotentiallyFree && quantity >= 1) {
            const originalGrossPrice = (item.subscription && item.subscriptionPrices?.[0])
                ? item.subscriptionPrices[0].gross_value_after_discount ?? 0
                : item.sale_price?.gross_value_after_discount ?? 0;
            return acc + originalGrossPrice; // Add the value of ONE free item
        }
        return acc;
    }, 0);

    // 2. Then, calculate the total chargeable price
    const totalGrossPrice = items.reduce((acc, item) => {
        const quantity = parseInt(item.quantity, 10);
        if (isNaN(quantity) || quantity <= 0) return acc;
        
        const isPotentiallyFree = (item.subscription && item.subscriptionPrices?.[0]?.free_on_first_time === true) || 
                                  (item.sale_price?.free_on_first_time === true);
                                  
        const originalGrossPrice = (item.subscription && item.subscriptionPrices?.[0])
            ? item.subscriptionPrices[0].gross_value_after_discount ?? 0
            : item.sale_price?.gross_value_after_discount ?? 0;

        if (isPotentiallyFree && quantity >= 1) {
            const chargeableUnits = quantity - 1;
            return acc + (chargeableUnits * originalGrossPrice);
        } else {
            return acc + (quantity * originalGrossPrice);
        }
    }, 0);
    
    // Calculate total net price similarly
    const totalNetPrice = items.reduce((acc, item) => {
        const quantity = parseInt(item.quantity, 10);
        if (isNaN(quantity) || quantity <= 0) return acc;

        const isPotentiallyFree = (item.subscription && item.subscriptionPrices?.[0]?.free_on_first_time === true) || 
                                  (item.sale_price?.free_on_first_time === true);

        const originalNetPrice = (item.subscription && item.subscriptionPrices?.[0])
            ? item.subscriptionPrices[0].value_after_discount ?? 0
            : item.sale_price?.value_after_discount ?? 0;

        if (isPotentiallyFree && quantity >= 1) {
            const chargeableUnits = quantity - 1;
            return acc + (chargeableUnits * originalNetPrice);
        } else {
            return acc + (quantity * originalNetPrice);
        }
    }, 0);

    // *** END: REVISED LOGIC ***

    // ... rest of the calculations for shipping, coupon, etc. remain the same ...
    const baseItems = items.filter(
      (item) => item.type !== "Promotional Article" && item.type !== "Coupon Item"
    );
    const totalTransportation = baseItems.reduce(
      (prev, next) =>
        prev + parseInt(next.quantity) * (next.transportation?.gross_value ?? 0),
      0
    );

    const qv = baseItems.reduce((acc, item) => {
      const mlmDetails = (item as any).productVariationMlmDetails?.find(
        (m: any) => m.country_id === user?.country?.id
      );
      return mlmDetails ? acc + mlmDetails.qv : acc;
    }, 0);

    const getShippingPrice = () => {
        if (deliveryContactGroupId == 0) return 0;
        if (items.some((item) => item.is_wallet_coin_product)) return 0;
        if (!config) return 6;
        const partnerTransportation = config.transportation_rule;
        const hasShippingService = config.countries_has_shipping_service?.includes(countryId ?? 0) ?? false;
        const partnerCost = partnerTransportation?.partner_cost ?? 0;
        const minAmount = partnerTransportation?.min_partner_amount ?? 0;
        const shippingPrice = totalGrossPrice > minAmount ? totalTransportation : partnerCost;
        if (hasShippingService) return 8;
        return shippingPrice;
    };

    const getShippingPriceWithVat = () => {
        if (config) {
            const vatValue = config.default_vat;
            const shipping = getShippingPrice();
            return shipping * (1 + vatValue / 100);
        }
        return 6;
    };
    const shippingPrice = getShippingPriceWithVat();

    const couponProductsPrice = items
      .filter((item) => item.type === "Coupon Item")
      .reduce((acc, item) => acc + (item.sale_price?.gross_value_after_discount ?? 0) * parseInt(item.quantity), 0);

    let couponDiscount = 0;
    if (coupon) {
      if (coupon.type === "fixed_amount") {
        couponDiscount = coupon.amount ?? 0;
      } else if (coupon.type === "percentage") {
        couponDiscount = (totalGrossPrice * (coupon.percentage_discount ?? 0)) / 100;
      }
    }
    const finalCouponDiscount = Math.max(0, couponDiscount - couponProductsPrice);
    
    const subtotalBeforeDiscounts = items.reduce((acc, item) => {
         const price = (item.subscription && item.subscriptionPrices?.[0])
            ? item.subscriptionPrices[0].gross_value_after_discount ?? 0
            : item.sale_price?.gross_value_after_discount ?? 0;
        return acc + (price * parseInt(item.quantity, 10));
    }, 0);

    const totalPayment = totalGrossPrice + shippingPrice - finalCouponDiscount - walletBalance / 100;
    const allItemsAreFree = totalGrossPrice === 0 && freeItemsDiscount > 0 && items.length > 0;
    
    const totalVat = totalPayment - (totalNetPrice + getShippingPrice());

    return {
      totalPrice: {
        number: subtotalBeforeDiscounts,
        string: intlCurrency(subtotalBeforeDiscounts, iso3),
      },
      shippingPrice: { number: shippingPrice, string: intlCurrency(shippingPrice, iso3) },
      totalPayment: { number: Math.max(0, totalPayment), string: intlCurrency(Math.max(0, totalPayment), iso3) },
      totalNetPrice: { number: totalNetPrice, string: intlCurrency(totalNetPrice, iso3) },
      couponPrice: { number: finalCouponDiscount, string: intlCurrency(finalCouponDiscount, iso3) },
      freeItemsValue: { number: freeItemsDiscount, string: intlCurrency(freeItemsDiscount, iso3) },
      totalVat: { number: totalVat, string: intlCurrency(totalVat, iso3) },
      allitemsarefree: allItemsAreFree,
      qv,
    };
  }, [items, user, config, walletBalance, coupon, deliveryContactGroupId, countryId, isUserLoading, isConfigLoading]);

  return calculations;
};