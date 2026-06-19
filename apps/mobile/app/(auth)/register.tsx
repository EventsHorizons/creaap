import { useRouter } from 'expo-router';
import { QuickRegisterFlow } from '@/components/auth/QuickRegisterFlow';

export default function RegisterScreen() {
  const router = useRouter();

  return <QuickRegisterFlow onExit={() => router.replace('/(auth)/welcome')} />;
}
