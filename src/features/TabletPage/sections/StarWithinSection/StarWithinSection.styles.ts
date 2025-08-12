// mainIngredientsSection.styled.tsx
// نسخهٔ نهایی—دسکتاپ بدون تغییر؛ موبایل 100٪ ریسپانسیو و بهینه

import styled from 'styled-components';
import { media } from '../../../../core/theme/theme';

const homepage_sec1 = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_pills_lightback_bkg_web.webp';
import tabletShopCUrl from '@assets/pills_cometogether_hand.png';

const sectionBgImageUrl = homepage_sec1;

/* ───────────────────────────────── SECTION ───────────────────────────────── */

export const SectionContainer = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;
  background-color: #010101;
  overflow: hidden;

  align-items: center; /* Center content vertically */
  justify-content: flex-start;
  padding: 80px 20px;

  flex-direction: row;
  display: flex;

  ${media.tablet} {
    height: auto;
    min-height: 1200px;
    padding: 60px 20px;
  }

  /* For screen widths 780px and below: */
  @media (max-width: 780px) {
    flex-direction: column; /* stack vertically */
    align-items: flex-start; /* left align all content */
    padding-left: 5%;  /* left padding only */
    padding-right: 0;  /* no right padding */
    padding-top: 40px;
    padding-bottom: 5%;
    max-height: 90vh;
    height: auto;
  }
`;

/* ─────────────────────────────── BACKGROUND ─────────────────────────────── */

export const BackgroundImage = styled.div`
  position: absolute;
  inset: 0;
  background-image: url(${sectionBgImageUrl});
  background-size: cover;
  background-position: center;
  z-index: 0;
`;

/* ─────────────────────────────── TITLES ─────────────────────────────── */

export const TopTitle = styled.h2`
  position: relative;
  z-index: 1;

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightLight};
  font-size: ${({ theme }) => theme.typography.h2Size};
  line-height: 130%;
  color: ${({ theme }) => theme.colors.white};

  ${media.tablet} {
    font-size: 40px;
    max-width: 90%;
    margin-bottom: 50px;
  }

  @media (max-width: 780px) {
    font-size: 32px;
    padding-left: 0;
    padding-right: 0;
    padding-left: 5%;
    text-align: left; /* left align text */
    max-width: 100%;
  }
`;

/* ──────────────────────────── TEXT BLOCK WRAPPER ─────────────────────────── */

export const TextBlocksWrapper = styled.div`
  position: relative;
  z-index: 1;
  padding-left: 100px;
  padding-top: 50px;
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin: 0 auto 60px auto; /* Center wrapper */
  flex-direction: column;

  ${media.tablet} {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 30px;
    justify-content: center;
    margin-bottom: 40px;
  }

  @media (max-width: 780px) {
    padding-left: 5%;
    padding-right: 0;
    align-items: flex-start;
    text-align: left;
    gap: 25px;
  }
`;

/* ──────────────────────────── LEFT TEXT BLOCK ─────────────────────────── */

export const LeftTextBlock = styled.div`
  flex-basis: 45%;
  max-width: 440px;

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightMedium};
  font-size: 17px;
  line-height: 120%;
  color: ${({ theme }) => theme.colors.white};

  ${media.tablet} {
    flex-basis: auto;
    max-width: 500px;
    text-align: center;
  }

  @media (max-width: 780px) {
    font-size: 18px;
    max-width: 100%;
    text-align: left;
  }
`;

/* ──────────────────────────── RIGHT TEXT BLOCK ─────────────────────────── */

export const RightTextBlock = styled.div`
  width: 45%;
  max-width: 440px;
  color: ${({ theme }) => theme.colors.white};
  z-index: 1;
  font-size: 16px;

  h3 {
    font-family: ${({ theme }) => theme.typography.fontFamily};
    font-weight: ${({ theme }) => theme.typography.fontWeightMedium};
    font-size: 15px;
    line-height: 120%;
    color: ${({ theme }) => theme.colors.white};
    margin-bottom: 1rem;
  }

  p {
    font-family: ${({ theme }) => theme.typography.fontFamily};
    font-weight: ${({ theme }) => theme.typography.fontWeightMedium};
    font-size: 20px;
    line-height: 120%;
    color: ${({ theme }) => theme.colors.white};
  }

  ${media.tablet} {
    /* ✨ FIX: Change positioning to be part of the normal flow */
    position: relative;
    top: auto;
    right: auto;
    width: 100%;
    max-width: 500px;
    text-align: center;
    margin-top: 40px;

    h3, p {
      text-align: center;
    }
  }

  @media (max-width: 780px) {
    margin-top: 30px;
    width: 100%;
    max-width: 100%;
    text-align: left;

    h3 {
      font-size: 26px;
    }
    p {
      font-size: 18px;
    }
  }
`;

/* ─────────────────────────────── IMAGE ─────────────────────────────── */

export const RotatedTabletImage = styled.div`
  position: relative;
  z-index: 1;
  width: 900.33px;
  height: 100vh;
  background-image: url(${tabletShopCUrl});
  background-size: contain;
  top: 100px;
  background-repeat: no-repeat;
  transform: rotate(0deg);
  margin: 0 auto; /* Center the image container */

  ${media.tablet} {
    width: 80%;
    max-width: 500px;
    aspect-ratio: 650.33 / 817.94;
    height: auto;
    margin: 40px auto 0;
    transform: rotate(15deg);
  }

  @media (max-width: 780px) {
    width: 90%;
    max-width: 350px;
    margin: 30px 0 0 5%; /* left align with margin */
    transform: rotate(5deg);
            right: 50px;
  }
`;
