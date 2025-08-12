// src/components/LoginPage/LoginPage.tsx
import React, { Suspense, useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";
import { FiLoader } from "react-icons/fi";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as S from "../LoginPage.styles";

import { useGetUnassignedLegalsQuery } from "@/features/user/hooks/useUserQueries";
import { showToast } from "@/lib/shared/stores/toastStore";
import { LoginPayload, LoginResponse } from "@/core/types/api/auth";
import { LoginPayloadSchema } from "@/core/zodSchemas/authSchema";
import { UnassignedLegalsResponse } from "@/core/types/api/user";
import { selectAuthError, selectAuthIsLoading, useAuthStore } from "../../stores/authStore";
import { useLoginMutation } from "../../hooks/useAuthMutations";
import { LegalAgreementModal } from "../LegalAgreementModal";
import NavbarMobile from "@/lib/shared/layouts/NavMobileMain/Navbar";
import { useIsMobile } from "@/core/hooks/useIsMobile";
import NavbarWeb from "@/lib/shared/layouts/NavbarWeb/Navbar";
const Hand = 'https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/final_assets_videos_finalversions_mobile_homepage_h2bottle_mobile.webm';

export const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const baseDomain = "lumivitaeglobal.com";
  const hostname = window.location.hostname;
  const isSubdomain = hostname !== baseDomain && hostname.endsWith(baseDomain);

  const [showLegalsModal, setShowLegalsModal] = useState(false);
  const [unassignedLegals, setUnassignedLegals] = useState<
    UnassignedLegalsResponse["data"] | null
  >(null);

  const serverError = useAuthStore(selectAuthError);
  const isLoading = useAuthStore(selectAuthIsLoading);
  const clearAuthError = useAuthStore((state) => state.clearAuthError);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginPayload>({
    resolver: zodResolver(LoginPayloadSchema),
  });

  const { refetch: refetchLegals } = useGetUnassignedLegalsQuery({
    enabled: false,
  });

  const loginMutation = useLoginMutation({
    onSuccess: async (data) => {
      setToken(data);
      const { data: legalsResponse } = await refetchLegals();
      const legals = legalsResponse?.data;

      if (
        legals &&
        Object.values(legals).some(
          (arr) => Array.isArray(arr) && arr.length > 1
        )
      ) {
        setUnassignedLegals(legals);
        setShowLegalsModal(true);
      } else {
        navigate("/", { replace: true });
      }
    },
    onError: (error) => {
      showToast(
        error.message || "Login failed. Please check your credentials.",
        "error"
      );
    },
  });

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const onSubmit: SubmitHandler<LoginPayload> = (data) => {
    clearAuthError();
    loginMutation.mutate(data);
  };

  const handleLegalsConfirmed = () => {
    setShowLegalsModal(false);
    navigate("/", { replace: true });
  };

  const handleLegalsCancelled = () => {
    setShowLegalsModal(false);
    useAuthStore.getState().clearToken();
  };
  
  const handleRegisterNow = () => navigate("/register");
 const isMobile = useIsMobile();
  return (
    <S.PageContainer>
            <Suspense >
                {isMobile ? <NavbarMobile /> : <NavbarWeb variant="transperent"  />}
              </Suspense>
      <S.BackgroundImage src={Hand} autoPlay muted playsInline loop />

      <S.ContentWrapper data-aos="fade-right">
        <S.Tagline>The future of<br/> Hydration is here.</S.Tagline>

        <S.Title>Login</S.Title>

        <S.StyledForm onSubmit={handleSubmit(onSubmit)} noValidate>
          <S.FormGroup>
            <S.StyledInput
              id="username"
              type="email"
              placeholder="Email Address"
              disabled={isLoading}
              {...register("username")}
              aria-invalid={!!errors.username}
            />
            {errors.username && (
              <S.InlineError>{errors.username.message}</S.InlineError>
            )}
          </S.FormGroup>

          <S.FormGroup>
            <S.StyledInput
              id="password"
              type="password"
              placeholder="Password"
              disabled={isLoading}
              {...register("password")}
              aria-invalid={!!errors.password}
            />
            {errors.password && (
              <S.InlineError>{errors.password.message}</S.InlineError>
            )}
          </S.FormGroup>

          <S.ForgotPasswordLink to="/forgot-password">
            Forgot password?
          </S.ForgotPasswordLink>

          <S.Button type="submit" disabled={isLoading}>
            {isLoading ? <FiLoader className="spinner" /> : "Login"}
          </S.Button>
          
          {serverError && (
            <S.FormError>
              {serverError.message || "An unknown error occurred."}
            </S.FormError>
          )}

        </S.StyledForm>
      </S.ContentWrapper>

      {!isSubdomain && (
        <S.RegisterSection data-aos="fade-up" data-aos-delay="200">
          <S.RegisterTitle>Join the revolution</S.RegisterTitle>
          <S.RegisterButton type="button" onClick={handleRegisterNow}>
            Register Now
          </S.RegisterButton>
        </S.RegisterSection>
      )}

      <S.FooterContainer>
        <S.FooterLinks>
          <S.FooterLink to="/legals/terms-and-conditions">Terms of Service</S.FooterLink>
          <S.FooterLink to="/legals/privacy-policy">Privacy Policy</S.FooterLink>
          <S.FooterLink to="/legals/shipping-policy">Shipping</S.FooterLink>
          <S.FooterLink to="/legals/returns-policy">Returns</S.FooterLink>
          <S.FooterLink to="/legals/warranty-policy">Warranty</S.FooterLink>
        </S.FooterLinks>
        <S.FooterCopyright>© 2025 LumiVitae, Lda</S.FooterCopyright>
      </S.FooterContainer>

      {showLegalsModal && unassignedLegals && (
        <LegalAgreementModal
          legals={unassignedLegals}
          onConfirm={handleLegalsConfirmed}
          onCancel={handleLegalsCancelled}
        />
      )}
    </S.PageContainer>
  );
};

function setToken(access_token: LoginResponse) {
  useAuthStore.getState().setAccessToken(access_token);
}