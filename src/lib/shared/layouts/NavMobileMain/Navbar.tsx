// src/features/Navigation/Navbar.tsx
import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { NavContainer, LogoLink, NavActions, NavIconButton } from './Navbar.styles';
import Text from '../../components/Besic/Typography/Text';
import MobileNavMenu from '../MobileNavMenu/MobileNavMenu';
import styled from 'styled-components';
// import { YourLogoSvg } from '../../assets/icons/logo'; // Example
// import { RiMenuFill, RiShoppingBasketLine } from 'react-icons/ri'; // Example
import logoBlack from '@assets/images/shared/logo.svg'; // لوگوی سیاه جدید
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/stores/authStore';
import { useCartStore } from '@/features/cart/store/cartStore';
import profile from '@assets/images/shared/profile.svg';
import baskicon from "@assets/image.png"
import menuicon from "@assets/menu.png"


import { AvatarImage, AvatarInitials, AvatarWrapper } from '../NavbarWeb/Navbar.styles';
const CartBadge = styled.div`
  position: absolute;
  top: 10px;
  right: -6px;
  background-color: red;
  color: white;
  font-size: 10px;
  font-weight: bold;
  padding: 2px 5px;
  border-radius: 50%;
  line-height: 1;
`;
const navVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeInOut" } },
};

const NavbarMobile: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>) => {
     
    setIsMenuOpen(!isMenuOpen);
    // Implement menu open/close logic
  };


  const handleBasketClick = (event: React.MouseEvent<HTMLButtonElement>) => {
     
    if(isAuthenticated){
      navigate('/basket');
    }else{
      navigate('/login');
    }
    // Implement basket logic
  };

    
  const getUserInitials = () => {
    if (!user || !user.username) return 'U';
    return user.username ? user.username[0] : 'U';
  };
const Logo = styled(motion.img)<React.ImgHTMLAttributes<HTMLImageElement>>`
  height: 21px;
  cursor: pointer;
`;
const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuthStore();
  const items = useCartStore((state) => state.items);

  return (
    <NavContainer initial="hidden" animate="visible" variants={navVariants}>
      <div style={{paddingLeft:"15px"}}>
             <Logo src={logoBlack } alt="Logo"  onClick={() => navigate('/')} />
</div>
      <NavActions>
         {isAuthenticated && user ? (
                    <>
                      <AvatarWrapper>
                        {user.avatar ? (
                          <AvatarImage  onClick={()=>{navigate('/account/profile')}} src={user.avatar} alt="User Avatar" />
                        ) : (
                          <AvatarInitials  onClick={()=>{navigate('/account/profile')}}>{getUserInitials()}</AvatarInitials>
                        )}
                      </AvatarWrapper>
                    </>
                  ) : (
                    <Logo src={profile} 
                          onClick={()=>{navigate('/login')}}
                          alt="Profile" 
                          data-aos="zoom-in"
                           data-aos-delay="1100" />
                  )}
        {/* If Menu text is needed: <MenuText>Menu</MenuText> */}
    
        <NavIconButton aria-label="Open menu" onClick={handleMenuClick}>
          {/* <RiMenuFill /> */}
          {/* Placeholder Hamburger Icon SVG */}
          <img src={menuicon} style={{width:40,height:40}}/>
        </NavIconButton>
         <div style={{ position: 'relative' }}>
        <NavIconButton aria-label="View basket" onClick={handleBasketClick}>
          {/* <RiShoppingBasketLine /> */}
          {/* Placeholder Basket Icon SVG */}
          <img src={baskicon} style={{width:40,height:40}}/>
        </NavIconButton>
                    {items.length > 0 && <CartBadge>{items.length}</CartBadge>}

        </div>
        
      </NavActions>
            <MobileNavMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

    </NavContainer>
  );
};

export default NavbarMobile;