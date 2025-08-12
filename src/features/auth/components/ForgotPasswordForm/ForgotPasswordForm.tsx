import React, { useState } from 'react';

import { showToast } from '@/lib/shared/stores/toastStore';
import { forgotPassword } from '../../services/authApi';
import * as S from '../LoginPage.styles';

interface ForgotPasswordFormProps {
  onSuccess: () => void;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({ onSuccess }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const response = await forgotPassword({ email });
      // showToast(response.message, 'success');
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
      showToast(err.message || 'Failed to send reset link.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <S.FormContainer>
      <S.Title>Forgot Password</S.Title>
      <S.Subtitle>Enter your email to receive a password reset link.</S.Subtitle>
      <S.StyledForm onSubmit={handleSubmit} noValidate>
        <S.FormGroup>
          <S.Label htmlFor="email">Email Address</S.Label>
          <S.InputWrapper>
            <S.StyledInput
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              disabled={isLoading}
              required
            />
            <S.EmailIcon />
          </S.InputWrapper>
        </S.FormGroup>
        
        {error && <S.FormError>{error}</S.FormError>}

        <S.Button type="submit" disabled={isLoading} style={{ marginTop: '1rem' }}>
          {isLoading ? 'Sending...' : 'Send Reset Link'}
        </S.Button>
      </S.StyledForm>
    </S.FormContainer>
  );
};