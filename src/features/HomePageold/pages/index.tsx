/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { Suspense, useState, useEffect } from 'react';
import styled from 'styled-components';
import Navbar from '@/lib/shared/layouts/NavbarWeb/Navbar';
import Footer from '@/lib/shared/layouts/FooterWeb/FooterWeb';
import { useIsMobile } from '@/core/hooks/useIsMobile';
import NavbarMobile from '@/lib/shared/layouts/NavMobileMain/Navbar';
// import Quote from '@/assets/images/home/Quote.svg'; // به جای import مستقیم، از آدرس URL استفاده می‌کنیم
import MobileFooter from '@/lib/shared/layouts/MobileFooter/MobileFooter';

// Import hooks to fetch data
import { ProductVariation } from '@/core/types/api/shop';
import { SocialMediaItem, ConfigData } from '@/core/types/api/settings';
import { useGetProductVariationsQuery } from '@/features/shop/hooks/useProductQueries';
import { useGetConfigDataQuery, useGetSocialMediaSettingsQuery } from '@/features/settings/hooks/useSettingsQueries';
import ScrollToTopButton from '@/lib/shared/components/ScrollToTopButton';
import SmartImage from '@/lib/shared/components/Besic/SmartImage/SmartImage'; // Import SmartImage
import { useCountry } from '@/core/hooks/useCountry';
import IntroSection from '../components/IntroSection/IntroSection'; // بدون lazy
import LottieJSON from '../../../lib/shared/components/Lottie'
// Lazy load original page components
const HeroSection = React.lazy(() => import('../components/HeroSection'));
const BottleShowcase = React.lazy(() => import('../components/BottleShowcase/BottleShowcase'));
const PowerStarsSection = React.lazy(() => import('../components/PowerStarsSection/PowerStarsSection'));
const FeatureCardsSection = React.lazy(() => import('../components/FeatureCardsSection/FeatureCardsSection'));
const ProductsSection = React.lazy(() => import('../components/ProductsSection/ProductsSection'));
const LongevityBanner = React.lazy(() => import('../components/LongevityBanner/LongevityBanner'));

// URL برای تصویر Quote (به جای import مستقیم)
const QuoteImageUrl = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_videos_finalversions_desktop_homepage_testemonial_web.webm';

const PageContainer = styled.div`
  width: 100%;
  overflow-x: hidden;
`;

const PageLoaderWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-size: 1.5rem;
  color: #333;
`;

// Styled components for displaying the new data
const FetchedDataContainer = styled.section`
  padding: 4rem 2rem;
  background-color: #f4f7f9;
`;

const Section = styled.div`
  margin-bottom: 3rem;
  padding: 2rem;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  color: #072C3D;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid #33BFBC;
  padding-bottom: 0.5rem;
`;

const ProductGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
`;

const ProductCard = styled.div`
  border: 1px solid #e0e5eb;
  border-radius: 8px;
  padding: 1.5rem;
  background: #fff;
`;

const ProductTitle = styled.h3`
  font-size: 1.25rem;
  color: #1C1F23;
`;

const ProductPrice = styled.p`
    font-size: 1rem;
    color: #60C9DA;
    font-weight: bold;
`;

const ErrorMessage = styled.p`
  color: #D32F2F;
`;

const LoadingSpinner = styled.div`
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin: 20px auto;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const SocialLinksList = styled.ul`
    list-style: none;
    padding: 0;
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
`;

const SocialLink = styled.a`
    text-decoration: none;
    color: #33BFBC;
    &:hover {
        text-decoration: underline;
    }
`;

const ConfigDataWrapper = styled.div`
    background: #e9f5f5;
    padding: 1.5rem;
    border-radius: 8px;
    line-height: 1.6;
