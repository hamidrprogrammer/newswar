// File: features/store-credit/hooks/useStoreCreditQueries.ts

import { useQuery } from '@tanstack/react-query';

export const useGetStoreCredits = (params: GetStoreCreditsParams) => {
  return useQuery<GetStoreCreditsResponse>({
    // IMPORTANT: The query key must include the parameters to trigger refetches
    queryKey: ['storeCredits', params],
    queryFn: () => getStoreCredits(params),
    enabled: !!params,
    placeholderData: (previousData) => previousData,
  });
};