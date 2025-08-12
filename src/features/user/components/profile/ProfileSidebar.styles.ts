// Create a new file: gemni/features/user/components/profile/ProfileSidebar.styles.ts

import styled from 'styled-components';

export const SidebarWrapper = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 235px;
  flex-shrink: 0;

  
`;

export const MenuItem = styled.a<{ isActive?: boolean; isLogout?: boolean }>`
  display: flex;
  align-items: center;
  padding: 10px 15px;
  gap: 10px;
  width: 100%;
  height: 39px;
  border-radius: 5px;
  text-decoration: none;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.2s;
  
  color: ${({ isLogout }) => (isLogout ? '#A7B1B9' : '#1C1F23')};
  background-color: ${({ isActive }) => (isActive ? '#60C9DA' : 'transparent')};

  &:hover {
    background-color: ${({ isActive }) => (isActive ? '#60C9DA' : '#EAF9F9')};
  }

  svg {
    width: 20px;
    height: 20px;
  }

  
`;