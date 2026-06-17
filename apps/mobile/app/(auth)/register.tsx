import { useRouter } from 'expo-router';
import { RegisterFlow } from '@/components/register';

export default function RegisterScreen() {
  const router = useRouter();

  return (
    <RegisterFlow
      minStep={0}
      maxStep={2}
      onExit={() => router.replace('/(auth)/welcome')}
    />
  );
}
