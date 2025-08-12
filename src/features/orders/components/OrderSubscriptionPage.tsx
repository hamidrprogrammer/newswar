import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'; // useSearchParams را اضافه می‌کنیم
import { OrderSubscriptionList } from './OrderSubscriptionList';
import { OrderSubscriptionDetail } from './OrderSubscriptionDetail';
import styled from 'styled-components';

const PageWrapper = styled.div`
  width: 100%;
`;
interface OrderSubscriptionListProps {
    isActive: boolean; // 🔁 از تب‌هات این رو پاس بده

}
export const OrderSubscriptionPage: React.FC<OrderSubscriptionListProps> = ({isActive}) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams(); // هوک جدید برای خواندن پارامترها

  // START: Initialize state from URL Search Parameter
  const initialIdFromUrl = searchParams.get('id');
  const [selectedSubscriptionId, setSelectedSubscriptionId] = useState<number | null>(
    initialIdFromUrl ? parseInt(initialIdFromUrl, 10) : null
  );
  // END: Initialize state
  useEffect(() => {
   
    if(initialIdFromUrl){
      setTimeout(() => {
              handleViewDetails(parseInt(initialIdFromUrl, 10))

      }, 2000);
    }
  }, [initialIdFromUrl]);
  const handleViewDetails = (id: number) => {
    // هنگام مشاهده جزئیات، پارامتر را به URL اضافه می‌کنیم
    setSearchParams({ id: id.toString() });
    setSelectedSubscriptionId(id);
    window.scrollTo(0, 0); 
  };

  const handleBackToList = () => {
    // هنگام بازگشت به لیست، پارامتر را از URL حذف می‌کنیم
    setSearchParams({});
    setSelectedSubscriptionId(null);
  };
    useEffect(() => {
    if(!isActive){
      setSelectedSubscriptionId(null)
    }
  }, [isActive])
  return (
    <PageWrapper>
      {selectedSubscriptionId||initialIdFromUrl ? (
        <OrderSubscriptionDetail 
       subscriptionId={
    selectedSubscriptionId ??
    (initialIdFromUrl ? parseInt(initialIdFromUrl, 10) : null)
  }
          onBack={handleBackToList} 
        />
      ) : (
        <OrderSubscriptionList onViewDetails={handleViewDetails} />
      )}
    </PageWrapper>
  );
};