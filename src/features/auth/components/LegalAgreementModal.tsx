// forget/features/auth/components/LegalAgreementModal.tsx

import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import { UnassignedLegalsResponse } from '@/core/types/api/user';
import { useAssignLegalsMutation } from '@/features/user/hooks/useUserQueries';
import { showToast } from '@/lib/shared/stores/toastStore';
import { ApiError } from '@/core/httpClient/httpClient';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1050;
`;

const ModalContent = styled.div`
  background: white;
  padding: 32px;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
`;

const Title = styled.h2`
  margin-top: 0;
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  margin-bottom: 24px;
  color: #6c757d;
`;

const CheckboxGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
`;

const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 1rem;
`;

const StyledCheckbox = styled.input`
  margin-right: 12px;
  width: 18px;
  height: 18px;
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
`;

const Button = styled.button`
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  flex-grow: 1;

  &.confirm {
    background-color: ${({ theme }) => theme.colors.primary};
    color: white;
  }

  &.leave {
    background-color: transparent;
    border: 1px solid #6c757d;
    color: #6c757d;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

interface LegalAgreementModalProps {
  legals: UnassignedLegalsResponse['data'];
  onConfirm: () => void;
  onCancel: () => void;
}

const formatLegalName = (name: string): string => {
  return name.replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
}

export const LegalAgreementModal: React.FC<LegalAgreementModalProps> = ({ legals, onConfirm, onCancel }) => {
  const legalEntries = Object.entries(legals).filter(([, value]) => Array.isArray(value) && value.length > 0);
  const [checkedState, setCheckedState] = useState<Record<string, boolean>>({});

  const { mutate: assignLegals, isPending } = useAssignLegalsMutation({
    onSuccess: () => {
      showToast('Legals confirmed successfully!', 'success');
      onConfirm();
    },
    onError: (error: ApiError) => {
      showToast(error.message || 'Failed to confirm legals.', 'error');
    },
  });

  const allChecked = useMemo(() => {
    return legalEntries.length > 0 && legalEntries.every(([key]) => checkedState[key]);
  }, [checkedState, legalEntries]);

  const handleCheckboxChange = (key: string) => {
    setCheckedState(prev => ({ ...prev, [key]: !prev[key] }));
  };
  
  const handleConfirm = () => {
    if (!allChecked) {
      showToast('Please accept all terms to continue.', 'warning');
      return;
    }

    const payload = legalEntries.reduce((acc, [key, value]) => {
      acc[key] = value.map(item => item.id);
      return acc;
    }, {} as Record<string, number[]>);

    assignLegals(payload);
  };

  return (
    <ModalOverlay>
      <ModalContent>
        <Title>Legals</Title>
        <Subtitle>To log in and place orders, please confirm the terms.</Subtitle>
        <CheckboxGroup>
          {legalEntries.map(([key, value]) => (
            <CheckboxLabel key={key}>
              <StyledCheckbox
                type="checkbox"
                checked={!!checkedState[key]}
                onChange={() => handleCheckboxChange(key)}
              />
              I have read and agree with {formatLegalName(key)}
            </CheckboxLabel>
          ))}
        </CheckboxGroup>
        <ButtonGroup>
          <Button className="leave" onClick={onCancel} disabled={isPending}>
            Don't confirm and leave the page
          </Button>
          <Button className="confirm" onClick={handleConfirm} disabled={!allChecked || isPending}>
            {isPending ? 'Confirming...' : 'Confirm and log in'}
          </Button>
        </ButtonGroup>
      </ModalContent>
    </ModalOverlay>
  );
};