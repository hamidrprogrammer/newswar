// src/components/shared/Layout.tsx

import styled from 'styled-components';
export const Back = styled.div`
  /* مطابق فایگما */
  --lv-bg0: #F7FFFF;
  --lv-bg1: #EAF9F9;
  background: linear-gradient(246.23deg, var(--lv-bg0) 2.51%, var(--lv-bg1) 96.64%);
 
  min-height: 100vh;

`;
export const PageContainer = styled.div`
  /* مطابق فایگما */
  --lv-bg0: #F7FFFF;
  --lv-bg1: #EAF9F9;
  background: linear-gradient(246.23deg, var(--lv-bg0) 2.51%, var(--lv-bg1) 96.64%);
  color: ${({ theme }) => theme.colors.textDark};
  font-family: 'Outfit', system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  min-height: 100vh;
  margin-top: 60px; /* فاصله از هدر موجود */
  padding: 40px 24px 0;
`;
export const TopBar = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: ${({ theme }) => theme.spacing.xl};
`;

export const PageTitle = styled.h1`
  /* Your bag total is $498.00 */
  font-weight: 300;
  font-size: clamp(22px, 2.2vw, 30px);
  line-height: 1.2;
  padding-left:300px;
  color: #072C3D;
  margin: 6px 0 22px;
`;

export const PageLayout = styled.div`
  /* این صفحه طبق طرح یک‌ستونه است */
  grid-template-columns: 1fr;
  row-gap: 24px;
  align-items: start;
  max-width: 910px;   /* دقیق طرح */
  margin: 0 auto 64px;

  @media (max-width: 768px) {
    row-gap: 16px;
    margin-bottom: 40px;
  }
`;
export const LeftSection = styled.main``;

export const RightSection = styled.aside`
  position: sticky;
  top: ${({ theme }) => theme.spacing.xl}; /* Sticky sidebar for long item lists */
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  width: 100%; // Ensure it takes full width when stacked
`;

export const Card = styled.div`
  border-radius: 20px;                      /* طبق فایگما */
  padding: 24px;

  @media (min-width: 768px) {
    padding: 32px;
  }
`;