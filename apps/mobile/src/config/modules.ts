/**
 * Mapa de módulos Scelu 2.0 — navegación y entradas secundarias (Prompt 2, A2).
 * La tab bar NO cambia; las rutas stack y accesos secundarios sí pueden extenderse.
 */

export type SceluModuleId =
  | 'discover'
  | 'feed'
  | 'create'
  | 'connect'
  | 'profile'
  | 'collaborations'
  | 'opportunities'
  | 'chat'
  | 'library'
  | 'search'
  | 'onboarding'
  | 'settings';

export interface ModuleUiReference {
  inspiration: string;
  adaptation: string;
}

export interface SceluModuleConfig {
  id: SceluModuleId;
  /** Ruta principal Expo Router */
  route: string;
  /** Tab visible en barra inferior */
  inTabBar: boolean;
  tabLabel?: string;
  ui: ModuleUiReference;
  /** Entradas secundarias hacia este módulo (Prompt: Oportunidades) */
  secondaryEntries?: { from: SceluModuleId; route: string; label: string }[];
  relatedPrompts: number[];
}

export const SCELU_MODULES: Record<SceluModuleId, SceluModuleConfig> = {
  discover: {
    id: 'discover',
    route: '/(tabs)/discover',
    inTabBar: true,
    tabLabel: 'Inicio',
    ui: { inspiration: 'Tinder + Pinterest', adaptation: 'Swipe entrena intención; card full-bleed' },
    relatedPrompts: [6, 7, 11],
  },
  feed: {
    id: 'feed',
    route: '/(tabs)/feed',
    inTabBar: true,
    tabLabel: 'Publicaciones',
    ui: { inspiration: 'TikTok + Spotify Home', adaptation: 'Scroll vertical curado por intención' },
    secondaryEntries: [
      { from: 'opportunities', route: '/opportunities', label: 'Oportunidades compatibles' },
    ],
    relatedPrompts: [6, 7, 11, 12],
  },
  create: {
    id: 'create',
    route: '/create',
    inTabBar: true,
    tabLabel: 'Crear',
    ui: { inspiration: 'Instagram compose', adaptation: 'Publicar obra con visibilidad clara' },
    relatedPrompts: [7],
  },
  connect: {
    id: 'connect',
    route: '/(tabs)/connect',
    inTabBar: true,
    tabLabel: 'Conexiones',
    ui: { inspiration: 'iMessage + Vampr', adaptation: 'Matches, chat y acceso a colaboraciones' },
    secondaryEntries: [
      { from: 'collaborations', route: '/collaborations', label: 'Colaboraciones' },
      { from: 'opportunities', route: '/opportunities', label: 'Oportunidades' },
    ],
    relatedPrompts: [7, 11],
  },
  profile: {
    id: 'profile',
    route: '/(tabs)/profile',
    inTabBar: true,
    tabLabel: 'Perfil',
    ui: { inspiration: 'Instagram + Behance + LinkedIn', adaptation: 'Portafolio vivo + créditos' },
    secondaryEntries: [
      { from: 'opportunities', route: '/opportunities', label: 'Oportunidades para ti' },
    ],
    relatedPrompts: [6, 7, 11, 16],
  },
  collaborations: {
    id: 'collaborations',
    route: '/collaborations',
    inTabBar: false,
    ui: { inspiration: 'Vampr + GitHub Projects', adaptation: 'Narrativa por proyecto, no lista plana' },
    relatedPrompts: [6, 7, 11, 16],
  },
  opportunities: {
    id: 'opportunities',
    route: '/opportunities',
    inTabBar: false,
    ui: { inspiration: 'LinkedIn Jobs + Wellfound', adaptation: 'Apply con evidencia; match visible' },
    secondaryEntries: [
      { from: 'feed', route: '/opportunities', label: 'Ver detalle oportunidad' },
      { from: 'discover', route: '/opportunities', label: 'Ver detalle oportunidad' },
      { from: 'profile', route: '/opportunities', label: 'Ver detalle oportunidad' },
      { from: 'search', route: '/opportunities', label: 'Ver detalle oportunidad' },
    ],
    relatedPrompts: [15],
  },
  chat: {
    id: 'chat',
    route: '/chat/[id]',
    inTabBar: false,
    ui: { inspiration: 'iMessage', adaptation: 'Contexto de proyecto en conversación' },
    relatedPrompts: [6, 7],
  },
  library: {
    id: 'library',
    route: '/library',
    inTabBar: false,
    ui: { inspiration: 'Pinterest boards', adaptation: 'Referencias y guardados creativos' },
    relatedPrompts: [7],
  },
  search: {
    id: 'search',
    route: '/search',
    inTabBar: false,
    ui: { inspiration: 'Spotify search', adaptation: 'Filtros laborales y por disciplina' },
    relatedPrompts: [7, 15],
  },
  onboarding: {
    id: 'onboarding',
    route: '/(onboarding)',
    inTabBar: false,
    ui: { inspiration: 'Spotify gustos + Pinterest', adaptation: 'Huella creativa visual, no formulario largo' },
    relatedPrompts: [5],
  },
  settings: {
    id: 'settings',
    route: '/settings',
    inTabBar: false,
    ui: { inspiration: 'Apple Settings', adaptation: 'Edición de intención y privacidad' },
    relatedPrompts: [2, 7],
  },
};

/** Tabs visibles — espejo de tab-bar.ts; no modificar orden sin A/B test. */
export const TAB_BAR_MODULE_ORDER: SceluModuleId[] = [
  'discover',
  'feed',
  'create',
  'connect',
  'profile',
];

export function getModule(id: SceluModuleId): SceluModuleConfig {
  return SCELU_MODULES[id];
}
