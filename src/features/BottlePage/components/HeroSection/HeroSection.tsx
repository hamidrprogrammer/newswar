import React from 'react';
import * as S from './HeroSection.styles';
const Hand = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_videos_finalversions_mobile_bottle_heroA_web.webm';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/core/hooks/useIsMobile';

const HeroSection: React.FC = () => {
    const handleStartJourneyClick = () => {
    // پیدا کردن بخش بعدی با استفاده از ID آن
    const nextSection = document.getElementById('molecular-hydrogen-section');
    
    // اگر بخش مورد نظر پیدا شد، به نرمی به سمت آن اسکرول کن
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  const navigate =useNavigate();
  
  const handleBuyBottleClick = () => {
     
        navigate('/products-bottle/1')
    // Add navigation to shop or modal logic here
  };

  return (
    <S.HeroWrapper id="hero-section">
      <S.BackgroundImageContainer />
              <S.ImageBlock >
          <S.VideoBlock src={Hand} autoPlay muted playsInline loop />
        </S.ImageBlock>
      <S.ContentContainer>
        <S.TextBlock data-aos="fade-right">
          <S.Title>LumiVitae<br/> Hydrogen 
          Water Technology</S.Title>
          <S.Subtitle>
            The Future of Water is here. Blending the wisdom of nature with pioneering advanced technology.
          </S.Subtitle>
          <S.ButtonGroup>
            <S.PrimaryButton onClick={handleStartJourneyClick}>
              Start your journey
            </S.PrimaryButton>
            <S.SecondaryButton onClick={handleBuyBottleClick}>
              Buy bottle
            </S.SecondaryButton>
          </S.ButtonGroup>
        </S.TextBlock>

      </S.ContentContainer>
    </S.HeroWrapper>
  );
};

export default HeroSection;
