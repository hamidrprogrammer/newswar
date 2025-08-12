import { useMutation, useQueryClient, type UseMutationOptions } from '@tanstack/react-query';
import { login } from '../services/authApi';
import type { LoginPayload, LoginResponse, UserProfile } from '../../../core/types/api/auth';
import { ApiError, handleApiError } from '../../../core/api/apiUtils'; // Import ApiError and handleApiError
import { userQueryKeys } from '../../user/hooks/useUserQueries'; // For updating user profile cache
import { useLoading } from '../../../core/loading/LoadingContext'; // Import useLoading hook
import * as Sentry from '@sentry/react';  // اضافه کردن ایمپورت Sentry

// Auth Query Keys (mostly for consistency or if there were auth-related queries)
export const authQueryKeys = {
  session: ['auth', 'session'] as const,
};

/**
 * Hook for user login.
 * Manages the mutation for logging in a user.
 *
 * Callbacks for `onSuccess` (e.g., storing token, navigation) should be provided
 * by the component using this hook.
 */

export function useLoginMutation(
  options?: Omit<UseMutationOptions<LoginResponse, ApiError, LoginPayload>, 'mutationFn'>
) {
  const queryClient = useQueryClient();
  const { setLoading } = useLoading();

  return useMutation<LoginResponse, ApiError, LoginPayload>({
    mutationFn: async (payload: LoginPayload) => {
      setLoading(true);
      try {
        const response = await login(payload, false);
        return response;
      } finally {
        setLoading(false);
      }
    },
    onSuccess: (data, variables, context) => {
      const userProfileData: { data: UserProfile } = { data: data.user };
      queryClient.setQueryData(userQueryKeys.profile(), userProfileData);
      queryClient.invalidateQueries({ queryKey: userQueryKeys.all });
      queryClient.invalidateQueries({ queryKey: authQueryKeys.session });

      // ست کردن user در Sentry
      Sentry.setUser({
        id: data.data.user.id,
        email:  data.data.user.email,
        username:  data.data.user.username ?? undefined,
      });

      if (options?.onSuccess) {
        options.onSuccess(data, variables, context);
      }
    },
    onError: (error, variables, context) => {
      handleApiError(error);
      if (options?.onError) {
        options.onError(error, variables, context);
      }
    },
    ...options,
  });
}


