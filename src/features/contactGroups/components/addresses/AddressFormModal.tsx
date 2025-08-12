import React, { useState, useEffect, useMemo } from "react";
import styled from "styled-components";
import {
  useCreateContactGroupMutation,
  useUpdateContactGroupMutation,
} from "@/features/contactGroups/hooks/useContactGroupQueries";
import {
  ContactGroup,
  CreateContactGroupPayload,
  Country,
} from "@/core/types/api/contactGroup";
import { FiX } from "react-icons/fi";
import { useAuthStore } from "@/features/auth/stores/authStore";
import {
  useListCountriesQuery,
  useListStatesQuery,
} from "@/features/settings/hooks/useSettingsQueries";
import Select from "react-select";
import { CreateContactGroupPayloadSchema } from "@/core/zodSchemas/contactGroupSchema";
import { ZodError } from "zod";
const ModalOverlay = styled.div`
  position: fixed; inset: 0;
  display: flex; align-items: center; justify-content: center;
  background: rgba(0,0,0,.6);
  backdrop-filter: blur(5px);
  z-index: 1050;
`;

const ModalContent = styled.div`
  width: 910px; height: 696px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,.18);
  display: flex; flex-direction: column;
  padding: 40px;
  position: relative;
  overflow: hidden;

  @media (max-width: 980px) {
    width: 95vw; height: auto; max-height: 95vh; overflow: auto; padding: 28px;
  }
`;

const ModalHeader = styled.div`
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 24px; /* no border in Figma */
`;

const ModalTitle = styled.h2`
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 30px;
  line-height: 120%;
  color: #072C3D;
`;

const CloseButton = styled.button`
  position: absolute; top: 24px; right: 24px;
  width: 36px; height: 36px;
  border: none; background: transparent; cursor: pointer;
  display: grid; place-items: center;
  color: #072C3D; font-size: 22px; border-radius: 50%;
  &:hover { background: rgba(7,44,61,.06); }
`;

const Form = styled.form`
  display: flex; flex-direction: column; gap: 24px;
  flex: 1;
`;

const Section = styled.div`
  display: grid; gap: 10px;
`;

const Label = styled.label`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
  color: #072C3D;
`;

const FieldBase = `
  height: 42px;
  border-radius: 5px;
  background: #EAF9F9;
  border: none;
  padding: 10px 15px;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
  color: #072C3D;
  outline: none;
  box-shadow: none;
  &::placeholder{ color:#072C3D; opacity:.7; }
  &:focus { box-shadow: 0 0 0 2px #60C9DA55; }
`;

const Input = styled.input`
  ${FieldBase}
  width: 100%;
`;

const Grid3 = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  @media (max-width: 1024px){ grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 680px){ grid-template-columns: 1fr; }
`;

const Full = styled.div`
  grid-column: 1 / -1;
`;

const ErrorMessage = styled.p`
  color: #d32f2f; font-size: 12px; margin: 4px 0 0;
`;

const ButtonBar = styled.div`
  margin-top: auto;
  display: flex; justify-content: space-between; align-items: center;
`;

const LeftActions = styled.div``;

const RightActions = styled.div`
  display: flex; gap: 16px;
`;

const Pill = `
  height: 39px; padding: 9px 20px 10px;
  border-radius: 100px; font-family: 'Outfit', sans-serif;
  font-weight: 300; font-size: 16px; line-height: 20px;
  color: #03171F; cursor: pointer; transition: transform .15s ease, opacity .15s ease;
  &:active{ transform: scale(.98); }
  &:disabled{ opacity:.6; cursor:not-allowed; }
`;

const CancelButton = styled.button`
  ${Pill}
  background: transparent;
  border: 1px solid #60C9DA;
`;

const SubmitButton = styled.button`
  ${Pill}
  border: none;
  background: #60C9DA;
`;

const SelectShell = styled.div`
  position: relative;
  .rs__control {
    ${FieldBase}
    display: flex; align-items: center; min-height: 42px;
    padding: 0; background: #EAF9F9; border: none; box-shadow: none !important;
  }
  .rs__value-container{ padding: 0 15px; }
  .rs__single-value, .rs__placeholder {
    margin: 0; color: #072C3D; font-weight: 300; font-size: 18px;
  }
  .rs__menu { border-radius: 8px; overflow: hidden; }
  .rs__option { font-family: 'Outfit', sans-serif; }
`;


const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px 24px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div<{ fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 6px;
  ${({ fullWidth }) => fullWidth && `grid-column: 1 / -1;`}

  @media (max-width: 480px) {
    gap: 4px;
  }
`;

const SelectWrapper = styled.div`
  position: relative;
  width: 100%;

  select {
    width: 100%;
    padding: 12px;
    border-radius: 8px;
    border: 1px solid #ccc;
    font-size: 1rem;
    background-color: white;
    appearance: none;
    box-sizing: border-box;
    cursor: pointer;
  }

  select:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}33;
    outline: none;
  }
`;


