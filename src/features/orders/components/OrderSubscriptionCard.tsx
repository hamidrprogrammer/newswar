import React from "react";
import styled, { css } from "styled-components";
import { OrderSubscription } from "@/core/types/api/order";
import { FiEye, FiXCircle } from "react-icons/fi";
import { useCancelOrderSubscriptionMutation } from "../hooks/useOrderQueries";
import { showToast } from "@/lib/shared/stores/toastStore";
const fig = {
  blueDark: '#072C3D',
  cyan: '#60C9DA',
  cyanBorder: '#BBE4EC',
  textMuted: '#A7B1B9',
  textDark: '#03171F',
  white: '#FFFFFF',
};
const CardWrapper = styled.div`
 
  border-radius: 12px;
  padding: 24px;
  padding-left:5px;
  
    display: flex;
    justify-content: space-around;
  gap: 20px;
  align-items: center;
  border-bottom: 1px solid ${fig.cyanBorder};;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  }
`;

const InfoBlock = styled.div``;
const Label = styled.p`
  color: ${({ theme }) => theme.colors.textGrey};
  font-size: 0.9rem;
  margin: 0 0 4px 0;
`;
const Value = styled.p`
  color: ${({ theme }) => theme.colors.primaryDark};
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
`;

const StatusBadge = styled.span<{ status?: string }>`
  border-radius: 100px;
  
  font-size: 1.0rem;
  text-transform: capitalize;

  ${({ status = "" }) => {
    switch (status?.toLowerCase()) {
      case "subscription":
        return css`
     
          color: ${fig.cyan};
        `;
      case "canceled":
      case "cancelled":
        return css`
          background-color: #fee2e2;
          color: #991b1b;
        `;
      default:
        return css`
          background-color: #fef3c7;
          color: #92400e;
        `;
    }
  }}
`;

const ActionsContainer = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  width:300px;
`;

const ActionButton = styled.button`
  background: none;
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  color: ${({ theme }) => theme.colors.textDark};
  padding: 8px 16px;
  border-radius: 50px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content:center;
  background-color:${fig.cyan};
  gap: 8px;
    width: 150px;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.primary};
    color: white;
  }

  &.view {
    border: 1px solid ${({ theme }) => theme.colors.primary};
  }
  &.cancel {
    border: 1px solid #CB9696;
      background-color:transparent;

    &:hover {
      background-color: #CB9696;
    }
  }
`;

interface OrderSubscriptionCardProps {
  subscription: OrderSubscription;
  onViewDetails: () => void;
  onCancel: () => void;
}

export const OrderSubscriptionCard: React.FC<OrderSubscriptionCardProps> = ({
  subscription,
  onViewDetails,
  onCancel,
}) => {
  const {
    id,
    orderStatus,
    total_gross_amount_string,
    currency,
    created_at,
    positions,
  } = subscription;

  // Placeholder for cancel logic
  const handleCancel = () => {
    onCancel();
  };

  return (
    <CardWrapper data-aos="fade-up">
      <InfoBlock>
        <Label>Number</Label>
        <Value>{id}</Value>
      </InfoBlock>
      <InfoBlock>
        <Label>Issued on</Label>
        <Value>{new Date(created_at).toLocaleDateString()}</Value>
      </InfoBlock>
      <InfoBlock>
        <Label>Total Price</Label>
        <Value>{total_gross_amount_string}</Value>
      </InfoBlock>
      <InfoBlock>
        <Label>Status</Label>
        <Value>
          <StatusBadge status={orderStatus.slug}>
            {orderStatus.slug}
          </StatusBadge>
        </Value>
      </InfoBlock>
      <ActionsContainer>
        <ActionButton className="view" onClick={onViewDetails}>
          <FiEye />
          View Details
        </ActionButton>
        {orderStatus.slug.toLowerCase() != "canceled" && (
          <ActionButton className="cancel" onClick={handleCancel}>
            {/* <FiXCircle /> */}
            Cancel Order
          </ActionButton>
        )}
      </ActionsContainer>
    </CardWrapper>
  );
};
