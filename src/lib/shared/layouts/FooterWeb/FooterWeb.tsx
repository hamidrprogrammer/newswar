import React, { useMemo, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { RiFacebookFill } from 'react-icons/ri';
import { FaTiktok } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { responsive } from '@/core/theme/responsive';
import logoDefault from "@assets/images/shared/logo.svg";
import { AlignItemsCenter, DropdownItem, DropdownList, SelectorContainer, SelectorItem } from '../MobileNavMenu/MobileNavMenu.styled';
import { ChevronDownIcon, GlobeIcon } from 'lucide-react';
import { showToast } from '../../stores/toastStore';
import { useListCountriesQuery } from '@/features/settings/hooks/useSettingsQueries';
import { useSettingsStore } from '@/features/settings/stores/settingsStore';
import { useCountry } from '@/core/hooks/useCountry';
import PolandFlag from '../MobileNavMenu/Flags/Poland';
import SpainFlag from '../MobileNavMenu/Flags/Spain';
import PortugalFlag from '../MobileNavMenu/Flags/Portugal';
import GermanyFlag from '../MobileNavMenu/Flags/Germany';
import EnglishFlag from '../MobileNavMenu/Flags/English';

const footer_bkganim = "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_videos_footer_bkg_web.webm";
const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: 'Outfit', sans-serif;
  }
  * {
    box-sizing: border-box;
  }
`;

// --- Styled Components ---

const FooterWrapper = styled.footer`
  position: relative;
  width: 100%;
  min-height: 860px;
  background: #072C3D;
  overflow: hidden;
  display: flex;
  align-items: center; /* تغییر به center برای هم‌ترازی عمودی */

  ${responsive.medium(`
    min-height: auto;
    height: auto;
    padding-bottom: 20px;
  `)}
`;

const BackgroundVideo = styled.video.attrs({
  autoPlay: true,
  loop: true,
  muted: true,
  playsInline: true,
})`
  position: absolute;
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
  object-fit: cover;
`;

const ContentContainer = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  min-height: 860px;
  padding: 40px 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin: 0 auto; /* برای وسط‌چین شدن در صفحات بزرگ */


  ${responsive.tablet(`
    padding: 20px;
    justify-content: flex-start;
    min-height: auto;
  `)}
`;

const NavLinksContainer = styled.div`
  width: 100%;
  display: flex;
  gap: 2%;
  padding: 20px 0;
  flex-wrap: wrap;

  ${responsive.medium(`
    justify-content: space-around;
    gap: 30px;
    padding-top: 180px;
  `)}
  
  ${responsive.mobile(`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    padding-top: 40px;
  `)}
`;

const NavColumn = styled.div`
  display: flex;
  flex-direction: column;
  font-family: 'Outfit', sans-serif;
  color: #FFFFFF;
  text-align: left;
  min-width: 150px;
  flex: 1;
  max-width: 220px;

  ${responsive.mobile(`
    align-items: start;
    text-align: start;
    width: 100%;
    min-width: unset;
    max-width: unset;
  `)}
`;

const NavTitle = styled.h3`
  font-weight: 400;
  font-size: 16px;
  line-height: 20px;
  color: #FFFFFF;
  opacity: 0.5;
  margin: 0 0 20px 0;

  ${responsive.tablet(`
    font-size: 18px;
    margin-bottom: 10px;
  `)}
`;
const SearchInput = styled.input`
  width: calc(100% - 20px);
  padding: 10px;
  margin: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-sizing: border-box;
  color: #333;
`;
const NavLinkText = styled.a`
  font-family: 'Outfit', sans-serif;
  font-style: normal;
  font-weight: 500;
  font-size: 16px;
  line-height: 20px;
  color: #FFFFFF;
  text-decoration: none;
  margin-bottom: 15.5px;
  transition: text-decoration 0.2s ease-in-out;


  &:hover {
    text-decoration: underline;
  }

  &:last-child {
    margin-bottom: 0;
  }

  ${responsive.tablet(`
    font-size: 14px;
    line-height: 18px;
    margin-bottom: 10px;
  `)}
`;

const SocialIconsWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px; /* کاهش فاصله برای جا شدن بهتر */
  
  ${responsive.tablet(`
    order: 2; /* تغییر ترتیب در تبلت */
    margin: 20px 0;
  `)}
`;

const SocialIconLink = styled.a`
  color: #FFFFFF;
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s ease-in-out;

  &:hover {
    opacity: 0.8;
  }

  ${responsive.tablet(`
    font-size: 28px;
  `)}
