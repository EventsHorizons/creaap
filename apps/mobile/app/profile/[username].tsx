import { ProfileView } from '@/components/profile/ProfileView';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { useLocalSearchParams } from 'expo-router';

export default function ProfileScreen() {
  const { username } = useLocalSearchParams<{ username: string }>();

  return (
    <RequireAuth>
      <ProfileView username={username ?? ''} showBack backFallback="/(tabs)/discover" />
    </RequireAuth>
  );
}
