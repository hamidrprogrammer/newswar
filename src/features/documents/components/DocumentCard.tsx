// File: ge/new project/features/documents/components/DocumentCard.tsx
import React from 'react';
import * as S from './DocumentCard.styles';
import { DocumentsEntryResponse } from '@/core/zodSchemas/documentSchema';

interface DocumentCardProps {
  document: DocumentsEntryResponse;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({ document }) => {
  const formattedDate = new Date(document.created_at ?? "").toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
const API_BASE_URL = 'https://api.lumivitaeglobal.com'; // Should be in an env file
  const createdAt = document.created_at ? new Date(document.created_at) : null;

  const createdLabel = createdAt
    ? createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '-';

  return (
    <S.CardWrapper>
      {/* ID */}
      <S.InfoBlock>
        <S.Label>ID</S.Label>
        <S.Value>#{document.id ?? '-'}</S.Value>
      </S.InfoBlock>

      {/* Order ID (accent color #33BFBC) */}
      <S.InfoBlock>
        <S.Label>Order ID</S.Label>
        <S.Value variant="accent">{document.order_id ?? '-'}</S.Value>
      </S.InfoBlock>

      {/* Number */}
      <S.InfoBlock>
        <S.Label>Number</S.Label>
        <S.Value>{document.number ?? '-'}</S.Value>
      </S.InfoBlock>

      {/* Created On */}
      <S.InfoBlock>
        <S.Label>Created On</S.Label>
        <S.Value>{createdLabel}</S.Value>
      </S.InfoBlock>

      {/* Type */}
      <S.InfoBlock>
        <S.Label>Type</S.Label>
        <S.Value>{document.documentType?.name ?? '-'}</S.Value>
      </S.InfoBlock>

      {/* Download pill */}
      <S.Actions>
        {document.link ? (
          <S.DownloadButton href={API_BASE_URL + document.link} target="_blank" rel="noopener noreferrer">
            Download
          </S.DownloadButton>
        ) : null}
      </S.Actions>
    </S.CardWrapper>
  );
};
