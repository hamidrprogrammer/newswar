import React, { useState } from 'react';
import * as S from '../components/LoginPage.styles';
import { FiCheckCircle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { ForgotPasswordForm } from './ForgotPasswordForm/ForgotPasswordForm';

const ForgotPasswordPage: React.FC = () => {
  const [isEmailSent, setIsEmailSent] = useState(false);
  const navigate = useNavigate();

  const handleBackToLogin = () => {
    navigate('/login');
  };

  return (
    <S.PageContainer>
      <S.Panel variant="visual">
        <S.Tagline>Reset Your Password</S.Tagline>
      </S.Panel>
      <S.Panel variant="form">
        {isEmailSent ? (
          <div style={{ textAlign: 'center' }}>
            <FiCheckCircle size={50} color="green" />
            <S.Title>Check Your Email</S.Title>
            <S.Subtitle>
              A password reset link has been sent to your email address. Please check your inbox and follow the instructions.
            </S.Subtitle>
            <S.Button onClick={handleBackToLogin}>Back to Login</S.Button>
          </div>
        ) : (
          <ForgotPasswordForm onSuccess={() => setIsEmailSent(true)} />
        )}
      </S.Panel>
    </S.PageContainer>
  );
};

export default ForgotPasswordPage;