// src/sections/WhatsInBox/whatsInBoxData.ts
import { SlideData } from '@/core/types';
; // تایپ از فایل تایپ‌های مشترک
const Included_Shop = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_mobile_m_store_bottle_Included_bottle_mobile.webp";
const Included_Shop2 = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_mobile_m_store_bottle_Included_charging_mobile.webp";
const Included_Shop3 = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_mobile_m_store_bottle_Included_usermanual_mobile.webp";

export const whatsInBoxSlides: SlideData[] = [
  {
    id: 'item1',
    src: Included_Shop, // تصویر نمونه برای آیتم اول
    alt: 'LumiVitae Hydrogen Water Bottle',
    title: 'LumiVitae Hydrogen Water Bottle', // از CSS: LumiVitae Hydrogen Water Bottle -> top: 3530px
  },
  {
    id: 'item2',
    src: Included_Shop2, // تصویر نمونه برای آیتم دوم
    alt: 'Charging Cable & Adapter',
    title: 'Charging Cable & Adapter',
  },
  {
    id: 'item3',
    src: Included_Shop3, // تصویر نمونه برای آیتم سوم
    alt: 'Cleaning Brush',
    title: 'Cleaning Brush',
  }
 
  // سایر آیتم‌های موجود در جعبه
];
