/**
 * Scelu Icon Language — contrato oficial (Entrega 04).
 * Única fuente de verdad: acción → glifo Iconoir vía `<Icon />`.
 *
 * Heart = like obra · Bookmark = guardar · Handshake = colaborar
 * Circle-check = verificado (nunca toast de éxito)
 * Success feedback = sparkles
 */

import type { CursorIconName } from '@design-system/components/CursorIcon';
import { iconSizes, ICON_STROKE } from '@design-system/components/icon-system';

export type IconActionId =
  | 'like'
  | 'like_person'
  | 'pass'
  | 'save'
  | 'share'
  | 'comment'
  | 'follow'
  | 'collaborate'
  | 'message'
  | 'verified'
  | 'success'
  | 'security'
  | 'report'
  | 'block'
  | 'search'
  | 'notifications'
  | 'settings'
  | 'back'
  | 'close'
  | 'create'
  | 'discover'
  | 'feed'
  | 'connect'
  | 'library'
  | 'profile'
  | 'image'
  | 'video'
  | 'people'
  | 'opportunities';

export type IconCategory =
  | 'social'
  | 'navigation'
  | 'content'
  | 'trust'
  | 'system'
  | 'feedback';

export interface IconMapEntry {
  action: IconActionId;
  /** Glyph name resolved by CursorIcon */
  glyph: CursorIconName;
  category: IconCategory;
  sizeDefault: keyof typeof iconSizes;
  /** Semantic color hint — resolve with theme at render */
  colorSemantic: 'primary' | 'secondary' | 'coral' | 'amethyst' | 'success' | 'error' | 'inverse';
  accessibilityLabel: string;
  accessibilityHint?: string;
  allowed: string[];
  forbidden: string[];
  surfaces: string[];
}

export const ICON_STROKE_OFFICIAL = ICON_STROKE;

