// TabletPage/sections/UnderwaterSection/UnderwaterSection.styles.ts
import styled from 'styled-components';
import { media } from '../../../../core/theme/theme';

const Image = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_videos_finalversions_desktop_pills_hero_PNG_sequence_pills_hero51_web.webp';
const underwaterImage29Url = Image;
const decorativeImage26UnderwaterUrl = 'https://via.placeholder.com/1606x918/222222/FFFFFF?text=Decorative+Underwater+Effect';
import starsHeroBgUrlBackMobile from '@assets/m_pills_hero 1.png'

export const UnderwaterSectionContainer = styled.section`
  position: relative;
  width: 100%;
  height: 840px;
  background-color: ${({ theme }) => theme.colors.black};
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: flex-end;

 

  @media (max-width: 768px) {
    height: 90vh;
    min-height: auto;
    padding: 0;
    justify-content: flex-start;
    flex-direction: column;
     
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

  @media (max-width: 790px) {
    opacity:1;
       background-position: bottom;
        background-image: url(${starsHeroBgUrlBackMobile});
  }
`;

export const DecorativeImage26 = styled.div`
  position: absolute;
  width: 1606.18px;
  height: 918.2px;
  left: -1200px;
  top: 50%;
  transform: translateY(-50%) rotate(-90deg) scaleY(-1);
  transform-origin: center;
  background-image: url(${decorativeImage26UnderwaterUrl});
  background-size: cover;
  opacity: 0.2;
  z-index: 0;

  ${media.tablet} {
    left: -1400px;
    opacity: 0.15;
  }

  @media (max-width: 768px) {
    display: none;
 
  }
`;

export const TextContent = styled.div`
  position: relative;
  z-index: 2;
  width: 455px;
  margin-right: 10%;
  padding-top: 400px;
  color: ${({ theme }) => theme.colors.white};

  ${media.tablet} {
    width: 80%;
    max-width: 500px;
    margin-right: 0;
    padding: 0;
    padding-top: 0px;
    position: relative;
  }

  @media (max-width: 768px) {
    position: absolute;
    bottom: 10%;
    left: 15px;
    width: calc(100% - 30px); // maintain horizontal padding
    max-width: none;
    margin: 0;
    padding: 0;
    text-align: start;
  }
`;

export const Title = styled.h2`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.fontWeightLight};
  font-size: ${({ theme }) => theme.typography.h2Size};
  line-height: 1.2;
  margin-bottom: 20px;

  ${media.tablet} {
    font-size: 40px;
  }

  @media (max-width: 768px) {
    font-size:50px;
    margin-bottom: 15px;
    text-align: start;
  }
`;

export const Subtitle = styled.p`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.fontWeightLight};
  font-size: ${({ theme }) => theme.typography.h3Size};
  line-height: 1.3;

  ${media.tablet} {
    font-size: 24px;
  }

  @media (max-width: 768px) {
    font-size: 25px;
    line-height: 1.4;
    text-align: start;
  }
`;
