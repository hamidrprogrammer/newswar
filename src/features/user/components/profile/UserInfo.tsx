import React, { useState, useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FiCheckCircle, FiXCircle, FiLoader } from "react-icons/fi";
import { format, parseISO } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";

import * as S from "./UserInfo.styles";
import { UserProfileResponse } from "@/core/types/api/user";
import {
  userQueryKeys,
  useUpdateUserProfileMutation,
  useValidateVatNumberMutation,
} from "../../hooks/useUserQueries";
import {
  useListLanguagesQuery,
  useListCountriesQuery,
} from "@/features/settings/hooks/useSettingsQueries";
import { showToast } from "@/lib/shared/stores/toastStore";
import { RadixSelect } from "../../../../lib/shared/components/RadixSelect/RadixSelect"; // Import the new component
interface InfoItemProps {
  label: string;
  value: string;
}

const InfoField: React.FC<InfoItemProps> = ({ label, value }) => (
  <S.InfoItem>
    <S.Label>{label}</S.Label>
    <S.Value>{value || 'N/A'}</S.Value>
  </S.InfoItem>
);

// Zod schema updated for Radix Select (which passes string values)
const UserProfileSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  gender: z.string().min(1, "Please select a gender"),
  email: z.string().email("Invalid email address"),
  birth_date: z.string().min(1, "Birth date is required"),
  telephone_number: z.string().min(1, "Phone number is required"),
  // Use transform to convert the string value from the select to a number for submission
  language_id: z.string().min(1, "Please select a language").transform(Number),
  country_id: z.string().min(1, "Please select a country").transform(Number),
  vat_number: z.string().optional(),
});

type UserProfileFormData = z.infer<typeof UserProfileSchema>;

interface UserInfoProps {
  user: UserProfileResponse;
  isEditing: boolean;
  onSave: () => void;
}