`;

// Helper component to display Product Variations
const ProductVariationsDisplay: React.FC<{ productId: string; countryId: string }> = ({ productId, countryId }) => {
    const { data, isLoading, isError, error } = useGetProductVariationsQuery(productId, { countryId });

    if (isLoading) return <LoadingSpinner />;
    if (isError) return <ErrorMessage>Error fetching product {productId}: {error?.message}</ErrorMessage>;

    return data?.data ? (
        <ProductGrid>
            {data?.data.map((variation: ProductVariation) => (
                <ProductCard key={variation.id}>
                    <ProductTitle>{variation.name}</ProductTitle>
                    <p>{variation.preview_text}</p>
                    <ProductPrice>{variation?.sale_price?.gross_value_string}</ProductPrice>
                </ProductCard>
            ))}
        </ProductGrid>
    ) : null;
};

// Helper component to display Social Media Settings

 
// Helper component to display Config Data

 

const PageLoader: React.FC = () => (
  <PageLoaderWrapper>
    Loading...
  </PageLoaderWrapper>
);

const HomeOldPage: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
                   useCountry(); 

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const isMobile = useIsMobile();
  
  // --- Endpoint URLs Placeholder ---
  const endpoints = {
      product1: "https://api.lumivitaeglobal.com/api/shop/product-variations/product/1?countryId=56",
      product10: "https://api.lumivitaeglobal.com/api/shop/product-variations/product/10?countryId=56",
      product12: "https://api.lumivitaeglobal.com/api/shop/product-variations/product/12?countryId=56",
      socialMedia: "https://api.lumivitaeglobal.com/api/settings/social-media",
      configData: "https://api.lumivitaeglobal.com/api/configs/data?countryId=56"
  };

  return (
    <PageContainer>
      {isMobile ? (
        <NavbarMobile />
      ) : (
        <Navbar variant='transparent'/>
      )}
      
      <Suspense fallback={<LottieJSON />}>
        <HeroSection />
        <IntroSection />
        
        {/* Integrated Data Display Section */}
        {/* این بخش ها را می توان در صورت نیاز به صورت lazy loaded نیز استفاده کرد، اما در حال حاضر به عنوان بخشی از HomeOldPage در نظر گرفته شده‌اند */}
        {/* <FetchedDataContainer>
          <Section>
            <SectionTitle>Product Variations (ID: 1)</SectionTitle>
            <ProductVariationsDisplay productId="1" countryId="56" />
          </Section>
          <Section>
            <SectionTitle>Product Variations (ID: 10)</SectionTitle>
            <ProductVariationsDisplay productId="10" countryId="56" />
          </Section>
          <Section>
            <SectionTitle>Product Variations (ID: 12)</SectionTitle>
            <ProductVariationsDisplay productId="12" countryId="56" />
          </Section>
          <Section>
            <SectionTitle>Social Media Links</SectionTitle>
            <SocialMediaDisplay />
          </Section>
          <Section>
            <SectionTitle>Config Data</SectionTitle>
            <ConfigDataDisplay countryId="56" />
          </Section>
        </FetchedDataContainer> */}
        
        <BottleShowcase />
        <PowerStarsSection />
        {/* <FeatureCardsSection /> */}
        <div style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden" }}>
      <video
        src={QuoteImageUrl}
        autoPlay
        loop
        muted
        playsInline
        style={{
          width: "100%",
          height: "100vh",
          objectFit: "cover",
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          color: "white",
          alignSelf:"flex-end",
          top: "20%",
          padding: "0 20px",
          display: 'flex',
    justifyContent: 'end',
    paddingRight:100
        }}
      >
        <h3 style={{ fontSize: "1.7rem", lineHeight: "2rem" ,}}>
          “This isn’t just hydration or <br/> supplementation. It's transformation.
          <br />
          Water becomes wellness.
          <br />
          Light becomes longevity.
          <br />
          Every drop, every dose restores what<br/> the world has dimmed.
          <br />
          Your cells remember.
          <br />
          Your vitality is waiting. It's time to <br/> shine again. It's time to become light.”
          <br/>
           <br/>
            <br/>
          Taryn Lee
          <br/>
          CEO & Founder, LumiVitae
        </h3>
      </div>
      
    </div>
        <LongevityBanner buttonLink='./bottle'/>
        <Footer />
      </Suspense>

   
      <ScrollToTopButton />
    </PageContainer>
  );
};

export default HomeOldPage;