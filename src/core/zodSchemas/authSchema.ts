import { z } from "zod";
import { UserProfileSchema } from "./userSchema"; // Reusing the detailed user profile schema

export const LoginPayloadSchema = z.object({
  username: z.string().min(1, "Username is required."), // Can be further refined, e.g., .email() if it's always an email
  password: z.string().min(1, "Password is required."),
  // otp_code: z.string().optional(), // If 2FA is part of the same request
});

export const LoginResponseSchema = z.object({
  data: z.object({
    token: z.string(),
    user: UserProfileSchema,
  }),
});

export const RegisterPayloadSchema = z.object({
  gender: z.string(),
  birth_date: z.string({}),
  email: z.string().email(),
  newsletter_active: z.boolean(),
  register_as_partner: z.boolean(),
  password: z.string().min(8),
  last_name: z.string().min(1),
  first_name: z.string().min(1),
  telephone_number: z.string().min(1),
  country_id: z.number(),
  language_id: z.number(),
  // country: z.object({ value: z.number(), label: z.string() }).nullable(),
  // language: z.object({ value: z.number(), label: z.string() }).nullable(),
});

// START: New Schemas for Forgot/Reset Password
export const ForgotPasswordPayloadSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

export const ResetPasswordPayloadSchema = z.object({
  token: z.string().min(1, "Reset token is required."),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(8, "Password must be at least 8 characters long."),
  password_confirmation: z.string(),
}).refine((data) => data.password === data.password_confirmation, {
  message: "Passwords do not match.",
  path: ["password_confirmation"], // Field to show the error on
});