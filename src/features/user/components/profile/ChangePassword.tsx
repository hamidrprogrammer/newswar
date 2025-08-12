import React, { useState } from 'react';
import styled from 'styled-components';
import { useChangePasswordMutation } from '../../hooks/useUserQueries';
import { showToast } from '@/lib/shared/stores/toastStore';
import * as S from './ChangePassword.styles';

const Card = styled.div`
  /* Figma rectangle 46 */
  background: rgba(206, 236, 241, 0.5);
  border-radius: 20px; /* Figma */
  padding: 32px;

  @media (max-width: 768px) { padding: 24px; }
  @media (max-width: 480px) { padding: 16px; }
`;

const Title = styled.h3`
  font-size: 24px; /* Figma 24 */
  font-weight: 300; /* Figma */
  line-height: 120%;
  color: #072C3D;
  margin-bottom: 24px;
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: repeat(3, minmax(0,1fr)) auto; /* 3 inputs + button */
  gap: 16px 40px; /* row 16, column 40 per Figma */

  @media (max-width: 1024px) {
    grid-template-columns: 1fr; /* stack on mobile/tablet */
  }
`;

const FormGroup = styled.div` display: flex; flex-direction: column; gap: 10px; `;

const Label = styled.label`
  color: #A7B1B9;
  font-size: 18px; font-weight: 300; line-height: 120%;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px 10px; /* Figma */
  border: 1px solid #ddd;
  border-radius: 5px; /* Figma */
  font-size: 18px; font-weight: 300; line-height: 120%;
  color: #072C3D;
  background: #fff;
`;

const SubmitButton = styled.button`
  padding: 9px 20px 10px;
  height: 39px; /* Figma */
  border: none;
  background: #60C9DA; /* Figma */
  color: #03171F;
  border-radius: 100px; /* Figma pill */
  cursor: pointer;
  font-weight: 600;
  width: 100%;

  @media (min-width: 1025px) { width: 137px; justify-self: end; }

  &:disabled { opacity: .6; cursor: not-allowed; }
`;

export const ChangePassword = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');

  const { mutate: updatePassword, isLoading } = useChangePasswordMutation({
    onSuccess: () => { showToast('Password updated successfully!', 'info'); setCurrentPassword(''); setNewPassword(''); setPasswordConfirmation(''); },
    onError: (err:any) => { showToast(`Error: ${err.message}`, 'error'); }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== passwordConfirmation) { showToast('New passwords do not match.', 'info'); return; }
    updatePassword({ current_password: currentPassword, password: newPassword, password_confirmation: passwordConfirmation });
  };

  return (
   <S.ChangePasswordWrapper>
      <S.Title>Change Your Password</S.Title>

      <S.FormContainer as="form" onSubmit={handleSubmit}>
        <S.InputGroup>
          <S.Label htmlFor="current-password">Current Password</S.Label>
          <S.Input
            id="current-password"
            type="password"
            placeholder="•••••••••••"
            value={currentPassword}
            onChange={e => setCurrentPassword(e.target.value)}
            required
          />
        </S.InputGroup>

        <S.InputGroup>
          <S.Label htmlFor="new-password">New Password</S.Label>
          <S.Input
            id="new-password"
            type="password"
            placeholder="•••••••••••"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            required
          />
        </S.InputGroup>

        <S.InputGroup>
          <S.Label htmlFor="confirm-password">Confirm Password</S.Label>
          <S.Input
            id="confirm-password"
            type="password"
            placeholder="•••••••••••"
            value={passwordConfirmation}
            onChange={e => setPasswordConfirmation(e.target.value)}
            required
          />
        </S.InputGroup>

        <S.SaveButton type="submit" disabled={isLoading}>
          {isLoading ? 'Submitting…' : 'Save Password'}
        </S.SaveButton>
      </S.FormContainer>
    </S.ChangePasswordWrapper>
  );
};