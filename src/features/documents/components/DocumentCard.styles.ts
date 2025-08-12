// File: ge/new project/features/documents/components/DocumentCard.styles.ts
import { responsive } from '@/core/theme/responsive';
// ge/new project/features/documents/components/DocumentCard.styles.ts
import styled, { css } from 'styled-components';

const fig = {
  blueDark: '#072C3D',
  cyan: '#60C9DA',
  cyanBorder: '#BBE4EC',
  textMuted: '#A7B1B9',
  textDark: '#03171F',
  accent: '#33BFBC',
  white: '#FFFFFF',
};

export const CardWrapper = styled.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 30px;
  gap: 40px;

  width: 100%;
  max-width: 1085px;
  min-height: 99px;

  border-bottom: 1px solid ${fig.cyanBorder};
  margin: 0 auto;

  @media (max-width: 1200px) {
    flex-wrap: wrap;
    gap: 24px;
  }
`;

export const InfoBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;

  width: 180.83px;
  min-width: 160px;
  height: 54px;

  @media (max-width: 768px) {
    width: calc(50% - 12px);
  }

  @media (max-width: 480px) {
    width: 100%;
  }
`;

export const Label = styled.span`
  font-family: 'Outfit', sans-serif;
  font-style: normal;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
  color: ${fig.textMuted};
`;

export const Value = styled.span<{ variant?: 'default' | 'accent' | 'status' }>`
  font-family: 'Outfit', sans-serif;
  font-style: normal;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
  color: ${fig.blueDark};

  ${({ variant }) =>
    variant === 'accent' &&
    css`
      color: ${fig.accent};
    `}

  ${({ variant }) =>
    variant === 'status' &&
    css`
      color: ${fig.blueDark};
    `}
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-top: 30px;
  width: 180.83px;
  height: 69px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: flex-start;
    padding-top: 0;
    height: auto;
  }
`;

export const DownloadButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  height: 39px;
  width: 113px;
  padding: 9px 20px 10px;

  background: ${fig.cyan};
  border: 1px solid ${fig.cyan};
  border-radius: 100px;

  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  line-height: 20px;
  color: ${fig.textDark};
  text-decoration: none;
  cursor: pointer;
  transition: filter .15s ease;

  &:hover { filter: brightness(0.98); }

  @media (max-width: 480px) {
    width: 100%;
  }
`;
// NOTE: Assuming the responsive utility is located at this path based on the project structure.


export const FileInfo = styled.div`
  grid-column: 1 / 2;
  grid-row: 1 / 2;
  display: flex;
  flex-direction: column;
  gap: 6px;
  /* Ensure it doesn't get pushed by the button on smaller grid layouts */
  min-width: 0;
`;

export const FileName = styled.p`
  font-weight: 600;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.black};
  margin: 0;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
`;

export const FileDate = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.greyDark};
  margin: 0;
`;

export const MetaInfo = styled.div`
  grid-column: 1 / 2;
  grid-row: 2 / 3;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;

  ${responsive.tablet(`
    gap: 8px 16px;
  `)}
`;

export const MetaItem = styled.div`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.black};
  white-space: nowrap;

  strong {
    font-weight: 700;
    margin-right: 6px;
  }
`;