/** Mapa canónico acción → icono */
export const ICON_MAP: Record<IconActionId, IconMapEntry> = {
  like: {
    action: 'like',
    glyph: 'heart',
    category: 'social',
    sizeDefault: 'action',
    colorSemantic: 'coral',
    accessibilityLabel: 'Me gusta',
    accessibilityHint: 'Marca que te gusta esta publicación',
    allowed: ['Like de contenido (post / obra destacada)'],
    forbidden: ['Like de persona', 'Seguir', 'Colaborar', 'Match'],
    surfaces: ['Discover rail', 'Feed', 'Post'],
  },
  like_person: {
    action: 'like_person',
    glyph: 'heart',
    category: 'social',
    sizeDefault: 'action',
    colorSemantic: 'coral',
    accessibilityLabel: 'Me interesa',
    accessibilityHint: 'Indica interés por este creativo; puede generar match',
    allowed: ['Swipe derecha en Discover'],
    forbidden: ['Like de publicación', 'UI rail corazón'],
    surfaces: ['Discover swipe'],
  },
  pass: {
    action: 'pass',
    glyph: 'arrow-left',
    category: 'social',
    sizeDefault: 'sm',
    colorSemantic: 'secondary',
    accessibilityLabel: 'Pasar',
    allowed: ['Swipe izquierda / hints'],
    forbidden: ['Bloquear', 'Reportar'],
    surfaces: ['Discover hint'],
  },
  save: {
    action: 'save',
    glyph: 'bookmark',
    category: 'social',
    sizeDefault: 'action',
    colorSemantic: 'coral',
    accessibilityLabel: 'Guardar',
    allowed: ['Guardar post o perfil en colección'],
    forbidden: ['Like', 'Seguir'],
    surfaces: ['Discover', 'Feed', 'Library'],
  },
  share: {
    action: 'share',
    glyph: 'share',
    category: 'social',
    sizeDefault: 'action',
    colorSemantic: 'primary',
    accessibilityLabel: 'Compartir',
    allowed: ['Share sheet nativo'],
    forbidden: ['Enviar mensaje interno'],
    surfaces: ['Discover', 'Feed', 'Profile'],
  },
  comment: {
    action: 'comment',
    glyph: 'message-circle',
    category: 'social',
    sizeDefault: 'action',
    colorSemantic: 'primary',
    accessibilityLabel: 'Comentar',
    allowed: ['Comentarios de publicación'],
    forbidden: ['Chat 1:1', 'Colaborar'],
    surfaces: ['Feed', 'Post'],
  },
  follow: {
    action: 'follow',
    glyph: 'user-plus',
    category: 'social',
    sizeDefault: 'action',
    colorSemantic: 'amethyst',
    accessibilityLabel: 'Seguir',
    allowed: ['Seguir creativo'],
    forbidden: ['Like', 'Match'],
    surfaces: ['Profile'],
  },
  collaborate: {
    action: 'collaborate',
    glyph: 'handshake',
    category: 'social',
    sizeDefault: 'action',
    colorSemantic: 'amethyst',
    accessibilityLabel: 'Colaborar',
    allowed: ['Propuesta de colaboración'],
    forbidden: ['Mensaje casual', 'Seguir'],
    surfaces: ['Profile', 'Match modal', 'Collaborations'],
  },
  message: {
    action: 'message',
    glyph: 'message-circle',
    category: 'social',
    sizeDefault: 'action',
    colorSemantic: 'primary',
    accessibilityLabel: 'Mensaje',
    allowed: ['Abrir chat 1:1'],
    forbidden: ['Comentarios de post'],
    surfaces: ['Connect', 'Match', 'Profile'],
  },
  verified: {
    action: 'verified',
    glyph: 'circle-check',
    category: 'trust',
    sizeDefault: 'sm',
    colorSemantic: 'amethyst',
    accessibilityLabel: 'Perfil verificado',
    allowed: ['Badge de verificación'],
    forbidden: ['Toast de éxito', 'Check de formulario'],
    surfaces: ['Profile', 'Search'],
  },
  success: {
    action: 'success',
    glyph: 'sparkles',
    category: 'feedback',
    sizeDefault: 'sm',
    colorSemantic: 'success',
    accessibilityLabel: 'Listo',
    allowed: ['Toast / feedback de éxito'],
    forbidden: ['Verificado', 'Check de badge'],
    surfaces: ['InteractionFeedbackOverlay'],
  },
  security: {
    action: 'security',
    glyph: 'shield',
    category: 'trust',
    sizeDefault: 'md',
    colorSemantic: 'primary',
    accessibilityLabel: 'Seguridad',
    allowed: ['Menú trust / privacidad'],
    forbidden: ['Reportar'],
    surfaces: ['ProfileTrustMenu', 'Settings'],
  },
  report: {
    action: 'report',
    glyph: 'shield',
    category: 'trust',
    sizeDefault: 'md',
    colorSemantic: 'error',
    accessibilityLabel: 'Reportar',
    accessibilityHint: 'Enviar reporte a moderación',
    allowed: ['ReportSheet'],
    forbidden: ['Bloquear'],
    surfaces: ['Trust'],
  },
  block: {
    action: 'block',
    glyph: 'x',
    category: 'trust',
    sizeDefault: 'md',
    colorSemantic: 'error',
    accessibilityLabel: 'Bloquear',
    allowed: ['Bloquear usuario'],
    forbidden: ['Cerrar modal genérico (usar close)'],
    surfaces: ['Trust'],
  },
  search: {
    action: 'search',
    glyph: 'search',
    category: 'navigation',
    sizeDefault: 'md',
    colorSemantic: 'primary',
    accessibilityLabel: 'Buscar',
    allowed: ['Entrada a búsqueda'],
    forbidden: [],
    surfaces: ['Discover', 'Feed', 'Search'],
  },
  notifications: {
    action: 'notifications',
    glyph: 'bell',
    category: 'navigation',
    sizeDefault: 'md',
    colorSemantic: 'primary',
    accessibilityLabel: 'Notificaciones',
    allowed: ['Bell overlay / screen'],
    forbidden: [],
    surfaces: ['Discover', 'Notifications'],
  },
  settings: {
    action: 'settings',
    glyph: 'settings',
    category: 'navigation',
    sizeDefault: 'md',
    colorSemantic: 'secondary',
    accessibilityLabel: 'Ajustes',
    allowed: ['Settings'],
    forbidden: [],
    surfaces: ['Profile', 'Settings'],
  },
  back: {
    action: 'back',
    glyph: 'arrow-left',
    category: 'navigation',
    sizeDefault: 'md',
    colorSemantic: 'primary',
    accessibilityLabel: 'Volver',
    allowed: ['BackButton'],
    forbidden: [],
    surfaces: ['Stack'],
  },
  close: {
    action: 'close',
    glyph: 'x',
    category: 'navigation',
    sizeDefault: 'md',
    colorSemantic: 'primary',
    accessibilityLabel: 'Cerrar',
    allowed: ['Modales / sheets'],
    forbidden: ['Bloquear usuario'],
    surfaces: ['Global'],
  },
  create: {
    action: 'create',
    glyph: 'sparkles',
    category: 'navigation',
    sizeDefault: 'tab',
    colorSemantic: 'amethyst',
    accessibilityLabel: 'Crear',
    allowed: ['Tab create'],
    forbidden: [],
    surfaces: ['Tab bar'],
  },
  discover: {
    action: 'discover',
    glyph: 'compass',
    category: 'navigation',
    sizeDefault: 'tab',
    colorSemantic: 'amethyst',
    accessibilityLabel: 'Inicio',
    allowed: ['Tab Discover'],
    forbidden: [],
    surfaces: ['Tab bar'],
  },
  feed: {
    action: 'feed',
    glyph: 'layers',
    category: 'navigation',
    sizeDefault: 'tab',
    colorSemantic: 'amethyst',
    accessibilityLabel: 'Publicaciones',
    allowed: ['Tab Feed'],
    forbidden: [],
    surfaces: ['Tab bar'],
  },
  connect: {
    action: 'connect',
    glyph: 'message-circle',
    category: 'navigation',
    sizeDefault: 'tab',
    colorSemantic: 'amethyst',
    accessibilityLabel: 'Conexiones',
    allowed: ['Tab Connect'],
    forbidden: ['Comentar post'],
    surfaces: ['Tab bar'],
  },
  library: {
    action: 'library',
    glyph: 'archive',
    category: 'navigation',
    sizeDefault: 'md',
    colorSemantic: 'secondary',
    accessibilityLabel: 'Biblioteca',
    allowed: ['Library'],
    forbidden: [],
    surfaces: ['Library', 'Settings'],
  },
  profile: {
    action: 'profile',
    glyph: 'user',
    category: 'navigation',
    sizeDefault: 'tab',
    colorSemantic: 'amethyst',
    accessibilityLabel: 'Perfil',
    allowed: ['Tab Profile'],
    forbidden: [],
    surfaces: ['Tab bar'],
  },
  image: {
    action: 'image',
    glyph: 'image',
    category: 'content',
    sizeDefault: 'md',
    colorSemantic: 'secondary',
    accessibilityLabel: 'Imagen',
    allowed: ['Media type'],
    forbidden: [],
    surfaces: ['Create', 'Search'],
  },
  video: {
    action: 'video',
    glyph: 'video',
    category: 'content',
    sizeDefault: 'md',
    colorSemantic: 'secondary',
    accessibilityLabel: 'Video',
    allowed: ['Media type'],
    forbidden: [],
    surfaces: ['Create', 'Profile'],
  },
  people: {
    action: 'people',
    glyph: 'users',
    category: 'social',
    sizeDefault: 'md',
    colorSemantic: 'secondary',
    accessibilityLabel: 'Personas',
    allowed: ['Empty states Connect', 'Search people'],
    forbidden: [],
    surfaces: ['Connect', 'Search'],
  },
  opportunities: {
    action: 'opportunities',
    glyph: 'briefcase',
    category: 'content',
    sizeDefault: 'md',
    colorSemantic: 'secondary',
    accessibilityLabel: 'Oportunidades',
    allowed: ['Opportunities list'],
    forbidden: [],
    surfaces: ['Opportunities', 'Notifications'],
  },
};

export function getIconEntry(action: IconActionId): IconMapEntry {
  return ICON_MAP[action];
}

export function resolveGlyph(action: IconActionId): CursorIconName {
  return ICON_MAP[action].glyph;
}

/** Tab bar — espejo de TabIcons, anclado al mapa */
export const TAB_ICON_ACTIONS = {
  discover: 'discover',
  feed: 'feed',
  connect: 'connect',
  library: 'library',
  profile: 'profile',
  create: 'create',
  settings: 'settings',
  search: 'search',
} as const satisfies Record<string, IconActionId>;
