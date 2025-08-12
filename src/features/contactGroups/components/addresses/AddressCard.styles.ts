import styled from 'styled-components';

export const CardWrapper = styled.div`
  background: rgba(206, 236, 241, 0.5);
  border-radius: 20px;
  padding: 30px 60px;
  margin-bottom: 8px;

`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 30px;

  
`;

export const AddressType = styled.h3`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 24px;
  line-height: 1.2;
  color: #072C3D;
  margin: 0;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  padding: 9px 20px 10px;
  height: 39px;
  border-radius: 100px;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  cursor: pointer;
  transition: opacity 0.2s;
  white-space: nowrap;

  &:hover {
    opacity: 0.85;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

export const PrimaryButton = styled(ActionButton)`
  background: #60C9DA;
  border: 1px solid #60C9DA;
  color: #03171F;
`;

export const SecondaryButton = styled(ActionButton)`
  background: transparent;
  border: 1px solid #60C9DA;
  color: #03171F;
`;

export const DeleteButton = styled(ActionButton)`
  background: transparent;
  border: 1px solid #CB9696;
  color: #684E4E;
`;

export const CardBody = styled.div`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 1.5;
  color: #072C3D;
`;

export const AddressString = styled.p`
  margin: 0 0 10px 0;
`;

export const Phone = styled.p`
  margin: 0;
`;
