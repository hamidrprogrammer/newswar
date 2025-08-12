/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import {
  NavContainer,
  LogoContainer,
  NavLinks,
  NavLinkItem,
  NavIcons,
  MobileMenuButton,
} from './NavbarProduct.styles';
import { FiGlobe, FiUser, FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';
import MobileNavMenu from '../MobileNavMenu/MobileNavMenu';
import { motion } from 'framer-motion';
import styled from 'styled-components';
const logoBlack = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/images/shared/logoblack.svg'; // لوگوی سیاه جدید
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '@/features/cart/store/cartStore';
import NavbarWeb from './Navbar';
const Logo = styled(motion.img)<React.ImgHTMLAttributes<HTMLImageElement>>`
  height: 21px;
  cursor: pointer;
`;

  const CartBadge = styled.div`
  position: absolute;
  top: -6px;
  right: -6px;
  background-color: red;
  color: white;
  font-size: 10px;
  font-weight: bold;
  padding: 2px 5px;
  border-radius: 50%;
  line-height: 1;
`;
export const NavbarProduct: React.FC = () => {
  

  

  return (
    < >
        <NavbarWeb variant='light' />

    </>
  );
};