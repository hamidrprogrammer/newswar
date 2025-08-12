// src/sections/BottleShowcase/BottleShowcase.tsx
import React, { useState, useEffect, useMemo } from "react";
import {
  ShowcaseSectionContainer,
  SectionTitle,
  GalleryWrapper,
  BottleImage,
  GalleryControlsContainer,
  ArrowButton,
  DotsContainer,
} from "./BottleShowcase.styles";
import CarouselIndicator from "../../components/CarouselIndicator/CarouselIndicator";
import { SlideData } from "@/core/types";
import useScrollAnimation from "@/core/hooks/useScrollAnimation";
// تایپ برای داده‌های اسلاید
import { ProductVariationsResponse } from "@/core/types/api/shop";

// نکته: مطمئن شوید که مسیر تصاویر صحیح است. اگر در پوشه public هستند، /نام_پوشه/نام_فایل.avif'
// اگر در src/assets وارد می‌کنید: import goldBottle from '../../assets/images/Bottle_Shop_C_gold.avif';

const BottleShowcase = ({ data }: { data?: any }) => {
  const [elementRef, isVisible] = useScrollAnimation<HTMLElement>({
    triggerOnce: true,
    threshold: 0.2,
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false); // برای کنترل انیمیشن تصویر

  // START: منطق جدید برای ساختن لیست تصاویر
  // const imageSources = useMemo(() => {
  //   if (!data?.data) {
  //     return [];
  //   }

  //   const sources: { src: string; alt: string }[] = [];
  //   data.data.forEach((variation) => {
  //     // اولویت اول: بررسی productVariationFiles
  //     if (
  //       variation.productVariationFiles &&
  //       variation.productVariationFiles.length > 0
  //     ) {
  //       variation.productVariationFiles.forEach((file) => {
  //         if (file.content_hash) {
  //           sources.push({
  //             src: `https://imagedelivery.net/27K6Yc6t29u6bZ_lbtodBw/${file.content_hash}/public`,
  //             alt: variation.name as string,
  //           });
  //         }
  //       });
  //     }
  //     // اولویت دوم (Fallback): اگر قبلی تصویری نداشت، product.file را چک کن
  //     else if (variation.product?.file) {
  //       sources.push({
  //         src: variation.product.file,
  //         alt: variation.name as string,
  //       });
  //     }
  //   });
  //   return sources;
  // }, [data]);

  const totalSlides = data.length;

  // وقتی isVisible تغییر می‌کند و true می‌شود، انیمیشن را فعال کن
  useEffect(() => {
    if (isVisible) {
      setIsAnimating(true);
    }
  }, [isVisible]);

  // وقتی currentIndex تغییر می‌کند، انیمیشن را دوباره فعال کن
  useEffect(() => {
    if (isVisible) {
      // فقط اگر بخش قابل مشاهده است، انیمیشن را برای تغییر اسلاید اجرا کن
      setIsAnimating(false); // ابتدا انیمیشن را ریست کن
      const timer = setTimeout(() => setIsAnimating(true), 50); // سپس با کمی تاخیر فعال کن تا انیمیشن اجرا شود
      return () => clearTimeout(timer);
    }
  }, [currentIndex, isVisible]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  // افزودن امکان تغییر اسلاید با کشیدن (swipe) - (اختیاری، نیاز به کتابخانه یا پیاده‌سازی سفارشی دارد)
  // افزودن امکان تغییر اسلاید خودکار - (اختیاری)

  return (
    <ShowcaseSectionContainer ref={elementRef} $isVisible={isVisible}>
      <SectionTitle>Bottle. Select your color.</SectionTitle>

      <GalleryWrapper>
        {data?.map((slide, index) => (
          <>
            <BottleImage
              key={currentIndex}
              src={data[currentIndex]}
              alt={data[currentIndex]}
              $isAnimating={index === currentIndex}
              style={{ display: index === currentIndex ? "block" : "none" }}
            />
          </>
        ))}

        {data && data.length > 1 && (
          <>
            <GalleryControlsContainer>
              <ArrowButton
                direction="prev"
                onClick={handlePrev}
                aria-label="Previous image"
              >
                {"<"}
              </ArrowButton>
              <ArrowButton
                direction="next"
                onClick={handleNext}
                aria-label="Next image"
              >
                {">"}
              </ArrowButton>
            </GalleryControlsContainer>

            <DotsContainer>
              <CarouselIndicator
                count={totalSlides}
                activeIndex={0}
                onDotClick={handleDotClick}
              />
            </DotsContainer>
          </>
        )}
      </GalleryWrapper>
    </ShowcaseSectionContainer>
  );
};

export default BottleShowcase;
