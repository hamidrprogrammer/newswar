import React, { useEffect, useState } from "react";
import { useForm, SubmitHandler, FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import AOS from "aos";
import "aos/dist/aos.css";
import { FiLoader } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import * as S from "./RegisterPage.styles";
import {
  useListLanguagesQuery,
  useListCountriesQuery,
} from "@/features/settings/hooks/useSettingsQueries";
import { useAuthStore, selectIsAuthenticated } from "../../stores/authStore";
import Checkbox from "@/lib/shared/components/Checkbox/Checkbox";

// Zod schema for validation
const RegisterSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email format"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  telephone_number: z.string().min(1, "Phone number is required"),
  birth_date: z.string().min(1, "Birth date is required"),
  language_id: z.string().min(1, "Please select a language"),
  country_id: z.string().min(1, "Please select a country"),
  gender: z.string().min(1, "Please select a gender"),
  register_as_partner: z.boolean(),
  newsletter_active: z.boolean(),
  legal: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms and conditions",
  }),
});

type RegisterFormData = z.infer<typeof RegisterSchema>;

const RegisterForm: React.FC = () => {
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { login, register: registerUser } = useAuthStore();
  const isAuthenticated = useAuthStore(selectIsAuthenticated);

  const { data: languagesData } = useListLanguagesQuery({ page: 1, per_page: 250 });
  const { data: countriesData } = useListCountriesQuery({ page: 1, per_page: 250 });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      telephone_number: "",
      birth_date: "",
      language_id: "",
      country_id: "",
      gender: "",
      register_as_partner: false,
      newsletter_active: false,
      legal: false,
    },
  });

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
    setIsLoading(true);
    setFormError("");

    const finalData = {
      ...data,
      sponsor_id: 1000, // Example sponsor_id
      birth_date: format(new Date(data.birth_date), "yyyy-MM-dd"),
      language_id: parseInt(data.language_id, 10),
      country_id: parseInt(data.country_id, 10),
    };

    try {
      await registerUser(finalData);
      await login({ username: data.email, password: data.password });
      navigate("/");
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Registration failed. Please try again.";
      setFormError(errorMessage);
      console.error("Registration or Login Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onInvalid = (errors: FieldErrors<RegisterFormData>) => {
    console.error("Form Validation Errors:", errors);
    setFormError("Please correct the errors before submitting.");
  };

  return (
    <S.PageContainer>
      <S.Panel variant="visual" data-aos="fade-right">
        <S.LogoContainer>{/* Your Logo Here */}</S.LogoContainer>
        <S.Tagline>The future of hydration is here.</S.Tagline>
      </S.Panel>

      <S.Panel variant="form" data-aos="fade-left">
        <S.FormContainer>
          <div data-aos="fade-up">
            <S.Title>Create Your Account</S.Title>
          </div>

          <S.StyledForm onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
            <S.FormRow>
              <S.HalfWidth>
                <S.Label htmlFor="first_name">First Name</S.Label>
                <S.StyledInput id="first_name" placeholder="John" {...register("first_name")} />
                {errors.first_name && <S.ErrorMessage>{errors.first_name.message}</S.ErrorMessage>}
              </S.HalfWidth>

              <S.HalfWidth>
                <S.Label htmlFor="last_name">Last Name</S.Label>
                <S.StyledInput id="last_name" placeholder="Doe" {...register("last_name")} />
                {errors.last_name && <S.ErrorMessage>{errors.last_name.message}</S.ErrorMessage>}
              </S.HalfWidth>

              <S.HalfWidth>
                <S.Label htmlFor="email">Email Address</S.Label>
                <S.StyledInput id="email" type="email" placeholder="your.email@example.com" {...register("email")} />
                {errors.email && <S.ErrorMessage>{errors.email.message}</S.ErrorMessage>}
              </S.HalfWidth>

              <S.HalfWidth>
                <S.Label htmlFor="password">Password</S.Label>
                <S.StyledInput id="password" type="password" placeholder="Min. 8 characters" {...register("password")} />
                {errors.password && <S.ErrorMessage>{errors.password.message}</S.ErrorMessage>}
              </S.HalfWidth>

              <S.HalfWidth>
                <S.Label htmlFor="telephone_number">Phone Number</S.Label>
                <S.StyledInput id="telephone_number" type="tel" placeholder="+1 (555) 123-4567" {...register("telephone_number")} />
                {errors.telephone_number && <S.ErrorMessage>{errors.telephone_number.message}</S.ErrorMessage>}
              </S.HalfWidth>

              <S.HalfWidth>
                <S.Label htmlFor="birth_date">Birth Date</S.Label>
                <S.StyledInput id="birth_date" type="date" {...register("birth_date")} />
                {errors.birth_date && <S.ErrorMessage>{errors.birth_date.message}</S.ErrorMessage>}
              </S.HalfWidth>

              <S.HalfWidth>
                <S.Label htmlFor="language_id">Preferred Language</S.Label>
                <S.StyledSelect id="language_id" {...register("language_id")}>
                  <option value="">Select language...</option>
                  {languagesData?.data?.map((lang) => (
                    <option key={lang.id} value={lang.id}>{lang.title}</option>
                  ))}
                </S.StyledSelect>
                {errors.language_id && <S.ErrorMessage>{errors.language_id.message}</S.ErrorMessage>}
              </S.HalfWidth>

              <S.HalfWidth>
                <S.Label htmlFor="country_id">Country</S.Label>
                <S.StyledSelect id="country_id" {...register("country_id")}>
                  <option value="">Select country...</option>
                  {countriesData?.data?.map((country) => (
                    <option key={country.id} value={country.id}>{country.name}</option>
                  ))}
                </S.StyledSelect>
                {errors.country_id && <S.ErrorMessage>{errors.country_id.message}</S.ErrorMessage>}
              </S.HalfWidth>
              
              <S.FullWidth>
                <S.Label htmlFor="gender">Gender</S.Label>
                <S.StyledSelect id="gender" {...register("gender")}>
                  <option value="">Select gender...</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="none">Prefer not to say</option>
                </S.StyledSelect>
                {errors.gender && <S.ErrorMessage>{errors.gender.message}</S.ErrorMessage>}
              </S.FullWidth>
            </S.FormRow>

            <S.FullWidth>
                <S.CheckboxLable>
                    <Checkbox id="register_as_partner" checked={watch("register_as_partner")} onChange={(val) => setValue("register_as_partner", val)} />
                    <label htmlFor="register_as_partner">Register as a partner</label>
                </S.CheckboxLable>
                <S.CheckboxLable>
                    <Checkbox id="newsletter_active" checked={watch("newsletter_active")} onChange={(val) => setValue("newsletter_active", val)} />
                    <label htmlFor="newsletter_active">Subscribe to our newsletter for updates and offers.</label>
                </S.CheckboxLable>
                <S.CheckboxLable>
                    <Checkbox id="legal" checked={watch("legal")} onChange={(val) => setValue("legal", val, { shouldValidate: true })} />
                    <label htmlFor="legal">
                        I have read and agree to the{" "}
                        <S.LinkSpan onClick={() => navigate("/legals/terms-and-conditions")}>Terms & Conditions</S.LinkSpan> and {" "}
                        <S.LinkSpan onClick={() => navigate("/legals/privacy-policy")}>Privacy Policy</S.LinkSpan>.
                    </label>
                </S.CheckboxLable>
                {errors.legal && <S.ErrorMessage>{errors.legal.message}</S.ErrorMessage>}
            </S.FullWidth>
            
            {formError && <S.FormError>{formError}</S.FormError>}

            <S.Button type="submit" disabled={isLoading}>
              {isLoading ? <FiLoader className="spinner" /> : "Create Account"}
            </S.Button>
          </S.StyledForm>

          <S.FooterText>
            Already have an account?{" "}
            <S.LinkSpan onClick={() => navigate("/login")}>Login now</S.LinkSpan>
          </S.FooterText>
        </S.FormContainer>
      </S.Panel>
    </S.PageContainer>
  );
};

export default RegisterForm;
