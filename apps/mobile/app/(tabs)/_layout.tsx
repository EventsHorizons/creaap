import { Tabs } from 'expo-router';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { BottomTabBar } from '@/components/ui/BottomTabBar';
import { RetentionCheckIn } from '@/components/retention/RetentionCheckIn';
import { NAV } from '@/content/navigationCopy';

export default function TabsLayout() {
  return (
    <RequireAuth>
      <RetentionCheckIn />
      <Tabs
        tabBar={(props) => <BottomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: 'none' },
        }}
      >
        <Tabs.Screen name="discover" options={{ title: NAV.tabDiscover }} />
        <Tabs.Screen name="feed" options={{ title: NAV.tabFeed }} />
        <Tabs.Screen
          name="create-placeholder"
          options={{ title: '' }}
          listeners={{
            tabPress: (e) => {
              e.preventDefault();
            },
          }}
        />
        <Tabs.Screen name="connect" options={{ title: NAV.tabConnect }} />
        <Tabs.Screen name="profile" options={{ title: NAV.tabProfile }} />
        <Tabs.Screen
          name="notifications"
          options={{
            href: null,
            title: NAV.screenNotifications,
          }}
        />
      </Tabs>
    </RequireAuth>
  );
}
