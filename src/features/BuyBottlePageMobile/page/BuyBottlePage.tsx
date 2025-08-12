// src/pages/BuyBottlePageMobile/page/BuyBottlePage.tsx
import React, { useState, useCallback, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useGetProductVariationsQuery } from "@/features/shop/hooks/useProductQueries";
import { useCartStore } from "@/features/cart/store/cartStore";
import { useSettingsStore } from "@/features/settings/stores/settingsStore";

import { ProductVariation, Subscription } from "@/core/types/api/shop";
import { PageWrapper } from "./BuyBottlePage.styles";

import NavbarMobile from "@/lib/shared/layouts/NavMobileMain/Navbar";
import Intro from "../components/Intro/Intro";
import BottleShowcase from "../components/BottleShowcase/BottleShowcase";
import ColorPicker from "../components/sections/ColorPicker/ColorPicker";
import BundlePicker from "../components/sections/BundlePicker/BundlePicker";
import FrequencyPicker from "../components/sections/FrequencyPicker/FrequencyPicker";
import OrderReview from "../components/sections/OrderReview/OrderReview";
import WhatsInBox from "../components/sections/WhatsInBox/WhatsInBox";
import FAQ from "../components/sections/FAQ/FAQ";
import MobileFooter from "@/lib/shared/layouts/MobileFooter/MobileFooter";
import { showToast } from "@/lib/shared/stores/toastStore";
import FrequencyOptionsSection from "@/features/BuyBottlePage/components/FrequencyOptionsSection/FrequencyOptionsSection";
import BundleOptionsSection from "@/features/BuyBottlePage/components/BundleOptionsSection/BundleOptionsSection";
const address = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/'; // Assuming image.avif' was renamed
  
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
const BuyBottlePageMobile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
    const [bottleQuantities, setBottleQuantities] = useState<Record<number, number>>({});

  // Redirect to default product if ID is invalid
  useEffect(() => {
    if (!id || !["1", "10", "12"].includes(id)) {
      navigate("/products-bottle-mobile/1");
    }
  }, [id, navigate]);

  // Global state management
  const selectedCountryId = useSettingsStore(
    (state) => state.selectedCountryId
  );
  const addItemSub = useCartStore((state) => state.addItemSub);
  const { items: cartItems, addItem: addItemToCart } = useCartStore();

  // API Queries
  const params = useMemo(
    () => ({
      countryId: selectedCountryId?.toString() || "56",
    }),
    [selectedCountryId]
  );

  const { data, isLoading, isError, error } = useGetProductVariationsQuery(
    id ?? "1",
    params
  );
  const { data: dataTablet } = useGetProductVariationsQuery("10", params);

  // Local state for order selection
  const [selectedProduct, setSelectedProduct] =
    useState<ProductVariation | null>(null);
  const [selectedSubscription, setSelectedSubscription] =
    useState<Subscription | null>(null);

  // Memoize the selected product for dependent components
  const memoizedProduct = useMemo(() => selectedProduct, [selectedProduct]);

  // Handlers for updating selections
  const handleProductSelect = useCallback((option: ProductVariation) => {
    setSelectedProduct(option);
    setSelectedSubscription(null); // Reset frequency selection when bundle changes
  }, []);

  const handleFrequencySelect = useCallback((option: Subscription) => {
    setSelectedSubscription(option);
  }, []);
    const addItem = useCartStore((state) => state.addItem);

  // Logic to add the configured product to the cart
  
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
 const handleCheckoutNow = () => {
     navigate('/basket')
  };
const handleBottleQuantityChange = (productId: number, quantity: number) => {
    console.log(bottleQuantities);
        console.log(productId+"  "+ quantity );

setBottleQuantities((prev) => ({
  ...prev,
  [productId]: quantity,
}));
  };
  if (!id) {
    return null; // or a loading/error component
  }
  return (
    <PageWrapper>
      <NavbarMobile />
      <Intro />

      {isLoading && <p>Loading products...</p>}
      {isError && <p>Error loading products: {error?.message}</p>}

      {/* Bottle Showcase and Color Picker for ID '1' */}
      {id === "1" && (
        <>
          <BottleShowcase data={imageSourcesBottle} />
          {/* ColorPicker manages its own state and cart interactions */}
          <ColorPicker data={data}        quantities={bottleQuantities}
                onQuantityChange={handleBottleQuantityChange}  />
        </>
      )}

      {/* Bundle and Frequency pickers for other IDs */}

      <>
        <BottleShowcase data={imageSourcesTablet} />
        <BundleOptionsSection
                           data={dataTablet}
                           onSelect={handleProductSelect}
                           selectedId={selectedProduct?.id}
                         />
         <FrequencyOptionsSection
                           product={memoizedProduct}
                           onSelect={handleFrequencySelect}
                           selectedId={selectedSubscription}
                         />
                         <div style={{height:100}}/>
      </>

      <OrderReview
        selectedProduct={selectedProduct}
        selectedSubscription={selectedSubscription}
        cartItems={cartItems}
        productId={id}
                onAddToBag={handleAddToBag}
        onCheckoutNow={handleCheckoutNow}
      />
      <WhatsInBox />
      <FAQ />
      <MobileFooter />
    </PageWrapper>
  );
};

export default BuyBottlePageMobile;
