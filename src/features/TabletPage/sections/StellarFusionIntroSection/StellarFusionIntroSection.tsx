import React from 'react';
import {
  SectionContainer,
  StarBackgroundImage,
  ContentWrapper,
  TopTextBlocksContainer,
  LeftTextBlock,
  RightTextBlock,
  CentralTabletImage,
  FinalQuestionText,
} from './StellarFusionIntroSection.styles';

const StellarFusionIntroSection: React.FC = () => {
  return (
    <SectionContainer id="story">
      <StarBackgroundImage data-aos="fade-in" data-aos-duration="2000" />
      <ContentWrapper>
        <TopTextBlocksContainer>
          <LeftTextBlock  style={{    fontSize: '2.3rem'}} data-aos="fade-right" data-aos-delay="300">
            A single drop.
           <br/> A <strong  style={{    fontWeight:"bold",fontFamily:'OutfitBold'}}>full-body remembering.</strong>
          </LeftTextBlock>

          <RightTextBlock data-aos="fade-left" data-aos-delay="600">
           
          </RightTextBlock>
        </TopTextBlocksContainer>
          <TopTextBlocksContainer>
 
           <LeftTextBlock  style={{    fontSize: '2.3rem'}} data-aos="fade-right" data-aos-delay="300">
            Not a pill.
           <br/> A <strong  style={{    fontWeight:"bold",fontFamily:'OutfitBold'}}>coded signal </strong>
          <br/>for your cells.
          </LeftTextBlock>
             <RightTextBlock data-aos="fade-left" data-aos-delay="600">
           
          </RightTextBlock>
          </TopTextBlocksContainer>

          
        <CentralTabletImage data-aos="zoom-in" data-aos-delay="500" />

       <TopTextBlocksContainer>
           
           <LeftTextBlock  style={{    fontSize: '2.3rem'}} data-aos="fade-right" data-aos-delay="300">
            The<strong  style={{    fontWeight:"bold",fontFamily:'OutfitBold'}}> Science</strong> behind<br/> the Formula:
         <h4 style={{ fontWeight: 100, fontSize:18}}>
    The focus. The sleep. The recovery.<br />
    It all starts in your cells.<br />
    <br />
    <strong  style={{    fontWeight:"bold",fontFamily:'OutfitBold'}}>LVQ+</strong> was created to bring your body’s intelligence back online.<br />
    It was co-formulated by:<br />
    <strong  style={{    fontWeight:"bold",fontFamily:'OutfitBold'}}>Taryn Lee</strong> – CEO of LumiVitae<br />
    <strong  style={{    fontWeight:"bold",fontFamily:'OutfitBold'}}>Dr. Tyler LeBaron</strong> – Molecular Hydrogen Institute Founder, a leading expert in H<sub>2</sub> science<br />
    <br />
    A fusion of hydrogen, NAD Activation, and<br />
    longevity compounds coded into one<br />
    intelligent signal.
  </h4>
          </LeftTextBlock>
             <RightTextBlock data-aos="fade-left" data-aos-delay="600">
           
          </RightTextBlock>
          </TopTextBlocksContainer>
      </ContentWrapper>
    </SectionContainer>
  );
};

export default StellarFusionIntroSection;