export const UserInfo: React.FC<UserInfoProps> = ({ user, isEditing, onSave }) => {
  const queryClient = useQueryClient();
  const [vatValidationStatus, setVatValidationStatus] = useState<"valid" | "invalid" | null>(null);

  // Data fetching for dropdowns
  const { data: languagesData } = useListLanguagesQuery({ page: 1, per_page: 250, isActive: true });
  const { data: countriesData } = useListCountriesQuery({ page: 1, per_page: 250 });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    control, // Destructure control from useForm
    formState: { errors, isSubmitting },
  } = useForm<UserProfileFormData>({
    resolver: zodResolver(UserProfileSchema),
  });

  // Populate form with user data
  useEffect(() => {
    if (user.data) {
      reset({
        first_name: user.data.person?.first_name ?? "",
        last_name: user.data.person?.last_name ?? "",
        gender: user.data.person?.gender ?? "",
        email: user.data.email ?? "",
        birth_date: user.data.birth_date ? format(parseISO(user.data.birth_date), "yyyy-MM-dd") : "",
        telephone_number: user.data.telephone_number ?? "",
        // Pass ID as a string to match the RadixSelect value type
        language_id: String(user.data.language?.id ?? ""),
        country_id: String(user.data.country?.id ?? ""),
        vat_number: user.data.vat_number ?? "",
      });
    }
  }, [user, reset]);

  const { mutate: updateUser } = useUpdateUserProfileMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userQueryKeys.profile() });
      showToast("Profile updated successfully!", "success");
      onSave();
    },
    onError: (error: any) => {
      showToast(`Update failed: ${error.message}`, "error");
    },
  });

  const { mutate: validateVat, isPending: isValidatingVat } = useValidateVatNumberMutation({
    onSuccess: (data) => {
      showToast(data.data.message, data.data.is_vat_valid ? "success" : "error");
      setVatValidationStatus(data.data.is_vat_valid ? "valid" : "invalid");
    },
    onError: (error) => {
      showToast(error.message, "error");
      setVatValidationStatus("invalid");
    },
  });

  // The 'data' object now has transformed, correct types thanks to Zod
  const onSubmit: SubmitHandler<UserProfileFormData> = (data) => {
    const payload = {
      people: {
        first_name: data.first_name,
        last_name: data.last_name,
        gender: data.gender,
      },
      email: data.email,
      birth_date: format(new Date(data.birth_date), "yyyy-MM-dd"),
      telephone_number: data.telephone_number,
      language_id: data.language_id, // Already a number
      country_id: data.country_id, // Already a number
      vat_number: data.vat_number,
    };
    updateUser(payload);
  };
  
  const renderField = (label: string, value: React.ReactNode) => (
    <S.Field>
      <S.Label>{label}</S.Label>
      <S.Value>{value || "N/A"}</S.Value>
    </S.Field>
  );

  // Prepare options for the select components
  const genderOptions = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "other", label: "Other" },
  ];
  const languageOptions = languagesData?.data?.map(lang => ({ value: lang.id, label: lang.title })) || [];
  const countryOptions = countriesData?.data?.map(country => ({ value: country.id, label: country.name })) || [];

  if (!isEditing) {
    // ... (Display mode remains the same, no changes needed here)
    return (
       <S.InfoWrapper>
      <S.InfoGrid>
         <InfoField label="First Name" value={user.data?.person?.first_name || ''} />
    <InfoField label="Last Name" value={user.data?.person?.last_name || ''} />
    <InfoField label="Gender" value={user.data?.person?.gender || ''} />
    <InfoField label="Email" value={user.data?.email || ''} />
    <InfoField label="Company Name" value={user.data?.partner?.company_name || ''} />
    <InfoField label="Birth Date" value={user.data?.birth_date || ''} />
    <InfoField label="Language" value={user.data?.language?.title || ''} />
    <InfoField label="Country" value={user.data?.country?.name || ''} />
    <InfoField label="Phone Number" value={user.data?.telephone_number || ''} />
    <InfoField label="VAT Number" value={user.data?.vat_number || ''} />
      </S.InfoGrid>
    </S.InfoWrapper>
     
    );
  }

  return (
    <S.Card>
      <S.StyledForm onSubmit={handleSubmit(onSubmit)}>
       
          <S.Field>
            <S.Label htmlFor="first_name">First Name</S.Label>
            <S.StyledInput id="first_name" {...register("first_name")} />
            {errors.first_name && <S.ErrorMessage>{errors.first_name.message}</S.ErrorMessage>}
          </S.Field>

          <S.Field>
            <S.Label htmlFor="last_name">Last Name</S.Label>
            <S.StyledInput id="last_name" {...register("last_name")} />
            {errors.last_name && <S.ErrorMessage>{errors.last_name.message}</S.ErrorMessage>}
          </S.Field>

          {/* Radix Select for Gender */}
          <RadixSelect
            control={control}
            name="gender"
            label="Gender"
            options={genderOptions}
            placeholder="Select gender..."
            error={errors.gender}
          />

          <S.Field>
            <S.Label htmlFor="email">Email</S.Label>
            <S.StyledInput id="email" type="email" {...register("email")} />
            {errors.email && <S.ErrorMessage>{errors.email.message}</S.ErrorMessage>}
          </S.Field>

          <S.Field>
            <S.Label htmlFor="birth_date">Birth Date</S.Label>
            <S.StyledInput id="birth_date" type="date" {...register("birth_date")} />
            {errors.birth_date && <S.ErrorMessage>{errors.birth_date.message}</S.ErrorMessage>}
          </S.Field>

          <S.Field>
            <S.Label htmlFor="telephone_number">Phone Number</S.Label>
            <S.StyledInput id="telephone_number" type="tel" {...register("telephone_number")} />
            {errors.telephone_number && <S.ErrorMessage>{errors.telephone_number.message}</S.ErrorMessage>}
          </S.Field>

          {/* Radix Select for Language */}
          <RadixSelect
            control={control}
            name="language_id"
            label="Language"
            options={languageOptions}
            placeholder="Select language..."
            error={errors.language_id}
          />
          
          {/* Radix Select for Country */}
          <RadixSelect
            control={control}
            name="country_id"
            label="Country"
            options={countryOptions}
            placeholder="Select country..."
            error={errors.country_id}
          />

          <S.Field>
            <S.Label htmlFor="vat_number">VAT Number</S.Label>
            <S.VATWrapper>
              <S.StyledInput id="vat_number" {...register("vat_number")} />
              <S.ValidateButton type="button" onClick={() => validateVat(watch("vat_number") || "")} disabled={isValidatingVat || !watch("vat_number")}>
                {isValidatingVat ? <FiLoader /> : "Validate"}
              </S.ValidateButton>
              {vatValidationStatus === 'valid' && <FiCheckCircle color="green" size={20} />}
              {vatValidationStatus === 'invalid' && <FiXCircle color="red" size={20} />}
            </S.VATWrapper>
          </S.Field>
        

        <S.ButtonContainer>
            <S.SaveButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Saving..." : "Save Changes"}
            </S.SaveButton>
        </S.ButtonContainer>
      </S.StyledForm>
    </S.Card>
  );
};