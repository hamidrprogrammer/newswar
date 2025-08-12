// features/Checkout/page/components/OrderSummary.tsx

import React, { useEffect, useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { Card } from "./Layout";
import { UserInvoiceContactGroup } from "@/core/types/api/user";
import { Link } from "react-router-dom";
import type { CheckoutSummaryData } from "@/core/types/api/checkout";
const SummaryContainer = styled(Card)`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background:#ffff;
`;
const CheckoutButton = styled.button`
  align-self: flex-start;     /* سمت چپ کارت مثل طرح */
  width: auto;
  min-width: 120px;
  padding: 9px 20px 10px;
  font-size: 16px;
  font-weight: 300;
  line-height: 20px;
  color: #03171F;
  background: #60C9DA;
  border: 1px solid #60C9DA;
  border-radius: 100px;
  cursor: pointer;
  transition: opacity .2s;

  &:hover { opacity: .9; }
  &:disabled { opacity: .5; cursor: not-allowed; }
`;
const SummaryTitle = styled.h2`
  font-size: 18px;
  font-weight: 300;
  color: #072C3D;
  margin-bottom: 6px;
`;

const Row = styled.div<{ isTotal?: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #A7B1B9;

  ${({ isTotal }) =>
    isTotal &&
    `
      font-size: 18px;
      color: #072C3D;
      font-weight: 300;
      margin-top: 8px;
    `}
`;

/* خط‌های جداکننده مثل فایگما */
const Separator = styled.hr`
  border: none;
  border-top: 1px solid #BBE4EC;
  margin: 12px 0;
`;

const TermsText = styled.p`
  font-size: 12px;
  color: #A7B1B9;
  margin-top: 10px;

  a { color: #3A7A90; text-decoration: underline; }
`;
// A simple spinner animation
const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

// Styled component for the loading spinner
const Spinner = styled.div`
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: ${spin} 1s linear infinite;
`;

const LoadingOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
  border-radius: ${({ theme }) => theme.borderRadius.large};
`;

const Label = styled.span`
  color: ${({ theme }) => theme.colors.greyDark};
      line-height: 30px;
    font-size: 15px;
`;

const Value = styled.span`
  color: ${({ theme }) => theme.colors.textDark};
  font-weight: ${({ theme }) => theme.typography.fontWeights.medium};
`;

const TaxDisclaimer = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textGrey};
  margin-top: ${({ theme }) => theme.spacing.xs};
`;


interface SummaryRowProps {
  label: string;
  value: string;
  isTotal?: boolean;
}
const SummaryRow: React.FC<SummaryRowProps> = ({
  label,
  value,
  isTotal = false,
}) => (
  <Row isTotal={isTotal}>
    <Label>{label}</Label>
    <Value>{value}</Value>
  </Row>
);
interface OrderSummaryProps {
  onCheckout: () => void;
  deliveryContactGroup: UserInvoiceContactGroup | null;
  countryId: number | null;
  isLoading: boolean;
  isHide: boolean;
  title: string;
  deliveryContactGroupId: number | null;
  summary?: CheckoutSummaryData;
  isSummaryLoading?: boolean;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  deliveryContactGroup,
  onCheckout,
  deliveryContactGroupId,
  countryId,
  isLoading,
  isHide,
  title,
  summary,
  isSummaryLoading,
}) => {
  const [isCalculating, setIsCalculating] = useState(false);

  const hasTax = deliveryContactGroup?.country?.iso2 === "US";

  useEffect(() => {
    setIsCalculating(!!isSummaryLoading);
  }, [isSummaryLoading]);
  return (
    <SummaryContainer>
      {/* Show overlay when loading */}
      {isCalculating && (
        <LoadingOverlay>
          <Spinner />
        </LoadingOverlay>
      )}
      
      <div style={{ filter: isCalculating ? 'blur(2px)' : 'none', transition: 'filter 0.3s ease' }}>
        <SummaryTitle>Order Overview</SummaryTitle>
        <Separator />
{deliveryContactGroup ? (
          <SummaryRow
            label="Products VAT"
            value={summary?.total_vat_price_string || "-"}
          />
        ) : null}
        <SummaryRow
          label="Products Net"
          value={summary?.total_products_net_price_string || "-"}
        />
        <SummaryRow
          label="Subtotal"
          value={summary?.total_products_gross_price_string || "-"}
        />

        {deliveryContactGroup ? (
          <SummaryRow
            label="Shipping"
            value={summary?.shipping_gross_price_string || "-"}
          />
        ) : null}

<Separator />

        <Row isTotal={true}>
          <Label style={{fontSize:20,color:"black"}}>Total Price</Label>
          <Value>{summary?.total_price_string || "-"}</Value>
        </Row>

        {summary ? (
          <TaxDisclaimer>
            {!hasTax ? "*inkl. ges. MwSt." : "*Inc Tax"} &nbsp;(
            {summary.vat}% = {summary.total_vat_price_string})
          </TaxDisclaimer>
        ) : null}
  <TermsText>
          By pressing this button you'll agree with&nbsp;
          <Link to="/legals/terms-and-conditions">Term of Conditions</Link>,&nbsp;
          <Link to="/legals/warranty-policy">Right of Withdrawal</Link>{" "}
          &amp;&nbsp;
          <Link to="/legals/privacy-policy">Data protection declaration</Link>.
        </TermsText>
        {isHide == false ? (
          <CheckoutButton onClick={onCheckout} isLoading={isLoading}>
            {title}
          </CheckoutButton>
        ) : null}
      
      </div>
    </SummaryContainer>
  );
};