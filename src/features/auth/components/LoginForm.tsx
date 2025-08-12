// // src/components/LoginPage/LoginPage.tsx
// import React, { useEffect, useState } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { useNavigate } from "react-router-dom";
// import { FiLoader } from "react-icons/fi";
// import { useForm, SubmitHandler } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";

// import * as S from "./LoginPage.styles";
// import {
//   useAuthStore,
//   selectIsAuthenticated,
//   selectAuthError,
//   selectAuthIsLoading,
// } from "../stores/authStore";
// import { useSettingsStore } from "../../settings/stores/settingsStore";
// import { LegalAgreementModal } from "./LegalAgreementModal";
// import { useGetUnassignedLegalsQuery } from "@/features/user/hooks/useUserQueries";
// import { useLoginMutation } from "../hooks/useAuthMutations";
// import { showToast } from "@/lib/shared/stores/toastStore";
// import { LoginPayload, LoginResponse } from "@/core/types/api/auth";
// import { LoginPayloadSchema } from "@/core/zodSchemas/authSchema";
// import { UnassignedLegalsResponse } from "@/core/types/api/user";

// export const LoginForm: React.FC = () => {
//   const navigate = useNavigate();
// const baseDomain = "lumivitaeglobal.com"; // دامنه اصلی شما
// const hostname = window.location.hostname;

// const isSubdomain =
//   hostname !== baseDomain && hostname.endsWith(baseDomain);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showLegalsModal, setShowLegalsModal] = useState(false);
//   const [unassignedLegals, setUnassignedLegals] = useState<
//     UnassignedLegalsResponse["data"] | null
//   >(null);

//   const isAuthenticated = useAuthStore(selectIsAuthenticated);
//   const serverError = useAuthStore(selectAuthError);
//   const isLoading = useAuthStore(selectAuthIsLoading);
//   const clearAuthError = useAuthStore((state) => state.clearAuthError);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<LoginPayload>({
//     resolver: zodResolver(LoginPayloadSchema),
//   });

//   const { data: legalsData, refetch: refetchLegals } =
//     useGetUnassignedLegalsQuery({ enabled: false });

//   const loginMutation = useLoginMutation({
//     onSuccess: async (data) => {
//       setToken(data);
//       const { data: legalsResponse } = await refetchLegals();
//       const legals = legalsResponse?.data;

//       if (legals && typeof legals === "object" && !Array.isArray(legals)) {
//         // Optional: convert to simpler form (only IDs)
//         const convertObject = (obj: any) => {
//           let result: any = {};
//           for (let key in obj) {
//             if (obj.hasOwnProperty(key)) {
//               result[key] = obj[key].map((item: any) => item.id);
//             }
//           }
//           return result;
//         };

//         // Build keys array with need_acceptance info
//         const keys: {
//           key: string;
//           accepted: boolean;
//           need_acceptance: boolean;
//         }[] = [];

//         Object.keys(legals).forEach((key: string) => {
//           const group = legals[key];
//           if (Array.isArray(group) && group.length > 0) {
//             keys.push({
//               key,
//               accepted: false,
//               need_acceptance: !!group[0].need_acceptance,
//             });
//           }
//         });

//         // Store the legals
//         setUnassignedLegals(legals);
//         setShowLegalsModal(true);
//       } else {
//         // navigate.push(`/`)
//          navigate("/", { replace: true });3

//       }

//       if (
//         legals &&
//         Object.values(legals).some(
//           (arr) => Array.isArray(arr) && arr.length > 0
//         )
//       ) {
//       } else {
//          navigate("/", { replace: true });
//       }
//     },
//     onError: (error) => {
//       showToast(
//         error.message || "Login failed. Please check your credentials.",
//         "error"
//       );
//     },
//   });

//   useEffect(() => {
//     AOS.init({ duration: 800, once: true });
//   }, []);

//   // useEffect(() => {
//   //   if (isAuthenticated) {
//   //     navigate("/", { replace: true });
//   //   }
//   // }, [isAuthenticated, navigate]);

//   const onSubmit: SubmitHandler<LoginPayload> = (data) => {
//     clearAuthError();
//     loginMutation.mutate(data);
//   };

//   const handleBackToHome = () => navigate("/");

//   const toggleShowPassword = () => setShowPassword((prev) => !prev);

//   const handleLegalsConfirmed = () => {
//     setShowLegalsModal(false);
//     navigate("/", { replace: true });
//   };

//   const handleLegalsCancelled = () => {
//     setShowLegalsModal(false);
//     useAuthStore.getState().clearToken();
//   };