`;

const FooterBottomBar = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap; 
  gap: 20px;
  padding: 20px 0 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-family: 'Outfit', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 18px;
  color: #FFFFFF;

  ${responsive.large(`
    /* این بخش ممکن است برای مدیریت بهتر فضا نیاز به بازنگری داشته باشد */
    /* padding-top: 180px; این احتمالا اضافی است */
  `)}
  
  ${responsive.tablet(`
    flex-direction: column;
    justify-content: center;
    text-align: center;
    gap: 15px;
    padding-top: 20px;
    border-top: 1px solid rgba(255, 255, 255, 0.1); 
    font-size: 12px;
  `)}
`;

const LegalLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 5px 10px; /* فاصله عمودی و افقی */


  a {
    color: #FFFFFF;
    text-decoration: none;
    padding-right: 10px;
    margin-right: 10px;
    border-right: 1px solid rgba(255, 255, 255, 0.5);
    
    &:last-child {
        border-right: none;
        margin-right: 0;
        padding-right: 0;
    }

    &:hover {
      text-decoration: underline;
    }
  }

  ${responsive.tablet(`
    order: 3;
    justify-content: center;
    
    a {
        border-right: none;
        padding: 0 5px;
    }
    a:not(:last-child)::after {
      content: '|';
      margin-left: 10px;
      color: rgba(255, 255, 255, 0.5);
    }
  `)}
`;


const CopyrightAndSelectorsWrapper = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 15px;
    flex-wrap: nowrap; /* جلوگیری از شکستن خط */
    
    ${responsive.tablet(`
        order: 1;
        flex-direction: column;
        gap: 20px;
    `)}
`;


const CopyrightText = styled.div`
  white-space: nowrap;
  text-align: right;
`;


// --- Navigation Data ---
interface NavItem {
  text: string;
  href: string;
}

interface FooterNavColumn {
  title: string;
  items: NavItem[];
}

const navData: FooterNavColumn[] = [
  {
    title: "Bottle",
    items: [{ text: "Explore the Bottle", href: "#explore-bottle" }],
  },
  {
    title: "Tablets",
    items: [{ text: "Explore LVQ+ Tablets", href: "#explore-tablets" }],
  },
  {
    title: "Science",
    items: [
      { text: "Molecular Hydrogen", href: "#hydrogen" },
      { text: "Supplements", href: "#supplements" },
      { text: "Bottle", href: "#science-bottle" },
      { text: "Water", href: "#water" },
    ],
  },
  {
    title: "LumiVitae",
    items: [
      { text: "About LumiVitae", href: "#about" },
      { text: "Become a Partner", href: "#partner" },
      { text: "Help & FAQs", href: "#faq" },
    ],
  },
];
 
// --- Custom Icons (No changes made as per instructions) ---
const MdiInstagram: React.FC = () => (
  <svg viewBox="0 0 24 24" width="32px" height="32px" fill="currentColor">
    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8A3.6 3.6 0 0 0 20 16.4V7.6A3.6 3.6 0 0 0 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
  </svg>
);

const MdiYoutube: React.FC = () => (
  <svg viewBox="0 0 24 24" width="32px" height="32px" fill="currentColor">
    <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-.79.07-1.69.1-2.62.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83 1.48 1.73-1.73.47-.13 1.33.22 2.65.28.79.07 1.69.1 2.62.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73Z" />
  </svg>
);


