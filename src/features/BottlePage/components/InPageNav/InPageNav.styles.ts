import styled from 'styled-components';
import { media } from '../../../../core/theme/theme';

export const NavWrapper = styled.nav`
  width: 100%;
  height: 80px;
  background: #000309;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 ${({ theme }) => theme.spacing.xl};
  box-sizing: border-box;
  z-index: 500;
  position: sticky;
  top: 0;

  ${media.mobile} {
    height: 80px;
    flex-direction: row;
    justify-content: space-between;
    padding: ${({ theme }) => theme.spacing.sm};
  }
`;

export const LinksGroup = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
  flex-wrap: wrap;

  ${media.tabletDown} {
    display: none;
  }
`;

export const NavLink = styled.a`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightRegular};
  font-size: 14px;
  line-height: 18px;
  color: ${({ theme }) => theme.colors.white};
  text-decoration: none;
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accentCyan};
  }
`;

export const BuyButton = styled.button`
  padding: 9px 25px;
  min-width: 130px;
  height: 37px;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightRegular};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.accentCyan};
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid ${({ theme }) => theme.colors.accentCyan};
  backdrop-filter: blur(10px);
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  z-index: 1000;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: ${({ theme }) => theme.colors.white};
    color: ${({ theme }) => theme.colors.white};
  }
`;

export const DropdownWrapper = styled.div`
  position: relative;
  z-index: 1001;

  ${media.desktopUp} {
    display: none;
  }
`;

export const DropdownButton = styled.button`
  background: none;
  color: ${({ theme }) => theme.colors.white};
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 6px;
  border: none;
  cursor: pointer;
  position: relative;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeightRegular};

  &:hover > div {
    display: flex;
  }
`;

export const DropdownMenu = styled.div`
  display: none;
  flex-direction: column;
  background: #0c0c0f;
  position: absolute;
  top: 100%;
  left: 0;
  border: 1px solid #333;
  border-radius: 6px;
  padding: 8px 0;
  width: 150px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
`;

export const DropdownItem = styled.div`
  padding: 8px 16px;
  color: ${({ theme }) => theme.colors.white};
  font-size: 14px;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.accentCyan};
    color: black;
  }
`;
