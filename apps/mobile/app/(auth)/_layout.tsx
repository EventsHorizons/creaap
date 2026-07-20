import { Stack } from 'expo-router';
import { RequireGuest } from '@features/authentication/presentation/components/RequireAuth';

export default function AuthLayout() {
  return (
    <RequireGuest>
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="welcome" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        <Stack.Screen name="forgot-password" />
        <Stack.Screen name="reset-password" />
        <Stack.Screen name="verify-email" />
        <Stack.Screen name="verify-otp" />
      </Stack>
    </RequireGuest>
  );
}
