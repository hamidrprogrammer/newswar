import styled from 'styled-components';
import { media } from '../../../../core/theme/theme';

const Image = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_pills_shine_bkg_web.webp';

// Background image url
const sectionBgImage47Url = Image;

export const SectionContainer = styled.section`
  position: relative;
  width: 100%;
  height: 800px; /* fixed desktop height */
  background-color: #002250;
  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: flex-start;

  ${media.tablet} {
    height: auto;
    min-height: 700px;
    padding: 80px 20px;
    justify-content: center;
    flex-direction: column; /* image above text */
  }

  @media (max-width: 768px) {
    height: auto;
    min-height: 600px;
    padding: 60px 15px;

    /* Mobile: vertical stack, left aligned */
    flex-direction: column;
    justify-content: flex-start;  /* align top */
    align-items: flex-start;      /* align left */
    text-align: left;             /* text left aligned */
  }
`;

export const BackgroundImage47 = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url(${sectionBgImage47Url});
  background-size: cover;
  background-position: center;
  z-index: 0;
  opacity: 0.8;
`;

export const TextContent = styled.div`
  position: relative;
  z-index: 2;
  max-width: 917px;
  padding-left: clamp(30px, 10vw, 148px);
  color: ${({ theme }) => theme.colors.white};

  ${media.tablet} {
    max-width: 90%;
    padding-left: 0;
    text-align: center;
    margin-top: 40px;
    order: 2; /* below image */
  }

  @media (max-width: 768px) {
    max-width: 100%;
    padding-left: 5%; /* left padding on mobile */
    padding-right: 5%; /* optional */
    text-align: left;  /* left align text */
    margin-top: 30px;
    order: 2;
  }
`;

export const MainTitle = styled.h2`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightLight};
  font-size: ${({ theme }) => theme.typography.h1Size}; /* 50px desktop */
  line-height: 120%;
  margin-bottom: 30px;

  ${media.tablet} {
    font-size: 40px;
  }

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

export const Subtitle = styled.h3`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightMedium};
  font-size: ${({ theme }) => theme.typography.h3Size}; /* 30px desktop */
  line-height: 120%;
  max-width: 485px;

  ${media.tablet} {
    font-size: 26px;
    max-width: 100%;
  }

  @media (max-width: 768px) {
    font-size: 22px;
    max-width: 100%;
    margin: 0;
  }
`;

export const OverlayImage46Container = styled.div`
  position: absolute;
  top: 50px;
  right: 0px;
  width: 609px;
  height: 763px;
  z-index: 1;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  ${media.tablet} {
    position: relative; /* change from absolute */
    width: 80%;
    max-width: 450px;
    height: auto;
    aspect-ratio: 609 / 763;
    left: auto;
    top: auto;
    margin: 0 auto 30px auto;
    order: 1; /* above text */
  }

  @media (max-width: 768px) {
    width: 90%;
    max-width: 350px;
    margin: 0 0 25px 5%; /* left align with margin */
  }
`;