const Footer: React.FC = () => {
  const { data: countriesState } = useListCountriesQuery({
    page: 1,
    per_page: 250,
  });
    const [searchQuery, setSearchQuery] = useState("");
    const setUserManuall = useSettingsStore((state) => state.setUserManuall);
    const {
      countries,
      selectedCountry,
      handleSetSelectedCountry,
      isLoading: isCountryLoading,
    } = useCountry();
  const [isCountryOpen, setCountryOpen] = useState(false);

  const filteredCountries = useMemo(() => {
    if (!countriesState?.data) return [];
    return countriesState.data.filter((country) =>
      country?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
    );
  }, [countriesState, searchQuery]);
  const langsLumivitae = [
      {
        id: 1,
        title: "English",
        value: "en",
        icon: <EnglishFlag />,
      },
      {
        id: 2,
        title: "German",
        value: "de",
        icon: <GermanyFlag />,
      },
      {
        id: 3,
        title: "Portuguese",
        value: "pt",
        icon: <PortugalFlag />,
      },
      {
        id: 4,
        title: "Spanish",
        value: "es",
        icon: <SpainFlag />,
      },
      {
        id: 5,
        title: "Polish",
        value: "pl",
        icon: <PolandFlag />,
      },
    ];
      const [selectedLanguage, setSelectedLanguage] = useState(langsLumivitae[0]);
      const [isLangOpen, setLangOpen] = useState(false);
    
  return (
       <>
      <GlobalStyle />
      <FooterWrapper>
        <BackgroundVideo src={footer_bkganim} />
        <ContentContainer>
            <div> {/* Wrapper for top content */}
                <NavLinksContainer>
                    {navData.map((column) => (
                    <NavColumn key={column.title}>
                        <NavTitle>{column.title.toUpperCase()}</NavTitle>
                        {column.items.map((item) => (
                        <NavLinkText key={item.text} href={item.href}>
                            {item.text}
                        </NavLinkText>
                        ))}
                    </NavColumn>
                    ))}
                </NavLinksContainer>
                <img src={logoDefault} style={{width:`100%`, height:100, objectFit:"contain", marginTop:100, marginBottom: 50}}/>
            </div>

            <FooterBottomBar>
                <LegalLinks>
                    <a href="/legals/partner-agreement">Partner</a>
                    <a href="/legals/privacy-policy">Privacy Policy</a>
                    <a href="/legals/shipping-policy">Shipping</a>
                    <a href="/legals/returns-policy">Returns</a>
                    <a href="/legals/terms-and-conditions">Terms of Service</a>
                    <a href="/legals/warranty-policy">Warranty</a>
                </LegalLinks>
                
                <SocialIconsWrapper>
                    <SocialIconLink href="https://www.facebook.com/lumivitae.official" aria-label="Facebook">
                        <RiFacebookFill />
                    </SocialIconLink>
                    <SocialIconLink href="https://www.tiktok.com/@lumivitae_official" aria-label="TikTok">
                        <FaTiktok />
                    </SocialIconLink>
                    <SocialIconLink href="https://www.instagram.com/lumivitae_official" aria-label="Instagram">
                        <MdiInstagram />
                    </SocialIconLink>
                    <SocialIconLink href="https://www.youtube.com/@LumiVitae.Official" aria-label="YouTube">
                        <MdiYoutube />
                    </SocialIconLink>
                </SocialIconsWrapper>

                <CopyrightAndSelectorsWrapper>
                    <CopyrightText>© {new Date().getFullYear()} LumiVitae, Lda</CopyrightText>
                    
                    <SelectorContainer style={{ width: 120, position: 'relative',marginBottom:0 }}>
                        <SelectorItem 
                            style={{ background: "transparent", color: "white", fontSize: 14, width: '100%', justifyContent: 'space-between' }} 
                            onClick={() => setCountryOpen(!isCountryOpen)}
                        >
                            <span>{isCountryLoading ? "Loading..." : selectedCountry?.name || "Select Country"}</span>
                            <ChevronDownIcon color='white' size={18} />
                        </SelectorItem>
                        <DropdownList style={{ position: "absolute", borderWidth: 0, bottom: '120%', left: 0, right: 0 }} $isOpen={isCountryOpen}>
                            <SearchInput
                                type="text"
                                placeholder="Search for a country"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            {filteredCountries.map((country) => (
                                <DropdownItem
                                key={country.id}
                                onClick={() => {
                                    setUserManuall();
                                    handleSetSelectedCountry(country);
                                    setCountryOpen(false);
                                    showToast("Your cart has been cleared due to changing the country.", "info");
                                }}
                                >
                                {country.name}
                                </DropdownItem>
                            ))}
                        </DropdownList>
                    </SelectorContainer>

                    <SelectorContainer style={{ width: 130, position: 'relative' ,marginBottom:0}}>
                        <SelectorItem 
                            style={{ background: "transparent", color: "white", fontSize: 14, width: '100%', justifyContent: 'space-between' }} 
                            onClick={() => setLangOpen(!isLangOpen)}
                        >
                            <span>{selectedLanguage?.title || "Language"}</span>
                            <ChevronDownIcon color='white' size={18} />
                        </SelectorItem>
                        <DropdownList $isOpen={isLangOpen} style={{ position: "absolute", borderWidth: 0, bottom: '120%', left: 0, right: 0 }}>
                            {langsLumivitae.map((lang) => (
                                <DropdownItem
                                key={lang.id}
                                onClick={() => {
                                    setSelectedLanguage(lang);
                                    setLangOpen(false);
                                }}
                                >
                                <AlignItemsCenter>
                                    {lang.icon}
                                    <span style={{marginLeft: 8}}>{lang.title}</span>
                                </AlignItemsCenter>
                                </DropdownItem>
                            ))}
                        </DropdownList>
                    </SelectorContainer>
                </CopyrightAndSelectorsWrapper>
            </FooterBottomBar>
        </ContentContainer>
      </FooterWrapper>
    </>
  );
};

export default Footer;