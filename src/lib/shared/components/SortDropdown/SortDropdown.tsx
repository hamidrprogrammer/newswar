// lib/shared/components/SortDropdown/SortDropdown.tsx
import React from 'react';
import styled from 'styled-components';

const SelectWrapper = styled.div`
  position: relative;
  width: 165px;  /* Figma */
  height: 39px;  /* Figma */

  /* Custom chevron (10x5) with #072C3D, flipped like Figma matrix */
  &::after {
    content: '';
    position: absolute;
    right: 20px;
    top: 50%;
    width: 10px;
    height: 5px;
    transform: translateY(-50%) rotate(180deg);
    background: url("data:image/svg+xml;utf8,\
      <svg xmlns='http://www.w3.org/2000/svg' width='10' height='5' viewBox='0 0 10 5' fill='none'>\
        <path d='M1 1L5 4L9 1' stroke='%23072C3D' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>\
      </svg>") no-repeat center/contain;
    pointer-events: none;
  }
`;

const StyledSelect = styled.select`
  width: 100%;
  height: 39px;
  padding: 9px 40px 10px 20px; /* space for chevron at right */
  border: 1px solid #60C9DA;
  border-radius: 100px;
  background: transparent;
  appearance: none;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  line-height: 20px;
  color: #03171F;
  cursor: pointer;

  &:focus { outline: none; border-color: #60C9DA; }
`;

export interface SortOption { value: string; label: string; }
interface SortDropdownProps { value: string; onChange: (value: string) => void; }

const options: SortOption[] = [
  { value: 'DESC', label: 'Sort by Newest' },
  { value: 'ASC',  label: 'Sort by Oldest' },
];

export const SortDropdown: React.FC<SortDropdownProps> = ({ value, onChange }) => (
  <SelectWrapper>
    <StyledSelect value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </StyledSelect>
  </SelectWrapper>
);
