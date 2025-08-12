/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useQuery, useMutation, useQueryClient, type UseQueryOptions, type UseMutationOptions, type QueryKey } from '@tanstack/react-query';
import {
  getUserProfile,
  updateUserProfile,
  getUserDocuments,
  getUnassignedLegals,
  changeInvoiceContactGroup,
  changePassword,
  deactivateAccount,
  validateVatNumber,
  assignLegals
} from '../services/userApi';
import type {
  UserProfileResponse,
  UpdateUserProfilePayload,
  UserDocumentsResponse,
  GetUserDocumentsParams,
  UnassignedLegalsResponse,
  ChangeInvoiceContactGroupPayload,
  ChangeInvoiceContactGroupResponse,
  UserProfile,
  AssignLegalsPayload
} from '../../../core/types/api/user';
import type { ApiError } from '../../../core/httpClient/httpClient';
import { ChangePasswordPayload } from '@/core/zodSchemas/userSchema';
import * as Sentry from '@sentry/react';

// Query Keys Factory
export const userQueryKeys = {
  all: ['user'] as const,
  profile: () => [...userQueryKeys.all, 'profile'] as const,
  documents: (params?: GetUserDocumentsParams) => [...userQueryKeys.all, 'documents', params ?? {}] as const,
  unassignedLegals: () => [...userQueryKeys.all, 'unassignedLegals'] as const,
};

export function useDeactivateAccountMutation(
  options?: Omit<UseMutationOptions<any, ApiError, void>, 'mutationFn'>
) {
  return useMutation<any, ApiError, void>({
    mutationFn: deactivateAccount,
    ...options,
  });
}
export function useChangePasswordMutation(
  options?: Omit<UseMutationOptions<any, ApiError, ChangePasswordPayload>, 'mutationFn'>
) {
  return useMutation<any, ApiError, ChangePasswordPayload>({
    mutationFn: changePassword,
    ...options,
  });
}
/**
 * Hook to fetch the current user's profile.
 */
export function useGetUserProfileQuery(
  options?: Omit<UseQueryOptions<UserProfileResponse, ApiError, UserProfileResponse, QueryKey>, 'queryKey' | 'queryFn'>
) {
  const query = useQuery<UserProfileResponse, ApiError, UserProfileResponse, QueryKey>({
    queryKey: userQueryKeys.profile(),
    queryFn: ({ signal }) => getUserProfile({ signal }),
    ...options,
  });

  // وقتی اطلاعات پروفایل آماده شد، user رو ست کن توی Sentry
  if (query.data) {
    Sentry.setUser({
      id: query.data.data.id.toString(), // یا شناسه مناسب
      email: query.data.data.email,
      username: query.data.data.username, // اگر داری
    });
  } else {
    // اگر داده کاربر موجود نبود یا لاگ‌اوت شده بود، کاربر رو ریست کن
    Sentry.setUser(null);
  }

  return query;
}

/**
 * Hook to update the current user's profile.
 */
export function useUpdateUserProfileMutation(
  options?: Omit<UseMutationOptions<UserProfileResponse, ApiError, UpdateUserProfilePayload>, 'mutationFn'>
) {
  const queryClient = useQueryClient();
  return useMutation<UserProfileResponse, ApiError, UpdateUserProfilePayload>({
    mutationFn: updateUserProfile,
    onSuccess: (data, variables, context) => {
      // Invalidate and refetch the user profile query after a successful update
      queryClient.invalidateQueries({ queryKey: userQueryKeys.profile() });
      // Optionally, you can set the query data immediately if the response is the full profile
      queryClient.setQueryData(userQueryKeys.profile(), data);
       if (options?.onSuccess) {
        options.onSuccess(data, variables, context);
      }
    },
    ...options,
  });
}

/**
 * Hook to fetch the current user's documents.
 */
export function useGetUserDocumentsQuery(
  params?: GetUserDocumentsParams,
  options?: Omit<UseQueryOptions<UserDocumentsResponse, ApiError, UserDocumentsResponse, QueryKey>, 'queryKey' | 'queryFn'>
) {
  return useQuery<UserDocumentsResponse, ApiError, UserDocumentsResponse, QueryKey>({
    queryKey: userQueryKeys.documents(params),
    queryFn: ({ signal }) => getUserDocuments(params, { signal }),
    ...options,
  });
}

/**
 * Hook to fetch unassigned legal documents for the current user.
 */
export function useGetUnassignedLegalsQuery(
  options?: Omit<UseQueryOptions<UnassignedLegalsResponse, ApiError, UnassignedLegalsResponse, QueryKey>, 'queryKey' | 'queryFn'>
) {
  return useQuery<UnassignedLegalsResponse, ApiError, UnassignedLegalsResponse, QueryKey>({
    queryKey: userQueryKeys.unassignedLegals(),
    queryFn: ({ signal }) => getUnassignedLegals({ signal }),
    ...options,
  });
}

/**
 * Hook to change the user's invoice contact group.
 */
export function useChangeInvoiceContactGroupMutation(
  options?: Omit<UseMutationOptions<ChangeInvoiceContactGroupResponse, ApiError, ChangeInvoiceContactGroupPayload>, 'mutationFn'>
) {
  const queryClient = useQueryClient();
  return useMutation<ChangeInvoiceContactGroupResponse, ApiError, ChangeInvoiceContactGroupPayload>({
    mutationFn: changeInvoiceContactGroup,
    onSuccess: () => {
      // After changing the invoice contact group, the user profile might have changed.
      // It's good practice to invalidate the user profile to refetch it.
      queryClient.invalidateQueries({ queryKey: userQueryKeys.profile() });
      // Depending on the application, you might also need to invalidate other related queries,
      // e.g., if there's a query for fetching contact groups separately.
    },
    ...options,
  });
}

export function useValidateVatNumberMutation(
  options?: Omit<UseMutationOptions<{ data: { message: string; is_vat_valid: boolean } }, ApiError, string>, 'mutationFn'>
) {
  const queryClient = useQueryClient();
  return useMutation<{ data: { message: string; is_vat_valid: boolean } }, ApiError, string>({
    mutationFn: (vat_number) => validateVatNumber(vat_number),
    onSuccess: (data) => {
      if(data.data.is_vat_valid) {
        queryClient.invalidateQueries({ queryKey: userQueryKeys.profile() });
      }
    },
    ...options,
  });
}


/**
 * Hook to assign legal documents to the current user.
 */
export function useAssignLegalsMutation(
  options?: Omit<UseMutationOptions<any, ApiError, AssignLegalsPayload>, 'mutationFn'>
) {
  const queryClient = useQueryClient();
  return useMutation<any, ApiError, AssignLegalsPayload>({
    mutationFn: assignLegals,
    onSuccess: (data, variables, context) => {
      // After assigning legals, you might want to invalidate queries that depend on this state
      queryClient.invalidateQueries({ queryKey: userQueryKeys.unassignedLegals() });
      queryClient.invalidateQueries({ queryKey: userQueryKeys.profile() });
      if (options?.onSuccess) {
        options.onSuccess(data, variables, context);
      }
    },
    ...options,
  });
}