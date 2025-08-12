import { httpClient, type RequestOptions } from '../../../core/httpClient/httpClient';
import {
  BulkAddBasketPayloadSchema,
  BulkAddBasketResponseDataSchema,
  BulkAddBasketResponseSchema,
  CreateOrderFromBasketPayloadSchema,
  CreateOrderFromBasketResponseSchema,
  GetBasketResponseSchema,
  CheckoutSummaryResponseSchema,
} from '../../../core/zodSchemas/checkoutSchema';
import type {
  BulkAddBasketPayload,
  BulkAddBasketResponse,
  CreateOrderFromBasketPayload,
  CreateOrderFromBasketResponse,
  CheckoutSummaryResponse,
  GetCheckoutSummaryParams,
} from '../../../core/types/api/checkout';

const API_BASE_URL = import.meta.env.VITE_BASE_URL; // Should be in an env file

/**
 * Creates an order from the user's current basket.
 * This endpoint finalizes the checkout process before payment.
 *
 * @param payload - The checkout details, including IDs for payment method, addresses, etc.
 * @param requestOptions - Optional fetch request options.
 * @returns A promise resolving to the success message and potentially a payment redirect URL.
 */
export async function createOrderFromBasket(
  payload: CreateOrderFromBasketPayload,
  requestOptions?: RequestOptions
): Promise<CreateOrderFromBasketResponse> {
  // Validate the payload against the Zod schema before sending
  const validatedPayload = CreateOrderFromBasketPayloadSchema.parse(payload);
  const url = `${API_BASE_URL}/order-sales/basket`;

  return httpClient(
    url,
    {
      method: 'POST',
      body: JSON.stringify(validatedPayload),
      ...requestOptions,
    },
    CreateOrderFromBasketResponseSchema
  );
}
export async function bulkAddToBasket(
  payload: BulkAddBasketPayload,
  requestOptions?: RequestOptions
): Promise<BulkAddBasketResponse> {
  // Validate the payload against the Zod schema before sending
  const validatedPayload = BulkAddBasketPayloadSchema.parse(payload);
  const url = `${API_BASE_URL}/basket/bulk-add`;

  return httpClient(
    url,
    {
      method: 'POST',
      body: JSON.stringify(validatedPayload),
      ...requestOptions,
    },
    GetBasketResponseSchema
  );
}

export async function getCheckoutSummary(
  params?: GetCheckoutSummaryParams,
  requestOptions?: RequestOptions
): Promise<CheckoutSummaryResponse> {
  const url = new URL(`${API_BASE_URL}/shop/basket/checkout/summary`);
  if (params?.deliveryContactGroupId) {
    url.searchParams.append('deliveryContactGroupId', params.deliveryContactGroupId.toString());
  }
  if (params?.countryId) {
    url.searchParams.append('countryId', params.countryId.toString());
  }
  return httpClient(
    url.toString(),
    {
      method: 'GET',
      ...requestOptions,
    },
    CheckoutSummaryResponseSchema
  );
}