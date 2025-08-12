// Create a new file: gemni/features/user/components/profile/ChangePassword.styles.ts
import styled from 'styled-components';

export const ChangePasswordWrapper = styled.div`
  background: rgba(206, 236, 241, 0.5);
  border-radius: 20px;
  padding: 40px 60px;
  margin-top: 40px;

 
`;

export const Title = styled.h2`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 24px;
  color: #072C3D;
  margin: 0 0 20px 0;
`;

export const FormContainer = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-grow: 1;
  min-width: 200px;
`;

export const Label = styled.label`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  color: #A7B1B9;
`;

export const Input = styled.input`
  background: #FFFFFF;
  border-radius: 5px;
  border: 1px solid #BBE4EC;
  padding: 8px 10px;
  height: 38px;
  font-family: 'Outfit', sans-serif;
  font-size: 18px;
  color: #072C3D;
  width: 100%;

  &:focus {
    outline: none;
    border-color: #60C9DA;
  }
`;

export const SaveButton = styled.button`
  padding: 9px 20px 10px;
  height: 39px;
  background: #60C9DA;
  border-radius: 100px;
  border: none;
  font-family: 'Outfit', sans-serif;
  font-size: 16px;
  color: #03171F;
  cursor: pointer;
  transition: opacity 0.2s;
  
  &:hover {
    opacity: 0.9;
  }
`;