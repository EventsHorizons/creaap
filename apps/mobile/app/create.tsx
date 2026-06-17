import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, Image } from 'react-native';
import { useSafeGoBack } from '@/navigation/safeGoBack';
import * as ImagePicker from 'expo-image-picker';
import { Screen, ScreenHeader } from '@/components/ui/ScreenHeader';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { PressableSurface } from '@/components/ui/PressableSurface';
import { AppIcon, type AppIconName } from '@/components/ui/Icon';
import { useCreatePost } from '@/hooks/useFeed';
import { uploadMedia } from '@/services/upload';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import type { PostType } from '@creaap/types';
import { showSafeError } from '@/utils/safeError';

const TYPES: { type: PostType; label: string; icon: AppIconName }[] = [
  { type: 'IMAGE', label: 'Imagen', icon: 'image-outline' },
  { type: 'VIDEO', label: 'Video', icon: 'videocam-outline' },
  { type: 'TEXT', label: 'Texto', icon: 'document-text-outline' },
  { type: 'PROJECT', label: 'Proyecto', icon: 'briefcase-outline' },
];

export default function CreateScreen() {
  const goBack = useSafeGoBack('/(tabs)/discover');
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const createPost = useCreatePost();
  const [step, setStep] = useState(0);
  const [type, setType] = useState<PostType>('TEXT');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [localUri, setLocalUri] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permiso necesario', 'Activa el acceso a la galería para subir media.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes:
        type === 'VIDEO' ? ImagePicker.MediaTypeOptions.Videos : ImagePicker.MediaTypeOptions.Images,
      quality: 0.85,
    });
    if (!result.canceled && result.assets[0]) {
      setLocalUri(result.assets[0].uri);
    }
  };

  const handlePublish = async () => {
    const trimmedBody = body.trim();
    const trimmedTitle = title.trim();
    const needsMedia = type === 'IMAGE' || type === 'VIDEO';

    if (!trimmedBody && !trimmedTitle && !localUri && !mediaUrl) {
      Alert.alert('Contenido vacío', 'Añade texto o media antes de publicar.');
      return;
    }
    if (needsMedia && !localUri && !mediaUrl) {
      Alert.alert('Media requerida', 'Selecciona una imagen o video para este tipo de publicación.');
      return;
    }

    try {
      setUploading(true);
      let finalMediaUrl = mediaUrl || undefined;
      if (localUri && (type === 'IMAGE' || type === 'VIDEO')) {
        const uploaded = await uploadMedia(localUri, type === 'VIDEO' ? 'VIDEO' : 'IMAGE');
        finalMediaUrl = uploaded.url;
      }
      await createPost.mutateAsync({
        type,
        title: title || undefined,
        body: body || undefined,
        mediaUrl: finalMediaUrl,
        tags: [],
      });
      Alert.alert('Publicado', 'Tu obra ya está visible en el feed.');
      goBack();
    } catch (e) {
      showSafeError(e, 'No se pudo publicar');
    } finally {
      setUploading(false);
    }
  };

  return (
    <RequireAuth>
      <Screen edges={['top', 'bottom']}>
      <ScreenHeader title="Crear" showBack backFallback="/(tabs)/discover" />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {step === 0 && (
          <>
            <Text style={styles.title}>¿Qué quieres publicar?</Text>
            <Text style={styles.subtitle}>Video, foto, texto o proyecto — elige cómo mostrar tu obra</Text>
            <View style={styles.typeGrid}>
              {TYPES.map((t) => (
                <PressableSurface
                  key={t.type}
                  selected={type === t.type}
                  onPress={() => setType(t.type)}
                  style={styles.typeCard}
                >
                  <AppIcon
                    name={t.icon}
                    size={26}
                    color={type === t.type ? colors.text.primary : colors.text.secondary}
                  />
                  <Text style={[styles.typeLabel, type === t.type && styles.typeLabelActive]}>
                    {t.label}
                  </Text>
                </PressableSurface>
              ))}
            </View>
            <Button title="Continuar" onPress={() => setStep(1)} variant="dark" />
          </>
        )}

        {step === 1 && (
          <>
            <Text style={styles.title}>Detalles</Text>
            <Text style={styles.subtitle}>Añade contexto a tu publicación</Text>
            <Input label="Título" value={title} onChangeText={setTitle} placeholder="Opcional" />
            <Input
              label="Descripción"
              value={body}
              onChangeText={setBody}
              placeholder="Cuéntanos sobre tu obra"
              multiline
              style={{ minHeight: 100, textAlignVertical: 'top' }}
            />
            {(type === 'IMAGE' || type === 'VIDEO') && (
              <>
                <Button title="Elegir de galería" variant="secondary" onPress={pickImage} />
                {localUri && type === 'IMAGE' ? (
                  <Image source={{ uri: localUri }} style={styles.preview} />
                ) : null}
                <Input
                  label="O URL de media"
                  value={mediaUrl}
                  onChangeText={setMediaUrl}
                  placeholder="https://..."
                  autoCapitalize="none"
                />
              </>
            )}
            <View style={styles.row}>
              <Button title="Atrás" variant="outline" onPress={() => setStep(0)} style={styles.half} />
              <Button
                title="Publicar"
                onPress={handlePublish}
                loading={createPost.isPending || uploading}
                variant="dark"
                style={styles.half}
              />
            </View>
          </>
        )}
      </ScrollView>
    </Screen>
    </RequireAuth>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    content: { paddingHorizontal: spacing.xl, paddingBottom: spacing['2xl'], gap: spacing.md },
    title: { ...typography.h2, color: colors.text.primary },
    subtitle: { ...typography.body, color: colors.text.secondary, marginBottom: spacing.sm },
    typeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginBottom: spacing.lg },
    typeCard: {
      width: '47%',
      padding: spacing.xl,
      alignItems: 'center',
      gap: spacing.sm,
    },
    typeLabel: { ...typography.body, fontSize: 14, color: colors.text.secondary },
    typeLabelActive: { color: colors.text.primary, fontFamily: fonts.medium },
    row: { flexDirection: 'row', gap: spacing.sm },
    half: { flex: 1 },
    preview: { width: '100%', height: 180, borderRadius: radius.xl },
  });
}
