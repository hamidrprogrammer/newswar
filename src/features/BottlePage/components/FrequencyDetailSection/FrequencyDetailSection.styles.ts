import styled from 'styled-components';
import { media, Theme } from '../../../../core/theme/theme';

export const SectionWrapper = styled.section<{ textSide?: 'left' | 'right' }>`
  position: relative;
  width: 100%;
  height: 800px;
  background-color: ${({ theme }) => theme.colors.greyMedium};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.white};
  overflow: hidden;

  /* MOBILE ONLY */
  ${media.tabletDown} {
    height: auto;
    min-height: 700px;
    padding: ${({ theme }) => theme.spacing.xxl} 0;
    flex-direction: column-reverse; /* image on top */
    align-items: flex-start;        /* text left aligned */
    text-align: left;
  }
`;
export const Video = styled.video`
  position: absolute;
              bottom: 40%;
              right: 33%;
              width: 150px;
              height: 150px;

  @media (max-width: 798px) {
   position: absolute;
    right: 30%;
    width: 145px;
    height: 150px;
                  bottom: 34%;

  }
`;
export const BackgroundImage = styled.div<{ imageUrl: string }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url(${({ imageUrl }) => imageUrl});
  background-size: cover;
  background-position: center;
  z-index: 0;
`;

export const ContentGrid = styled.div<{ textSide?: 'left' | 'right' }>`
  position: relative;
  z-index: 2;
  max-width: ${({ theme }) => theme.maxWidth};
  width: 100%;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xxl};

  ${({ textSide }) =>
    textSide === 'right' &&
    `
    grid-template-areas: "visual text";
    & > :first-child { grid-area: text; }
    & > :last-child { grid-area: visual; }
  `}

  /* MOBILE ONLY: stack vertically */
  ${media.tabletDown} {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xl};
    padding: 0 ${({ theme }) => theme.spacing.md};
    grid-template-areas: none !important;

    & > :first-child {
      grid-area: auto !important;
    }
    & > :last-child {
      grid-area: auto !important;
    }
  }
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start; /* Left align text on desktop */

  ${media.tabletDown} {
    align-items: flex-start; /* Left align text on mobile */
    text-align: left;
    order: 2; /* text below visual on mobile */
    width: 100%;
  }
`;

export const CategoryText = styled.h4<{ color?: string }>`
  font-weight: ${({ theme }) => theme.typography.fontWeightRegular};
  font-size: ${({ theme }) => theme.typography.h3Size};
  line-height: 1.2;
  color: ${({ color, theme }) => color || theme.colors.white};
  margin-bottom: ${({ theme }) => theme.spacing.md};

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

export const HeadlineText = styled.h2`
  font-weight: ${({ theme }) => theme.typography.fontWeightBold};
  font-size: 20px;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: ${({ theme }) => theme.spacing.md};

  @media (max-width: 768px) {
    font-size: 22px;
  }
`;

export const DescriptionText = styled.p`
  font-weight: ${({ theme }) => theme.typography.fontWeightRegular};
  font-size: ${({ theme }) => theme.typography.bodySize};
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: 0;

  @media (max-width: 768px) {
    font-size: 15px;
  }
`;

export const VisualContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;

  ${media.tabletDown} {
    order: 1; /* visual on top on mobile */
    width: 100%;
    max-width: 400px;
    margin: 0 auto; /* center image horizontally */
  }
`;
