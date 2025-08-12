import styled from "styled-components";

// ظرف کلی: ستون + لیبل زیر کنترل
export const SelectorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
`;

// ردیف دکمه‌ها و عدد (خودِ باکس بیرونی را در Checkout با QtyBox داده‌ای)
export const QuantityControls = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 14px;
  background: transparent;
`;

export const QuantityButton = styled.button`
  width: 32px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 8px;
  transition: transform 0.1s ease, opacity 0.2s ease, background-color 0.2s ease;

  &:hover:not(:disabled) { background: rgba(0,0,0,0.04); }
  &:active:not(:disabled) { transform: translateY(1px); }
  &:disabled { opacity: 0.4; cursor: not-allowed; }
`;

export const QuantityNumberDisplay = styled.span`
  min-width: 16px;
  text-align: center;
  font-family: 'Outfit', sans-serif;
  font-weight: 400;
  font-size: 18px;       /* فیگما */
  line-height: 120%;
  color: #1C1F23;
`;

export const QuantityLabelText = styled.span`
  font-family: 'Outfit', sans-serif;
  font-weight: 400;
  font-size: 12px;       /* فیگما */
  line-height: 120%;
  color: #A7B1B9;        /* فیگما */
`;

// آیکن‌ها مطابق رنگ/ضخامت فیگما
export const MinusIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="12" height="6" viewBox="0 0 12 6" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M1 3H11" stroke="#A7B1B9" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M6 1V11M1 6H11" stroke="#A7B1B9" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
