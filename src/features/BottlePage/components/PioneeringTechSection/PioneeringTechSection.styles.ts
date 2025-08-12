import styled from 'styled-components';
import {
  FullWidthSection,
  SectionContent as BaseSectionContent,
} from '../common/PageSection';

export const SectionContainer = styled(FullWidthSection)`
  background-color: #072C3D;
  min-height: 1166px;
  padding-top: 150px;
  padding-bottom: 50px;
`;

export const SectionContent = styled(BaseSectionContent)`
  color: #ffffff;
  max-width: 1100px;

  @media (max-width: 768px) {
    padding-left: 20px;
    padding-right: 20px;
    text-align: left; // ✅ ensure text stays left
  }
`;

export const Title = styled.h2`
  font-size: 50px;
  font-weight: 300;
  line-height: 1.2;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    font-size: 36px;
    text-align: left; // ✅
  }
`;

export const Description = styled.p`
  font-size: 20px;
  font-weight: 400;
  line-height: 1.4;
  margin-bottom: 60px;
  max-width: 643px;

  @media (max-width: 768px) {
    font-size: 18px;
    max-width: 100%;
    text-align: left; // ✅
  }
`;

export const SliderWrapper = styled.div`
  margin-bottom: 60px;
  position: relative;
`;

export const TextRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;
  margin-top: 40px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start; // ✅ was center before
    gap: 30px;
  }
`;

export const TextBlock = styled.p`
  font-size: 20px;
  font-weight: 400;
  line-height: 1.4;
  max-width: 323px;
  margin: 0;

  span {
    font-weight: 600;
  }

  @media (max-width: 768px) {
    font-size: 18px;
    max-width: 100%;
    text-align: left; // ✅
  }
`;

export const SliderControls = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
  margin-top: 20px;

  img {
    cursor: pointer;
    width: 23px;
    height: 18px;
    opacity: 0.8;
    transition: opacity 0.3s ease;

    &:hover {
      opacity: 1;
    }
  }

  @media (max-width: 768px) {
    justify-content: flex-start; // ✅ Optional: controls on left in mobile too
  }
`;
