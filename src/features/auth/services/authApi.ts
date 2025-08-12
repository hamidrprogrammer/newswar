import api from "../../../core/api/api";
import {
  ForgotPasswordPayloadSchema,
  LoginPayloadSchema,
  LoginResponseSchema,
  RegisterPayloadSchema,
  ResetPasswordPayloadSchema,
} from "../../../core/zodSchemas/authSchema";
import type {
  LoginPayload,
  LoginResponse,
  RegisterPayload,
} from "../../../core/types/api/auth";

/**
 * Logs in a user.
 * @param payload - The login credentials (username and password).
 * @param showLoading - Whether to show the global loading indicator for this request.
 * @returns A promise resolving to the login response, including tokens and user data.
 */
export async function login(
  payload: LoginPayload,
  showLoading: boolean = true
): Promise<LoginResponse> {
  const validatedPayload = LoginPayloadSchema.parse(payload);
  const url = `/login`;

  const response = await api.post<LoginResponse>(url, validatedPayload, {
    showLoading,
  });

  return LoginResponseSchema.parse(response.data);
}

export async function register(
  payload: RegisterPayload,
  showLoading: boolean = true
) {
  const validatedPayload = RegisterPayloadSchema.parse(payload);
  const url = `/register`;

  const response = await api.post<any>(url, validatedPayload, {
    showLoading,
  });

  return LoginResponseSchema.parse(response.data);
}

export async function getUnAssignedLegals(token: string) {
  try {
    const url = `/users/unassigned-own-legals`;
    const response = await api.get<{ data: Record<string, number[]> }>(
      "/users/unassigned-own-legals",
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    return response.data.data;
  } catch (e) {
    throw e;
  }
}

/**
 * Sends a password reset link to the user's email.
 * @param payload - The user's email address.
 * @returns A promise resolving to the API response.
 */
export async function forgotPassword(
  payload: { email: string },
  showLoading: boolean = true
): Promise<{ message: string }> {
  const validatedPayload = ForgotPasswordPayloadSchema.parse(payload);
  const url = `/reset-password`;

  const response = await api.post<{ message: string }>(url, validatedPayload, {
    showLoading,
  });

  return response.data;
}

/**
 * Resets the user's password using the provided token.
 * @param payload - The reset token, email, and new password details.
 * @returns A promise resolving to the API response.
 */
export async function resetPassword(
  payload: {
    token: string;
    email: string;
    password: string;
    password_confirmation: string;
  },
  showLoading: boolean = true
): Promise<{ message: string }> {
  const validatedPayload = ResetPasswordPayloadSchema.parse(payload);
  const url = `/reset-password`;

  const response = await api.post<{ message: string }>(url, validatedPayload, {
    showLoading,
  });

  return response.data;
}

