// src/pages/BuyBottlePage/BuyBottlePage.tsx
import React, { useState, useCallback, useEffect, useMemo, JSX } from "react";
import { useGetProductVariationsQuery } from "../shop/hooks/useProductQueries";
import { useCartStore } from "../cart/store/cartStore";
import { OrderState } from "../../core/types";
import { NavbarProduct } from "../../lib/shared/layouts/NavbarWeb/NavbarProduct";
import Footer from "../../lib/shared/layouts/FooterWeb/FooterWeb";
import { PageHeaderSection } from "./components/PageHeaderSection/PageHeaderSection";
import {
  MemoizedProductInfoPromptsBottle,
  MemoizedProductInfoPromptsTablet,
} from "./components/ProductInfoPrompts/ProductInfoPrompts";
import { BottleSelection } from "./components/BottleSelection/BottleSelection";
import { ProductGallery } from "./components/ProductGallery/ProductGallery";
import { BundleOptionsSection } from "./components/BundleOptionsSection/BundleOptionsSection";
import { FrequencyOptionsSection } from "./components/FrequencyOptionsSection/FrequencyOptionsSection";
import { OrderReview } from "./components/OrderReview/OrderReview";
import { WhatsInTheBox } from "./components/WhatsInTheBox/WhatsInTheBox";
import { FaqSection } from "./components/FaqSection/FaqSection";
import * as S from "./BuyBottlePage.styles";
import { useNavigate, useParams } from "react-router-dom";
import { ProductVariation, Subscription } from "../../core/types/api/shop";
import { useSettingsStore } from "../settings/stores/settingsStore"; // ایمپورت استور تنظیمات
import ColorPicker from "../BuyBottlePageMobile/components/sections/ColorPicker/ColorPicker";
import ScrollToTopButton from "../../lib/shared/components/ScrollToTopButton";
import { showToast } from "@/lib/shared/stores/toastStore";
import { useCountry } from "@/core/hooks/useCountry";
const address = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/'; // Assuming image.avif' was renamed
import cardimage from "@assets/Buy Option Design.png"
export const BuyBottlePage = (): JSX.Element => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id || !["1", "10", "12"].includes(id)) {
      navigate("/products-bottle/1");
    }
  }, [id, navigate]);

  // START: 1. خواندن countryId از استور سراسری
  const selectedCountryId = useSettingsStore(
    (state) => state.selectedCountryId
  );
  // END: 1.

  // START: 2. استفاده از useMemo برای ساخت پارامترها و افزودن selectedCountryId به وابستگی‌ها
  const params = useMemo(
    () => ({
      countryId: selectedCountryId?.toString(), // استفاده از ID سراسری یا یک مقدار پیش‌فرض
    }),
    [selectedCountryId]
  ); // این هوک با تغییر selectedCountryId دوباره اجرا می‌شود
  // END: 2.

  const { data, isLoading, isError, error } = useGetProductVariationsQuery(
    id ?? "1",
    params
  );
  const { data: dataTablet } = useGetProductVariationsQuery("10", params);

  const addItemSub = useCartStore((state) => state.addItemSub);
    const addItem = useCartStore((state) => state.addItem);


  const [currentOrder, setCurrentOrder] = useState<OrderState>({
    selectedBottle: undefined,
    selectedBundle: undefined,
    selectedFrequency: undefined,
  });

  const [selectedProduct, setSelectedProduct] =
    useState<ProductVariation | null>(null);
  const [selectedSubscription, setSelectedSubscription] =
    useState<Subscription | null>(null);

  const handleOrderUpdate = useCallback((orderPart: Partial<OrderState>) => {
    setCurrentOrder((prev) => ({
      ...prev,
      ...orderPart,
    }));
  }, []);

  const handleProductSelect = useCallback((option: ProductVariation) => {
    setSelectedProduct(option);
    setSelectedSubscription(null);
  }, []);

  const handleFrequencySelect = useCallback((option: Subscription) => {
    setSelectedSubscription(option);
  }, []);

  const handleBottleQuantityChange = (productId: number, quantity: number) => {
    console.log(bottleQuantities);
        console.log(productId+"  "+ quantity );

setBottleQuantities((prev) => ({
  ...prev,
  [productId]: quantity,
}));
  };
  const memoizedProduct = useMemo(() => selectedProduct, [selectedProduct]);
    const [bottleQuantities, setBottleQuantities] = useState<Record<number, number>>({});

