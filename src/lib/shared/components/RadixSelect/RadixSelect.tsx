import React from "react";
import { Control, Controller, FieldError } from "react-hook-form";
import * as Select from "@radix-ui/react-select";
import { FiCheck, FiChevronDown } from "react-icons/fi";
import * as S from "../../../../features/user/components/profile/UserInfo.styles"; // Re-using styles

interface RadixSelectProps {
  control: Control<any>;
  name: string;
  label: string;
  options: { value: string | number; label: string }[];
  placeholder?: string;
  error?: FieldError;
}

export const RadixSelect: React.FC<RadixSelectProps> = ({
  control,
  name,
  label,
  options,
  placeholder,
  error,
}) => {
  return (
    <S.Field>
      <S.Label htmlFor={name}>{label}</S.Label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select.Root
            onValueChange={field.onChange}
            defaultValue={String(field.value ?? "")}
          >
            <S.SelectTrigger id={name}>
              <Select.Value placeholder={placeholder} />
              <Select.Icon>
                <FiChevronDown />
              </Select.Icon>
            </S.SelectTrigger>

            <Select.Portal>
              <S.SelectContent position="popper" sideOffset={5}>
                <S.SelectViewport>
                  {options.map((option) => (
                    <S.SelectItem key={option.value} value={String(option.value)}>
                      <Select.ItemText>{option.label}</Select.ItemText>
                      <S.SelectItemIndicator>
                        <FiCheck />
                      </S.SelectItemIndicator>
                    </S.SelectItem>
                  ))}
                </S.SelectViewport>
              </S.SelectContent>
            </Select.Portal>
          </Select.Root>
        )}
      />
      {error && <S.ErrorMessage>{error.message}</S.ErrorMessage>}
    </S.Field>
  );
};