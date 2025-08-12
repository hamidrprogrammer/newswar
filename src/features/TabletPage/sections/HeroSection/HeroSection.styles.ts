import styled from 'styled-components';
import { media } from '../../../../core/theme/theme';

const starsHeroBgUrl = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_videos_finalversions_desktop_pills_hero_PNG_sequence_pills_hero00_web.webp';
const starsHeroBgUrlMob = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_videos_finalversions_desktop_pills_hero_PNG_sequence_pills_hero00_mobile.webp';
import starsHeroBgUrlBackMobile from '@assets/m_pills_hero 1.png'

// 🔲 سکشن اصلی
export const HeroSectionContainer = styled.section`
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.black};
  background-image: url(${starsHeroBgUrl});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-inline: 24px;
  padding-top: ${({ theme }) => theme.sizes.navbarHeight};
  text-align: center;

  @media (max-width: 790px) {
    padding-inline: 16px;

       background-position: top;
        background-image: url(${starsHeroBgUrlBackMobile});


  }
`;

// 🔲 تصویر تزئینی (سمت راست بالا)
export const HeroDecorativeImage = styled.div`
  position: absolute;
  top: -50px;
  right: -800px;
  width: 1606px;
  height: 918px;
  background-image: url('https://via.placeholder.com/1606x918/555555/FFFFFF?text=Decorative+Image+26');
  background-size: cover;
  background-repeat: no-repeat;
  transform: rotate(90deg);
  transform-origin: top left;
  opacity: 0.25;
  z-index: 1;

  ${media.tablet} {
    opacity: 0.15;
    right: -1000px;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

// 🔲 محتوای اصلی داخل Hero
export const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding-left:55%;
  padding-top:15%;
  width: 100%;
  gap: 16px;
  
  @media (max-width: 790px) {
      padding-left:0%;
  align-items: center;


  }
`;
export const DivIntroducingText = styled.div`
 width:100%;
`;
// 🔲 عنوان اصلی (مثلاً: "ما آینده را می‌سازیم")
export const IntroducingText = styled.h1`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightLight};
  font-size: clamp(28px, 6vw, 60px);
  line-height: 120%;
  color: ${({ theme }) => theme.colors.primary};
  word-break: break-word;
  max-width: 100%;
 @media (max-width: 790px) {
     font-size: 40px;


  }
  
`;

// 🔲 زیرعنوان (مثلاً: "سیستمی هوشمند برای اسناد شما")
export const SubtitleText = styled.h2`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightMedium};
  font-size: clamp(18px, 4vw, 30px);
  line-height: 140%;
  color: ${({ theme }) => theme.colors.white};
  word-break: break-word;
  max-width: 100%;
   @media (max-width: 790px) {
     font-size: 30px;


  }
`;

// 🔲 بخش وسطی پایین Hero
export const MidHeroTextContainer = styled.div`
  margin-top: 390px;
  width: 100%;
  position: relative;
  z-index: 2;
   
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding-left:150px;

  @media (max-width: 768px) {
    margin-top: 40px;
    align-items: center;
    padding-left: 0;
           top:150px;

  }
  
  @media (max-width: 480px) {
    margin-top: 32px;
    padding-inline: 8px;
  }
`;

// 🔲 بکگراند بلور پشت متن وسطی
export const MidHeroBackgroundBlur = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  max-width: 532px;
  max-height: 151px;
  height: 100%;
  background: ${({ theme }) => theme.colors.cardBackground};
  filter: blur(30px);
  opacity: 0.5;
  border-radius: 100px;
  transform: translate(-50%, -50%);
  z-index: -1;

  @media (max-width: 768px) {
    filter: blur(10px);
    opacity: 1;

  }
`;

// 🔲 عنوان داخل MidHero (مثلاً: "قدرت در دستان شما")
export const MidHeroTitle = styled.h3`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightLight};
  font-size: clamp(20px, 5vw, 36px);
  line-height: 130%;
  color: ${({ theme }) => theme.colors.white};
  text-align: center;
   @media (max-width: 790px) {
     font-size: 45px;
  text-align: left;


  }
`;

// 🔲 متن زیرعنوان داخل MidHero
export const MidHeroSubtitle = styled.p`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightLight};
  font-size: clamp(16px, 3.5vw, 24px);
  line-height: 150%;
  color: ${({ theme }) => theme.colors.white};
  text-align: center;
  padding-inline: 8px;
   @media (max-width: 790px) {
     font-size: 25px;
  text-align: left;


  }
`;