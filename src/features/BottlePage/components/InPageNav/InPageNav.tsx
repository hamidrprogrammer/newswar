import React, { useState } from 'react';
import * as S from './InPageNav.styles';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/core/hooks/useIsMobile';
import { IoIosArrowDown } from 'react-icons/io';

interface NavItem {
  label: string;
  targetId: string;
}

const navItems: NavItem[] = [
  { label: 'Frequency', targetId: 'frequency-intro-section' },
  { label: 'Chromotherapy', targetId: 'chromotherapy-intro-section' },
  { label: 'Hydrogen', targetId: 'molecular-hydrogen-section' },
  { label: 'Magnetic Field', targetId: 'magnetic-field-info-section' },
];

const InPageNav: React.FC = () => {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState<NavItem>(navItems[0]);

  const handleLinkClick = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectChange = (item: NavItem) => {
    setSelectedItem(item);
    handleLinkClick(item.targetId);
  };

  const handleBuyBottleClick = () => {
    navigate('/products-bottle/1');
  };

  return (
    <S.NavWrapper >
      {isMobile ? (
        <S.DropdownWrapper>
          <S.DropdownButton>
            {selectedItem.label}
            <IoIosArrowDown size={16} />
            <S.DropdownMenu>
              {navItems.map((item) => (
                <S.DropdownItem
                  key={item.label}
                  onClick={() => handleSelectChange(item)}
                >
                  {item.label}
                </S.DropdownItem>
              ))}
            </S.DropdownMenu>
          </S.DropdownButton>
        </S.DropdownWrapper>
      ) : (
        <S.LinksGroup>
          {navItems.map((item) => (
            <S.NavLink key={item.label} onClick={() => handleLinkClick(item.targetId)}>
              {item.label}
            </S.NavLink>
          ))}
        </S.LinksGroup>
      )}
      <S.BuyButton onClick={handleBuyBottleClick}>Buy bottle</S.BuyButton>
    </S.NavWrapper>
  );
};

export default InPageNav;
