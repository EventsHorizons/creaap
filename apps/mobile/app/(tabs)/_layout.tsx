import { Tabs } from 'expo-router';
import { RequireAuth } from '@features/authentication/presentation/components/RequireAuth';
import { RetentionCheckIn } from '@features/retention/presentation/components/RetentionCheckIn';
import { TabDataProvider } from '@core/providers/TabDataProvider';
import { NAV } from '@/content/navigationCopy';
import {
  AdaptiveTabBar,
  DesktopTabBarProvider,
  DesktopTabsChrome,
} from '@design-system/navigation/DesktopTabsChrome';

export default function TabsLayout() {
  return (
    <RequireAuth>
      <TabDataProvider>
        <RetentionCheckIn />
        <DesktopTabBarProvider>
          <DesktopTabsChrome>
            <Tabs
              tabBar={(props) => <AdaptiveTabBar {...props} />}
              screenOptions={{
                headerShown: false,
                tabBarStyle: { display: 'none' },
                lazy: true,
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
          </DesktopTabsChrome>
        </DesktopTabBarProvider>
      </TabDataProvider>
    </RequireAuth>
  );
}
