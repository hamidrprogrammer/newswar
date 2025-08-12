// BottlePage/page/BottlePage.tsx
import React, { useEffect, useRef, lazy, Suspense } from 'react';
import styled from 'styled-components';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles

// Import all the section components as lazy-loaded components
const MolecularHydrogenSection = lazy(() => import('../components/MolecularHydrogenSection/MolecularHydrogenSection'));
const BenefitsSection = lazy(() => import('../components/BenefitsSection/BenefitsSection'));
const PlanetEarthSection = lazy(() => import('../components/PlanetEarthSection/PlanetEarthSection'));
const FeatureHighlightsSection = lazy(() => import('../components/FeatureHighlightsSection/FeatureHighlightsSection'));
const InPageNav = lazy(() => import('../components/InPageNav/InPageNav'));
const FrequencyIntroSection = lazy(() => import('../components/FrequencyIntroSection/FrequencyIntroSection'));
const FrequencyDetailSection = lazy(() => import('../components/FrequencyDetailSection/FrequencyDetailSection'));
const ChromotherapyIntroSection = lazy(() => import('../components/ChromotherapyIntroSection/ChromotherapyIntroSection'));
const ChromoColoursSection = lazy(() => import('../components/ChromoColoursSection/ChromoColoursSection'));
const PioneeringTechSection = lazy(() => import('../components/PioneeringTechSection/PioneeringTechSection'));
const MagneticFieldInfoSection = lazy(() => import('../components/MagneticFieldInfoSection/MagneticFieldInfoSection'));
// const ProductPurchaseCtaSection = lazy(() => import('../components/ProductPurchaseCtaSection/ProductPurchaseCtaSection'));
const ScrollToTopButton = lazy(() => import('@/lib/shared/components/ScrollToTopButton'));
const defaultSlidesTwo = [
  {
    image: 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_bottle_technology_electrodes_web.webp',
    text: "Premium Electrodes – Crafted for efficiency, ensuring the highest hydrogen infusion."
  },
  {
    image: 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_bottle_technology_membrane_web.webp',
    text: "Advanced PEM Membrane – Separates gases for pure, therapeutic hydrogen, free from unwanted byproducts."
  },
  {
    image: 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_bottle_technology_voltage_web.webp',
    text: "Low-Voltage Operation – Maximizes energy efficiency while maintaining optimal performance."
  },
  
];
const defaultSlides= [
  {
    image: 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_mobile_m_bottle_why_antioxidants_web.webp',
    text: "Reduces oxidative stress – the root cause of aging, fatigue, and chronic disease."
  },
  {
    image: 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_mobile_m_bottle_why_antioxidants_web.webp',
    text: "Boosts natural antioxidants like glutathione, the body’s master detoxifier."
  },
  {
    image: 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_mobile_m_bottle_why_energy_web.webp',
    text: "Enhances energy production at a cellular level by optimizing mitochondrial function."
  },
  {
    image: 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_mobile_m_bottle_why_inflammation_web.webp',
    text: "Supports healthy inflammation response, helping the body recover faster."
  },
];
import { theme } from '../../../core/theme/theme'; // To access theme colors if needed for props

import NavbarMobile from '@/lib/shared/layouts/NavMobileMain/Navbar';
import { useIsMobile } from '@/core/hooks/useIsMobile';
import Navbar from '@/lib/shared/layouts/NavbarWeb/Navbar';
import { SliderHandle } from '../components/Slider';
import { VisualProps as FrequencyVisualProps } from '../components/FrequencyDetailSection/FrequencyDetailSection'; // Import type
import { ProductPurchaseCtaSection } from '../components/ProductPurchaseCtaSection/ProductPurchaseCtaSection';
import Footer from '@/lib/shared/layouts/FooterWeb/FooterWeb';
import MobileFooter from '@/lib/shared/layouts/MobileFooter/MobileFooter';
import { LoadingIndicator } from '@/core/loading/LoadingIndicator';
import { useCountry } from '@/core/hooks/useCountry';
import HeroSection from '../components/HeroSection/HeroSection';
const frequencies_energy = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_bottle_frequencies_energy_bkg_web.webp"
const frequencies_lumivitae = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_bottle_frequencies_lv_bkg_web.webp"
const frequencies_recovery = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_bottle_frequencies_recovery_bkg_web.webp";
import frequencies_lumivitae_one from "@assets/bottle_frequencies_lv_lid.png"
import frequencies_recovery_one from "@assets/bottle_frequencies_recovery_lid.png"
import LottieJSON from '@/lib/shared/components/Lottie';

const frequencies_lumivitae_Two = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_videos_finalversions_desktop_bottle_frequencies_lv_lid_web.webm"
const frequencies_recovery_Two = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_videos_finalversions_desktop_bottle_frequencies_recovery_lid_mobile.webm"
const frequencies_energy_one = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_bottle_frequencies_lv_lid_web.webp"
const frequencies_energy_Two = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_videos_finalversions_desktop_bottle_frequencies_energy_lid_web.webm"

const PageWrapper = styled.main`
 
`;

