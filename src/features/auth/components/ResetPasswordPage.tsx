import React from 'react';
import { useSearchParams } from 'react-router-dom';
import * as S from '../components/LoginPage.styles';
import { ResetPasswordForm } from './ResetPasswordForm/ResetPasswordForm';

const ResetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const email = searchParams.get('email');

  return (
    <S.PageContainer>
      <S.Panel variant="visual">
        <S.Tagline>A New Start</S.Tagline>
      </S.Panel>
      <S.Panel variant="form">
        {token && email ? (
          <ResetPasswordForm token={token} email={email} />
        ) : (
          <div>
            <S.Title>Invalid Link</S.Title>
            <S.Subtitle>The password reset link is invalid or has expired. Please request a new one.</S.Subtitle>
          </div>
        )}
      </S.Panel>
    </S.PageContainer>
  );
};

export default ResetPasswordPage;