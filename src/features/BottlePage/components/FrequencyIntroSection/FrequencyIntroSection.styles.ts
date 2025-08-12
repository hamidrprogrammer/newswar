import styled from 'styled-components';
import { media, Theme } from '../../../../core/theme/theme';

import b from "@assets/images/bottle/attachment.png";
import frequencies from "@assets/images/bottle/frequenciestrans.webp";
const battel = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_videos_bottle_frequencies_bkg_web.webm';
export const SectionWrapperMain = styled.div`
  position: relative;
  width: 100%;
  height: 800px;
  background-color: #000309;
  background-size: cover;
  background-position: center center;
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  align-items: center;
  overflow: hidden;

  ${media.tabletDown} {
    height: auto;
    min-height: 700px;
  }
`;
export const SectionWrapperMainVideo = styled.video.attrs(props => ({
  src:battel,
  autoPlay: true,
  loop: true,
  muted: true,
  playsInline: true,
}))`
  position: absolute;
  width: 100%;
  object-fit: cover;
    height: 100vh;
  background-color: #000309;
  background-image: url(${b});
  background-size: cover;
  background-position: center center;
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  align-items: center;
  overflow: hidden;

  ${media.tabletDown} {
    height: auto;
    object-fit: cover;
    height: 100vh;
  }
`;

export const SectionWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 800px;
  background-image: url(${frequencies});
  background-size: cover;
  background-position: center center;
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  align-items: center;
  overflow: hidden;

  ${media.tabletDown} {
    height: auto;
    min-height: 700px;
         background-image: none;

  }
`;

export const ContentContainer = styled.div`
  max-width: ${({ theme }) => theme.maxWidth};
  width: 100%;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};
  display: flex;

  ${media.tabletDown} {
    padding: 0 ${({ theme }) => theme.spacing.md};
    justify-content: flex-start; // Align content left on mobile
  }
`;

export const TextAndButtonCluster = styled.div`
  ${media.tabletDown} {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start; // Align items left
    text-align: left;        // Align text left
  }
`;

export const TextBlock = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  max-width: 391px;

  ${media.tabletDown} {
    max-width: 100%;
  }
`;

export const Title = styled.h2`
  font-weight: ${({ theme }) => theme.typography.fontWeightRegular};
  font-size: ${({ theme }) => theme.typography.h2Size};
  line-height: 1.2;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 768px) {
    font-size: 40px;
  }
`;

export const Subtitle = styled.h3`
  font-weight: ${({ theme }) => theme.typography.fontWeightRegular};
  font-size: ${({ theme }) => theme.typography.h3Size};
  line-height: 1.2;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

export const Paragraph = styled.p`
  font-weight: ${({ theme }) => theme.typography.fontWeightRegular};
  font-size: ${({ theme }) => theme.typography.h4Size};
  line-height: 1.4;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

export const InstructionText = styled.p`
  font-weight: ${({ theme }) => theme.typography.fontWeightRegular};
  font-size: ${({ theme }) => theme.typography.h4Size};
  line-height: 1.2;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md}; // Space between buttons

  ${media.tabletDown} {
    flex-direction: row;         // Remain in row on mobile
    align-items: flex-start;     // Align left
    justify-content: flex-start; // Align left
    flex-wrap: wrap;             // Wrap if needed for small screens
    width: 100%;
  }
`;

export const StyledButton = styled.button<{ width?: string }>`
  padding: 9px 20px;
  height: 42px;
  width: ${({ width }) => width || 'auto'};
  min-width: 97px;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightRegular};
  font-size: 18px;
  line-height: 23px;
  color: ${({ theme }) => theme.colors.primaryDark};
  background: ${({ theme }) => theme.colors.white};
  border: 2px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;

  &:hover {
    opacity: 0.9;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  ${media.tabletDown} {
    width: auto;        // Keep button natural width on mobile
    max-width: none;    // Remove max limit to avoid shrinking
    text-align: center; // Button text centered
  }
`;

// New styled image visible ONLY on mobile, below buttons
export const MobileImage = styled.img`
  display: none;
  width: 100%;
  height:500px;
  margin-top: ${({ theme }) => theme.spacing.lg};

  ${media.tabletDown} {
    display: block;
    margin-left: 0;
    object-fit: cover;
    width: 100%;
    height: 400px;
    object-position: right;

  }
`;
