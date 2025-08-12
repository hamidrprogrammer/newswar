import styled from 'styled-components';
import { media } from '../../../../core/theme/theme';
import SmartImage from '@/lib/shared/components/Besic/SmartImage/SmartImage';
const bottle_chromatherapy = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_videos_finalversions_desktop_bottle_chromo_background_web.webm";

// Assumed image path: public/images/bottle_chromatherapy.jpg
const sectionBackgroundImage =bottle_chromatherapy;

export const SectionWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 900px; // As per Figma
  background-color: ${({ theme }) => theme.colors.black}; // Fallback: #EEEEEE

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center; // Center text block vertically and horizontally
  text-align: center;
  color: ${({ theme }) => theme.colors.white};
  overflow: hidden;

  ${media.tabletDown} {
    height: auto;
           min-height: 100vh;
    justify-content: center; 
  }
`;
export const VideoWrapper = styled.video.attrs(props => ({
  src: bottle_chromatherapy,
  autoPlay: true,
  loop: false,
  muted: true,
  playsInline: true,
}))`
position: absolute;
  top: 0;
  left: 0;
width: 100%;
height: 100%; /* or 100% if inside another full-height container */
overflow: hidden;
  z-index: 1;
  object-fit: cover;  /* 🔥 This makes it fill the screen */

  opacity: 1;
`;
export const TextContainer = styled.div`
  max-width: 500px; // Based on subtitle width 449px
  z-index: 1; // Ensure text is above any potential pseudo-elements on wrapper
`;

export const Title = styled.h2`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightBold}; // 700
  font-size: ${({ theme }) => theme.typography.h2Size}; // 50px
  line-height: 1.2; // or 60px
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: ${({ theme }) => theme.spacing.md};

  @media (max-width: 768px) {
    font-size: 40px;
  }
`;

export const Subtitle = styled.p`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightRegular}; // 400
  font-size: ${({ theme }) => theme.typography.h3Size}; // 30px
  line-height: 1.2; // or 36px
  color: ${({ theme }) => theme.colors.white};
  margin: 0;

  @media (max-width: 768px) {
    font-size: 22px;
  }
`;