const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 16px;
`;

interface AddressFormModalProps {
  isOpen: boolean;
  onClose: (newAddress?: ContactGroup) => void; // این خط را تغییر دهید
  initialData: ContactGroup | null;
}

type FormErrors = { [key: string]: string };

export const AddressFormModal: React.FC<AddressFormModalProps> = ({
  isOpen,
  onClose,
  initialData,
}) => {
  const user = useAuthStore((state) => state.user);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    company_name: "",
    country_id: 263,
    address1: "",
    address2: "",
    postal_code: "",
    city: "",
    state: "",
    state_id: null as number | null,
    phone: "",
    title: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const listParams = useMemo(() => ({ isArchive: false, per_page: 300 }), []);

  const { data: countriesData, isLoading: isLoadingCountries } =
    useListCountriesQuery(listParams);
    
  const countries: Country[] = useMemo(
    () => countriesData?.data || [],
    [countriesData]
  );

  const { data: statesData, isLoading: isLoadingStates } = useListStatesQuery(
    { countryId: formData.country_id, page: 1, per_page: 200 },
    { enabled: !!formData.country_id }
  );

  useEffect(() => {
    if (isOpen) {
      const dataToSet = initialData
        ? {
            first_name: initialData.first_name || "",
            last_name: initialData.last_name || "",
            company_name: initialData.company_name || "",
            country_id: initialData.country_id,
            address1: initialData.address?.address1 || "",
            address2: initialData.address?.address2 || "",
            postal_code: initialData.address?.postal_code || "",
            city: initialData.address?.city || "",
            state: initialData.address?.state || "",
            state_id: initialData.address?.state_id || null,
            phone: initialData.phones?.[0]?.number || "",
            title: initialData.title || `Address for ${initialData.first_name}`,
          }
        : {
            first_name: "",
            last_name: "",
            company_name: "",
            country_id: 263,
            address1: "",
            address2: "",
            postal_code: "",
            city: "",
            state: "",
            state_id: null,
            phone: "",
            title: "",
          };
      setFormData(dataToSet);
      setErrors({});
    }
  }, [initialData, isOpen]);

  const createMutation = useCreateContactGroupMutation();
  const updateMutation = useUpdateContactGroupMutation();

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.country_id) newErrors.country_id = "Country is required.";
    if (!formData.first_name.trim())
      newErrors.first_name = "First Name is required.";
    if (!formData.last_name.trim())
      newErrors.last_name = "Last Name is required.";
    if (!formData.address1.trim())
      newErrors.address1 = "Address Line 1 is required.";
    if (!formData.postal_code.trim())
      newErrors.postal_code = "Postal Code is required.";
    if (!formData.city.trim()) newErrors.city = "City is required.";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "country_id") {
      setFormData((prev) => ({
        ...prev,
        country_id: Number(value),
        state: "",
        state_id: null,
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
 

    if (!validateForm() || !user?.id) return;

    const addressPayload: any = {
      title: "Standard",
      address1: formData.address1,
      address2: formData.address2,
      city: formData.city,
      postal_code: formData.postal_code,
      state: formData.state,
      first_name: formData.first_name,
      last_name: formData.last_name,
    };

    if (formData.state_id) {
      addressPayload.state_id = parseInt(formData?.state_id.toString());
      addressPayload.state =
        statesData?.data.find((state) => state.name === formData.state)?.name ||
        null;
    }

    const payload: CreateContactGroupPayload = {
      user_id: user.id,
      title: "Standard",
      first_name: formData.first_name,
      last_name: formData.last_name,
      company_name: formData.company_name,
      country_id: Number(formData.country_id),
      addresses: [addressPayload],
      phones: [{ number: formData.phone, type: "phone" }],
      
      translate: {
  de: {
    title:"Standard",
    locale: "de",
  },
}
    };
    console.log("payload:", JSON.stringify(payload, null, 2));
console.log("typeof payload.translate:", typeof payload.translate);
console.log("payload.translate.de:", payload.translate.de);
console.log("typeof payload.translate.de:", typeof payload.translate.de);
console.log("payload.addresses:", JSON.stringify(payload.addresses, null, 2));
console.log("payload.phones:", JSON.stringify(payload.phones, null, 2));
    try {
  CreateContactGroupPayloadSchema.parse(payload);
} catch (err) {
 if (err instanceof ZodError) {
  console.error("Zod validation issues:");
  for (const issue of err.issues) {
    console.error(`❌ ${issue.path.join('.')} - ${issue.message}`);
  }
}
}
                      console.log(payload);
console.log("typeof payload.translate:", typeof payload.translate);


    if (initialData?.id) {
      updateMutation.mutate(
        { id: initialData.id, payload },
        { onSuccess: (response) => {
    // اطلاعات آدرس جدید را به تابع onClose پاس می‌دهیم
    onClose(response.data);
  }, }
      );
    } else {

createMutation.mutate(payload, {
  onSuccess: (response) => {

    // اطلاعات آدرس جدید را به تابع onClose پاس می‌دهیم
    onClose(response.data);
  },
  onError(error, variables, context) {
                      console.log(error);

  },
});    }
  };

  if (!isOpen) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>
            {initialData ? "Edit Address" : "Add a new address"}
          </ModalTitle>
          <CloseButton onClick={onClose}>
            <FiX />
          </CloseButton>
        </ModalHeader>
       <Form onSubmit={handleSubmit} noValidate>
  {/* Country */}
  <Section>
    <Label htmlFor="country_id">Country *</Label>
    <SelectShell>
      <Select
        classNamePrefix="rs"
        id="country_id"
        name="country_id"
        value={countries.find(c => c.id === formData.country_id) || null}
        onChange={(opt: any) => {
          setFormData(prev => ({ ...prev, country_id: opt?.id || 0, state: "", state_id: null }));
          if (errors.country_id) setErrors(prev => ({ ...prev, country_id: "" }));
        }}
        options={countries}
        getOptionLabel={(o) => o.name}
        getOptionValue={(o) => o.id.toString()}
        isLoading={isLoadingCountries}
        placeholder="Select Country"
      />
    </SelectShell>
    {errors.country_id && <ErrorMessage>{errors.country_id}</ErrorMessage>}
  </Section>

  {/* First/Last/Company */}
  <Grid3>
    <Section>
      <Label htmlFor="first_name">First Name *</Label>
      <Input id="first_name" name="first_name" placeholder="Name"
             value={formData.first_name} onChange={handleChange} />
      {errors.first_name && <ErrorMessage>{errors.first_name}</ErrorMessage>}
    </Section>

    <Section>
      <Label htmlFor="last_name">Last Name *</Label>
      <Input id="last_name" name="last_name" placeholder="Last Name"
             value={formData.last_name} onChange={handleChange} />
      {errors.last_name && <ErrorMessage>{errors.last_name}</ErrorMessage>}
    </Section>

    <Section>
      <Label htmlFor="company_name">Company Name</Label>
      <Input id="company_name" name="company_name" placeholder="Company"
             value={formData.company_name} onChange={handleChange} />
    </Section>
  </Grid3>

  {/* Address 1 */}
  <Full>
    <Section>
      <Label htmlFor="address1">Address Line 1*</Label>
      <Input id="address1" name="address1" placeholder="Address"
             value={formData.address1} onChange={handleChange} />
      {errors.address1 && <ErrorMessage>{errors.address1}</ErrorMessage>}
    </Section>
  </Full>

  {/* Address2 / PostCode / City */}
  <Grid3>
    <Section>
      <Label htmlFor="address2">Address Line 2</Label>
      <Input id="address2" name="address2" placeholder="Address"
             value={formData.address2} onChange={handleChange} />
    </Section>

    <Section>
      <Label htmlFor="postal_code">Post Code *</Label>
      <Input id="postal_code" name="postal_code" placeholder="Post Code"
             value={formData.postal_code} onChange={handleChange} />
      {errors.postal_code && <ErrorMessage>{errors.postal_code}</ErrorMessage>}
    </Section>

    <Section>
      <Label htmlFor="city">City *</Label>
      <Input id="city" name="city" placeholder="City"
             value={formData.city} onChange={handleChange} />
      {errors.city && <ErrorMessage>{errors.city}</ErrorMessage>}
    </Section>
  </Grid3>

  {/* State / Phone */}
  <Grid3>
    <Section>
      <Label htmlFor="state_id">State/County</Label>
      {isLoadingStates ? (
        <Input value="Loading states..." disabled />
      ) : statesData?.data?.length ? (
        <SelectShell>
          <Select
            classNamePrefix="rs"
            id="state_id"
            name="state_id"
            value={statesData.data.find(s => s.id === formData.state_id) || null}
            onChange={(opt: any) =>
              setFormData(prev => ({ ...prev, state_id: opt?.id || null, state: opt?.name || "" }))
            }
            options={statesData.data}
            getOptionLabel={(o) => o.name}
            getOptionValue={(o) => o.id.toString()}
            placeholder="Select state..."
          />
        </SelectShell>
      ) : (
        <Input id="state" name="state" placeholder="State"
               value={formData.state || ""} onChange={handleChange} />
      )}
    </Section>

    <Section>
      <Label htmlFor="phone">Phone *</Label>
      <Input id="phone" name="phone" placeholder="Phone"
             value={formData.phone} onChange={handleChange} />
      {errors.phone && <ErrorMessage>{errors.phone}</ErrorMessage>}
    </Section>

    <div /> {/* spacer to keep 3-col symmetry */}
  </Grid3>

  {/* Buttons */}
  <ButtonBar>
    <LeftActions>
      <CancelButton type="button" onClick={() => onClose()}>
        Cancel
      </CancelButton>
    </LeftActions>
    <RightActions>
      <SubmitButton
        type="submit"
        disabled={createMutation.isPending || updateMutation.isPending}
      >
        {createMutation.isPending || updateMutation.isPending ? "Saving..." : "Add Address"}
      </SubmitButton>
    </RightActions>
  </ButtonBar>
</Form>
      </ModalContent>
    </ModalOverlay>
  );
};
