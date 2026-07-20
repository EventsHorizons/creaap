import { useRouter, type Href } from 'expo-router';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { ProfileView } from '@features/profile/presentation/components/ProfileView';
import { EmptyState } from '@design-system/components/EmptyState';
import { Screen } from '@design-system/components/ScreenHeader';
import { TabIcons } from '@design-system/icons';

/** Tab Perfil — perfil propio con barra inferior visible. */
export default function ProfileTab() {
  const router = useRouter();
  const username = useAuthStore((s) => s.user?.profile?.username);

  if (!username) {
    return (
      <Screen edges={['top']}>
        <EmptyState
          iconName={TabIcons.profile}
          title="Completa tu perfil"
          description="Falta tu nombre de usuario. Termina el registro o edita tu perfil para que aparezca aquí."
          actionLabel="Editar perfil"
          onAction={() => router.push('/settings/account/edit-profile' as Href)}
        />
      </Screen>
    );
  }

  return <ProfileView username={username} embeddedInTabs />;
}
