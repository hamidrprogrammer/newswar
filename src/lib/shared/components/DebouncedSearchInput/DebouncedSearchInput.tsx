// lib/shared/components/DebouncedSearchInput/DebouncedSearchInput.tsx
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useDebouncedValue } from '@/core/hooks/useDebounce';

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
       viewBox="0 0 24 24" fill="none" stroke="#072C3D"
       strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const SearchWrapper = styled.div`
  position: relative;
  width: 240px; /* Figma: 240 */
  height: 39px; /* Figma: 39 */
`;

const IconWrapper = styled.div`
  position: absolute;
  top: 50%;
  right: 20px;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
`;

const SearchInput = styled.input`
  width: 100%;
  height: 39px;
  padding: 9px 48px 10px 20px; /* text left 20, room for icon at right */
  border: 1px solid #60C9DA;
  border-radius: 100px;
  background: transparent;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  line-height: 20px;
  color: #03171F;

  &::placeholder { color: #03171F; opacity: 0.8; }

  &:focus {
    outline: none;
    box-shadow: none;
    border-color: #60C9DA;
  }
`;

interface DebouncedSearchInputProps {
  onSearchChange: (searchTerm: string) => void;
  value?: string;
  placeholder?: string;
  delay?: number;
}

export const DebouncedSearchInput: React.FC<DebouncedSearchInputProps> = ({
  onSearchChange,
  value,
  placeholder = 'Search',
  delay = 1200,
}) => {
  const [searchTerm, setSearchTerm] = useState(value ?? '');
  const debounced = useDebouncedValue(searchTerm, delay);

  useEffect(() => {
    if (value !== undefined && value !== searchTerm) setSearchTerm(value);
  }, [value]);

  useEffect(() => { onSearchChange(debounced); }, [debounced]);

  return (
    <SearchWrapper>
      <SearchInput
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder={placeholder}
      />
      <IconWrapper><SearchIcon /></IconWrapper>
    </SearchWrapper>
  );
};
