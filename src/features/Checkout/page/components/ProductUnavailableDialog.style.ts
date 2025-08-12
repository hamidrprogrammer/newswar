import styled from 'styled-components';

export const DialogOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
`;

export const DialogCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  text-align: center;
  width: 90%;
  max-width: 500px; // کمی بزرگتر برای جا دادن لیست
  max-height: 90vh; // محدودیت ارتفاع
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
  position: relative;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 15px;
  background: none;
  border: none;
  font-size: 2rem;
  color: #aaa;
  cursor: pointer;
  line-height: 1;
  padding: 0;
  
  &:hover {
    color: #333;
  }
`;

export const DialogTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primaryDark};
  margin-top: 20px; // فاصله از دکمه بستن
`;

export const DialogMessage = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textDark};
`;

// کانتینر برای لیست محصولات با اسکرول
export const ProductListContainer = styled.div`
  max-height: 300px;
  overflow-y: auto;
  width: 100%;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
  padding: 1rem 0;
  margin: 0.5rem 0;
`;

// آیتم محصول در دیالوگ
export const ProductItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  text-align: left;
  border-radius: 8px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #f9f9f9;
  }
`;

export const ProductImage = styled.img`
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
`;

export const ProductInfo = styled.div`
  flex-grow: 1;
`;

export const ProductName = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  margin: 0 0 4px 0;
`;

export const ProductPrice = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textGrey};
  margin: 0;
`;

export const AddButton = styled.button`
  padding: 8px 16px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  white-space: nowrap;
  transition: background-color 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;


export const ActionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
  margin-top: 1rem;
`;

export const ActionButton = styled.button<{ secondary?: boolean }>`
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  background-color: ${({ theme, secondary }) => secondary ? theme.colors.greyLight : theme.colors.primary};
  color: ${({ secondary }) => secondary ? '#333' : 'white'};
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: background-color 0.2s, transform 0.2s;

  &:hover {
    opacity: 0.9;
  }
  &:active {
    transform: scale(0.98);
  }
`;