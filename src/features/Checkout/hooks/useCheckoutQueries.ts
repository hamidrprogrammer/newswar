import { useQuery, type UseQueryOptions, type QueryKey } from '@tanstack/react-query';
import { getCheckoutSummary } from '../services/checkoutApi';
import type {
  CheckoutSummaryResponse,
  GetCheckoutSummaryParams,
} from '@/core/types/api/checkout';
import type { ApiError } from '@/core/httpClient/httpClient';

export const checkoutQueryKeys = {
  all: ['checkout'] as const,
  summary: (params?: GetCheckoutSummaryParams) =>
    [...checkoutQueryKeys.all, 'summary', params ?? {}] as const,
};

export function useGetCheckoutSummaryQuery(
  params: GetCheckoutSummaryParams,
  options?: Omit<
    UseQueryOptions<CheckoutSummaryResponse, ApiError, CheckoutSummaryResponse, QueryKey>,
    'queryKey' | 'queryFn'
  >
) {
  return useQuery<CheckoutSummaryResponse, ApiError, CheckoutSummaryResponse, QueryKey>({
    queryKey: checkoutQueryKeys.summary(params),
    queryFn: ({ signal }) => getCheckoutSummary(params, { signal }),
    enabled: Boolean(params.deliveryContactGroupId || params.countryId),
    ...options,
  });
}

