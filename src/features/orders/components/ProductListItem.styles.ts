import styled from 'styled-components';
import { Link } from 'react-router-dom';


const fig = {
  blueDark: '#072C3D',
  tileBg: '#ECFAFA',
  cyan: '#60C9DA',
  cyanBorder: '#BBE4EC',
  textMuted: '#A7B1B9',
  textDark: '#03171F',
  white: '#FFFFFF',
  statusBlue: '#3A7A90',
};


export const ItemWrapper = styled.div`
  display: grid;
  grid-template-columns: 150px 1fr auto;
  gap: 24px;
  align-items: start;
  padding: 16px 0;
  border-bottom: 1px solid ${fig.cyanBorder};

  &:last-child { border-bottom: none; }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ImageContainer = styled.div`
  width: 150px;
  height: 150px;
  border-radius: 5px;            /* Figma Rectangle 49 */
  background-color: ${fig.tileBg};
  display: flex;
  align-items: center;
  justify-content: center;

  img { width: 110px; height: 110px; object-fit: contain; } /* pills area */
`;

export const InfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const ProductName = styled.h4`
  margin: 0;
  color: ${fig.blueDark};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;   /* LVQ+ [1 Pack] */
  line-height: 120%;
`;

export const DetailText = styled.p`
  margin: 0;
  color: ${fig.textMuted};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;

  span {
    color: ${fig.blueDark};
  }
`;

export const PriceContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: right;

  @media (max-width: 768px) {
    text-align: left;
  }
`;

export const ShowArticleButton = styled(Link)`
  font-size: 0.9rem;
  padding: 6px 12px;
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 6px;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.textGrey};
  transition: all 0.2s ease;
  white-space: nowrap;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
    color: white;
    border-color: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: 768px) {
      margin-top: 8px;
      width: 100%;
      text-align: center;
  }
`;

export const MlmDetails = styled.div`
  background-color: #f1f3f5;
  border-radius: 6px;
  padding: 8px 12px;
  margin-top: 8px;
  font-size: 0.85rem;
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
`;

export const SubInfoCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 217px;
  min-width: 180px;
  flex: 1 1 0;
`;

export const SubLabel = styled.span`
  color: ${fig.textMuted};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
`;

export const SubValue = styled.span<{ status?: boolean }>`
  color: ${({ status }) => (status ? fig.statusBlue : fig.blueDark)};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
`;

/* Outline cyan pill (Back / Pause / Skip / Change Payment) */
export const OutlinePill = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 39px;
  padding: 9px 20px 10px;
  border: 1px solid ${fig.cyan};
  border-radius: 100px;
  background: transparent;
  color: ${fig.statusBlue}; /* Figma uses #3A7A90 text for these */
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  line-height: 20px;
  cursor: pointer;
`;

/* Filled cyan pill (if needed elsewhere) */
export const PrimaryPill = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 39px;
  padding: 9px 20px 10px;
  border-radius: 100px;
  background: ${fig.cyan};
  border: 1px solid ${fig.cyan};
  color: ${fig.textDark};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  line-height: 20px;
  cursor: pointer;
`;

/* Cyan underline link (Edit, Update, Edit Date) */
export const CyanLink = styled.button`
  background: none;
  border: none;
  padding: 0;
  color: ${fig.cyan};
  text-decoration: underline;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
  cursor: pointer;
`;

/* Right card top actions row (Pause / Skip) */
export const RightActionsRow = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 16px;
  flex-wrap: wrap;
`;

/* Product tile container colors */
export const ProductTile = styled.div`
  display: grid;
  grid-template-columns: 150px 1fr auto;
  gap: 24px;
  align-items: start;
  padding: 16px 0;
  border-bottom: 1px solid ${fig.cyanBorder};
  &:last-child { border-bottom: none; }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ProductImageTile = styled.div`
  width: 150px;
  height: 150px;
  border-radius: 5px;
  background: #ECFAFA; /* Figma */
  display: flex;
  align-items: center;
  justify-content: center;

  img { width: 110px; height: 110px; object-fit: contain; }
`;

export const MetaMuted = styled.span`
  color: ${fig.textMuted};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
`;

export const MetaValue = styled.span`
  color: ${fig.blueDark};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
`;