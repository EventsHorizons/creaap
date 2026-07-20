import { useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import type { Href } from 'expo-router';
import { Screen, ScreenHeader } from '@design-system/components/ScreenHeader';
import { RequireAuth } from '@features/authentication/presentation/components/RequireAuth';
import { EmptyState } from '@design-system/components/EmptyState';
import { getSettingsItem, getSettingsSection, LEGAL_DOCUMENTS } from '@features/settings/presentation/components/settingsConfig';
import { ExperienceSpeedDetail } from '@features/settings/presentation/components/detail/ExperienceSpeedDetail';
import { EditProfileDetail } from '@features/settings/presentation/components/detail/EditProfileDetail';
import { AccountInfoDetail } from '@features/settings/presentation/components/detail/AccountInfoDetail';
import { PrivacyDetail } from '@features/settings/presentation/components/detail/PrivacyDetail';
import {
  EmptyListDetail,
  FaqDetail,
  HelpCenterDetail,
  LanguageDetail,
  LegalDocumentDetail,
  ReportProblemDetail,
  ThemeDetail,
} from '@features/settings/presentation/components/detail/SettingsDetailViews';
import { BlockedUsersDetail } from '@features/settings/presentation/components/detail/BlockedUsersDetail';
import { SettingsContentFrame } from '@features/settings/presentation/components/SettingsContentFrame';
import { layout } from '@design-system/theme';

const EMPTY_LIST_COPY: Record<string, { title: string; description: string }> = {
  blocks: {
    title: 'Sin usuarios bloqueados',
    description: 'Cuando bloquees a alguien, aparecerá aquí. No podrá ver tu perfil ni contactarte.',
  },
  muted: {
    title: 'Sin cuentas silenciadas',
    description: 'Silencia cuentas para dejar de recibir sus notificaciones sin dejar de seguirlas.',
  },
  saved: {
    title: 'Sin publicaciones guardadas',
    description: 'Guarda contenido desde el feed o perfiles para verlo aquí.',
  },
  history: {
    title: 'Sin actividad reciente',
    description: 'Tu historial de interacciones aparecerá aquí.',
  },
  deleted: {
    title: 'Sin contenido eliminado',
    description: 'Las publicaciones que borres se podrán recuperar durante 30 días.',
  },
  downloads: {
    title: 'Sin descargas',
    description: 'Los archivos que descargues desde Creaap aparecerán aquí.',
  },
  'manage-posts': {
    title: 'Gestiona tus publicaciones',
    description: 'Pronto podrás editar, archivar y eliminar posts desde aquí.',
  },
  requests: {
    title: 'Sin solicitudes pendientes',
    description: 'Las peticiones de colaboración que recibas aparecerán aquí.',
  },
  'collaborations-history': {
    title: 'Sin colaboraciones aún',
    description: 'Tu historial de proyectos creativos se mostrará aquí.',
  },
  contact: {
    title: 'Contacto creativo',
    description: 'Configura cómo otros creadores pueden proponerte colaboraciones. Próximamente.',
  },
  '2fa': {
    title: 'Autenticación en dos pasos',
    description: 'Añade una capa extra de seguridad a tu cuenta. Disponible próximamente.',
  },
  sessions: {
    title: 'Sesiones activas',
    description: 'Aquí verás los dispositivos con sesión abierta en tu cuenta.',
  },
  devices: {
    title: 'Dispositivos conectados',
    description: 'Gestiona los dispositivos autorizados para acceder a Creaap.',
  },
  'login-activity': {
    title: 'Actividad de inicio de sesión',
    description: 'Revisa accesos recientes a tu cuenta para detectar actividad inusual.',
  },
};

function SettingsItemContent({
  sectionId,
  itemId,
}: {
  sectionId: string;
  itemId: string;
}) {
  if (sectionId === 'account') {
    if (itemId === 'edit-profile') return <EditProfileDetail />;
    if (['username', 'email', 'phone', 'password', 'verification', 'connected-accounts'].includes(itemId)) {
      return <AccountInfoDetail variant={itemId as 'username' | 'email' | 'phone' | 'password' | 'verification' | 'connected-accounts'} />;
    }
  }

  if (sectionId === 'privacy') {
    if (itemId === 'blocks') return <BlockedUsersDetail />;
    if (itemId === 'muted') {
      const copy = EMPTY_LIST_COPY.muted;
      return <EmptyListDetail {...copy} />;
    }
    if (['account-visibility', 'followers-control', 'messages', 'content-visibility'].includes(itemId)) {
      return <PrivacyDetail variant={itemId as 'account-visibility' | 'followers-control' | 'messages' | 'content-visibility'} />;
    }
  }

  if (sectionId === 'security') {
    if (itemId === 'password') {
      return <AccountInfoDetail variant="password" />;
    }
    const copy = EMPTY_LIST_COPY[itemId];
    if (copy) return <EmptyListDetail {...copy} />;
  }

  if (sectionId === 'activity') {
    const copy = EMPTY_LIST_COPY[itemId];
    if (copy) return <EmptyListDetail {...copy} />;
  }

  if (sectionId === 'collaborations') {
    if (itemId === 'history') {
      return <EmptyListDetail {...EMPTY_LIST_COPY['collaborations-history']} />;
    }
    const copy = EMPTY_LIST_COPY[itemId];
    if (copy) return <EmptyListDetail {...copy} />;
  }

  if (sectionId === 'help') {
    if (itemId === 'center') return <HelpCenterDetail />;
    if (itemId === 'faq') return <FaqDetail />;
    if (itemId === 'report') return <ReportProblemDetail />;
  }

  if (sectionId === 'legal' && LEGAL_DOCUMENTS[itemId]) {
    return <LegalDocumentDetail docId={itemId} />;
  }

  if (sectionId === 'appearance') {
    if (itemId === 'theme') return <ThemeDetail />;
    if (itemId === 'language') return <LanguageDetail />;
    if (itemId === 'speed') return <ExperienceSpeedDetail />;
  }

  return (
    <EmptyListDetail
      title="Próximamente"
      description="Esta opción estará disponible en una próxima actualización."
    />
  );
}

export default function SettingsItemScreen() {
  const router = useRouter();
  const { section, item } = useLocalSearchParams<{ section: string; item: string }>();
  const settingsSection = getSettingsSection(section ?? '');
  const settingsItem = getSettingsItem(section ?? '', item ?? '');

  const styles = useMemo(
    () =>
      StyleSheet.create({
        scroll: { paddingBottom: layout.space['2xl'] },
      }),
    [],
  );

  const backHref = `/settings/${section}` as Href;

  if (!settingsSection || !settingsItem) {
    return (
      <RequireAuth>
        <Screen edges={['top', 'bottom']}>
          <ScreenHeader title="Ajustes" showBack backFallback={'/settings' as Href} />
          <EmptyState
            title="Opción no encontrada"
            description="Este ajuste no existe o aún no está disponible."
            actionLabel="Volver a Ajustes"
            onAction={() => router.push('/settings' as Href)}
          />
        </Screen>
      </RequireAuth>
    );
  }

  return (
    <RequireAuth>
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader
          title={settingsItem.label}
          subtitle={settingsItem.description}
          showBack
          backFallback={backHref}
        />
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <SettingsContentFrame>
            <SettingsItemContent sectionId={section!} itemId={item!} />
          </SettingsContentFrame>
        </ScrollView>
      </Screen>
    </RequireAuth>
  );
}
