// new project/features/Checkout/page/components/CheckoutReviewPage.styles.ts
// CheckoutReviewPage.styles.ts

import AddIconSVG from '@/lib/shared/components/Besic/Icon/AddIcon';
import EditAddressIcon from '@/lib/shared/components/Besic/Icon/EditAddressIcon';
import { RadioGroup } from 'radix-ui';
import styled, { keyframes } from 'styled-components';
// ————— NEW/UPDATED —————

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 10px;
  border-bottom: 1px solid #BBE4EC; /* Line 5 */
`;

export const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 300;              /* وزن فیگما */
  color: #072C3D;
  margin: 0;
`;

export const EditLink = styled.button`
  background: none;
  border: 0;
  padding: 0;
  font-size: 14px;
  color: #60C9DA;                /* رنگ فیگما */
  text-decoration: underline;    /* “Edit” لینک */
  cursor: pointer;
`;

export const AddressDetails = styled.div`
  font-size: 14px;               /* فیگما */
  line-height: 1.2;              /* 120% */
  color: #072C3D;                /* متن تیره طبق طرح */
  display: flex;
  flex-direction: column;
  gap: 4px;

  & > span {
    display: block;
    word-break: break-word;
  }
`;

export const ActionsContainer = styled.div`
  margin-top: auto;              /* می‌چسبد به پایین کارت */
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const ChangeAddressButton = styled.button`
  /* دکمه بیضی Choose Another مطابق فیگما */
  background: transparent;
  color: #3A7A90;
  border: 1px solid #60C9DA;
  border-radius: 100px;
  padding: 9px 20px 10px;
  height: 39px;                  /* نزدیک به ابعاد فیگما */
  font-size: 16px;
  font-weight: 300;
  line-height: 20px;
  cursor: pointer;
`;

export const IconTray = styled.div`
  display: flex;
  gap: 8px;
`;
// انیمیشن برای درخشش اسکلت
const skeletonAnimation = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

// کامپوننت اسکلتی برای نمایش در حالت لودینگ
export const SkeletonCard = styled.div`
  background-color: #f0f0f0;
  border-radius: 12px;
  padding: 24px;
  min-height: 190px; // ارتفاع مشابه کارت آدرس
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const SkeletonLine = styled.div<{ width?: string; height?: string }>`
  width: ${({ width }) => width || '100%'};
  height: ${({ height }) => height || '20px'};
  background-color: #e0e0e0;
  border-radius: 4px;
  background-image: linear-gradient(90deg, #e0e0e0, #f0f0f0, #e0e0e0);
  background-size: 200px 100%;
  animation: ${skeletonAnimation} 1.5s infinite linear;
`;
// Main Page Wrapper

export const  Background= styled.div`
   /* مطابق فایگما */
  --lv-bg0: #F7FFFF;
  --lv-bg1: #EAF9F9;
  background: linear-gradient(246.23deg, var(--lv-bg0) 2.51%, var(--lv-bg1) 96.64%);
`
export const CheckoutPageWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-top:50px;
  padding: 40px;
    /* مطابق فایگما */
  --lv-bg0: #F7FFFF;
  --lv-bg1: #EAF9F9;
  background: linear-gradient(246.23deg, var(--lv-bg0) 2.51%, var(--lv-bg1) 96.64%);
  font-family: 'Outfit', sans-serif;
  color: #072C3D;

  @media (max-width: 1024px) { // Breakpoint adjusted for better tablet view
    flex-direction: column;
    align-items: stretch; // Ensure children take full width
    padding: 20px;
  }

  @media (max-width: 480px) {
    padding: 10px;
  }
`;

// Left Column
export const MainContent = styled.main`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 800px;
  
  @media (max-width: 1024px) {
    max-width: none; // Remove max-width when stacked
  }
`;

// Right Column (Sidebar)
export const Sidebar = styled.aside`
  width: 100%;
  max-width: 350px;
  display: flex;
  flex-direction: column;
  
  @media (max-width: 1024px) {
    max-width: none; // Remove max-width when stacked
  }
