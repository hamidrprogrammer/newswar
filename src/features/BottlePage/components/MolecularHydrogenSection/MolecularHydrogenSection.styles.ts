import styled from 'styled-components';
import { media } from '../../../../core/theme/theme';

const whater = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_bottle_heroB_web.webp';

export const SectionWrapper = styled.section`
  position: relative;
  width: 100%;
  height: 800px;
  background-color: ${({ theme }) => theme.colors.greyLight};
  display: flex;
  align-items: center;
  justify-content: flex-start;
  color: ${({ theme }) => theme.colors.white};
  overflow: hidden;

  ${media.tabletDown} {
    height: auto;
    min-height: 600px;
    padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.md};
    justify-content: flex-start; // ✅ LEFT ALIGN in mobile
    align-items: flex-start;     // ✅ TOP ALIGN in mobile
    text-align: left;
  }
`;

export const BackgroundImage = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url(${whater});
  background-size: cover;
  background-position: center center;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(63, 255, 248, 0.7);
    mix-blend-mode: color;
  }
`;

export const ContentContainer = styled.div`
  position: relative;
  z-index: 2;
  max-width: ${({ theme }) => theme.maxWidth};
  width: 100%;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};
  display: flex;
  justify-content: flex-start;

  ${media.tabletDown} {
    padding: 0 ${({ theme }) => theme.spacing.md};
    justify-content: flex-start; // ✅ LEFT ALIGN in mobile
  }
`;

export const TextBlock = styled.div`
  max-width: 450px;

  ${media.tabletDown} {
    max-width: 100%;
    display: block;
    text-align: left; // ✅ LEFT ALIGN in mobile
  }
`;

export const Title = styled.h2`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightLight};
  font-size: ${({ theme }) => theme.typography.h2Size};
  line-height: ${({ theme }) => theme.typography.lineHeightHeading};
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 768px) {
    font-size: 40px;
    text-align: left; // ✅
  }
`;

export const Subtitle = styled.h3`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightLight};
  font-size: ${({ theme }) => theme.typography.h3Size};
  line-height: ${({ theme }) => theme.typography.lineHeightHeading};
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: ${({ theme }) => theme.spacing.xl};

  @media (max-width: 768px) {
    font-size: 24px;
    text-align: left; // ✅
  }
`;

export const Paragraph = styled.p`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightRegular};
  font-size: ${({ theme }) => theme.typography.h4Size};
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: 0;

  @media (max-width: 768px) {
    font-size: 16px;
    text-align: left; // ✅
  }
`;
