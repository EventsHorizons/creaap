import { useMemo, useState, useCallback } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Alert, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Input } from '@design-system/components/Input';
import { Button } from '@design-system/components/Button';
import { SettingsGroup } from '@features/settings/presentation/components/SettingsList';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { uploadMedia } from '@core/api/upload';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

export function EditProfileDetail() {
  const { user, updateProfile } = useAuthStore();
  const profile = user?.profile;
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [displayName, setDisplayName] = useState(profile?.displayName ?? '');
  const [bio, setBio] = useState(profile?.bio ?? '');
  const [location, setLocation] = useState(profile?.location ?? '');
  const [avatarUri, setAvatarUri] = useState<string | null>(profile?.avatarUrl ?? null);
  const [saving, setSaving] = useState(false);

  const pickAvatar = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso necesario', 'Necesitamos acceso a tus fotos.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      setAvatarUri(result.assets[0].uri);
    }
  };

  const handleSave = useCallback(async () => {
    if (displayName.trim().length < 2) {
      Alert.alert('Nombre requerido', 'Introduce al menos 2 caracteres.');
      return;
    }
    setSaving(true);
    try {
      let avatarUrl = profile?.avatarUrl ?? undefined;
      if (avatarUri && avatarUri !== profile?.avatarUrl && !avatarUri.startsWith('http')) {
        const uploaded = await uploadMedia(avatarUri, 'IMAGE');
        avatarUrl = uploaded.url;
      }
      await updateProfile({
        displayName: displayName.trim(),
        bio: bio.trim() || undefined,
        location: location.trim() || undefined,
        avatarUrl,
      });
      Alert.alert('Guardado', 'Tu perfil se actualizó correctamente.');
    } catch (e) {
      Alert.alert('Error', e instanceof Error ? e.message : 'No se pudo guardar');
    } finally {
      setSaving(false);
    }
  }, [avatarUri, bio, displayName, location, profile?.avatarUrl, updateProfile]);

  return (
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <SettingsGroup>
        <View style={styles.avatarSection}>
          <Pressable onPress={() => void pickAvatar()} accessibilityRole="button" accessibilityLabel="Cambiar foto">
            {avatarUri ? (
              <Image source={{ uri: avatarUri }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarInitial}>
                  {(displayName || profile?.displayName || '?').charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
            <Text style={styles.avatarHint}>Toca para cambiar</Text>
          </Pressable>
        </View>
      </SettingsGroup>

      <View style={styles.form}>
        <Input label="Nombre" value={displayName} onChangeText={setDisplayName} placeholder="Tu nombre público" />
        <Input label="Bio" value={bio} onChangeText={setBio} placeholder="Cuéntanos sobre ti" multiline />
        <Input label="Ubicación" value={location} onChangeText={setLocation} placeholder="Ciudad o país" />
        <Button title="Guardar cambios" onPress={() => void handleSave()} loading={saving} variant="primary" />
      </View>
    </ScrollView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: { paddingBottom: layout.space['2xl'] },
    avatarSection: { alignItems: 'center', paddingVertical: layout.space.lg },
    avatar: { width: 88, height: 88, borderRadius: layout.radius.pill },
    avatarPlaceholder: {
      width: 88,
      height: 88,
      borderRadius: layout.radius.pill,
      backgroundColor: colors.bg.secondary,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    avatarInitial: { fontSize: 32, fontFamily: fonts.sansBold, color: colors.text.primary },
    avatarHint: { ...typography.caption, color: colors.text.muted, marginTop: layout.space.sm },
    form: { paddingHorizontal: layout.space.xl, gap: layout.space.md },
  });
}
