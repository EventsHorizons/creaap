import { useRouter } from 'expo-router';
import { QuickRegisterFlow } from '@features/authentication/presentation/components/QuickRegisterFlow';

export default function RegisterScreen() {
  const router = useRouter();

  return <QuickRegisterFlow onExit={() => router.replace('/(auth)/welcome')} />;
}