// Data for the FrequencyDetailSection instances
const lumivitaeVisuals: FrequencyVisualProps = {
  type: 'sun_lid',
  mainVisualUrl: '/images/bottle_lid_sun.avif',
};

const recoveryVisuals: FrequencyVisualProps = {
  type: 'animated_lid',
  lidImageUrl: '/images/top_view_lid.avif',
  haloImageUrl: '/images/halo_effect.avif',
  animationAssetUrl: '/images/anim_blue.avif',
};

const energyVisuals: FrequencyVisualProps = {
  type: 'animated_lid',
  lidImageUrl: '/images/top_view_lid.avif',
  haloImageUrl: '/images/halo_effect.avif',
  animationAssetUrl: '/images/anim_pink.avif',
};

const BottlePage: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, 
      once: true,     
      offset: 50,     
      delay: 100,     
      easing: 'ease-in-out', 
    });
  }, []);

  const isMobile = useIsMobile();
  const whySliderRef = useRef<SliderHandle>(null);
    const whySliderRefTwo = useRef<SliderHandle>(null);
     useCountry(); 


  // Preload critical background image for HeroSection to improve LCP
  // You might need to adjust the path based on your build system's output
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/images/bottle/bottle-hand-gold-bottle-1.avif'; // Direct URL for critical image
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <PageWrapper>
      <Suspense >
        {isMobile ? <NavbarMobile /> : <Navbar variant='transparent'/>}
      </Suspense>
      
      <Suspense fallback={<LottieJSON />}>
        <HeroSection />
      </Suspense>

      <Suspense >
        <MolecularHydrogenSection />
      </Suspense>

      <Suspense >
        <PioneeringTechSection sliderRef={whySliderRef} slider={defaultSlides}/> 
      </Suspense>

      <Suspense >
        <PlanetEarthSection />
      </Suspense>

      <Suspense >
        <FeatureHighlightsSection />
      </Suspense>

      <Suspense >
        <InPageNav />
      </Suspense>

      <Suspense >
        <FrequencyIntroSection />
      </Suspense>

      {/* Lumivitae Frequency Detail */}
      <Suspense >
        <FrequencyDetailSection
          id="lumivitae-frequency-detail-section"
          backgroundImageUrl={frequencies_lumivitae}
          category="Lumivitae Frequency"
          imageOne={frequencies_lumivitae_one}
          ImageTwo={frequencies_lumivitae_Two}
          categoryColor={theme.colors.white}
          headline="Sunlight, captured. Energy, unleashed."
          description={
            <>
              LumiVitæ bridges the power of nature with the precision of technology. 
              A calibrated frequency field, emitted from the bottle’s lid, mimics the 
              revitalizing effects of sunlight on water—restoring its structure, 
              amplifying its vitality, and elevating hydration to an entirely new dimension. 
              Water, as it was meant to be. <br />Pure. Energized. Alive.
            </>
          }
          visuals={lumivitaeVisuals}
          textSide="left"
          descriptionFontWeight={700}
        />
      </Suspense>

      {/* Recovery Frequency Detail */} 
      <Suspense >
        <FrequencyDetailSection
          id="recovery-frequency-detail-section"
          backgroundImageUrl={frequencies_recovery}
          category="Recovery"
           imageOne={frequencies_recovery_one}
          ImageTwo={frequencies_recovery_Two}
          categoryColor={theme.colors.accentBlue}
          headline="Restore balance. Reduce oxidative stress. Reclaim your energy."
          description="Infused with a frequency that supports YIN energy restoration, LumiVitæ helps bring the body back into equilibrium—reducing oxidative stress and enhancing cellular renewal."
          visuals={recoveryVisuals}
          textSide="left"
        />
      </Suspense>
    
      {/* Energy Frequency Detail */}
      <Suspense >
        <FrequencyDetailSection
          id="energy-frequency-detail-section"
          backgroundImageUrl={frequencies_energy}
          category="Energy"
            imageOne={frequencies_recovery_one}
          ImageTwo={frequencies_energy_Two}
          categoryColor={theme.colors.accentPink}
          headline="Power up. Ignite vitality. Elevate performance."
          description="Designed to stimulate cellular oxidation and amplify Yang energy, this frequency supports circulation, endurance, and sustained vitality—helping you move through life with strength and momentum."
          visuals={energyVisuals}
          textSide="left"
        />
      </Suspense>

      <Suspense>
        <ChromotherapyIntroSection />
      </Suspense>

      <Suspense >
        <ChromoColoursSection />
      </Suspense>

      <Suspense >
        {/* The sliderRef prop is optional for PioneeringTechSection based on its current usage */}
        <PioneeringTechSection sliderRef={whySliderRefTwo} slider={defaultSlidesTwo} /> 
      </Suspense>

      <Suspense>
        <MagneticFieldInfoSection />
      </Suspense>

      <Suspense >
        <ProductPurchaseCtaSection />
      </Suspense>

      <Suspense >
          <Footer />
      </Suspense>

      <Suspense > {/* ScrollToTopButton is light, null fallback is fine */}
        <ScrollToTopButton />
      </Suspense>
      
    </PageWrapper>
  );
};

export default BottlePage;