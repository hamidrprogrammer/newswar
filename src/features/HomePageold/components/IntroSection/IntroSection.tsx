import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";

const IntroContainer = styled.section`
  padding: 4rem 1rem;
  background-color: #fff;
  position: relative;
  overflow: hidden;
  padding:30px;
  min-height: 400px;

  @media (min-width: 1024px) {
    padding: 30px;
    min-height: 860px;
    display: flex;
  }
`;

const IntroContent = styled.div`
  max-width: 12000px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;

  @media (min-width: 768px) {
    gap: 3rem;
    text-align: start;
  }

  @media (min-width: 1024px) {
    gap: 4rem;
  }
`;

const IntroHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  gap: 1.5rem;
  margin-top: 50px;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: flex-start;
    text-align: left;
    gap: 2rem;
    text-align: start;
  }
`;

const IntroTitle = styled.h2`
  font-size: 2rem;
  font-weight: 200;
  flex: 1;
  color: #002030;
  position: relative;
  padding-bottom: 1rem;
  width: 100%;

  @media (max-width: 768px) {
    font-size: 2.15rem;
    text-align: left;
  }

  @media (min-width: 1024px) {
    font-size: 2.5rem;
  }
`;

const IntroDescriptionContainer = styled.div`
  flex: 1;
  gap: 1.5rem;
  display: flex;
  flex-direction: column;
  text-align: start;
`;

const IntroDescription = styled.p<{ active: boolean }>`
  font-size: 1rem;
  line-height: 1.8;
  paddtng-right:50px;
  font-weight: 100;
  color: ${({ active }) => (active ? "#002030" : "#050505")};
  opacity: ${({ active }) => (active ? 1 : 0.6)};
  margin-left: ${({ children }) =>
    typeof children === "string" && children.trim().startsWith("•")
      ? "20px"
      : "0"};
  transition: color 0.5s ease, opacity 0.5s ease;

  @media (min-width: 768px) {
    font-size: 1.1rem;
    text-align: start;
  }

  @media (min-width: 1024px) {
    font-size: 1.2rem;
  }
`;

const lines = [
  "LumiVitaes Light-Backed Wellness is a revolution in vitality \nwhere ancient intelligence meets modern bio-science.",
  "• Our hydrogen-powered bottle infuses\n your water with molecular light.",
  "• Our LVQ tablets deliver cellular-level nourishment\n through a fusion of longevity molecules, deep-sea minerals, and frequency.",
  "Together, they awaken your blueprint hydrating your\n body, supporting your nervous system, and\n turning stress into strength. This is hydration as healing.\n Supplementation as activation. This is the future of wellness.\n Powered by light.",
];

const IntroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(-1);
  const lineRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const offsetTop = window.innerHeight * 0.6; // adjust trigger point
      for (let i = 0; i < lineRefs.current.length; i++) {
        const el = lineRefs.current[i];
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top < offsetTop) {
            setActiveIndex(i);
          }
        }
      }
    };

    handleScroll(); // initial check
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <IntroContainer>
      <IntroContent>
        <IntroHeader>
          <IntroTitle>
            Two Innovations. <br />
            One Purpose.
          </IntroTitle>
          <IntroDescriptionContainer>
            <IntroTitle style={{ fontSize: "1.9rem" }}>
              To Light You Up From Within.
            </IntroTitle>
            {lines.map((line, i) => (
  <IntroDescription
    key={i}
    ref={(el) => (lineRefs.current[i] = el)}
    active={i <= activeIndex}
  >
    {line.split("\n").map((part, idx) => (
      <React.Fragment key={idx}>
        {part}
        <br />
      </React.Fragment>
    ))}
  </IntroDescription>
))}
          </IntroDescriptionContainer>
        </IntroHeader>
      </IntroContent>
    </IntroContainer>
  );
};

export default IntroSection;
