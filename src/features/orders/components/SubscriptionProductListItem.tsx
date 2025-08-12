import React, { useState } from 'react';
import { OrderPosition } from '../../../core/types/api/order';
import * as S from './ProductListItem.styles';
import { format, subDays, isAfter } from 'date-fns';
import { styled } from 'styled-components';
import { FiCalendar, FiCheck, FiX } from 'react-icons/fi';
import { useUpdateNextOrderDateMutation } from '../hooks/useOrderQueries';
import { showToast } from '@/lib/shared/stores/toastStore';
import { useQueryClient } from '@tanstack/react-query';
import { orderQueryKeys } from '../hooks/useOrderQueries';

interface SubscriptionProductListItemProps {
  item: OrderPosition;
  currencyIso: string;
  refetch: () => void;
}

const DateEditorWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
`;

const DateInput = styled.input`
  padding: 6px;
  border-radius: 4px;
  border: 1px solid #ccc;
`;

const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  display: inline-flex;
  align-items: center;
  padding: 4px;
  border-radius: 50%;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f0f0f0;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

const ActionButton = styled.button`
  margin-top: 8px;
  padding: 6px 12px;
  background-color: #007bff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s;

  &:hover {
    background-color: #0056b3;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

/* ====== Dialog Styles ====== */
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
`;

const Dialog = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  width: 320px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
`;

const DialogTitle = styled.h3`
  margin-top: 0;
  font-size: 1.2rem;
`;

const DialogActions = styled.div`
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`;

const DialogButton = styled.button<{ variant?: 'primary' | 'secondary' }>`
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  background-color: ${({ variant }) =>
    variant === 'primary' ? '#007bff' : '#ccc'};
  color: ${({ variant }) => (variant === 'primary' ? '#fff' : '#000')};

  &:hover {
    background-color: ${({ variant }) =>
      variant === 'primary' ? '#0056b3' : '#aaa'};
  }
`;
/* =========================== */

const currencyFormat = (value: number, currency: string) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value);

export const SubscriptionProductListItem: React.FC<SubscriptionProductListItemProps> = ({ item, currencyIso, refetch }) => {
  const { productVariation, ...position } = item;
  const [isEditingDate, setIsEditingDate] = useState(false);
  const [newDate, setNewDate] = useState('');
  const [showDialog, setShowDialog] = useState(false); // for confirm modal

  const queryClient = useQueryClient();

  const { mutate: updateNextDate, isPending: isUpdating } = useUpdateNextOrderDateMutation({
    onSuccess: () => {
      showToast('Next order date updated successfully!', 'success');
      setIsEditingDate(false);
      queryClient.invalidateQueries({ queryKey: orderQueryKeys.subscriptionDetail(item.order_subscription_id) });
    //   refetch();
    },
    onError: (err: any) => {
      showToast(`Error updating date: ${err.message}`, 'error');
    },
  });

  const handleConfirmDate = () => {
    if (!newDate) {
      showToast('Please select a date.', 'info');
      return;
    }
    updateNextDate({ positionId: item.id, next_order_sale_date: newDate });
  };

  const handlePostponeToTomorrow = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  // دستی رشته "YYYY-MM-DD" بساز:
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const day = String(tomorrow.getDate()).padStart(2, '0');

  const tomorrowString = `${year}-${month}-${day}`;

  updateNextDate({
    positionId: item.id,
    next_order_sale_date: tomorrowString,
  });
  setShowDialog(false);
};

  const minDate = new Date();
  minDate.setHours(0, 0, 0, 0);
  minDate.setDate(minDate.getDate() + 1);
  const minDateString = minDate.toISOString().split('T')[0];

  let maxDateString = '';
  let isChangeable = false;

  if (position.next_order_sale_date) {
    const currentNextDate = new Date(position.next_order_sale_date);
    currentNextDate.setHours(0, 0, 0, 0);

    const maxDate = subDays(currentNextDate, 0);

    if (isAfter(maxDate, minDate) || maxDate.getTime() === minDate.getTime()) {
      isChangeable = true;
      maxDateString = maxDate.toISOString().split('T')[0];
    }
  }

  if (!productVariation) return null;

  const imageUrl =
    productVariation.productVariationFiles?.[0]?.file ||
    productVariation.product?.file ||
    'https://via.placeholder.com/100';

  return (
    <>
    <S.ProductTile>
  <S.ProductImageTile>
    <img src={imageUrl} alt={productVariation.name ?? 'Product'} />
  </S.ProductImageTile>

  <S.InfoContainer>
    <S.ProductName>{productVariation.name}</S.ProductName>
    <S.DetailText>
      <S.MetaMuted>Article Number:</S.MetaMuted>&nbsp;
      <S.MetaValue>{productVariation.number}</S.MetaValue>
    </S.DetailText>
    <S.DetailText>
      <S.MetaMuted>Interval Days:</S.MetaMuted>&nbsp;
      <S.MetaValue>{position.interval_days ?? '-'}</S.MetaValue>
    </S.DetailText>
    {position.last_order_sale_date && (
      <S.DetailText>
        <S.MetaMuted>Last Order Date:</S.MetaMuted>&nbsp;
        <S.MetaValue>{format(new Date(position.last_order_sale_date), 'PPP')}</S.MetaValue>
      </S.DetailText>
    )}
    {position.next_order_sale_date && (
      <S.DetailText>
        <S.MetaMuted>Next Order Date:</S.MetaMuted>&nbsp;
        <S.MetaValue>{format(new Date(position.next_order_sale_date), 'PPP')}</S.MetaValue>
        {/* optional: Edit Date link per figma */}
        {isChangeable && (
          <>
            &nbsp;&nbsp;
            <S.CyanLink onClick={() => setIsEditingDate(true)}>Edit Date</S.CyanLink>
          </>
        )}
      </S.DetailText>
    )}
  </S.InfoContainer>

  <S.PriceContainer>
    <S.DetailText><S.MetaMuted>Net Price:</S.MetaMuted>&nbsp;<S.MetaValue>{currencyFormat(position.net_amount ?? 0, currencyIso)}</S.MetaValue></S.DetailText>
    <S.DetailText><S.MetaMuted>Quantity:</S.MetaMuted>&nbsp;<S.MetaValue>{position.quantity}</S.MetaValue></S.DetailText>
    <S.DetailText><S.MetaMuted>Discount:</S.MetaMuted>&nbsp;<S.MetaValue>{currencyFormat(position.discount ?? 0, currencyIso)}</S.MetaValue></S.DetailText>
    <S.DetailText><S.MetaMuted>Total Price:</S.MetaMuted>&nbsp;<S.MetaValue>{currencyFormat(position.gross_amount ?? 0, currencyIso)}</S.MetaValue></S.DetailText>
    <S.DetailText><S.MetaMuted>Show Article:</S.MetaMuted>&nbsp;<S.MetaValue>{productVariation.number}</S.MetaValue></S.DetailText>
    {/* keep your date editor / dialog below */}
  </S.PriceContainer>
</S.ProductTile>

      {showDialog && (
        <Overlay>
          <Dialog>
            <DialogTitle>Are you sure you want to Subscription to tomorrow?</DialogTitle>
            <DialogActions>
              <DialogButton variant="secondary" onClick={() => setShowDialog(false)}>
                Cancel
              </DialogButton>
              <DialogButton variant="primary" onClick={handlePostponeToTomorrow} disabled={isUpdating}>
                Confirm
              </DialogButton>
            </DialogActions>
          </Dialog>
        </Overlay>
      )}
    </>
  );
};