`;

// Generic Card for Sections
export const SectionCard =styled.div`
  background-color: #fff;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 150px; /* یک ارتفاع حداقلی برای تراز بودن کارت‌ها */
`;

export const IconButton = styled.button`
  background-color: transparent;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  flex-shrink: 0;

  &:hover {
    background-color: ${({ theme }) => theme.colors.backgroundLight};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;


// Address Cards
export const AddressRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr; // This was already correctly responsive
  }
`;




export const EditIcon = styled(EditAddressIcon)`
  width: 18px;
  height: 18px;
  color: ${({ theme }) => theme.colors.text};
`;

export const AddIcon = styled(AddIconSVG)`
  width: 18px;
  height: 18px;
  color: ${({ theme }) => theme.colors.text};
`;

// Highlighted Text (e.g., Shipping Service)
export const HighlightText = styled.span`
  color: #1C1F23;
  font-weight: 500;
`;

// Accordion-like Header
export const AccordionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
`;

export const AccordionIcon = styled.span`
  font-size: 12px;
  color: #555;
`;

// Inputs and Buttons
export const InputRow = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;
  
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;


export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

export const InputLabel = styled.label`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textGrey};
  font-weight: 500;
`;


export const TextAreaIcon = styled.span`
    position: absolute;
    right: 15px;
    bottom: 15px;
    color: #9CA3AF;
`;

// Shopping Cart Section
export const ShoppingCartSection = styled.div`
    margin-top: 20px;
`;

export const SectionTitle = styled.h2`
    font-size: 22px;
    font-weight: 600;
    margin-bottom: 20px;
`;

export const CartItemCard = styled(SectionCard)`
    display: flex;
    align-items: center;
    gap: 20px;
flex-direction: row;

    @media (max-width: 480px) {
      flex-direction: column;
      align-items: flex-start;
      gap: 15px;
    }
`;

export const CartItemImage = styled.img`
    width: 64px;
    height: 64px;
    border-radius: 6px;
    object-fit: cover;
    
    @media (max-width: 480px) {
      width: 100%;
      height: 120px; // A bit more height for the main product image
    }
`;

export const CartItemInfo = styled.div`
    flex-grow: 1;
`;

export const CartItemName = styled.h4`
    font-size: 16px;
    font-weight: 600;
    margin: 0;
`;

export const CartItemArticle = styled.p`
    font-size: 14px;
    color: #6B7280;
    margin: 4px 0;
`;

export const CartItemQuantity = styled.p`
    font-size: 14px;
    color: #1F2937;
    margin: 0;
`;

export const CartItemPrice = styled.p`
    font-size: 18px;
    font-weight: 600;

    @media (max-width: 480px) {
      align-self: flex-end; // Keep price to the right in column layout
    }
`;

// Sidebar - Overview Card
export const OverviewCard = styled(SectionCard)``;

export const OverviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

export const BackToCartLink = styled.a`
  font-size: 14px;
  color: #0ea5e9;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

export const PriceRow = styled.div<{ isTotal?: boolean }>`
  display: flex;
  justify-content: space-between;
  font-size: 16px;
  margin-bottom: 12px;
  color: ${({ isTotal }) => (isTotal ? '#1C1F23' : '#555')};
  font-weight: ${({ isTotal }) => (isTotal ? 'bold' : 'normal')};
  
  span:last-child {
    font-weight: 500;
    color: #1C1F23;
  }
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid #EAEAEA;
  margin: 15px 0;
`;

export const TaxInfo = styled.p`
  font-size: 12px;
  color: #9CA3AF;
  text-align: right;
  margin-top: -8px;
  margin-bottom: 20px;
`;

export const CheckoutNowButton = styled.button`
  width: 100%;
  background-color: #072C3D;
  color: white;
  border: none;
  padding: 15px;
  border-radius: 100px;
  font-size: 18px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

export const TermsText = styled.p`
  font-size: 12px;
  color: #6B7280;
  line-height: 1.5;
  text-align: center;
  margin-top: 15px;
`;

