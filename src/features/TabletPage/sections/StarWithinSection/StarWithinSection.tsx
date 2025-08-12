import React from 'react';
import {
  SectionContainer,
  BackgroundImage,
  TopTitle,
  TextBlocksWrapper,
  LeftTextBlock,
  RightTextBlock,
  RotatedTabletImage,
} from './StarWithinSection.styles';

const StarWithinSection: React.FC = () => {
  return (
    <SectionContainer>
      <BackgroundImage data-aos="fade-in" data-aos-duration="2000" />
           <RotatedTabletImage  />

      <TextBlocksWrapper>
         <TopTitle data-aos="fade-up">
        And when they <br/>come together...
         <br/>
          <br/>
      </TopTitle>
        <LeftTextBlock data-aos="fade-right" data-aos-delay="200">
While other products flood your system,<br/><strong style={{    fontSize: '1.1rem',fontWeight:"bold",fontFamily:'OutfitBold'}}>LVQ+ speaks to it.   </strong>    
 </LeftTextBlock>
 <br/>
         <RightTextBlock data-aos="fade-left" data-aos-delay="200">
          No force. No noise. No overstimulation.
         
            <br/> This is your light, returning.<br/>
         
        </RightTextBlock>
      </TextBlocksWrapper>
 
    </SectionContainer>
  );
};

export default StarWithinSection;
