/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState } from "react";
import styled, { createGlobalStyle } from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion } from "framer-motion";
import logoDefault from "@assets/images/shared/logo.svg";
import globe from "@assets/images/shared/globe.svg";
import profile from "@assets/images/shared/profile.svg";
import basket from "@assets/images/shared/basket.svg";
import MobileNavMenu from "../MobileNavMenu/MobileNavMenu";
import { useNavigate } from "react-router-dom";
import { useCartStore } from "@/features/cart/store/cartStore";
import { AvatarImage, AvatarInitials, AvatarWrapper } from "./Navbar.styles";
import { useAuthStore } from "@/features/auth/stores/authStore";

type NavVariant = "light" | "dark" | "glass" | "transparent";
interface NavWrapperProps { variant?: NavVariant }

const NAV_BLUE = "#072C3D";

/** فقط اگر لینک‌ها فرق دارن، این‌ها رو ادیت کن (لینک جدید تولید نکردم) */
const LINKS = {
  bottle: "/bottle",
  tablets: "/tablete", // همونی که قبلاً تو کد بود
  vision: "/vision",
  revolution: "/revolution",
  about: "/about",
};

const GlobalStyle = createGlobalStyle`
  body { margin:0; font-family:'Outfit', sans-serif; }
`;

const NavWrapper = styled.nav<NavWrapperProps>`
  width:100%; height:60px; background:#fff; color:${NAV_BLUE};
  display:grid; grid-template-columns:1fr auto 1fr;
  align-items:center; padding:0 30px; box-sizing:border-box;
  position:absolute; top:0; z-index:1000;
background: ${({ variant }) =>
    variant === "light" ? "#ffffff" :
    variant === "glass" ? "rgba(255,255,255,.2)" :
    variant === "transparent" ? "transparent" : "transparent"};
     color: ${({ variant }) => (variant === "light" ? NAV_BLUE : "#fff")};
  & > *:first-child { justify-self:start; }
  & > *:nth-child(2){ justify-self:center; }
  & > *:last-child  { justify-self:end; }

  @media (max-width:1024px){
    display:flex; justify-content:space-between; padding:0 20px;
  }
`;

const Left = styled.div`display:flex; align-items:center; gap:12px;`;
const Logo = styled.img`height:21px; cursor:pointer;`;

const CenterMenu = styled.nav`
  display:flex; align-items:center; gap:30px;
  @media (max-width:1024px){ display:none; }
`;

const CenterText = styled.span`
  font-size:14px; line-height:18px; color:${NAV_BLUE};
`;

