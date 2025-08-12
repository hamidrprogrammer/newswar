/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-refresh/only-export-components */
// src/components/ItemList.tsx

import React from "react";
import styled, { css } from "styled-components";
import { Card } from "./Layout";
import { useCartStore } from "@/features/cart/store/cartStore";
import { QuantitySelectorCheckout } from "./QuantitySelectorCheckout";
import UpsellCard from "./UpsellCard";
const ItemListContainer = styled(Card)`
  padding: 0;
  border-radius: 20px;
  gap:30px;
`;

// ➋ بدنه‌ی هر آیتم: عکس 150px + اطلاعات + کنتر‌ل‌ها
const ItemWrapper = styled.div`
  display: grid;
  grid-template-columns: 150px 1fr auto;
  align-items: center;
  gap: 24px;
  padding: 24px;
  background-color:#ffff;
  border-radius: 20px;
  margin-bottom:20px;
  &:not(:last-child) {
    border-bottom: 1px solid #BBE4EC; /* دیوایدر فیگما */
  }

  @media (max-width: 640px) {
    grid-template-columns: 100px 1fr;
    gap: 16px;

    & > .qty {
      grid-column: 1 / -1;
      justify-self: end;
    }
  }
`;

// ➌ باکس تصویر 150×150 با پس‌زمینه‌ی #ECFAFA و radius=5px
const Thumb = styled.div`
  width: 150px; height: 150px;
  border-radius: 5px;
  background: #ECFAFA;
  overflow: hidden; display: flex; align-items: center; justify-content: center;

  img { width: 100%; height: 100%; object-fit: contain; }
`;

// ➍ تایپوگرافی مطابق فیگما
const ItemName = styled.h3`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
  color: #072C3D;
  margin: 0 0 6px 0;
`;

const ItemArticle = styled.p`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
  color: #A7B1B9;
  margin: 0;
`;

const ItemPrice = styled.div`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
  color: #072C3D;
  margin-top: 14px;
`;

// لینک Remove مطابق فیگما (زیرخط آبی)
const RemoveLink = styled.button`
  appearance: none;
  background: none;
  border: 0;
  padding: 0;
  margin-top: 8px;
  font-family: 'Outfit', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 20px;
  color: #3A7A90;
  text-decoration: underline;
  cursor: pointer;
`;

// قاب کم‌رنگ برای کوانتیتی (بدون دست‌زدن به خود QuantitySelector)
const QtyBox = styled.div`
  background: #EEFBFB;
  border: 1px solid #EAF2F4;
  border-radius: 10px;
  padding: 12px 14px;
`;

const ItemImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  object-fit: cover;
  background-color: ${({ theme }) => theme.colors.lightGrey};

  @media (max-width: 480px) {
    width: 100%;
    height: auto;
    max-height: 180px;
  }
`;

const ItemDetails = styled.div`
  flex-grow: 1;
  width: 100%; // Ensure it takes full width in column layout
`;
const ItemNameSub = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSizes.small};
  font-weight: ${({ theme }) => theme.typography.fontWeights.medium};
  color: ${({ theme }) => theme.colors.white};
`;

const ItemPriceInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  font-size: ${({ theme }) => theme.typography.fontSizes.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeights.medium};

  @media (max-width: 480px) {
    align-self: flex-end;
  }
`;

// START: STYLES FOR FREE PRICE DISPLAY
const PriceDisplay = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px; /* فاصله بین قیمت خط‌خورده و کلمه رایگان */
`;

const StrikethroughPrice = styled.span`
  text-decoration: line-through;
  opacity: 0.6;
  color: ${({ theme }) => theme.colors.textGrey};
`;

const FreeLabel = styled.span`
  color: ${({ theme }) => theme.colors.success || '#10B981'};
  font-weight: 700;
  font-size: 1.1rem;
`;
// END: STYLES FOR FREE PRICE DISPLAY

const ItemInfo = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textGrey};
  margin-top: ${({ theme }) => theme.spacing.xs};
