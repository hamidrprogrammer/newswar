import styled from 'styled-components';
import { theme } from '@/core/theme/theme';

export const HeaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 40px;

  ${theme.responsive.md`
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  `}
`;

export const Title = styled.h1`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 30px;
  color: #072c3d;
  margin: 0;
  line-height: 1.2;
`;

export const ActionsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;

  ${theme.responsive.sm`
    flex-direction: row;
    flex-wrap: wrap;
    width: auto;
  `}
`;

export const ActionButton = styled.button<{ $primary?: boolean }>`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  padding: 9px 20px 10px;
  border-radius: 100px;
  cursor: pointer;
  border: 1px solid #60c9da;
  background-color: ${({ $primary }) => ($primary ? '#60C9DA' : 'transparent')};
  color: #03171f;
  white-space: nowrap;
  transition: opacity 0.3s ease;
  text-align: center;

  &:hover {
    opacity: 0.8;
  }
`;