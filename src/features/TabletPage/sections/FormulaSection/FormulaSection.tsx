import React from 'react';
import styled from 'styled-components';

// --- Styled Components ---
const Image = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_pills_theformula_web.webp';

const ImagePhone = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_mobile_m_pills_theformula_web.webp';

const SectionContainer = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;
  background: url('${Image}') no-repeat center center;
  background-size: cover;
  overflow: hidden;
  color: #FFFFFF;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  padding-top: 100px;
  padding-left: 200px;

  @media (max-width: 768px) {
      padding: 0;
      background: url('${ImagePhone}') no-repeat center center;
background-size: cover;
  }
`;

const ContentWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  

  @media (max-width: 768px) {
    align-items: flex-start;
    justify-content: flex-end;
    padding-left: 5%;
    padding-right: 0;
    padding-bottom: 5%;
  }
`;

const Title = styled.h2`
  width: 400px;
  font-size: 50px;
  font-weight: 300;
  line-height: 120%;

  @media (max-width: 768px) {
    width: 90%;
    text-align: left;
  }
`;

const RecoveryText = styled.p`
  width: 400px;
  font-size: 20px;
  font-weight: 400;
  line-height: 120%;
  color: #3FFFF8;

  @media (max-width: 768px) {
    width: 90%;
    text-align: left;
  }
`;

const Subtitle = styled.h3`
  width: 400px;
  font-size: 30px;
  font-weight: 300;
  line-height: 120%;

  @media (max-width: 768px) {
    width: 90%;
    text-align: left;
  }
`;

const Description = styled.div`
  width: 400px;
  font-size: 20px;
  font-weight: 400;
  line-height: 1.4;

  p {
    margin: 0 0 8px 0;
  }

  ul {
    list-style: none;
    padding: 0;
    margin-top: 16px;
  }

  li {
    position: relative;
    padding-left: 25px;
    margin-bottom: 8px;

    &::before {
      content: '•';
      position: absolute;
      left: 0;
      top: 2px;
    }
  }

  @media (max-width: 768px) {
    width: 90%;
    text-align: left;
  }
`;

const ResultBadge = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px 20px;
  width: 350px;
  height: 44px;
  background: rgba(63, 255, 248, 0.3);
  border-radius: 30px;
  box-sizing: border-box;

  p {
    margin: 0;
    font-size: 14px;
    font-weight: 400;
    line-height: 120%;
    text-align:start;
  }

  @media (max-width: 768px) {
    width: 90%;
    justify-content: flex-start;
  }
`;

// --- React Component ---
const FormulaSection: React.FC = () => {
  return (
    <SectionContainer>
      <ContentWrapper>
        <Title>The Formula:</Title>
        <RecoveryText>Recovery</RecoveryText>
        <Subtitle>
          Molecular Hydrogen (H<sub>2</sub>)
        </Subtitle>
        <Description>
          <p>Smallest molecule. Biggest shift.</p>
          <p>Smallest molecule. Biggest impact.</p>
          <ul>
            <li>Neutralizes oxidative stress</li>
            <li>Penetrates every cell even the brain</li>
            <li>Boosts mitochondria &amp; deep recovery</li>
          </ul>
        </Description>
        <div style={{ height: 5 }} />
        <div style={{ width: '100%', paddingRight:70,   justifyContent: "end" ,    display: 'flex'}}>
          <ResultBadge>
            <p>Result: Real energy. Fast repair.</p>
          </ResultBadge>
        </div>
      </ContentWrapper>
    </SectionContainer>
  );
};

export default FormulaSection;