`;

const ItemActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: 480px) {
    width: 100%;
    justify-content: space-between;
    margin-top: ${({ theme }) => theme.spacing.md};
  }
`;
const DeleteButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.textGrey};
  cursor: pointer;
  font-size: 1.5rem;
  padding: ${({ theme }) => theme.spacing.sm};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accentRed};
  }
`;
const StyledBox = styled.div`
  background-color:rgb(148, 200, 255);
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
  display: inline-block;
  position: relative;
  font-weight: bold;

 
`;
const CheckoutItem: React.FC = () => {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateItemQuantity);

  if (items.length === 0) {
    return (
      <Card>
        <p>Your cart is empty.</p>
      </Card>
    );
  }
const numberOptions = Array.from({ length: 100 }, (_, i) => ({
  value: i + 1,
  label: (i + 1).toString()
}));
  return (
    <ItemListContainer>
      {items.map((item, index) => {
        // START: LOGIC FOR FREE ITEMS
        // این فلگ مشخص می‌کند که آیا آیتم باید رایگان نمایش داده شود یا خیر
        const isFree = (item.subscription && item.subscriptionPrices?.[0]?.free_on_first_time === true) ||
                       (item.sale_price?.free_on_first_time === true);
        
        // قیمت اصلی آیتم، چه اشتراکی باشد چه عادی
        const priceString = (Array.isArray(item.subscriptionPrices) && item.subscriptionPrices.length > 0)
            ? item?.subscriptionPrices[0]?.gross_value_after_discount_string
            : item?.sale_price?.gross_value_after_discount_string;
        // END: LOGIC FOR FREE ITEMS

        const imageUrl =
          item.productVariationFiles &&
          item.productVariationFiles.length > 0 &&
          item.productVariationFiles[0].content_hash
            ? `https://imagedelivery.net/27K6Yc6t29u6bZ_lbtodBw/${item.productVariationFiles[0].content_hash}/public`
            : item.product?.file || "https://via.placeholder.com/100"; 

        return (
        <>
        {item.subscription?
         <UpsellCard
        productImage={imageUrl} // مسیر تصویر محصول
    // dayOptions={item?.subscriptionPrices}
      qtyOptions={numberOptions}
      title={item?.name}
      id={item?.id}
      
      description={item?.description}
      days={item?.subscriptionPrices[0].interval_days}
      dayOptions={item?.subscriptionPrices}
        onAddToCart={() => console.log("Add to cart with:", item)}
      />
        :
          <ItemWrapper key={index}>
      {/* تصویر 150×150 فیگما */}
      <Thumb>
        <img src={imageUrl} alt={item?.name} onError={(e)=>{(e.currentTarget as HTMLImageElement).src="/box.avif"}} />
      </Thumb>

      {/* اطلاعات */}
      <div>
        <ItemName>{item?.name}</ItemName>
        <ItemArticle>Article Number: {item?.number}</ItemArticle>
        <ItemPrice>{priceString}</ItemPrice>

        {/* لینک Remove به‌سبک فیگما (دست‌نخورده موندن DeleteButton قدیمی مشکلی نداره) */}
        <RemoveLink onClick={() => removeItem(item.id)} title="Remove">Remove</RemoveLink>
      </div>

      {/* کنترل تعداد – داخل قاب کم‌رنگ مثل ماکاپ */}
      <div className="qty">
        <QtyBox>
          <QuantitySelectorCheckout
            currentQuantity={parseInt(item.quantity ?? "0", 10)}
            onQuantityChange={updateQuantity}
            minQuantity={0}
            maxQuantity={100}
            label="Quantity"
            option={item}

          />
        </QtyBox>
      </div>
    </ItemWrapper>}
        
        </>
         
        );
      })}
    </ItemListContainer>
  );
};

// List Component
export const ItemList: React.FC = () => {
  return (
    <ItemListContainer>
      <CheckoutItem />
    </ItemListContainer>
  );
};