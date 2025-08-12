// TabletPage/sections/UnderwaterSection/UnderwaterSection.styles.ts
import styled from 'styled-components';
import { media } from '../../../../core/theme/theme';
const Image = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_pills_lightback_bkg_web.webp';
// import drown from "@assets/images/drown.png";
import  drown from '@assets/pills_lightback_girl.webp'
import  lightback from '@assets/light back.png'

const underwaterImage29Url = Image;
const decorativeImage26UnderwaterUrl = drown;

export const UnderwaterSectionContainer = styled.section`
  position: relative;
  width: 100%;
  height: 840px;
  background-color: ${({ theme }) => theme.colors.black};
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: flex-end;
flex-direction: row-reverse;
 

  @media (max-width: 768px) {
        height: 90vh;

    padding: 40px 15px;
    justify-content: flex-start;
    flex-direction: column;
    text-align: left;
  }
`;

export const BackgroundImage29 = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: linear-gradient(0deg, rgba(63, 255, 248, 0.4), rgba(63, 255, 248, 0.4)), url(${underwaterImage29Url});
  background-blend-mode: color, normal;
  background-size: cover;
  background-position: center;
  z-index: 1;

  @media (max-width: 798px) {
    opacity: 0.7;
      background-image:  url(${lightback});
       background-position: top;
        background-size: cover;
       
       
  }
`;

export const DecorativeImage26 = styled.div`
  width: 700px;
  height: 700px;
  transform-origin: center;
  background-image: url(${decorativeImage26UnderwaterUrl});
  background-size: contain;
  background-repeat: no-repeat;
  opacity: 1;
  z-index: 1000;
  margin-top: 250px;


  @media (max-width: 768px) {
      display: none;

width: 600px;
        height: 700px;
        position: absolute;
        background-size: cover;
        bottom: 0;
        right: -150px;
                z-index: 1;
  }
`;

export const TextContent = styled.div`
  position: relative;
  z-index: 2;
  width: 555px;
  margin-right: 10%;
  padding-top: 100px;
  color: ${({ theme }) => theme.colors.white};

  ${media.tablet} {
    width: 80%;
    max-width: 500px;
    margin-right: 0;
    padding: 0;
  }

  @media (max-width: 768px) {
    width: 100%;
    max-width: none;
    margin-right: 0;
        display: none;

    padding: 20px 0;
    text-align: left; // 👈 Ensure left-alignment on mobile
  }
`;

export const Title = styled.h2`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.fontWeightLight};
  font-size: ${({ theme }) => theme.typography.h3Size};
  line-height: 1.2;
  margin-bottom: 20px;

  ${media.tablet} {
    font-size: 40px;
  }

  @media (max-width: 768px) {
    font-size: 28px;
        display: none;

    margin-bottom: 15px;
    text-align: left; // 👈 Left-align on mobile
  }
`;

export const Subtitle = styled.p`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.fontWeightLight};
  font-size: ${({ theme }) => theme.typography.h4Size};
  line-height: 1.3;

  ${media.tablet} {
    font-size: 24px;
  }

  @media (max-width: 768px) {
    font-size: 18px;
    line-height: 1.4;
    text-align: left; // 👈 Left-align on mobile
  }
`;
