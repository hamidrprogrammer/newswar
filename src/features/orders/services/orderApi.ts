import { httpClient, type RequestOptions } from '../../../core/httpClient/httpClient';
import {
  OrderSubscriptionResponseDataSchema,
  OrderSubscriptionListResponseSchema,
  GetOrderSubscriptionListParamsSchema,
  OrderSaleListResponseSchema,
  GetOrderSaleListParamsSchema,
  OrderSaleDetailResponseSchema,
} from '../../../core/zodSchemas/orderSchema';
import type {
  OrderSubscriptionResponseData,
  OrderSubscriptionListResponse,
  GetOrderSubscriptionListParams,
  OrderSaleListResponse,
  GetOrderSaleListParams,
  OrderSaleDetailResponse,
} from '../../../core/types/api/order';
import { GeneratePaymentLinkResponseSchema } from '@/core/zodSchemas/checkoutSchema';
import { CreateContactGroupPayload, UpdateContactGroupPayload } from '@/core/types/api/contactGroup';
import { UpdateContactGroupPayloadSchema } from '@/core/zodSchemas/contactGroupSchema';

const API_BASE_URL = import.meta.env.VITE_BASE_URL; // Should be in an env file

/**
 * Fetches a single order subscription by its ID.
 * @param subscriptionId - The ID of the order subscription.
 * @param requestOptions - Optional fetch request options.
 * @returns A promise resolving to the order subscription details.
 */

export async function getOrderSaleDetail(
  orderId: string | number,
  requestOptions?: RequestOptions
): Promise<OrderSaleDetailResponse> {
  const url = `${API_BASE_URL}/order-sale/${orderId}`;
  return httpClient(url, requestOptions, OrderSaleDetailResponseSchema);
}
export async function getOrderSubscription(
  subscriptionId: string | number,
  requestOptions?: RequestOptions
): Promise<OrderSubscriptionResponseData> {
  const url = `${API_BASE_URL}/order-subscriptions/${subscriptionId}`;
  // Assuming the API wraps single resource in { data: ... }
  return httpClient(url, requestOptions, OrderSubscriptionResponseDataSchema);
}

/**
 * Fetches a list of order subscriptions for the current user.
 * @param params - Query parameters for pagination, sorting, and filtering.
 * @param requestOptions - Optional fetch request options.
 * @returns A promise resolving to a paginated list of order subscriptions.
 */
