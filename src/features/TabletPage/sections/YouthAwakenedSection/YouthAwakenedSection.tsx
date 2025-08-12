import React from 'react';
import {
  SectionContainer,
  BackgroundImage47,
  TextContent,
  MainTitle,
  Subtitle,
  OverlayImage46Container,
} from './YouthAwakenedSection.styles';
import Image from '@assets/pills_shine_girl.webp'

// Placeholder for the image path
const overlayImage46Url = Image;


const YouthAwakenedSection: React.FC = () => {
  return (
    <SectionContainer>
      <BackgroundImage47 data-aos="fade-in" data-aos-duration="1500" />
      <TextContent>
        <MainTitle data-aos="fade-right" data-aos-delay="200">
         You were never meant <br/>to <strong style={{fontWeight:"bold",fontFamily:'OutfitBold'}}>burn out </strong>
         you were<br/> <strong style={{fontWeight:"bold",fontFamily:'OutfitBold'}}>born to shine.</strong>
        </MainTitle>
     
      </TextContent>
      <OverlayImage46Container data-aos="fade-left" data-aos-delay="300">
        <img src={overlayImage46Url} alt="Youth Awakened Visual" />
      </OverlayImage46Container>
    </SectionContainer>
  );
};

export default YouthAwakenedSection;
