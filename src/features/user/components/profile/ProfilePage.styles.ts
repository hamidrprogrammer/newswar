import styled from 'styled-components';


export const ProfilePageWrapper = styled.div`
    background: linear-gradient(246.23deg, #f7ffff 2.51%, #eaf9f9 96.64%);
    display: flex
;
    min-height: 100vh;
    padding: 40px;
    gap: 30px;
    padding-top: 100px;

`;

export const MainContent = styled.main`
  flex-grow: 1;
  width: 100%;

`;
export const LoadingState = styled.div`
  padding: 32px;
`;

export const ErrorState = styled.div`
  color: ${({ theme }) => theme.colors.accentRed};
  padding: 32px;
`;