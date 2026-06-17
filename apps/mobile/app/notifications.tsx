import { Redirect } from 'expo-router';

/** Compat redirect — notifications live inside tabs for bottom bar visibility. */
export default function NotificationsRedirect() {
  return <Redirect href="/(tabs)/notifications" />;
}
