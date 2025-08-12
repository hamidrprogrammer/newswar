import React from 'react';
import * as S from './FrequencyDetailSection.styles';

export interface VisualProps {
  type: 'sun_lid' | 'animated_lid';
  mainVisualUrl?: string;
  lidImageUrl?: string;
  haloImageUrl?: string;
  animationAssetUrl?: string;
}

interface FrequencyDetailSectionProps {
  id: string;
  backgroundImageUrl: string;
  imageOne?: string;
  ImageTwo?: string;
  category: string;
  categoryColor?: string;
  headline: React.ReactNode;
  description: React.ReactNode;
  visuals: VisualProps;
  textSide?: 'left' | 'right';
  aosTextAnimation?: string;
  aosVisualAnimation?: string;
  descriptionFontWeight?: number;
}

const FrequencyDetailSection: React.FC<FrequencyDetailSectionProps> = ({
  id,
  backgroundImageUrl,
  category,
  categoryColor,
  headline,
  description,
  visuals,
  textSide = 'left',
  aosTextAnimation = 'fade-right',
  aosVisualAnimation = 'fade-left',
  descriptionFontWeight,
  ImageTwo,
  imageOne,
}) => {
  const textContent = (
    <S.TextContainer data-aos={textSide === 'left' ? aosTextAnimation : aosVisualAnimation}>
      <S.CategoryText color={categoryColor}>{category}</S.CategoryText>
      <S.HeadlineText>{headline}</S.HeadlineText>
      <S.DescriptionText style={{ fontWeight: descriptionFontWeight }}>{description}</S.DescriptionText>
    </S.TextContainer>
  );

  const visualContent = (
    <S.VisualContainer data-aos={textSide === 'left' ? aosVisualAnimation : aosTextAnimation}>
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 500,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          margin: '0 auto',
        }}
      >
        {imageOne && (
          <img
            src={imageOne}
            alt="main visual"
            style={{
              width: '100%',
              maxWidth: 500,
              height: 'auto',
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />
        )}
        {ImageTwo && (
          <S.Video
            src={ImageTwo}
            loop
            autoPlay
            muted
            playsInline
            
          />
        )}
      </div>
    </S.VisualContainer>
  );

  return (
    <S.SectionWrapper id={id} textSide={textSide}>
      <S.BackgroundImage imageUrl={backgroundImageUrl} />
      <S.ContentGrid textSide={textSide}>
        {textSide != 'left' ? (
          <>
            {visualContent}
            {textContent}
          </>
        ) : (
          <>
            {textContent}
            {visualContent}
          </>
        )}
      </S.ContentGrid>
    </S.SectionWrapper>
  );
};

export default FrequencyDetailSection;