//   return (
//     <S.PageContainer>
//       <S.Panel variant="visual" data-aos="fade-right">
//         <S.LogoContainer>{/* <YourLogo color="white" /> */}</S.LogoContainer>
//         <S.Tagline>The future of hydration is here.</S.Tagline>
//       </S.Panel>

//       <S.Panel variant="form" data-aos="fade-left">
//         <S.FormContainer>
//           <div data-aos="fade-up" data-aos-delay="100">
//             <S.Title>Welcome Back</S.Title>
//             <S.Subtitle>Log in to your LumiVitae account.</S.Subtitle>
//           </div>

//           <S.StyledForm onSubmit={handleSubmit(onSubmit)} noValidate>
//             <S.FormGroup data-aos="fade-up" data-aos-delay="200">
//               <S.Label htmlFor="username">Email Address</S.Label>
//               <S.InputWrapper>
//                 <S.StyledInput
//                   id="username"
//                   type="email"
//                   placeholder="e.g., your@email.com"
//                   disabled={isLoading}
//                   {...register("username")}
//                   aria-invalid={!!errors.username}
//                   aria-describedby="username-error"
//                 />
//                 <S.EmailIcon />
//               </S.InputWrapper>
//               {errors.username && (
//                 <S.InlineError id="username-error">
//                   {errors.username.message}
//                 </S.InlineError>
//               )}
//             </S.FormGroup>

//             <S.FormGroup data-aos="fade-up" data-aos-delay="300">
//               <S.Label htmlFor="password">Password</S.Label>
//               <S.InputWrapper>
//                 <S.StyledInput
//                   id="password"
//                   type={showPassword ? "text" : "password"}
//                   placeholder="Enter your password"
//                   disabled={isLoading}
//                   {...register("password")}
//                   aria-invalid={!!errors.password}
//                   aria-describedby="password-error"
//                 />
//                 <S.LockIcon
//                   onClick={toggleShowPassword}
//                   style={{ cursor: "pointer" }}
//                 />
//               </S.InputWrapper>
//               {errors.password && (
//                 <S.InlineError id="password-error">
//                   {errors.password.message}
//                 </S.InlineError>
//               )}
//             </S.FormGroup>

//             {serverError && (
//               <S.FormError>
//                 {serverError.message || "An unknown error occurred."}
//               </S.FormError>
//             )}

//             <S.FormActions data-aos="fade-up" data-aos-delay="400">
//               <S.StyledLink href="/forgot-password">
//                 Forgot Password?
//               </S.StyledLink>
//               <S.Button type="submit" disabled={isLoading}>
//                 {isLoading ? <FiLoader className="spinner" /> : "Login"}
//               </S.Button>
//             </S.FormActions>
// {isSubdomain? (
//             <S.FooterText>
//               Don't you have an account?{" "}
//               <S.LinkSpan onClick={() => navigate("/register")}>
//                 Register now
//               </S.LinkSpan>
//             </S.FooterText>
// ) : (<></>)}
//             <S.SecondaryButton
//               type="button"
//               onClick={handleBackToHome}
//               data-aos="fade-up"
//               data-aos-delay="500"
//             >
//               Back to Home
//             </S.SecondaryButton>
//           </S.StyledForm>

//           <S.LegalLinksContainer>
//             <S.LegalLink to="/legals/terms-and-conditions">
//               Terms & Conditions
//             </S.LegalLink>
//             <S.LegalLink to="/legals/privacy-policy">
//               Privacy Policy
//             </S.LegalLink>
//             <S.LegalLink to="/legals/returns-policy">
//               Returns Policy
//             </S.LegalLink>
//             <S.LegalLink to="/legals/shipping-policy">
//               Shipping Policy
//             </S.LegalLink>
//             <S.LegalLink to="/legals/warranty-policy">
//               Warranty Policy
//             </S.LegalLink>
//             <S.LegalLink to="/legals/partner-agreement">
//               Partner Agreement
//             </S.LegalLink>
//           </S.LegalLinksContainer>
//         </S.FormContainer>
//       </S.Panel>

//       {showLegalsModal && unassignedLegals && (
//         <LegalAgreementModal
//           legals={unassignedLegals}
//           onConfirm={handleLegalsConfirmed}
//           onCancel={handleLegalsCancelled}
//         />
//       )}
//     </S.PageContainer>
//   );
// };

// // Set token to auth store
// function setToken(access_token: LoginResponse) {
//   useAuthStore.getState().setAccessToken(access_token);
// }
