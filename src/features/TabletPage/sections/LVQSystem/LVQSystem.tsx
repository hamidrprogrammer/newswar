import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import LeaderLine from 'react-leader-line';

const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
import image from "@assets/pills_sky_pill.png"
import back from "@assets/lineV.png"
import backM from "@assets/linem.png"

const Container = styled.div`
  position: relative;
  background-size: cover;
  background-position: center;
  padding: 100px 20px;
  min-height: 130vh;
  color: white;
  overflow: hidden;
  text-align: left;
  @media (max-width: 768px) {
    font-size: 3rem;
    padding-left: 50px;
      min-height: 100vh;
      max-height: 100vh;


  }
`;

const Title = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  padding-left: 0;

  @media (min-width: 768px) {
    font-size: 3rem;
    padding-left: 50px;
  }
`;

const Subtitle = styled.p`
  font-size: 0.8rem;
  font-weight: 300;
  padding-left: 0;

  @media (min-width: 768px) {
    font-size: 1.25rem;
    padding-left: 50px;
  }
`;

const Center = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: center;
    align-items: center;
    margin: 110px 0;
  }
`;

const PillImage = styled.img`
  width: 350px;
  heigth:450px;
      object-fit: scale-down;

  z-index: 2;
  margin: 0 auto;
height: 500px;
    width: 400px;
  @media (min-width: 768px) {
    width: 180px;
    height: 250px;

  }
`;

const NodesWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
      margin-top: 50px;

  align-items: center;

  @media (min-width: 768px) {
    position: absolute;
    width: 100%;
    height: 400px;
    top: 50%;
    left: 50%;
        margin-top: 20px;

    transform: translate(-50%, -50%);
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: repeat(3, 1fr);
    pointer-events: none;
  }
    @media (max-width: 798px) {

    width: 100%;
   
  }
`;

const Node = styled.div`
  position: relative;
  font-size: 0.9rem;
  padding: 10px 20px 10px 32px;
  border: 1.5px solid #00ffff;
  border-radius: 30px;
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  color: #00ffff;
  background-color: rgba(0, 255, 255, 0.1);
  width: 170px;
  height: 55px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
  z-index: 3;
  margin: 0 auto;

  ${({ $top }) => $top && `top: ${$top};`}

  @media (max-width: 767px) {
    top: auto !important;
      width: 90%;

    left: auto !important;
    position: static !important;
  }
`;

const LineTree = ({ start, end, position, state }) => {
  const lineRef = useRef(null);

  useEffect(() => {
    if (isMobile || !start.current || !end.current) return;

    if (lineRef.current) {
      lineRef.current.remove();
    }

    let anchorStart = { element: start.current };
    let anchorEnd = { element: end.current };

    if (state.includes('topleft')) {
      anchorStart = LeaderLine.pointAnchor({ element: start.current, x: '40%', y: '50%' });
    } else if (state.includes('topright')) {
      anchorStart = LeaderLine.pointAnchor({ element: start.current, x: '40%', y: '50%' });
    } else if (state.includes('mideleft')) {
      anchorStart = LeaderLine.pointAnchor({ element: start.current, x: `40%`, y: '55%' });
    } else if (state.includes('mideright')) {
      anchorStart = LeaderLine.pointAnchor({ element: start.current, x: "40%", y: '55%' });
    } else if (state.includes('bottomleft')) {
      anchorStart = LeaderLine.pointAnchor({ element: start.current, x: '40%', y: '70%' });
    } else if (state.includes('bottomright')) {
      anchorStart = LeaderLine.pointAnchor({ element: start.current, x: '40%', y: '70%' });
    }

    if (state.includes('topleft')) {
      anchorEnd = LeaderLine.pointAnchor({ element: end.current, x: '100%', y: '50%' });
    } else if (state.includes('topright')) {
      anchorEnd = LeaderLine.pointAnchor({ element: end.current, x: '-5%', y: '50%' });
    } else if (state.includes('mideleft')) {
      anchorEnd = LeaderLine.pointAnchor({ element: end.current, x: '100%', y: '50%' });
    } else if (state.includes('mideright')) {
      anchorEnd = LeaderLine.pointAnchor({ element: end.current, x: '0%', y: '50%' });
    } else if (state.includes('bottomleft')) {
      anchorEnd = LeaderLine.pointAnchor({ element: end.current, x: '100%', y: '50%' });
    } else if (state.includes('bottomright')) {
      anchorEnd = LeaderLine.pointAnchor({ element: end.current, x: '0%', y: '50%' });
    }

    lineRef.current = new LeaderLine(anchorStart, anchorEnd, {
      color: '#fff',
      size: 2,
      path: 'grid',
      startPlug: 'behind',
      endPlug: 'behind',
      animOptions: { duration: 800, timing: 'ease' },
    });

    return () => {
      if (lineRef.current) {
        lineRef.current.remove();
        lineRef.current = null;
      }
    };
  }, [start, end, position]);

  return null;
};

const LVQSystem = () => {
  const features = [
    { text: 'Regeneration', state: 'topleft', position: 'top', angle: -30, left: 'calc(50% - 90px)', top: '-5px' },
    { text: 'Recovery', state: 'topright', position: 'top', angle: 180, left: 'calc(50% - 100px)', top: '-70px' },
    { text: 'Cellular Energy', state: 'mideleft', position: 'left', angle: 30, left: 'calc(50% - 90px)', top: '0px' },
    { text: 'Relaxation', state: 'mideright', position: 'right', angle: 30, left: 'calc(50% + 90px)', top: '0px' },
    { text: 'Longevity', state: 'bottomleft', position: 'bottom', angle: 0, left: 'calc(50% + 100px)', top: '110px' },
    { text: 'Activation', state: 'bottomright', position: 'bottom', angle: -30, left: 'calc(50% + 90px)', top: '110px' },
  ];

  const centerRef = useRef();
  const nodeRefs = useRef([]);

  return (
<Container style={{ backgroundImage: isMobile?`url(${backM})`:`url(${back})` }}>
      {/* <Title>LVQ+ isn’t just a supplement.</Title>
      <Subtitle>
        It’s a <strong  style={{    fontWeight:"bold",fontFamily:'OutfitBold'}}>Cellular System</strong> – designed to
        <br />
        restore your original brilliance
      </Subtitle> */}

      <Center>
        {/* <PillImage
          ref={centerRef}
          src={image}
          alt="pill"
        /> */}
        {/* <NodesWrapper>
          {features.map((item, idx) => (
            <React.Fragment key={idx}>
              <Node
                ref={(el) => (nodeRefs.current[idx] = el)}
                $position={item.position}
                $angle={item.angle}
                $top={item.top}
                $left={item.left}
              >
                {item.text}
              </Node>
              {!isMobile && (
                <LineTree
                  start={centerRef}
                  end={{ current: nodeRefs.current[idx] }}
                  position={item.position}
                  state={item.state}
                />
              )}
            </React.Fragment>
          ))}
        </NodesWrapper> */}
      </Center>
    </Container>
  );
};

export default LVQSystem;
