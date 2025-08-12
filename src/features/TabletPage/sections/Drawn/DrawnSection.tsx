import React from 'react';
import {
  UnderwaterSectionContainer,
  BackgroundImage29,
  DecorativeImage26,
  TextContent,
  Title,
  Subtitle,
} from './DrawnSection.styles';

const UnderwaterSection: React.FC = () => {
  return (
    <UnderwaterSectionContainer>
      <BackgroundImage29 data-aos="fade-in" data-aos-duration="1500" />
  <DecorativeImage26  />
      <TextContent>
        <Title data-aos="fade-left" data-aos-delay="300">
          We’ve Always Been <br/>Drawn to the  <strong  style={{    fontWeight:"bold",fontFamily:'OutfitBold'}}>Stars.</strong>
        </Title>
        <Subtitle data-aos="fade-left" data-aos-delay="500">
          Because some part of us remembers.<br/>You were born to shine.
          <br/>
          <br/>
          But modern life can drain that light.
        </Subtitle>
         <Title data-aos="fade-left" data-aos-delay="300" style={{fontSize:50}}>
          <br/>
                    <br/>

          <br/>

          What if we could  <br/>bring that  <strong style={{fontWeight:"bold",fontFamily:'OutfitBold'}}>light back?</strong>
        </Title>
      </TextContent>
    

      {/* The Figma design mentions a hidden "Mask group" containing "Rectangle 42" and "image 27".
        If these are intended for a specific state or animation, their implementation would depend on that.
        Example:
        <HiddenVisual>
          <div className="rectangle-42-styles"></div>
          <img src="path/to/image-27.avif'" alt="Hidden decorative element" />
        </HiddenVisual>
      */}
    </UnderwaterSectionContainer>
  );
};

export default UnderwaterSection;