// src/sections/ColorPicker/ColorPicker.tsx
import React, { useState, useEffect } from "react";
import { PickerSectionContainer } from "./ColorPicker.styles";
import ColorOptionCard from "./ColorOptionCard";
import {
  ProductVariation,
  ProductVariationsResponse,
} from "@/core/types/api/shop";
import useScrollAnimation from "@/core/hooks/useScrollAnimation";
import { useCartStore } from "@/features/cart/store/cartStore";

interface ColorPickerProps {
  data?: ProductVariationsResponse;
   quantities: Record<number, number>;
  onQuantityChange: (productId: number, quantity: number) => void;
}

const ColorPicker: React.FC<ColorPickerProps> = ({ data, quantities, onQuantityChange }) => {
  const [elementRef, isVisible] = useScrollAnimation<HTMLElement>({
    triggerOnce: true,
    threshold: 0.15,
  });
  const { items: cartItems, addItem, updateItemQuantity } = useCartStore();

  // The selected color is determined by which item has a quantity > 0 in the cart
  const [selectedColorId, setSelectedColorId] = useState<string | null>(null);

  // useEffect(() => {
  //   const activeId = Object.keys(quantities).find(id => quantities[Number(id)] > 0);
  //   console.log(activeId);
    
  //   if(activeId) {
  //       setSelectedColorId(activeId);
  //   } else if (data?.data && data.data.length > 0) {
  //       // اگر هیچ آیتمی انتخاب نشده بود، اولین آیتم را به عنوان پیش‌فرض انتخاب کن
  //       const firstProductId = data.data[0].id.toString();
  //       setSelectedColorId(firstProductId);
  //       if(!quantities[Number(firstProductId)]) {
  //           onQuantityChange(Number(firstProductId), 1);
  //       }
  //   }
  // }, [quantities, data]);


 const getQuantityForId = (id: number): number => {
  return quantities && quantities[id] ? quantities[id] : 0;
};
 const handleQuantityChange = (
    product: ProductVariation,
    newQuantity: number
  ) => {
    if (newQuantity < 0) return;
    
    // وقتی تعداد یک محصول تغییر می‌کند، تعداد بقیه صفر می‌شود
    const newQuantities = {};
    if(data?.data) {
      
        data.data.forEach(p => {
            newQuantities[p.id] = p.id === product.id ? newQuantity : 0;
        });
    }
          console.log(newQuantity+""+product.id);

    onQuantityChange(product.id, newQuantity);
   

  };

    const handleSelectColor = (product: ProductVariation) => {
    setSelectedColorId(product.id.toString());
    const currentQuantity = getQuantityForId(product.id);
    if (currentQuantity === 0) {
      handleQuantityChange(product, 1);
    }
  };

   return (
    <PickerSectionContainer ref={elementRef} $isVisible={isVisible}>
      {data?.data?.map((option, index) => (
        <ColorOptionCard
          key={option.id}
          option={option}
          index={index}
          isSelected={selectedColorId === option.id.toString()}
          currentQuantity={getQuantityForId(option.id)}
          onSelect={handleSelectColor}
          onQuantityChange={(prod, qty) => handleQuantityChange(prod, qty)}
        />
      ))}
    </PickerSectionContainer>
  );
};

export default ColorPicker;
