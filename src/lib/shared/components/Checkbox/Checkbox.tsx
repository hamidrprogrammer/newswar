import styled from "styled-components";

const CheckboxContainer = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;
  position: relative;
`;

const HiddenCheckbox = styled.input.attrs({ type: "checkbox" })`
  border: 0;
  clip: rect(0 0 0 0);
  clippath: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`;

const StyledCheckboxBox = styled.span<{ checked: boolean }>`
  display: inline-block;
  width: 18px;
  height: 18px;
  background: ${({ checked, theme }) =>
    checked ? theme.colors.primaryDark : "#fff"};
  border: 2px solid ${({ theme }) => theme.colors.primary};
  border-radius: 4px;
  transition: all 150ms;

  ${CheckboxContainer}:hover & {
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

const Checkbox = ({
  id,
  checked,
  onChange,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) => (
  <CheckboxContainer htmlFor={id}>
    <HiddenCheckbox
      id={id}
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
    />
    <StyledCheckboxBox checked={checked} />
  </CheckboxContainer>
);
export default Checkbox;
