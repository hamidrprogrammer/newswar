import { Select } from 'radix-ui';
import styled from 'styled-components';

export const Card = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0,0,0,.05);

  @media (min-width: 1280px) { padding: 32px; }
`;

/** Grid that matches Figma spacing (40px column gap) and 185px min column */
export const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
  gap: 16px 40px; /* row gap 16, column gap 40 */
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;


export const StyledForm = styled.form`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
  gap: 16px 40px;
`;

export const StyledInput = styled.input`
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px; /* close to Figma 5px radius */
  font-size: 16px;
  color: #072C3D;
  background: #fff;
`;

export const ErrorMessage = styled.span`
  color: ${({ theme }) => theme.colors.accentRed};
  font-size: 12px;
`;

export const VATWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ValidateButton = styled.button`
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  background: #fff;
  cursor: pointer;
`;

export const ButtonContainer = styled.div`
  grid-column: 1 / -1; /* full width row */
  display: flex;
  justify-content: flex-end;
  margin-top: 4px;
`;

export const SaveButton = styled.button`
  padding: 9px 20px 10px;
  min-height: 39px;
  border: 0;
  border-radius: 100px; /* Figma pill */
  color: #03171F;
  background: #60C9DA; /* Figma */
  font-weight: 600;
  cursor: pointer;

  @media (max-width: 768px) {
    width: 100%;
  }
`;


export const InfoWrapper = styled.div`
  padding-bottom: 30px;
  border-bottom: 1px solid #BBE4EC;
  margin-bottom: 30px;
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 40px;

  
`;

export const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Label = styled.span`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  color: #A7B1B9;
`;
export const SelectTrigger = styled(Select.Trigger)`
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 4px;
  padding: 0 15px;
  font-size: 14px;
  line-height: 1;
  height: 35px;
  gap: 5px;
  background-color: white;
  color: #333;
  border: 1px solid #ccc;
  width: 100%;

  &:hover {
    background-color: #f9f9f9;
  }

  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }
`;



export const SelectContent = styled(Select.Content)`
  overflow: hidden;
  background-color: white;
  border-radius: 6px;
  border: 1px solid #eee;
  box-shadow: 0px 10px 38px -10px rgba(22, 23, 24, 0.35), 0px 10px 20px -15px rgba(22, 23, 24, 0.2);
  z-index: 50; // Ensure it appears above other content
`;

export const SelectViewport = styled(Select.Viewport)`
  padding: 5px;
  max-height: 200px; // Make content scrollable if it's too long
`;

export const SelectItem = styled(Select.Item)`
  font-size: 14px;
  line-height: 1;
  color: #333;
  border-radius: 3px;
  display: flex;
  align-items: center;
  height: 25px;
  padding: 0 35px 0 25px;
  position: relative;
  user-select: none;
  cursor: pointer;

  &[data-highlighted] {
    outline: none;
    background-color: #007bff;
    color: white;
  }
`;

export const SelectItemIndicator = styled(Select.ItemIndicator)`
  position: absolute;
  left: 0;
  width: 25px;
  display: inline-flex;
  align-items: center;
  justify-content: center;`
export const Value = styled.span`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  color: #072C3D;
`;