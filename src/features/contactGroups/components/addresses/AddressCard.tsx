import React, { useState } from "react";
import styled, { css, DefaultTheme } from "styled-components";
import { ContactGroup } from "@/core/types/api/contactGroup";
import { FiEdit, FiTrash2, FiCheckCircle } from "react-icons/fi";
import { useDeleteContactGroupMutation } from "@/features/contactGroups/hooks/useContactGroupQueries";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";
import { showToast } from "@/lib/shared/stores/toastStore";
import * as S from './AddressCard.styles';

interface StyleProps {
  $isInvoiceDefault?: boolean;
  theme: DefaultTheme;
}

const CardWrapper = styled.div<{ $isInvoiceDefault?: boolean }>`
  background-color: #fff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
  border: 1px solid ${({ $isInvoiceDefault, theme }) =>
    $isInvoiceDefault ? theme.colors.accent : '#e0e0e0'};
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primaryDark};
  margin: 0;
`;

const AddressBlock = styled.div`
  color: ${({ theme }) => theme.colors.textDark};
  font-size: 0.9rem;
  line-height: 1.4;
`;

const Actions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #eee;
  padding-top: 12px;
  margin-top: 8px;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textGrey};
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;

  &:hover {
    color: ${({ theme }) => theme.colors.primaryDark};
  }
`;

const SetDefaultButton = styled(ActionButton)<{ $isInvoiceDefault?: boolean }>`
  color: ${({ $isInvoiceDefault, theme }: StyleProps) =>
    $isInvoiceDefault ? theme.colors.accent : theme.colors.textGrey};
  cursor: ${({ $isInvoiceDefault }) =>
    $isInvoiceDefault ? "default" : "pointer"};

  &:hover {
    color: ${({ $isInvoiceDefault, theme }: StyleProps) =>
      $isInvoiceDefault ? theme.colors.accent : theme.colors.primaryDark};
  }
`;

interface AddressCardProps {
  address: ContactGroup;
  isInvoiceDefault?: boolean;
  onEdit: () => void;
  onSetAsInvoice: () => void;
  isSettingInvoice: boolean;
  refetch: any;
}

export const AddressCard: React.FC<AddressCardProps> = ({
  address,
  isInvoiceDefault,
  onEdit,
  onSetAsInvoice,
  isSettingInvoice,
  refetch,
}) => {
  const { mutate: deleteAddress, isPending: isDeleting } =
    useDeleteContactGroupMutation({
      onSuccess: () => {
        showToast("Address deleted.", "info");
        refetch();
      },
    });

  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleDeleteConfirm = () => {
    deleteAddress(address.id);
  };
const formatAddress = () => {
    const parts = [
      `${address.first_name} ${address.last_name}`,
      address.company_name,
      address.address?.address1,
      address.address?.address2,
      address.address?.postal_code,
      address.address?.city,
      address.country?.name, // Assuming country is an object with a name property
    ];
    return parts.filter(Boolean).join(', ');
  };
  
  // تعیین نوع آدرس بر اساس فیلدهای isBilling و isShipping
  // const getAddressType = () => {
  //   if (address. && address.isShipping) return 'Billing & Shipping Address';
  //   if (address.isBilling) return 'Billing Address';
  //   if (address.isShipping) return 'Shipping Address';
  //   return 'Address';
  // };
  return (
       <S.CardWrapper>
      <S.CardHeader>
        <S.AddressType>{address.address?.title}</S.AddressType>
        <S.Actions>
          {isInvoiceDefault ? (
            <S.PrimaryButton disabled>Primary Address</S.PrimaryButton>
          ) : (
            <S.SecondaryButton onClick={() => onSetAsInvoice()}>
              Make Primary Address
            </S.SecondaryButton>
          )}
          <S.SecondaryButton onClick={() => onEdit}>Edit</S.SecondaryButton>
          <S.DeleteButton onClick={() => onEdit}>Delete</S.DeleteButton>
        </S.Actions>
      </S.CardHeader>
      <S.CardBody>
        <S.AddressString>{formatAddress()}</S.AddressString>
        <S.Phone>{address?.phones[0].number}</S.Phone>
      </S.CardBody>
    </S.CardWrapper>
    // <CardWrapper $isInvoiceDefault={isInvoiceDefault}>
    //   <CardHeader>
    //     <Title>{address.title}</Title>
    //     <ActionButton
    //       onClick={() => setDeleteModalOpen(true)}
    //       disabled={isDeleting}
    //     >
    //       <FiTrash2 />
    //     </ActionButton>
    //   </CardHeader>

    //   <AddressBlock>
    //     {address.full_name+" "}
        
    //     {address.address?.address1+" "}
        
    //     {address.address?.postal_code+" "} {address.address?.city+" "}
        
    //     {address.address?.country?.name+" "}
    //   </AddressBlock>

    //   <Actions>
    //     <SetDefaultButton
    //       onClick={onSetAsInvoice}
    //       $isInvoiceDefault={isInvoiceDefault}
    //       disabled={isInvoiceDefault || isSettingInvoice}
    //     >
    //       <FiCheckCircle /> {isInvoiceDefault ? "Default" : "Set Default"}
    //     </SetDefaultButton>

    //     <ActionButton onClick={onEdit}>
    //       <FiEdit /> Edit
    //     </ActionButton>
    //   </Actions>

    //   <ConfirmDeleteModal
    //     isOpen={isDeleteModalOpen}
    //     onClose={() => setDeleteModalOpen(false)}
    //     onConfirm={handleDeleteConfirm}
    //     isDeleting={isDeleting}
    //   />
    // </CardWrapper>
  );
};
