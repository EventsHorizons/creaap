import { useEffect, useCallback, useMemo } from 'react';
import { Alert, Linking, View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import type { Href } from 'expo-router';
import {
  SettingsGroup,
  SettingsRow,
  SettingsToggleRow,
} from '@features/settings/presentation/components/SettingsList';
import type { SettingsItem, SettingsSection } from '@features/settings/presentation/components/settingsConfig';
import { useSettingsPreferencesStore } from '@features/settings/infrastructure/state/settingsPreferencesStore';
import { apiFetch } from '@core/api/api';
import { useQueryClient } from '@tanstack/react-query';
import type { ProfileDetail } from '@creaap/types';
import { showSafeError } from '@shared/utils/safeError';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout } from '@design-system/theme';

const COLLAB_GOAL = 'Colaborar con otros creativos';

interface SettingsSectionItemsProps {
  section: SettingsSection;
}

export function SettingsSectionItems({ section }: SettingsSectionItemsProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const prefs = useSettingsPreferencesStore();
  const { colors } = useTheme();
  const bannerStyles = useMemo(
    () =>
      StyleSheet.create({
        banner: {
          marginHorizontal: layout.space.xl,
          marginBottom: layout.space.md,
          padding: layout.space.md,
          borderRadius: 12,
          backgroundColor: colors.bg.elevated,
        },
        bannerText: {
          ...typography.caption,
          color: colors.text.secondary,
          lineHeight: 18,
        },
      }),
    [colors],
  );

  useEffect(() => {
    void prefs.hydrate();
  }, [prefs.hydrate]);

  useEffect(() => {
    if (section.id !== 'collaborations') return;
    void (async () => {
      try {
        const me = await apiFetch<ProfileDetail>('/profiles/me');
        useSettingsPreferencesStore.getState().setPrivacy(
          'openToCollaborate',
          me.openToCollaborate ?? false,
        );
      } catch {
        /* keep local pref */
      }
    })();
  }, [section.id]);

  const handleNavigate = useCallback(
    (item: SettingsItem) => {
      if (item.route) {
        router.push(item.route as Href);
        return;
      }
      router.push(`/settings/${section.id}/${item.id}` as Href);
    },
    [router, section.id],
  );

  const handleAction = useCallback((item: SettingsItem) => {
    if (item.id === 'support') {
      void Linking.openURL('mailto:soporte@creaap.app?subject=Soporte%20Creaap');
      return;
    }
    Alert.alert(item.label, 'Esta acción estará disponible pronto.');
  }, []);

  const syncOpenToCollaborate = useCallback(
    async (value: boolean) => {
      try {
        const me = await apiFetch<ProfileDetail>('/profiles/me');
        let goals = [...(me.goals ?? [])];
        const hasCollabGoal = goals.some((g) => g.toLowerCase().includes('colabor'));

        if (value && !hasCollabGoal) {
          goals.push(COLLAB_GOAL);
        }
        if (!value) {
          goals = goals.filter((g) => !g.toLowerCase().includes('colabor'));
        }

        await apiFetch('/profiles/me', {
          method: 'PUT',
          body: JSON.stringify({ goals }),
        });
        prefs.setPrivacy('openToCollaborate', value);
        void queryClient.invalidateQueries({ queryKey: ['profile'] });
      } catch (e) {
        showSafeError(e, 'No se pudo actualizar tu disponibilidad');
      }
    },
    [prefs, queryClient],
  );

  const getToggleValue = (item: SettingsItem): boolean => {
    if (item.notificationKey) return prefs.notifications[item.notificationKey];
    if (item.privacyKey) return prefs.privacy[item.privacyKey] as boolean;
    if (item.id === 'autoplay') return prefs.autoplayVideos;
    if (item.id === 'haptics') return prefs.hapticsEnabled;
    return false;
  };

  const handleToggle = (item: SettingsItem, value: boolean) => {
    if (item.privacyKey === 'openToCollaborate') {
      void syncOpenToCollaborate(value);
      return;
    }
    if (item.notificationKey) {
      prefs.setNotification(item.notificationKey, value);
      return;
    }
    if (item.id === 'autoplay') {
      prefs.setAutoplayVideos(value);
      return;
    }
    if (item.id === 'haptics') {
      prefs.setHapticsEnabled(value);
    }
  };

  return (
    <>
      {section.id === 'notifications' ? (
        <View style={bannerStyles.banner}>
          <Text style={bannerStyles.bannerText}>
            Estas preferencias se guardan en tu dispositivo. Las notificaciones push aún no están
            activas.
          </Text>
        </View>
      ) : null}

      <SettingsGroup>
        {section.items.map((item, index) => {
          const isLast = index === section.items.length - 1;

          if (item.kind === 'toggle') {
            return (
              <SettingsToggleRow
                key={item.id}
                label={item.label}
                description={item.description}
                value={getToggleValue(item)}
                onValueChange={(value) => handleToggle(item, value)}
                isLast={isLast}
              />
            );
          }

          if (item.kind === 'action') {
            return (
              <SettingsRow
                key={item.id}
                label={item.label}
                description={item.description}
                onPress={() => handleAction(item)}
                isLast={isLast}
              />
            );
          }

          return (
            <SettingsRow
              key={item.id}
              label={item.label}
              description={item.description}
              onPress={() => handleNavigate(item)}
              destructive={item.destructive}
              isLast={isLast}
            />
          );
        })}
      </SettingsGroup>
    </>
  );
}
