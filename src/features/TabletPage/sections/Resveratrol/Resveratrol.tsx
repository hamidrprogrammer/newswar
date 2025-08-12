import React from 'react';
import styled from 'styled-components';

const Image = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_desktop_pills_resveratrol_web.webp';

const ImagePhone = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_imgs_finalversions_mobile_m_pills_resveratrol_web.webp';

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
  position: relative;
  align-items: flex-end;
    padding-right: 100px;

  @media (max-width: 768px) {
    position: absolute;
    bottom: 20%;
    left: 5%;
    width: 90%;
    max-width: 90%;
    align-items: flex-start;
    justify-content: flex-end;
  }
`;

const RecoveryText = styled.p`
  width: 400px;
  font-size: 20px;
  font-weight: 400;
  line-height: 120%;
  color: #3FFFF8;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Title = styled.h2`
  width: 400px;
  font-size: 50px;
  font-weight: 300;
  line-height: 120%;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Subtitle = styled.h3`
  width: 400px;
  font-size: 30px;
  font-weight: 300;
  line-height: 120%;

  @media (max-width: 768px) {
    width: 100%;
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
    width: 100%;
  }
`;

const ResultBadge = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px 20px;
 width: 400px;
  height: 44px;
  right:15px;
  background: rgba(63, 255, 248, 0.3);
  border-radius: 30px;
  box-sizing: border-box;

  p {
     font-size: 14px;
    font-weight: 400;
    line-height: 120%;
    text-align:start;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Resveratrol: React.FC = () => {
  return (
    <SectionContainer>
      <ContentWrapper>
        <RecoveryText>Longevity</RecoveryText>
        <Subtitle>Resveratrol</Subtitle>
        <Description>
          <p>Activates your longevity code.</p>
          <ul>
            <li>Turns on sirtuins for DNA protection</li>
            <li>Mimics fasting to slow biological aging</li>
          </ul>
        </Description>
        <div style={{ height: 5 }} />
        <ResultBadge>
          <p>Result: You don’t just feel younger you are.</p>
        </ResultBadge>
      </ContentWrapper>
    </SectionContainer>
  );
};

export default Resveratrol;
