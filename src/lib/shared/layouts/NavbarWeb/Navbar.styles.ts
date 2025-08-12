import styled from 'styled-components';
import { media } from '../../../../core/theme/theme';
import { motion } from 'framer-motion';

export const NavContainer = styled.nav`
  position: absolute; 
  width: 100%;
  height: ${({ theme }) => theme.sizes.navbarHeight};
  left: 0;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px; 
  z-index: 1000; 
  background: transparent;

  ${media.tablet} {
    padding: 0 20px;
  }

  @media (max-width: 768px) {
    padding: 0 15px;
    height: auto; 
    min-height: ${({ theme }) => theme.sizes.navbarHeight};
    flex-direction: column; 
    align-items: flex-start; 
  }
`;

export const LogoContainer = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.white};
  cursor: pointer;
  data-aos="fade-down";

  @media (max-width: 768px) {
    margin-bottom: 10px; 
    align-self: center; 
  }
`;

export const NavLinks = styled.div`
  display: flex;
  gap: 30px; 

  ${media.tablet} {
    gap: 20px;
    position: static; 
    transform: none;
    width: auto;
  }
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    width: 100%;
    gap: 15px;
    display: none; 
  }
`;

export const NavLinkItem = styled.a<{ isActive?: boolean }>`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.fontWeightMedium};
  font-size: 14px;
  line-height: 18px;
  color: ${({ theme, isActive }) => (isActive ? theme.colors.primary : theme.colors.white)};
  text-shadow: ${({ theme, isActive }) => (isActive ? `0px 0px 20px ${theme.colors.primary}` : 'none')};
  cursor: pointer;
  transition: color 0.3s ease, text-shadow 0.3s ease;
  data-aos="fade-down" data-aos-delay="100"; 

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 25px;

  ${media.tablet} {
    gap: 20px;
  }
  @media (max-width: 768px) {
    margin-top: 10px; 
    align-self: center; 
    gap: 15px;
    display: none; 
  }
`;

export const NavIcon = styled.div`
  width: 20px;
  height: 20px;
  border: 1.5px solid ${({ theme }) => theme.colors.white}; 
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: ${({ theme }) => theme.colors.white};
  transition: border-color 0.3s ease, transform 0.3s ease;
  data-aos="fade-down" data-aos-delay="200"; 

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: scale(1.1);
  }

  &.basket {
    background: ${({ theme }) => theme.colors.white};
    border-color: transparent;
    color: ${({ theme }) => theme.colors.black};
  }
`;

export const BurgerMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  z-index: 1001;

  @media (max-width: 768px) {
    display: block;
    position: absolute;
    right: 15px;
    top: 15px;
  }
`;

export const MobileNavLinks = styled(NavLinks)<{ isOpen: boolean }>`
  @media (max-width: 768px) {
    display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
    position: absolute;
    top: 60px;
    left: 0;
    right: 0;
    background-color: rgba(0, 0, 0, 0.9);
    padding: 20px;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    z-index: 999;
  }
`;

export const AvatarWrapper = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 2px solid ${({ theme }) => theme.colors.accentCyan};
  box-shadow: 0 0 12px rgba(63, 255, 248, 0.25);
  transition: transform 0.2s ease-out;
  cursor: pointer;

  &:hover {
    transform: scale(1.1);
  }
`;

export const AvatarImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  cursor: pointer;
`;
export const AvatarInitials = styled.span`
  font-size: 16px;
  font-weight: 600;
  text-transform: uppercase;
  cursor: pointer;
`;

// کامپوننت‌های جدید

export const ProfileContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const Tooltip = styled(motion.div)`
  position: absolute;
  top: 120%;
  right: 0;
  width: 160px;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1010;
  
  &::before {
    content: '';
    position: absolute;
    top: -5px;
    right: 15px;
    width: 10px;
    height: 10px;
    background-color: #ffffff;
    transform: rotate(45deg);
    z-index: -1;
  }
`;

export const LogoutButton = styled.button`
  width: 100%;
  padding: 10px;
  border: none;
  background-color: transparent;
  color: #dc2626; /* رنگ قرمز برای خروج */
  text-align: left;
  font-size: 14px;
  font-weight: 500;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background-color 0.2s, color 0.2s;

  &:hover {
    background-color: #fee2e2; /* پس‌زمینه قرمز روشن */
  }
`;