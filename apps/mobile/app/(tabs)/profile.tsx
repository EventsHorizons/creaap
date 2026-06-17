import { useRouter, type Href } from 'expo-router';
import { useAuthStore } from '@/stores/authStore';
import { ProfileView } from '@/components/profile/ProfileView';
import { EmptyState } from '@/components/ui/EmptyState';
import { Screen } from '@/components/ui/ScreenHeader';
import { TabIcons } from '@/components/ui/Icon';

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
