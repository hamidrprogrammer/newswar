// ge/new project/features/storeCredit/components/StoreCreditListPage.styles.ts
import styled from 'styled-components';

export const Wrapper = styled.div`
  font-family: ${({ theme }) => theme.typography.fontFamily};
`;

export const CreditsGrid = styled.div`
  gap: 24px;
  margin-top: 24px;

  
`;

export const EmptyState = styled.div`
    text-align: center;
    padding: 48px;
    color: ${({ theme }) => theme.colors.textDark};
    background-color: ${({ theme }) => theme.colors.white};
    border-radius: 12px;
    margin-top: 24px;
`;