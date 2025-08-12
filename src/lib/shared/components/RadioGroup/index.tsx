'use client';

import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { Circle } from 'lucide-react';
import * as React from 'react';
import styled from 'styled-components';

const StyledRadioGroup = styled(RadioGroupPrimitive.Root)`
  display: grid;
  gap: 0.5rem;
`;

const StyledRadioGroupItem = styled(RadioGroupPrimitive.Item)`
  aspect-ratio: 1 / 1;
  height: 1rem;
  width: 1rem;
  border-radius: 9999px;
  border: 1px solid ${({ theme }) => theme.colors.primary || '#000'};
  color: ${({ theme }) => theme.colors.primary || '#000'};
  ring-offset-color: ${({ theme }) => theme.colors.background || '#fff'};
  outline: none;

  &[data-state="checked"] {
    color: ${({ theme }) => theme.colors.primary || "#000"};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  display: flex;
  align-items: center;
  justify-content: center;
`;

const StyledIndicator = styled(RadioGroupPrimitive.Indicator)`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StyledCircle = styled.div`
  height: 0.5rem;
  width: 0.5rem;
  border-radius: 50%;
  background-color: currentColor;
`;

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>((props, ref) => {
  return <StyledRadioGroup {...props} ref={ref} />;
});
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(({ children, ...props }, ref) => {
  return (
    <StyledRadioGroupItem ref={ref} {...props}>
      <StyledIndicator>
        <StyledCircle />
      </StyledIndicator>
    </StyledRadioGroupItem>
  );
});
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

export { RadioGroup, RadioGroupItem };
