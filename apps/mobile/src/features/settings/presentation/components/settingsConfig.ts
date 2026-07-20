import type { CursorIconName } from '@design-system/icons';
import type { NotificationPreferences, PrivacyPreferences } from '@features/settings/infrastructure/state/settingsPreferencesStore';

export type SettingsSectionId =
  | 'account'
  | 'privacy'
  | 'notifications'
  | 'collaborations'
  | 'help'
  | 'legal'
  | 'appearance';

export type SettingsItemKind = 'navigate' | 'toggle' | 'action' | 'info';

export interface SettingsItem {
  id: string;
  label: string;
  description?: string;
  kind: SettingsItemKind;
  destructive?: boolean;
  /** Ruta directa (evita pantallas stub) */
  route?: string;
  notificationKey?: keyof NotificationPreferences;
  privacyKey?: keyof PrivacyPreferences;
}

export interface SettingsSection {
  id: SettingsSectionId;
  title: string;
  subtitle: string;
  icon: CursorIconName;
  items: SettingsItem[];
}

export const SETTINGS_SECTIONS: SettingsSection[] = [
  {
    id: 'account',
    title: 'Cuenta',
    subtitle: 'Perfil, acceso y verificación',
    icon: 'user',
    items: [
      { id: 'edit-profile', label: 'Editar perfil', description: 'Nombre, bio, foto y ubicación', kind: 'navigate' },
      { id: 'username', label: 'Nombre de usuario', description: 'Tu @ en Creaap', kind: 'navigate' },
      { id: 'email', label: 'Correo electrónico', description: 'Email de acceso', kind: 'navigate' },
      {
        id: 'library',
        label: 'Biblioteca',
        description: 'Obras y perfiles que has guardado',
        kind: 'navigate',
        route: '/library',
      },
      { id: 'verification', label: 'Verificación', description: 'Estado de tu cuenta verificada', kind: 'navigate' },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacidad',
    subtitle: 'Controla quién ve y contacta contigo',
    icon: 'eye',
    items: [
      { id: 'account-visibility', label: 'Cuenta pública o privada', description: 'Visibilidad de tu perfil', kind: 'navigate' },
      { id: 'followers-control', label: 'Quién puede seguirme', description: 'Restricciones de seguidores', kind: 'navigate' },
      { id: 'messages', label: 'Quién puede enviarme mensajes', description: 'Control de mensajes directos', kind: 'navigate' },
      { id: 'content-visibility', label: 'Visibilidad del contenido', description: 'Quién ve tus publicaciones', kind: 'navigate' },
      { id: 'blocks', label: 'Usuarios bloqueados', description: 'Personas que no pueden contactarte', kind: 'navigate' },
    ],
  },
  {
    id: 'notifications',
    title: 'Notificaciones',
    subtitle: 'Preferencias en esta app (sin push aún)',
    icon: 'bell',
    items: [
      { id: 'likes', label: 'Likes', description: 'Cuando alguien valora tu trabajo', kind: 'toggle', notificationKey: 'likes' },
      { id: 'comments', label: 'Comentarios', description: 'Nuevos comentarios en tus posts', kind: 'toggle', notificationKey: 'comments' },
      { id: 'followers', label: 'Seguidores', description: 'Nuevas conexiones y seguidores', kind: 'toggle', notificationKey: 'followers' },
      { id: 'collaborations', label: 'Colaboraciones', description: 'Solicitudes y respuestas', kind: 'toggle', notificationKey: 'collaborations' },
      { id: 'messages', label: 'Mensajes', description: 'Mensajes directos nuevos', kind: 'toggle', notificationKey: 'messages' },
      { id: 'saved', label: 'Guardados', description: 'Cuando guardan tu contenido', kind: 'toggle', notificationKey: 'saved' },
      { id: 'recommendations', label: 'Recomendaciones', description: 'Sugerencias personalizadas', kind: 'toggle', notificationKey: 'recommendations' },
    ],
  },
  {
    id: 'collaborations',
    title: 'Colaboraciones',
    subtitle: 'Solicitudes y respuestas',
    icon: 'handshake',
    items: [
      {
        id: 'inbox',
        label: 'Solicitudes de colaboración',
        description: 'Acepta o rechaza propuestas',
        kind: 'navigate',
        route: '/collaborations',
      },
      {
        id: 'availability',
        label: 'Disponible para colaborar',
        description: 'Muestra la insignia «Colabora» en tu perfil',
        kind: 'toggle',
        privacyKey: 'openToCollaborate',
      },
    ],
  },
  {
    id: 'help',
    title: 'Ayuda',
    subtitle: 'Soporte y recursos',
    icon: 'message-circle',
    items: [
      { id: 'faq', label: 'Preguntas frecuentes', description: 'Respuestas rápidas', kind: 'navigate' },
      { id: 'report', label: 'Reportar un problema', description: 'Cuéntanos qué falla', kind: 'navigate' },
      { id: 'support', label: 'Contactar soporte', description: 'Habla con nuestro equipo', kind: 'action' },
    ],
  },
  {
    id: 'legal',
    title: 'Legal y políticas',
    subtitle: 'Términos, privacidad y normas',
    icon: 'file-text',
    items: [
      { id: 'terms', label: 'Términos de uso', kind: 'navigate' },
      { id: 'privacy-policy', label: 'Política de privacidad', kind: 'navigate' },
      { id: 'cookies', label: 'Política de cookies', kind: 'navigate' },
      { id: 'community', label: 'Normas de la comunidad', kind: 'navigate' },
      { id: 'content-rights', label: 'Derechos sobre contenido', kind: 'navigate' },
      { id: 'ip', label: 'Propiedad intelectual', kind: 'navigate' },
    ],
  },
  {
    id: 'appearance',
    title: 'Apariencia y experiencia',
    subtitle: 'Tema, idioma y reproducción',
    icon: 'sparkles',
    items: [
      { id: 'theme', label: 'Modo claro / oscuro', description: 'Personaliza la interfaz', kind: 'navigate' },
      { id: 'language', label: 'Idioma', description: 'Idioma de la aplicación', kind: 'navigate' },
      { id: 'speed', label: 'Velocidad de la app', description: 'Rápida, equilibrada o suave', kind: 'navigate' },
      { id: 'autoplay', label: 'Reproducción automática', description: 'Videos en inicio y perfil', kind: 'toggle' },
      { id: 'haptics', label: 'Feedback háptico', description: 'Vibración al interactuar', kind: 'toggle' },
    ],
  },
];

export function getSettingsSection(id: string): SettingsSection | undefined {
  return SETTINGS_SECTIONS.find((s) => s.id === id);
}

export function getSettingsItem(sectionId: string, itemId: string): SettingsItem | undefined {
  return getSettingsSection(sectionId)?.items.find((i) => i.id === itemId);
}

export const LEGAL_DOCUMENTS: Record<string, { title: string; body: string }> = {
  terms: {
    title: 'Términos de uso',
    body: 'Al usar Creaap aceptas nuestras condiciones de servicio. Creaap es una red para artistas y creadores: conectar por estilo, mostrar obra y colaborar en proyectos.\n\nDebes ser mayor de edad en tu jurisdicción, proporcionar información veraz y respetar los derechos de autor de terceros.\n\nNos reservamos el derecho de suspender cuentas que incumplan estas normas.',
  },
  'privacy-policy': {
    title: 'Política de privacidad',
    body: 'Recopilamos únicamente los datos necesarios para operar Creaap: email, perfil público, interacciones y preferencias.\n\nNo vendemos tu información personal. Puedes solicitar acceso, rectificación o eliminación escribiendo a privacidad@creaap.app.\n\nUsamos medidas técnicas y organizativas para proteger tus datos.',
  },
  cookies: {
    title: 'Política de cookies',
    body: 'Utilizamos cookies y almacenamiento local para mantener tu sesión, recordar preferencias de tema y mejorar la experiencia.\n\nPuedes gestionar cookies desde la configuración de tu navegador en la versión web.',
  },
  community: {
    title: 'Normas de la comunidad',
    body: 'Creaap es un espacio para creativos. Prohibimos acoso, spam, contenido ilegal, suplantación y uso malicioso de la plataforma.\n\nValora el trabajo ajeno, da crédito cuando corresponda y reporta comportamientos inapropiados.',
  },
  'content-rights': {
    title: 'Derechos sobre contenido',
    body: 'Tú conservas la propiedad de todo el contenido que publicas. Al subirlo, nos concedes una licencia limitada para mostrarlo dentro de Creaap.\n\nPuedes eliminar tu contenido en cualquier momento, salvo copias de seguridad temporales.',
  },
  ip: {
    title: 'Propiedad intelectual',
    body: 'Respeta las marcas, obras y derechos de autor de otros creadores. Si crees que se ha infringido tu propiedad intelectual, contacta a legal@creaap.app con evidencia detallada.',
  },
};

export const FAQ_ITEMS = [
  {
    q: '¿Cómo guardo contenido?',
    a: 'Toca el icono Guardar en una publicación del feed o en el perfil de un creativo en Inicio. Todo queda en Biblioteca (Ajustes → Cuenta → Biblioteca).',
  },
  {
    q: '¿Cómo conecto con otros creativos?',
    a: 'En Inicio, desliza a la derecha en perfiles que te interesen. Si hay match, podéis hablar en Conexiones.',
  },
  {
    q: '¿Cómo verifico mi cuenta?',
    a: 'La verificación se otorga a creadores con reputación consolidada. Puedes solicitarla desde Ajustes → Cuenta → Verificación.',
  },
  {
    q: '¿Cómo contacto soporte?',
    a: 'Escríbenos a soporte@creaap.app o usa Reportar un problema en Ayuda.',
  },
];