const handleAddToBag = () => {
    let itemAdded = false;
    // افزودن محصول اشتراکی (از FrequencyOptionsSection)
    if (selectedSubscription && selectedProduct) {
      const itemToAdd = {
        ...selectedProduct,
        quantity: "1",
        subscriptionPrices: [selectedSubscription],
        type: "Product Variation" as const,
        free_on_first_time: selectedSubscription?.free_on_first_time,
      };
      addItemSub(itemToAdd);
      setSelectedProduct(null);
      setSelectedSubscription(null);
      itemAdded = true;
    }
  Object.keys(bottleQuantities)
  .filter(id => bottleQuantities[Number(id)] > 0)
  .forEach((id) => {
    const bottleProduct = data?.data?.find(p => p.id === Number(id));
    if (bottleProduct) {
      addItem(bottleProduct, bottleQuantities[Number(id)].toString());
      setBottleQuantities([]);
      itemAdded = true;
    }
  });
    
    if (itemAdded) {
      showToast("Product(s) added to your bag!", "success");
    } else {
      showToast("Please select a product to add to your bag.", "info");
    }
  };

  useEffect(() => {}, [selectedProduct]);
     useCountry(); 

  if (!id) return <></>;

  const imageSourcesTablet = [address+"final_assets_imgs_finalversions_desktop_store_pills_01_web.webp",
  address+  "final_assets_imgs_finalversions_desktop_store_pills_02_web.webp",
   address+  "final_assets_imgs_finalversions_desktop_store_pills_03_web.webp",
    address+ "final_assets_imgs_finalversions_desktop_store_pills_pack2_web.webp",
     address+ "final_assets_imgs_finalversions_desktop_store_pills_pack3_web.webp",
    
  ]
   const imageSourcesBottle = [address+"final_assets_imgs_finalversions_desktop_store_bottle_both_web.webp",
  address+  "final_assets_imgs_finalversions_desktop_store_bottle_gold_01_web.webp",
    address+ "final_assets_imgs_finalversions_desktop_store_bottle_gold_02_web.webp",
     address+ "final_assets_imgs_finalversions_desktop_store_bottle_gold_03_web.webp",
     address+  "final_assets_imgs_finalversions_desktop_store_bottle_grey_01_web.webp",
    address+ "final_assets_imgs_finalversions_desktop_store_bottle_grey_02_web.webp",
      address+"final_assets_imgs_finalversions_desktop_store_bottle_grey_03_web.webp",
  ]
  
  return (
    <>
      <NavbarProduct />
      <S.PageWrapper>
        {/* The minHeight prop has been removed to allow the container to be flexible. */}
        <S.ContentContainer>
          <S.PageHeaderPositioner>
            <PageHeaderSection title="Place your LumiVitae order" />
          </S.PageHeaderPositioner>
          <S.ProductInfoPromptsPositioner>
            {id === "1" ? (
              <MemoizedProductInfoPromptsBottle />
            ) : (
              <MemoizedProductInfoPromptsTablet />
            )}
          </S.ProductInfoPromptsPositioner>
          {isLoading && (
            <p>Loading products for country {selectedCountryId}...</p>
          )}{" "}
          {/* نمایش وضعیت لودینگ */}
          {isError && <p>Error loading products: {error?.message}</p>}
          <S.ProductGalleryPositioner>
            <ProductGallery data={id==="1"?imageSourcesBottle:imageSourcesTablet} />
          </S.ProductGalleryPositioner>
          {id === "1" ? (
            <S.BottleSelectionPositioner>
              <ColorPicker data={data}        quantities={bottleQuantities}
                onQuantityChange={handleBottleQuantityChange}  />
            </S.BottleSelectionPositioner>
          ) : (
            <></>
          )}
          <>
            {selectedCountryId === 236 && (
              <>
                <S.BundleOptionsPositioner
                  style={{ gridArea: id == "10" ? "color" : "bundle" }}
                >
                  <BundleOptionsSection
                    data={dataTablet}
                    onSelect={handleProductSelect}
                    selectedId={selectedProduct?.id}
                  />
                                <img src={cardimage} style={{width:`100%`,height:'auto',marginTop:15}} />

                </S.BundleOptionsPositioner>
               
            
        
       
                <S.FrequencyOptionsPositioner
                  style={{ gridArea: id == "10" ? "bundle" : "frequency" }}
                >
                  <FrequencyOptionsSection
                    product={memoizedProduct}
                    onSelect={handleFrequencySelect}
                    selectedId={selectedSubscription}
                  />
                </S.FrequencyOptionsPositioner>
              </>
            )}
          </>
          {id === "10" || id === "1" ? (
            <S.OrderReviewPositioner>
              <OrderReview
                currentOrder={selectedProduct}
                onAddToBag={handleAddToBag}
              />
            </S.OrderReviewPositioner>
          ) : null}
          {id === "10" || id === "1" ? (
            <S.WhatsInTheBoxPositioner>
              <WhatsInTheBox />
            </S.WhatsInTheBoxPositioner>
          ) : (
            <S.WhatsInTheBoxPositionerTwo>
              <WhatsInTheBox />
            </S.WhatsInTheBoxPositionerTwo>
          )}
          {/* The `top` prop has been removed; layout is handled by the parent grid gap. */}
          <S.FaqSectionPositioner>
            <FaqSection />
          </S.FaqSectionPositioner>
        </S.ContentContainer>
      </S.PageWrapper>
      <ScrollToTopButton />

      <Footer />
    </>
  );
};
