import React from "react";
import * as S from "./ProductListCardTablet.styles";

type Maybe<T> = T | null | undefined;

export type ProductListCardProps = {
  title?: string;
  imageUrl?: string;
  imageAlt?: string;

  productLabel?: Maybe<string>;
  articleNumber?: Maybe<string>;
  intervalDays?: Maybe<number | string>;
  lastOrderDate?: Maybe<string>;
  nextOrderDate?: Maybe<string>;
  onEditDate?: () => void;

  netPrice?: Maybe<string>;
  quantity?: Maybe<number | string>;
  onUpdateQuantity?: () => void;
  discount?: Maybe<string>;
  totalPrice?: Maybe<string>;
  showArticle?: Maybe<string>;
};

const isPresent = (v: unknown) =>
  v !== null &&
  v !== undefined &&
  !(typeof v === "string" && v.trim() === "");

const ProductListCardTablet: React.FC<ProductListCardProps> = ({
  title = "Product List",
  imageUrl = "",
  imageAlt = "Product",
  productLabel,
  articleNumber,
  intervalDays,
  lastOrderDate,
  nextOrderDate,
  onEditDate,
  netPrice,
  quantity,
  onUpdateQuantity,
  discount,
  totalPrice,
  showArticle,
}) => {
  return (
    <S.Card>
      <S.Header>
        {isPresent(title) && <S.Title>{title}</S.Title>}
        <S.Divider />
      </S.Header>

      {/* Left: thumbnail */}
      {isPresent(imageUrl) && (
        <S.Thumb>
          <img src={imageUrl!} alt={imageAlt} />
        </S.Thumb>
      )}

      {/* Middle: product details */}
      <S.DetailsCol>
        {isPresent(productLabel) && <S.Name>{productLabel}</S.Name>}

        {isPresent(articleNumber) && (
          <S.Row>
            Article Number: <S.Value>{articleNumber}</S.Value>
          </S.Row>
        )}

        {isPresent(intervalDays) && (
          <S.Row>
            Interval Days: <S.Value>{intervalDays}</S.Value>
          </S.Row>
        )}

        {isPresent(lastOrderDate) && (
          <S.Row>
            Last Order Date: <S.Value>{lastOrderDate}</S.Value>
          </S.Row>
        )}

        {isPresent(nextOrderDate) && (
          <S.Row>
            Next Order Date: <S.Value>{nextOrderDate}</S.Value>
            {onEditDate && (
              <S.EditLink type="button" onClick={onEditDate}>
                Edit Date
              </S.EditLink>
            )}
          </S.Row>
        )}
      </S.DetailsCol>

      {/* Right: meta */}
      <S.MetaCol>
        {isPresent(netPrice) && (
          <S.MetaRow>
            <span>Net Price:</span>
            <span>{netPrice}</span>
          </S.MetaRow>
        )}

        {isPresent(quantity) && (
          <S.MetaRow>
            <span>Quantity:</span>
            <span>
              {quantity}
              {onUpdateQuantity && (
                <S.UpdateLink type="button" onClick={onUpdateQuantity}>
                  Update
                </S.UpdateLink>
              )}
            </span>
          </S.MetaRow>
        )}

        {isPresent(discount) && (
          <S.MetaRow>
            <span>Discount:</span>
            <span>{discount}</span>
          </S.MetaRow>
        )}

        {isPresent(totalPrice) && (
          <S.MetaRow>
            <span>Total Price:</span>
            <span>{totalPrice}</span>
          </S.MetaRow>
        )}

        {isPresent(showArticle) && (
          <S.MetaRow>
            <span>Show Article:</span>
            <span>{showArticle}</span>
          </S.MetaRow>
        )}
      </S.MetaCol>
    </S.Card>
  );
};

export default ProductListCardTablet;
