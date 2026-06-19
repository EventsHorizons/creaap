import { useCallback } from 'react';
import { Alert, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';

export type PickerMediaKind = 'IMAGE' | 'VIDEO' | 'AUDIO';

export type PickedMedia = {
  uri: string;
  kind: PickerMediaKind;
  fileName?: string;
  durationMs?: number;
};

async function ensureLibraryPermission(): Promise<boolean> {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert('Permiso necesario', 'Activa el acceso a la galería para subir contenido.');
    return false;
  }
  return true;
}

async function ensureCameraPermission(): Promise<boolean> {
  const { status } = await ImagePicker.requestCameraPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert('Permiso necesario', 'Activa la cámara para capturar contenido.');
    return false;
  }
  return true;
}

export function useMediaPicker() {
  const pickFromGallery = useCallback(async (kind: PickerMediaKind): Promise<PickedMedia | null> => {
    if (!(await ensureLibraryPermission())) return null;

    if (kind === 'AUDIO') {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['audio/*', 'audio/mpeg', 'audio/wav', 'audio/mp4'],
        copyToCacheDirectory: true,
      });
      if (result.canceled || !result.assets?.[0]?.uri) return null;
      const asset = result.assets[0];
      return { uri: asset.uri, kind: 'AUDIO', fileName: asset.name };
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes:
        kind === 'VIDEO'
          ? ImagePicker.MediaTypeOptions.Videos
          : ImagePicker.MediaTypeOptions.Images,
      quality: 0.88,
      allowsEditing: kind === 'IMAGE',
      aspect: kind === 'IMAGE' ? [4, 5] : undefined,
      videoMaxDuration: 180,
    });

    if (result.canceled || !result.assets[0]?.uri) return null;
    const asset = result.assets[0];
    return {
      uri: asset.uri,
      kind,
      fileName: asset.fileName ?? undefined,
      durationMs: asset.duration ?? undefined,
    };
  }, []);

  const captureWithCamera = useCallback(async (kind: 'IMAGE' | 'VIDEO'): Promise<PickedMedia | null> => {
    if (!(await ensureCameraPermission())) return null;

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes:
        kind === 'VIDEO'
          ? ImagePicker.MediaTypeOptions.Videos
          : ImagePicker.MediaTypeOptions.Images,
      quality: 0.88,
      allowsEditing: kind === 'IMAGE',
      aspect: kind === 'IMAGE' ? [4, 5] : undefined,
      videoMaxDuration: 60,
    });

    if (result.canceled || !result.assets[0]?.uri) return null;
    const asset = result.assets[0];
    return {
      uri: asset.uri,
      kind,
      fileName: asset.fileName ?? undefined,
      durationMs: asset.duration ?? undefined,
    };
  }, []);

  return { pickFromGallery, captureWithCamera, isCameraAvailable: Platform.OS !== 'web' };
}
