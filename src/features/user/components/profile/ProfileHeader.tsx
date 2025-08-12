import React, { useState } from 'react';
import styled from 'styled-components';
import { useAuthStore } from '@/features/auth/stores/authStore';
import { useNavigate } from 'react-router-dom';
import { ConfirmDialog } from '@/lib/shared/components/ConfirmDialog/ConfirmDialog';
import { useDeactivateAccountMutation, userQueryKeys } from '@/features/user/hooks/useUserQueries';
import { useSubscribeFromNewsletterMutation, useUnsubscribeFromNewsletterMutation } from '@/features/newsletter/hooks/useNewsletterMutations';
import { showToast } from '@/lib/shared/stores/toastStore';
import { useQueryClient } from '@tanstack/react-query';
import { UserProfileResponse } from '@/core/types/api/user';

const HeaderWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px 30px; /* bottom border spacing like Figma section */
 
  margin-bottom: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    padding: 16px 16px 24px;
  }
`;

const Title = styled.h2`
  color: #072C3D; /* Figma */
  font-weight: 300; /* Figma uses 300 */
  font-size: clamp(24px, 2.2vw, 30px);
  line-height: 120%;
`;

const ActionsContainer = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;

  @media (max-width: 768px) { width: 100%; }
`;

const ActionButton = styled.button`
  padding: 9px 20px 10px;
  min-height: 39px;
  border-radius: 100px; /* pills as in Figma */
  border: 1px solid #60C9DA;
  color: #03171F;
  background: transparent;
  cursor: pointer;
  transition: .15s ease-in-out;

  &.primary { background: #60C9DA; }
  &.danger { border-color: ${({ theme }) => theme.colors.accentRed}; color: ${({ theme }) => theme.colors.accentRed}; }

  @media (max-width: 768px) {
    flex: 1;
  }
`;

interface ProfileHeaderProps {
  isEditing: boolean;
  setIsEditing: (isEditing: boolean) => void;
  user: UserProfileResponse;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ isEditing, setIsEditing, user }) => {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const [isLogoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [isDeactivateConfirmOpen, setDeactivateConfirmOpen] = useState(false);
  const [isUnsubscribeConfirmOpen, setUnsubscribeConfirmOpen] = useState(false);

  const deactivateAccountMutation = useDeactivateAccountMutation({
    onSuccess: () => { showToast('Deactivation request sent successfully.', 'success'); logout(); navigate('/login'); },
  });

  const unsubscribeMutation = useUnsubscribeFromNewsletterMutation({
    onSuccess: () => { showToast('You have been unsubscribed from the newsletter.', 'success'); },
  });
  const subscribeMutation = useSubscribeFromNewsletterMutation({
    onSuccess: () => { showToast('You have been Subscribed to the newsletter.', 'success'); },
  });
  const queryClient = useQueryClient();

  const confirmDeactivate = () => { deactivateAccountMutation.mutate(); setDeactivateConfirmOpen(false); };
  const confirmUnsubscribe = async () => {
    if (user?.data?.email) {
      if (!user?.data?.newsletter_active) {
        await subscribeMutation.mutate({ email: user.data.email });
      } else {
        await unsubscribeMutation.mutate({ email: user.data.email });
      }
      setTimeout(() => { queryClient.invalidateQueries({ queryKey: userQueryKeys.profile() }); }, 1200);
    } else {
      showToast('User email not found.', 'error');
    }
    setUnsubscribeConfirmOpen(false);
  };
  const confirmLogout = () => { logout(); navigate('/login'); setLogoutConfirmOpen(false); };

  return (
    <>
      <HeaderWrapper>
        <Title>My Profile</Title>
        <ActionsContainer>
          <ActionButton onClick={() => setDeactivateConfirmOpen(true)}>Deactivate Account</ActionButton>
          <ActionButton onClick={() => setUnsubscribeConfirmOpen(true)}>
            {user?.data?.newsletter_active ? 'Unsubscribe Newsletter' : 'Subscribe Newsletter'}
          </ActionButton>
          <ActionButton className="primary" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </ActionButton>
        </ActionsContainer>
      </HeaderWrapper>

      <ConfirmDialog isOpen={isDeactivateConfirmOpen} onClose={() => setDeactivateConfirmOpen(false)} onConfirm={confirmDeactivate} title="Confirm Deactivation" message="Are you sure you want to deactivate your account? This action cannot be undone." confirmText="Deactivate" />
      <ConfirmDialog isOpen={isUnsubscribeConfirmOpen} onClose={() => setUnsubscribeConfirmOpen(false)} onConfirm={confirmUnsubscribe} title="Confirm Newsletter Change" message="Toggle your newsletter subscription?" confirmText="Confirm" />
    </>
  );
};