export async function listOrderSubscriptions(
  params?: GetOrderSubscriptionListParams,
  requestOptions?: RequestOptions
): Promise<OrderSubscriptionListResponse> {
  const queryParams = new URLSearchParams();
  if (params) {
    const validatedParams = GetOrderSubscriptionListParamsSchema.parse(params);
    if (validatedParams.page) queryParams.set('page', String(validatedParams.page));
    if (validatedParams.per_page) queryParams.set('per_page', String(validatedParams.per_page));
    if (validatedParams['orderBy[id]']) queryParams.set('orderBy[id]', validatedParams['orderBy[id]']);
        if (validatedParams.search) queryParams.set('search', validatedParams.search);

    if (validatedParams.status) queryParams.set('status', validatedParams.status);
  }
  const url = `${API_BASE_URL}/order-subscriptions${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
  return httpClient(url, requestOptions, OrderSubscriptionListResponseSchema);
}

/**
 * Fetches a list of order sales for the current user.
 * @param params - Query parameters for pagination, sorting, and filtering.
 * @param requestOptions - Optional fetch request options.
 * @returns A promise resolving to a paginated list of order sales.
 */

// START: Corrected function for generating payment link
export async function generatePaymentLink(
  orderId: number | string,
  requestOptions?: RequestOptions
): Promise<z.infer<typeof GeneratePaymentLinkResponseSchema>> {
  // Using the correct endpoint from your curl command
  const url = `${API_BASE_URL}/order/sales/${orderId}/generate-payment-link`;
  
  // The curl command implies a GET request as no method or data is specified.
  return httpClient(url, requestOptions, GeneratePaymentLinkResponseSchema);
}
export async function generateSubPaymentLink(
  orderId: number | string,
  requestOptions?: RequestOptions
): Promise<z.infer<typeof GeneratePaymentLinkResponseSchema>> {
  // Using the correct endpoint from your curl command
  const url = `${API_BASE_URL}/order-subscriptions/${orderId}/generate-payment-link`;
  
  // The curl command implies a GET request as no method or data is specified.
  return httpClient(url, requestOptions, GeneratePaymentLinkResponseSchema);
}
// END: Corrected function
export async function listOrderSales(
  params?: GetOrderSaleListParams,
  requestOptions?: RequestOptions
): Promise<OrderSaleListResponse> {
  const queryParams = new URLSearchParams();
  if (params) {
    const validatedParams = GetOrderSaleListParamsSchema.parse(params);
    if (validatedParams.page) queryParams.set('page', String(validatedParams.page));
    if (validatedParams.per_page) queryParams.set('per_page', String(validatedParams.per_page));
        if (validatedParams.search) queryParams.set('search', String(validatedParams.search));

    if (validatedParams['orderBy[id]']) queryParams.set('orderBy[id]', validatedParams['orderBy[id]']);
    if (validatedParams.status) queryParams.set('status', validatedParams.status);
    if (validatedParams.payment_status) queryParams.set('payment_status', validatedParams.payment_status);
  }
  const url = `${API_BASE_URL}/order-sales/list${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
  return httpClient(url, requestOptions, OrderSaleListResponseSchema);
}
export async function cancelOrderSubscription(
  subscriptionId: number,
  requestOptions?: RequestOptions
): Promise<any> { // Use 'any' or a more specific response type if the API returns one
  const url = `${API_BASE_URL}/order-subscriptions/${subscriptionId}/cancel`;
  return httpClient(
    url,
    {
      method: 'PUT',
      ...requestOptions,
    }
  );
}
export async function updateInvoiceContactGroupForSubscription(
  subscriptionId: number,
  payload: UpdateContactGroupPayload,
  requestOptions?: RequestOptions
): Promise<any> {
  const url = `${API_BASE_URL}/shop/order-subscriptions/${subscriptionId}/invoice-contact-group`;
  console.log("updateInvoiceContactGroupForSubscription");
   
  const validatedPayload = UpdateContactGroupPayloadSchema.parse(payload);
 console.log(validatedPayload);
  return httpClient(
    url,
    {
      method: 'PUT',
      body: JSON.stringify(validatedPayload), // Ersal-e payload-e kamel
      ...requestOptions,
    }
  );
}
// features/orders/services/orderApi.ts

// ... (kodhāye ghabli)

/**
 * Sets the contact group for a subscription.
 * Assumes this sets both invoice and delivery to the same contact group.
 */
export async function setContactGroupForSubscription(
  subscriptionId: number,
  contactGroupId: number,
  setTypeAddress:string,
  requestOptions?: RequestOptions
): Promise<any> {
  const url = `${API_BASE_URL}/shop/order-subscriptions/${subscriptionId}/set-contact-group`;
  return httpClient(
    url,
    {
      method: 'PUT',
      body: JSON.stringify({ contact_group_id: contactGroupId,contact_group_type: setTypeAddress }),
      ...requestOptions,
    }
  );
}
/**
 * Updates the delivery contact group for a subscription with a full address payload.
 */
export async function updateDeliveryContactGroupForSubscription(
  subscriptionId: number,
  payload: CreateContactGroupPayload,
  requestOptions?: RequestOptions
): Promise<any> {
  const url = `${API_BASE_URL}/shop/order-subscriptions/${subscriptionId}/delivery-contact-group`;
  return httpClient(
    url,
    {
      method: 'PUT',
      body: JSON.stringify(payload), // Ersal-e payload-e kamel
      ...requestOptions,
    }
  );
}
export async function updateNextOrderDate(
    positionId: number,
    next_order_sale_date: string,
    requestOptions?: RequestOptions
  ): Promise<any> {
    const url = `${API_BASE_URL}/shop/order-subscription-positions/${positionId}/next-order-date`;
    return httpClient(
      url,
      {
        method: 'PUT',
        body: JSON.stringify({ next_order_sale_date }),
        ...requestOptions,
      }
    );
  }