const Caret = () => (
  <svg width="8" height="5" viewBox="0 0 8 5" aria-hidden="true">
    <path d="M1 1.25L4 3.75L7 1.25" stroke={NAV_BLUE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* --- Shop Now + Dropdown (Hover) --- */
const ShopNowWrap = styled.div`
  position:relative; display:inline-flex; align-items:center; gap:8px;
  &:hover .dropdown{ opacity:1; transform:translate(-50%,0); pointer-events:auto; }
`;
const Dropdown = styled.div`
  position:absolute; top:120%; left:50%;
  transform:translate(-50%,-6px); opacity:0; pointer-events:none;
  background:#fff; border:1px solid rgba(7,44,61,.12);
  box-shadow:0 12px 28px rgba(7,44,61,.12);
  border-radius:12px; padding:8px; min-width:220px; z-index:1100;
  transition:opacity .15s ease, transform .15s ease;
`;
const DDItem = styled.button`
  width:100%; display:flex; align-items:center; justify-content:space-between;
  padding:10px 12px; border:0; background:transparent; text-align:left;
  color:${NAV_BLUE}; font-size:14px; border-radius:10px; cursor:pointer;
  &:hover{ background:rgba(7,44,61,.06); }
`;

const AboutLink = styled.a`
  display:inline-flex; align-items:center; gap:8px;
  font-size:14px; line-height:18px; color:${NAV_BLUE}; text-decoration:none;
`;

const BlogDisabled = styled.span`
  font-size:14px; line-height:18px; color:${NAV_BLUE};
  cursor:default; user-select:none;
`;

const ActionIcons = styled.div`
  display:flex; align-items:center; gap:20px; margin-left:auto;
  @media (max-width:768px){ gap:15px; }
`;

const Icon = styled.img<{ size?: number; $dark?: boolean }>`
  height:${({size})=> size ? `${size}px` : "20px"}; cursor:pointer;
    cursor: pointer;
  filter: ${({$dark}) => $dark ? "invert(1)" : "none"};
`;

const CartBadge = styled(motion.div)`
  position:absolute; top:-6px; right:-6px;
  background:#ff3b30; color:#fff; font-size:12px; font-weight:600;
  padding:3px 6px; border-radius:999px; min-width:20px; text-align:center;
  line-height:1; box-shadow:0 0 0 2px #fff; pointer-events:none;
`;

interface NavbarWebProps { variant?: NavVariant }

export const NavbarWeb: React.FC<NavbarWebProps> = ({ variant = "light" }) => {
  useEffect(()=>{ AOS.init({ duration:800, once:true, offset:50, delay:100 }); },[]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const items = useCartStore((s)=>s.items);
  const { isAuthenticated, user } = useAuthStore();

  const totalQty = items.reduce((t, it)=> t + Number(it.quantity || 0), 0);
  const getUserInitials = () => user?.username?.[0] || "U";

  const baseDomain = "lumivitaeglobal.com";
  const hostname = typeof window !== "undefined" ? window.location.hostname : baseDomain;
  const isSubdomain = hostname !== baseDomain && hostname.endsWith(baseDomain);

  return (
    <>
      <GlobalStyle/>
      <NavWrapper variant={variant}>
        {/* Left */}
        <Left>
          <Logo src={logoDefault} alt="Logo" onClick={()=>navigate("/")}/>
          {isSubdomain ? (
            <p style={{margin:0, fontSize:12, color:NAV_BLUE}}>{hostname}</p>
          ) : null}
        </Left>

        {/* Center */}
        <CenterMenu>
          {/* Shop Now with hover dropdown */}
          <ShopNowWrap>
            <CenterText style={{color:variant!="light"?"#fff":"black"}}>Shop Now</CenterText>
            <Caret/>
            <Dropdown className="dropdown">
              <DDItem onClick={()=>navigate(LINKS.bottle)}>Bottle</DDItem>
              <DDItem onClick={()=>navigate(LINKS.tablets)}>Tablets</DDItem>
              <DDItem onClick={()=>navigate(LINKS.revolution)}>Revolution</DDItem>
              <DDItem onClick={()=>navigate(LINKS.vision)}>Vision</DDItem>
            </Dropdown>
          </ShopNowWrap>

          {/* About Us (بدون منو) */}
          <AboutLink href={LINKS.about}>
            <CenterText style={{color:variant!="light"?"#fff":"black"}}>About Us</CenterText>
            <Caret/>
          </AboutLink>

          {/* Blog: هیچ ری‌اکشنی ندارد */}
          <BlogDisabled style={{color:variant!="light"?"#fff":"black"}}>Blog</BlogDisabled>
        </CenterMenu>

        {/* Right (گوشهٔ راست) */}
        <ActionIcons>
          <Icon $dark={variant=="light"} src={globe} alt="globe" onClick={()=>setIsMenuOpen((s)=>!s)} />
          {isAuthenticated && user ? (
            <AvatarWrapper onClick={()=>navigate("/account/profile")}>
              {user.avatar ? <AvatarImage src={user.avatar} alt="User Avatar"/> :
                <AvatarInitials>{getUserInitials()}</AvatarInitials>}
            </AvatarWrapper>
          ) : (
            <Icon $dark={variant=="light"} src={profile} alt="Profile" onClick={()=>navigate("/login")} />
          )}
          <div style={{ position:"relative" }}>
            <Icon $dark={variant=="light"} src={basket} alt="Basket" onClick={()=>navigate("/basket")} />
            {totalQty > 0 && (
              <CartBadge initial={{scale:0}} animate={{scale:1}} transition={{ type:"spring", stiffness:260, damping:20 }}>
                {totalQty}
              </CartBadge>
            )}
          </div>
        </ActionIcons>

        <MobileNavMenu isOpen={isMenuOpen} onClose={()=>setIsMenuOpen(false)} />
      </NavWrapper>
    </>
  );
};

export default NavbarWeb;
// /* eslint-disable @typescript-eslint/no-unused-vars */
// import React, { useEffect, useState } from "react";
// import styled, { createGlobalStyle } from "styled-components";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { motion } from "framer-motion";
// import logoDefault from "@assets/images/shared/logo.svg";
// import globe from "@assets/images/shared/globe.svg";
// import profile from "@assets/images/shared/profile.svg";
// import basket from "@assets/images/shared/basket.svg";
// import MobileNavMenu from "../MobileNavMenu/MobileNavMenu";
// import { useNavigate } from "react-router-dom";
// import { useCartStore } from "@/features/cart/store/cartStore";
// import { AvatarImage, AvatarInitials, AvatarWrapper } from "./Navbar.styles";
// import { useAuthStore } from "@/features/auth/stores/authStore";

// type NavVariant = "light" | "dark" | "glass" | "transparent";
// interface NavWrapperProps { variant?: NavVariant; }

// const NAV_BLUE = "#072C3D";

// const GlobalStyle = createGlobalStyle`
//   body { margin:0; font-family: 'Outfit', sans-serif; }
// `;

// const NavWrapper = styled.nav<NavWrapperProps>`
//   width: 100%;
//   height: 60px;
//   background: ${({ variant }) =>
//     variant === "light" ? "#ffffff" :
//     variant === "glass" ? "rgba(255,255,255,.2)" :
//     variant === "transparent" ? "transparent" : "transparent"};
//   color: ${({ variant }) => (variant === "light" ? NAV_BLUE : "#fff")};
//   display: grid;
//   grid-template-columns: 1fr auto 1fr; /* left | center | right */
//   align-items: center;
//   padding: 0 30px;
//   box-sizing: border-box;
//   position: absolute;
//   top: 0;
//   z-index: 1000;

//   & > *:first-child { justify-self: start; }
//   & > *:nth-child(2) { justify-self: center; } /* center menu */
//   & > *:last-child { justify-self: end; }

//   @media (max-width: 1024px) {
//     display: flex;
//     justify-content: space-between;
//     padding: 0 20px;
//   }
// `;

// const Logo = styled.img`
//   height: 21px;
//   cursor: pointer;
//   /* برای طرح جدید: لوگو تیره بماند (بدون invert) */
//   filter: none;
// `;

// const Icon = styled.img<{ size?: number; variant?: NavVariant }>`
//   height: ${({ size }) => (size ? `${size}px` : "20px")};
//   cursor: pointer;
//   filter: ${({ variant }) => (variant === "dark" ? "invert(1)" : "none")};
// `;

// const CenterMenu = styled.nav<{ variant?: NavVariant }>`
//   display: flex;
//   gap: 30px;
//   align-items: center;
//   @media (max-width: 1024px) { display: none; }
// `;

// const CenterItem = styled.a<{ variant?: NavVariant }>`
//   display: inline-flex;
//   align-items: center;
//   gap: 8px;
//   font-size: 14px;
//   line-height: 18px;
//   text-decoration: none;
//   color: ${({ variant }) => (variant === "light" ? NAV_BLUE : "#fff")};
//   white-space: nowrap;
//   transition: opacity .2s ease, transform .2s ease;
//   &:hover { opacity: .8; transform: translateY(-1px); }
// `;

// const Caret = ({ color = NAV_BLUE }: { color?: string }) => (
//   <svg width="8" height="5" viewBox="0 0 8 5" fill="none" aria-hidden="true">
//     <path d="M1 1.25L4 3.75L7 1.25" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const ActionIcons = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 20px;
//   @media (max-width: 768px) { gap: 15px; }
// `;

// const CartBadge = styled(motion.div)`
//   position: absolute;
//   top: -6px;
//   right: -6px;
//   background-color: #ff3b30;
//   color: #fff;
//   font-size: 12px;
//   font-weight: 600;
//   padding: 3px 6px;
//   border-radius: 999px;
//   min-width: 20px;
//   text-align: center;
//   line-height: 1;
//   box-shadow: 0 0 0 2px #fff;
//   pointer-events: none;
// `;

// interface NavbarWebProps { variant?: NavVariant; }

// export const NavbarWeb: React.FC<NavbarWebProps> = ({ variant = "light" }) => {
//   useEffect(() => { AOS.init({ duration: 800, once: true, offset: 50, delay: 100 }); }, []);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const handleMenuClick = () => setIsMenuOpen(!isMenuOpen);

//   const navigate = useNavigate();
//   const items = useCartStore((state) => state.items);
//   const { isAuthenticated, user } = useAuthStore();

//   const getUserInitials = () => user?.username?.[0] || "U";

//   const baseDomain = "lumivitaeglobal.com";
//   const hostname = typeof window !== "undefined" ? window.location.hostname : baseDomain;
//   const isSubdomain = hostname !== baseDomain && hostname.endsWith(baseDomain);

//   const totalQty = items.reduce((t, it) => t + Number(it.quantity || 0), 0);
//   const textColor = variant === "light" ? NAV_BLUE : "#fff";

//   return (
//     <>
//       <GlobalStyle />
//       <NavWrapper variant={variant}>
//         {/* Left: Logo */}
//         <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//           <Logo src={logoDefault} alt="Logo" onClick={() => navigate("/")} />
//           {isSubdomain ? (
//             <p style={{ margin: 0, fontSize: 12, color: textColor }}>{hostname}</p>
//           ) : null}
//         </div>

//         {/* Center: Menu (pure UI, بدون تغییر لاجیک) */}
//         <CenterMenu variant={variant} data-aos="zoom-in" data-aos-delay="300">
//           <CenterItem href="/shop" variant={variant}>
//             Shop Now <Caret color={textColor} />
//           </CenterItem>
//           <CenterItem href="/about" variant={variant}>
//             About Us <Caret color={textColor} />
//           </CenterItem>
//           <CenterItem href="/blog" variant={variant}>Blog</CenterItem>
//         </CenterMenu>

//         {/* Right: Icons */}
//         <ActionIcons data-aos="fade-left" data-aos-delay="200">
//           <Icon src={globe} alt="globe" onClick={handleMenuClick} variant={variant} />

//           {isAuthenticated && user ? (
//             <AvatarWrapper onClick={() => navigate("/account/profile")}>
//               {user.avatar ? (
//                 <AvatarImage src={user.avatar} alt="User Avatar" />
//               ) : (
//                 <AvatarInitials>{getUserInitials()}</AvatarInitials>
//               )}
//             </AvatarWrapper>
//           ) : (
//             <Icon src={profile} alt="Profile" onClick={() => navigate("/login")} variant={variant} />
//           )}

//           <div style={{ position: "relative" }}>
//             <Icon src={basket} alt="Basket" onClick={() => navigate("/basket")} variant={variant} />
//             {totalQty > 0 && (
//               <CartBadge
//                 initial={{ scale: 0 }}
//                 animate={{ scale: 1 }}
//                 transition={{ type: "spring", stiffness: 260, damping: 20 }}
//               >
//                 {totalQty}
//               </CartBadge>
//             )}
//           </div>
//         </ActionIcons>

//         <MobileNavMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
//       </NavWrapper>
//     </>
//   );
// };

// export default NavbarWeb;
