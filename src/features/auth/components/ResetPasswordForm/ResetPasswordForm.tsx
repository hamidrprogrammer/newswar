import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as S from '../LoginPage.styles';
import { showToast } from '@/lib/shared/stores/toastStore';
import { useNavigate } from 'react-router-dom';
import { ResetPasswordPayloadSchema } from '@/core/zodSchemas/authSchema';
import { resetPassword } from '../../services/authApi';
import { z } from "zod";
import { zodResolver } from '@hookform/resolvers/zod';

type ResetPasswordFormData = z.infer<typeof ResetPasswordPayloadSchema>;

interface ResetPasswordFormProps {
  token: string;
  email: string;
}

export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({ token, email }) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(ResetPasswordPayloadSchema),
    defaultValues: {
      token,
      email,
      password: '',
      password_confirmation: '',
    },
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    setIsLoading(true);
    try {
      const response = await resetPassword(data);
      showToast(response.message, 'success');
      navigate('/login');
    } catch (err: any) {
      showToast(err.message || 'Failed to reset password.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <S.FormContainer>
      <S.Title>Reset Your Password</S.Title>
      <S.Subtitle>Enter your new password below.</S.Subtitle>
      <S.StyledForm onSubmit={handleSubmit(onSubmit)}>
        <S.FormGroup>
          <S.Label htmlFor="password">New Password</S.Label>
          <S.InputWrapper>
            <S.StyledInput
              id="password"
              type="password"
              {...register('password')}
              disabled={isLoading}
            />
            <S.LockIcon />
          </S.InputWrapper>
          {errors.password && <S.InlineError>{errors.password.message}</S.InlineError>}
        </S.FormGroup>

        <S.FormGroup>
          <S.Label htmlFor="password_confirmation">Confirm New Password</S.Label>
          <S.InputWrapper>
            <S.StyledInput
              id="password_confirmation"
              type="password"
              {...register('password_confirmation')}
              disabled={isLoading}
            />
            <S.LockIcon />
          </S.InputWrapper>
          {errors.password_confirmation && <S.InlineError>{errors.password_confirmation.message}</S.InlineError>}
        </S.FormGroup>
        
        <S.Button type="submit" disabled={isLoading} style={{ marginTop: '1rem' }}>
          {isLoading ? 'Resetting...' : 'Reset Password'}
        </S.Button>
      </S.StyledForm>
    </S.FormContainer>
  );
};


