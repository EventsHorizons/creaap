import { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { useSafeGoBack } from '@core/navigation/safe-go-back';
import { Input } from '@design-system/components/Input';
import { ChipGrid } from '@design-system/components/Chip';
import { CreateFlowShell } from '@features/create/presentation/components/CreateFlowShell';
import { ContentTypeGrid } from '@features/create/presentation/components/ContentTypeGrid';
import { MediaPickerZone } from '@features/create/presentation/components/MediaPickerZone';
import { ContentPreview } from '@features/create/presentation/components/ContentPreview';
import { UploadProgressBar } from '@features/create/presentation/components/UploadProgressBar';
import { VisibilityPicker } from '@features/create/presentation/components/VisibilityPicker';
import {
  getContentOption,
  SUGGESTED_TAGS,
  type CreateContentKind,
} from '@features/create/presentation/components/createContentTypes';
import { useMediaPicker } from '@features/create/infrastructure/hooks/useMediaPicker';
import { useCreatePost } from '@features/feed/infrastructure/queries/useFeed';
import { useAddPortfolioItem } from '@features/profile/infrastructure/queries/usePortfolio';
import type { ContentVisibility } from '@features/profile/infrastructure/queries/usePortfolio';
import { uploadMedia } from '@core/api/upload';
import { useCreateDraftStore } from '@features/create/infrastructure/state/createDraftStore';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { showSafeError } from '@shared/utils/safeError';

type FlowStep = 'type' | 'media' | 'compose' | 'success';

export function CreateFlow() {
  const goBack = useSafeGoBack('/(tabs)/discover');
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const createPost = useCreatePost();
  const addPortfolio = useAddPortfolioItem();
  const { pickFromGallery, captureWithCamera, isCameraAvailable } = useMediaPicker();

  const draft = useCreateDraftStore();
  const { hydrate, patch, saveDraft, clearDraft, hydrated } = draft;

  const [step, setStep] = useState<FlowStep>('type');
  const [kind, setKind] = useState<CreateContentKind | null>(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [visibility, setVisibility] = useState<ContentVisibility>('PUBLIC');
  const [localUri, setLocalUri] = useState<string | null>(null);
  const [mediaKind, setMediaKind] = useState<'IMAGE' | 'VIDEO' | 'AUDIO' | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [picking, setPicking] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!hydrated || draft.kind === null) return;
    setKind(draft.kind);
    setTitle(draft.title);
    setBody(draft.body);
    setTags(draft.tags);
    setVisibility(draft.visibility ?? 'PUBLIC');
    setLocalUri(draft.localUri);
    setMediaKind(draft.mediaKind);
    const option = getContentOption(draft.kind);
    if (draft.step === 0) setStep('type');
    else if (draft.step === 1 && (option.needsMedia || option.optionalMedia)) setStep('media');
    else setStep('compose');
  }, [hydrated, draft.kind, draft.step, draft.title, draft.body, draft.tags, draft.localUri, draft.mediaKind]);

  const option = kind ? getContentOption(kind) : null;
  const needsMediaStep = option?.needsMedia || option?.optionalMedia;

  const stepIndex = step === 'type' ? 0 : step === 'media' ? 1 : step === 'compose' ? (needsMediaStep ? 2 : 1) : 0;
  const totalSteps = needsMediaStep ? 3 : 2;

  const persistDraft = useCallback(
    (partial: Parameters<typeof patch>[0], nextStep?: number) => {
      patch({ ...partial, step: nextStep ?? stepIndex });
      void saveDraft();
    },
    [patch, saveDraft, stepIndex],
  );

  const handleSelectKind = (id: CreateContentKind) => {
    setKind(id);
    setError('');
    persistDraft({ kind: id }, 0);
  };

  const handlePickMedia = async (source: 'gallery' | 'camera') => {
    if (!option?.mediaType && option?.optionalMedia) {
      setMediaKind('IMAGE');
    }
    const kindToPick = option?.mediaType ?? mediaKind ?? 'IMAGE';
    setPicking(true);
    setError('');
    try {
      const picked =
        source === 'camera'
          ? await captureWithCamera(kindToPick === 'AUDIO' ? 'IMAGE' : (kindToPick as 'IMAGE' | 'VIDEO'))
          : await pickFromGallery(kindToPick);
      if (picked) {
        setLocalUri(picked.uri);
        setMediaKind(picked.kind);
        persistDraft({ localUri: picked.uri, mediaKind: picked.kind }, 1);
      }
    } finally {
      setPicking(false);
    }
  };

  const canContinueFromType = kind !== null;
  const canContinueFromMedia =
    !option?.needsMedia || Boolean(localUri) || (option.optionalMedia && !localUri);
  const canPublish =
    Boolean(title.trim() || body.trim() || localUri) &&
    (!option?.needsMedia || Boolean(localUri));

  const handlePublish = async () => {
    if (!option || !canPublish) {
      setError('Añade título, descripción o media antes de publicar.');
      return;
    }

    setError('');
    setUploading(true);
    setUploadProgress(0);

    try {
      let mediaUrl: string | undefined;
      let mediaAssetId: string | undefined;
      if (localUri && mediaKind) {
        const uploaded = await uploadMedia(localUri, mediaKind, {
          onProgress: setUploadProgress,
        });
        mediaUrl = uploaded.url;
        mediaAssetId = uploaded.id;
      }

      const postType = option.postType;
      let finalBody = body.trim() || undefined;
      if (option.id === 'collab' && !finalBody) {
        finalBody = 'Busco colaboración creativa.';
      }
      if (option.id === 'event' && !finalBody) {
        finalBody = 'Convocatoria / evento creativo.';
      }

      await createPost.mutateAsync({
        type: postType,
        title: title.trim() || undefined,
        body: finalBody,
        mediaUrl,
        mediaAssetId,
        tags,
        visibility,
      });

      if (option.id === 'work') {
        await addPortfolio.mutateAsync({
          title: title.trim() || undefined,
          description: finalBody,
          mediaAssetId,
          mediaUrl,
          tags,
          visibility,
        });
      }

      await clearDraft();
      setStep('success');
      const successMsg =
        option.id === 'work'
          ? 'Tu obra está en el feed y en tu portfolio.'
          : visibility === 'PRIVATE'
            ? 'Guardado como borrador privado.'
            : 'Tu contenido ya está en el feed.';
      setSuccessMessage(successMsg);
      setTimeout(() => goBack(), 1600);
    } catch (e) {
      showSafeError(e, 'No se pudo publicar');
      setError(e instanceof Error ? e.message : 'Error al publicar');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveDraft = async () => {
    await saveDraft();
    Alert.alert('Borrador guardado', 'Puedes continuar más tarde desde Crear.');
    goBack();
  };

  if (step === 'success') {
    return (
      <Animated.View entering={FadeIn.duration(300)} style={styles.success}>
        <Animated.View entering={ZoomIn.duration(400)} style={styles.successIcon}>
          <Text style={styles.successCheck}>✓</Text>
        </Animated.View>
        <Text style={styles.successTitle}>¡Publicado!</Text>
        <Text style={styles.successSub}>{successMessage || 'Tu contenido ya está en el feed.'}</Text>
      </Animated.View>
    );
  }

  if (step === 'type') {
    return (
      <CreateFlowShell
        step={0}
        totalSteps={totalSteps}
        title="¿Qué vas a subir?"
        subtitle="Elige un formato. Rápido y claro."
        primaryLabel="Continuar"
        primaryDisabled={!canContinueFromType}
        onPrimary={() => {
          if (!kind) return;
          const opt = getContentOption(kind);
          setStep(opt.needsMedia || opt.optionalMedia ? 'media' : 'compose');
          persistDraft({}, opt.needsMedia || opt.optionalMedia ? 1 : 2);
        }}
        onClose={goBack}
        secondaryLabel={draft.savedAt ? 'Guardar borrador' : undefined}
        onSecondary={handleSaveDraft}
        footerExtra={error ? <Text style={styles.error}>{error}</Text> : null}
      >
        <ContentTypeGrid selected={kind} onSelect={handleSelectKind} />
      </CreateFlowShell>
    );
  }

  if (step === 'media' && option) {
    return (
      <CreateFlowShell
        step={1}
        totalSteps={totalSteps}
        title={`Tu ${option.label.toLowerCase()}`}
        subtitle={
          option.needsMedia
            ? 'Selecciona o captura tu archivo.'
            : 'Opcional — añade una imagen de referencia.'
        }
        primaryLabel="Continuar"
        primaryDisabled={!canContinueFromMedia}
        onPrimary={() => {
          setStep('compose');
          persistDraft({}, 2);
        }}
        onBack={() => setStep('type')}
        onClose={goBack}
        footerExtra={error ? <Text style={styles.error}>{error}</Text> : null}
      >
        {localUri && mediaKind ? (
          <ContentPreview
            uri={localUri}
            kind={mediaKind}
            onReplace={() => void handlePickMedia('gallery')}
          />
        ) : (
          <MediaPickerZone
            kind={option.mediaType ?? 'IMAGE'}
            hasMedia={Boolean(localUri)}
            loading={picking}
            onGallery={() => void handlePickMedia('gallery')}
            onCamera={() => void handlePickMedia('camera')}
            showCamera={isCameraAvailable && option.mediaType !== 'AUDIO'}
          />
        )}
      </CreateFlowShell>
    );
  }

  return (
    <CreateFlowShell
      step={stepIndex}
      totalSteps={totalSteps}
      title="Detalles finales"
      subtitle="Revisa cómo se verá tu publicación."
      primaryLabel="Publicar"
      primaryDisabled={!canPublish}
      loading={uploading || createPost.isPending || addPortfolio.isPending}
      onPrimary={() => void handlePublish()}
      onBack={() => setStep(needsMediaStep ? 'media' : 'type')}
      onClose={goBack}
      secondaryLabel="Guardar borrador"
      onSecondary={handleSaveDraft}
      footerExtra={
        <>
          {uploading ? <UploadProgressBar progress={uploadProgress} /> : null}
          {error ? <Text style={styles.error}>{error}</Text> : null}
        </>
      }
    >
      {localUri && mediaKind ? (
        <ContentPreview uri={localUri} kind={mediaKind} title={title} body={body} />
      ) : null}

      <Input
        label="Título"
        value={title}
        onChangeText={(v) => {
          setTitle(v);
          persistDraft({ title: v });
        }}
        placeholder={option?.id === 'collab' ? 'Ej. Busco ilustrador' : 'Opcional'}
        maxLength={120}
      />
      <Input
        label="Descripción"
        value={body}
        onChangeText={(v) => {
          setBody(v);
          persistDraft({ body: v });
        }}
        placeholder="Cuéntalo en pocas palabras"
        multiline
        style={{ minHeight: 96, textAlignVertical: 'top' }}
        maxLength={2000}
      />

      <VisibilityPicker
        value={visibility}
        onChange={(v) => {
          setVisibility(v);
          persistDraft({ visibility: v });
        }}
      />

      <View style={styles.tagsSection}>
        <Text style={styles.tagsLabel}>Etiquetas</Text>
        <ChipGrid
          items={SUGGESTED_TAGS}
          selected={tags}
          onToggle={(tag) => {
            const next = tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag].slice(0, 5);
            setTags(next);
            persistDraft({ tags: next });
          }}
          max={5}
        />
      </View>
    </CreateFlowShell>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    error: { ...typography.caption, color: colors.semantic.error, textAlign: 'center' },
    tagsSection: { gap: layout.space.sm },
    tagsLabel: { ...typography.label, color: colors.text.secondary },
    success: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.primary,
      padding: layout.space.xl,
      gap: layout.space.md,
    },
    successIcon: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: colors.bg.secondary,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: colors.border.strong,
    },
    successCheck: { fontSize: 32, color: colors.text.primary },
    successTitle: { ...typography.h1, color: colors.text.primary },
    successSub: { ...typography.body, color: colors.text.secondary, textAlign: 'center' },
  });
}
