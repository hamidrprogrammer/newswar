// File: ge/new project/features/documents/components/DocumentListPage.tsx
'use client';

import React, { useState } from 'react';
import { useGetDocuments } from '../hooks/useDocumentQueries';
import { DocumentCard } from './DocumentCard';
import * as S from './DocumentListPage.styles';
import { Pagination } from '@/lib/shared/components/Pagination/Pagination';
import { DebouncedSearchInput } from '@/lib/shared/components/DebouncedSearchInput/DebouncedSearchInput';
import styled from 'styled-components';
import { SortDropdown } from '@/lib/shared/components/SortDropdown/SortDropdown';



const ControlsWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;
const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding: 12px 24px;
  border-radius: 12px;
`;
const Title = styled.h2`
  font-size: 1.75rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primaryDark};
`;
const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  border-radius: 12px;
`;

export const DocumentListPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 12;
     const [search, setSearch] = useState('');
       const [sort, setSort] = useState('DESC');

  const { data, isLoading, isError, error } = useGetDocuments({
    page: currentPage,
    per_page: itemsPerPage,
    search: searchQuery,
  });

  if (isLoading) {
    return <S.LoadingWrapper>Loading documents...</S.LoadingWrapper>;
  }

  if (isError) {
    return <S.ErrorMessage>Error: {error.message}</S.ErrorMessage>;
  }

  return (
    <S.Wrapper>
   
 <Header>
        <Title>Documents</Title>
        <Row>
               
                 <DebouncedSearchInput 
                 value={search}
                    onSearchChange={(value) => {
                        setCurrentPage(1); // با هر جستجوی جدید، به صفحه اول برگرد
                        setSearch(value);
                    }}
                    placeholder="Search by order number, product..."
                />
                  <SortDropdown 
                        value={sort}
                        onChange={(value) => {
                            setCurrentPage(1);
                            setSort(value);
                        }}
                    />
                     </Row>
      </Header>
   
      {data?.data && data.data.length > 0 ? (
        data.data.map((doc) => <DocumentCard key={doc.id} document={doc} />)
      ) : (
        <p>No documents found.</p>
      )}

      {data && data.meta && data?.meta?.last_page > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={data.meta.last_page??0}
          onPageChange={setCurrentPage}
        />
      )}
    </S.Wrapper>
  );
};