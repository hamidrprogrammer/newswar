import styled, { keyframes } from 'styled-components';

const HeaderWrap = styled.header`
  /* پس‌زمینه‌ات رو صفحه داره، اینجا فقط فاصله می‌ذاریم */
  width: 100%;
  display: block;
 margin-top:0px;
 height:200px;
     padding-top: 100px;
    padding-left: 180px;
    padding-left: 180px;
    padding-right: 180px;
  
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const CheckoutTitle = styled.h1`
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-style: normal;
  font-weight: 300;
  font-size: 30px;
  line-height: 120%;
  color: #072C3D;
`;

const OrderSummaryTtile = styled.div`
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-style: normal;
  font-weight: 300;
  font-size: 20px;
  line-height: 120%;
  color: #3A7A90;
`;

const ConfirmDetails = styled.h2`
  margin: 24px 0 0;
  font-family: 'Outfit', sans-serif;
  font-style: normal;
  font-weight: 300;
  font-size: 40px;
  line-height: 120%;
  color: #072C3D;

  @media (max-width: 640px) {
    font-size: 32px;
  }
`;
type CheckoutHeaderProps = {
  price: string;
};

export function CheckoutHeader({ price }: CheckoutHeaderProps) {

  return (
    <HeaderWrap>
      <TopRow>
        <CheckoutTitle>Checkout</CheckoutTitle>
        <OrderSummaryTtile>Order Summary {price}</OrderSummaryTtile>
      </TopRow>

      <ConfirmDetails>Confirm your details</ConfirmDetails>
    </HeaderWrap>
  );
}