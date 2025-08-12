import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import * as S from './ProductUnavailableDialog.style';
import { ProductVariation } from '@/core/types/api/shop';
import { useCartStore } from '@/features/cart/store/cartStore';
import { showToast } from '@/lib/shared/stores/toastStore';
import { useBulkAddBasketMutation } from '../../hooks/useCheckoutMutations';
import { useGetUserProfileQuery } from '@/features/user/hooks/useUserQueries';
import { useAuthStore } from '@/features/auth/stores/authStore';
import { BulkAddBasketPayload } from '@/core/types/api/checkout';

interface ProductUnavailableDialogProps {
  isOpen: boolean;
  onClose: () => void;
  delivery_contact_group_id:number|null;
  onChangeAddress: () => void;
  // به جای onConfirm، لیست محصولات موجود را می‌گیریم
  availableProducts: ProductVariation[];
}

export const ProductUnavailableDialog: React.FC<ProductUnavailableDialogProps> = ({
  isOpen,
  onClose,
  onChangeAddress,
  availableProducts,
  delivery_contact_group_id
}) => {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated); //
  
    const { mutate: bulkAdd, isPending: isAdding } = useBulkAddBasketMutation();
    const { data: userProfileData, isLoading: isUserLoading } =
        useGetUserProfileQuery({
          enabled: isAuthenticated,
                refetchOnWindowFocus: false, // <-- این خط اضافه شده است
    
        });
    const userProfile = userProfileData?.data;
  const { items: cartItems, clearCart,removeItem } = useCartStore();

  const { addItem ,} = useCartStore();
   const handleBulkAddClick = () => {
       const currentItems = useCartStore.getState().items;

      // This payload matches the --data-raw from your cURL command.
      // You can make these values dynamic as needed.
     const payload: BulkAddBasketPayload = {
    ...(delivery_contact_group_id&& {
      delivery_contact_group_id:delivery_contact_group_id,
    }),
    items: currentItems?.map((item) => ({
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
         
        },
        onError: (error) => {
          console.error("Bulk add failed:", error);
          // Optionally show an error message to the user
        },
      });
    };
  console.log("updatedVariationsData");
    console.log(availableProducts);

  useEffect(() => {
    if (isOpen) {
      AOS.init({ duration: 400 });
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleAddProduct = (product: ProductVariation) => {
    addItem(product, '1');
    showToast(`${product.name} added to cart!`, 'success');
    setTimeout(() => {
      handleBulkAddClick();
    }, 3000);
    onClose(); // بستن دیالوگ پس از اضافه کردن محصول
  };

  if (!isOpen) {
    return null;
  }

  return (
    <S.DialogOverlay data-aos="fade" onClick={onClose}>
      <S.DialogCard data-aos="zoom-in" data-aos-delay="100" onClick={(e) => e.stopPropagation()}>
        <S.CloseButton onClick={onClose}>&times;</S.CloseButton>
        <S.DialogTitle>Some items aren't available</S.DialogTitle>
        <S.DialogMessage>
          Some items in your cart are not available in the new delivery country. You can add available products from the list below or change your address.
        </S.DialogMessage>
        
        {availableProducts?.length > 0 && (
          <S.ProductListContainer>
            {availableProducts?.filter((item)=>item?.max_order_quantity!=null&&item?.max_order_quantity>0).map(product => (
              <S.ProductItem key={product.id}>
                <S.ProductImage 
                  src={`https://imagedelivery.net/27K6Yc6t29u6bZ_lbtodBw/${product.productVariationFiles?.[0]?.content_hash}/public`} 
                  alt={product.name} 
                />
                <S.ProductInfo>
                  <S.ProductName>{product.name}</S.ProductName>
                  <S.ProductPrice>{product.sale_price?.gross_value_after_discount_string}</S.ProductPrice>
                </S.ProductInfo>
                <S.AddButton onClick={() => handleAddProduct(product)}>
                  Add to Cart
                </S.AddButton>
              </S.ProductItem>
            ))}
          </S.ProductListContainer>
        )}

        <S.ActionsContainer>
            <S.ActionButton secondary onClick={onChangeAddress}>
                Change Delivery Address
            </S.ActionButton>
            <S.ActionButton onClick={onClose}>
                Continue Shopping
            </S.ActionButton>
        </S.ActionsContainer>
      </S.DialogCard>
    </S.DialogOverlay>
  );
};