export const RadioOption = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

export const RadioLabel = styled.label`
  font-size: 1rem;
  font-weight: 600;

  span {
    font-weight: 400;
    font-size: 0.875rem;
  }
`;


export const AddressCard = styled(SectionCard)`
  border-radius: 20px;          /* فیگما */
  min-height: 313px;            /* نزدیک به ابعاد فیگما - واکنش‌گرا باقی می‌ماند */
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
// رنگ‌ها برای سهولت
const RADIO_OFF_BG = '#E8F5F7';
const RADIO_OFF_BORDER = '#BBE4EC';
const RADIO_ON_BG = '#60C9DA';
const RADIO_ON_BORDER = '#3A7A90';

export const RadioOptionsSection = styled.div`
  background: #fff;
  border-radius: 20px;          /* مطابق Rectangle 48 */
  min-height: 123px;            /* مطابق فیگما */
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 24px;
`;

export const RadioGroupWrapper = styled.div`
  display: flex;
  gap: 28px;                    /* فاصله بین گزینه‌ها */
`;

export const RadioInputGroup = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 18px;
`;

export const RadioGroupRoot = styled(RadioGroup.Root)`
  display: flex;
  flex-direction: row;
  gap: 28px;
`;

// دایره‌ها دقیقاً مثل Ellipseهای فیگما (حلقه 5px)
export const RadioGroupItem = styled(RadioGroup.Item)`
  all: unset;
  width: 30px;                  /* 20px + 5px*2 برای حلقه */
  height: 30px;
  border-radius: 50%;
  background: ${RADIO_OFF_BG};
  border: 5px solid ${RADIO_OFF_BORDER};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform .08s ease;

  &[data-state="checked"] {
    background: ${RADIO_ON_BG};
    border-color: ${RADIO_ON_BORDER};
  }

  &[data-disabled="true"] {
    opacity: .5;
    cursor: not-allowed;
  }

  &:active { transform: scale(.96); }
`;

// اندیکاتور داخلی لازم نداریم (دایره کاملاً پر می‌شود)
export const RadioGroupIndicator = styled(RadioGroup.Indicator)`
  display: none;
`;

export const Label = styled.label`
  font-size: 18px;              /* مطابق فیگما */
  font-weight: 300;
  line-height: 120%;
  color: #072C3D;
`;

export const RadioItemWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
`;

export const OptionsSection = styled(SectionCard)`
  border-radius: 20px;
  max-width: 792px;          /* واکنش‌گرا می‌ماند */
  min-height: 380px;
  padding: 32px 24px;
  gap: 15px;
`;

// برچسب‌ها همان قبلی OK است (InputLabel)

// ردیف ورودی + دکمه (همان کانتینر فعلی؛ فقط چیدمان بهتر)
export const InputWithButton = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
  width: 100%;
`;

// خود اینپوت داخل باکس آبی‌کم‌رنگ (Frame 68)
export const StyledInput = styled.input`
  width: 100%;
  height: 42px;
  padding: 10px 15px;
  border: 0;
  border-radius: 5px;
  background: #EAF9F9;
  font-size: 18px;
  font-weight: 300;
  color: #072C3D;
  outline: none;
`;

// textarea معادل Frame 68 (120px ارتفاع)
export const StyledTextArea = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: 10px 15px;
  border: 0;
  border-radius: 5px;
  background: #EAF9F9;
  font-size: 18px;
  font-weight: 300;
  color: #072C3D;
  resize: vertical;
  outline: none;
`;

// دکمه "Set" به‌صورت قرص‌مانند مطابق فیگما
export const SetButton = styled.button`
  background: #60C9DA;
  color: #03171F;
  border: 1px solid #60C9DA;
  border-radius: 100px;
  height: 39px;
  padding: 9px 20px 10px;
  min-width: 63px;
  font-size: 16px;
  font-weight: 300;
  line-height: 20px;
  cursor: pointer;
  transition: opacity .15s ease;

  &:hover { opacity: .9; }
  &:disabled { opacity: .6; cursor: not-allowed; }
`;