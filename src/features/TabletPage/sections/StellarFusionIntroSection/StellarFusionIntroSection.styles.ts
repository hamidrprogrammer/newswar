// TabletPage/sections/StellarFusionIntroSection/StellarFusionIntroSection.styles.ts
import styled from 'styled-components';
import { media } from '../../../../core/theme/theme';

const starBgUrl = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_pills_starexplosion_web.webp";
const tabletImageUrl = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/images/products/tablet598.avif";
import back from '@assets/single drop.png'
/* ─────────────────────────── SECTION ─────────────────────────── */
export const SectionContainer = styled.section`
  position: relative;
  width: 100%;
  height: 2225px; 
  background-color: #030508; 
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around; 
  padding: 80px 20px; 

  ${media.tablet} {
    height: auto; 
    min-height: 1000px; 
    padding: 60px 20px;
    justify-content: center; 
    gap: 40px; 
  }

  @media (max-width: 780px) {
    height: 250vh; 

    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 40px 15px;
    gap: 30px;
  }
`;

/* ───────────────────────── BACKGROUND ───────────────────────── */
export const StarBackgroundImage = styled.div`
  position: absolute;
  inset: 0; 
  background-image: url(${starBgUrl});
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  opacity: 0.9;
  z-index: 0; 

  ${media.tablet} {
    opacity: 1;
  }

  @media (max-width: 780px) {
    background-image: url(${back});

    
  }
  
`;

/* ───────────────────────── WRAPPER ───────────────────────── */
export const ContentWrapper = styled.div`
  position: relative;
  z-index: 1; 
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  max-width: 1100px;
height: 100%;
  @media (max-width: 768px) {
    gap: 20px;
    display:none;
  }

  @media (max-width: 480px) {
    align-items: flex-start;
    text-align: left;
    width: 100%;
        display:none;

  }
`;

/* ───────────────────────── TEXT BLOCK (generic) ───────────────────────── */
export const TextBlock = styled.p`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightMedium};
  font-size: 20px;
  line-height: 1.2; 
  color: ${({ theme }) => theme.colors.white};
  max-width: 440px;

  ${media.tablet} {
    text-align: center; 
    max-width: 500px; 
  }

  @media (max-width: 480px) {
    font-size: 16px;
    line-height: 1.4;
    text-align: left;
    width: 100%;
  }
`;

/* ───────────────────────── TOP TEXT BLOCKS ───────────────────────── */
export const TopTextBlocksContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 50px;

  ${media.tablet} {
    flex-direction: column;
    align-items: center;
    margin-bottom: 30px;
    gap: 20px;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 15px;
    margin-bottom: 20px;
  }
`;

export const LeftTextBlock = styled(TextBlock)`
  text-align: left;

  ${media.tablet} {
    order: 1;
    text-align: center;
  }

  @media (max-width: 480px) {
    text-align: left;
  }
`;

export const RightTextBlock = styled(TextBlock)`
  text-align: right;
  padding-top: 250px;

  ${media.tablet} {
    order: 2;
    text-align: center;
    padding-top: 0;
  }

  @media (max-width: 480px) {
    text-align: left;
    padding-top: 0;
  }
`;

/* ───────────────────────── CENTER IMAGE ───────────────────────── */
export const CentralTabletImage = styled.div`
  width: 230px;
  height: 589px;
  background: url(${tabletImageUrl}) center/contain no-repeat;
  margin: 40px 0;

  ${media.tablet} {
    width: 180px;
    height: calc(180px * (589 / 230));
    margin: 30px 0;
  }

  @media (max-width: 480px) {
    width: 120px;
    height: calc(120px * (589 / 230));
    margin: 20px 0;
    align-self: flex-start;
  }
`;

/* ───────────────────────── FINAL QUESTION ───────────────────────── */
export const FinalQuestionText = styled.h2`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightLight};
  font-size: ${({ theme }) => theme.typography.h2Size}; 
  line-height: 1.3; 
  color: ${({ theme }) => theme.colors.white};
  text-align: center;
  max-width: 868px;
  margin-top: 50px;

  ${media.tablet} {
    font-size: 40px;
    max-width: 90%;
    margin-top: 30px;
  }

  @media (max-width: 480px) {
    font-size: 24px;
    line-height: 1.4;
    text-align: left;
    max-width: 100%;
    margin-top: 20px;
  }
`;
