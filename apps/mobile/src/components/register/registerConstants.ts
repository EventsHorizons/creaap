import { PRODUCT, VALUE_PILLARS } from '@/content/valueProposition';

export const REGISTER_TOTAL_STEPS = 6;

export type AccountTypeId = 'artist' | 'creator' | 'collaborator' | 'explorer' | 'professional';

export const ONBOARDING_PHASES = [
  { id: 'register', label: 'Registro', steps: [0, 1, 2] as const },
  { id: 'profile', label: 'Tu perfil', steps: [3, 4] as const },
  { id: 'ready', label: 'Listo', steps: [5] as const },
] as const;

export function getPhaseForStep(step: number) {
  return ONBOARDING_PHASES.find((phase) => (phase.steps as readonly number[]).includes(step)) ?? ONBOARDING_PHASES[0];
}

export const ACCOUNT_TYPES: {
  id: AccountTypeId;
  title: string;
  description: string;
  preview: string;
}[] = [
  {
    id: 'artist',
    title: 'Artista',
    description: 'Compartes obra y construyes reputación creativa',
    preview: 'Portfolios, feedback y oportunidades para exponer',
  },
  {
    id: 'creator',
    title: 'Creador',
    description: 'Publicas contenido y conectas con tu audiencia',
    preview: 'Feed de obra de otros creativos afines a ti',
  },
  {
    id: 'collaborator',
    title: 'Colaborador',
    description: 'Buscas equipo, briefs y proyectos en marcha',
    preview: 'Perfiles abiertos a colaborar y propuestas directas',
  },
  {
    id: 'explorer',
    title: 'Explorador',
    description: 'Descubres talento, estilos y referencias',
    preview: 'Perfiles curados por afinidad y colecciones de inspiración',
  },
  {
    id: 'professional',
    title: 'Profesional',
    description: 'Buscas clientes y oportunidades de trabajo',
    preview: 'Contacto directo con clientes y otros creativos',
  },
];

export const PRIMARY_DISCIPLINES = [
  'Ilustración',
  'Fotografía',
  'Música',
  'Diseño',
  'Animación',
  'Escritura',
  'Cine',
  'Performance',
  'Arte digital',
];

export const CREATIVE_STYLES = [
  'Minimalista',
  'Experimental',
  'Urbano',
  'Editorial',
  'Analog',
  '3D',
  'Collage',
  'Retro',
  'Conceptual',
  'Documental',
];

export const USAGE_PREFERENCES = [
  {
    id: 'discover',
    label: 'Descubrir creativos',
    description: 'Encontrar personas con tu mismo estilo',
  },
  {
    id: 'showcase',
    label: 'Mostrar mi obra',
    description: 'Que te encuentren por lo que creas',
  },
  {
    id: 'collaborate',
    label: 'Colaborar',
    description: 'Unirme a proyectos o formar equipo',
  },
  {
    id: 'visibility',
    label: 'Darme a conocer',
    description: 'Crecer dentro de la comunidad creativa',
  },
  {
    id: 'inspire',
    label: 'Inspirarme',
    description: 'Explorar referencias y procesos creativos',
  },
];

export const CONTENT_FORMATS = [
  { id: 'video', label: 'Video', description: 'Reels, procesos y piezas en movimiento' },
  { id: 'imagen', label: 'Imagen', description: 'Foto, ilustración y series visuales' },
  { id: 'audio', label: 'Audio', description: 'Música, podcasts y sound design' },
  { id: 'texto', label: 'Texto', description: 'Ensayos, guiones y publicaciones' },
  { id: 'proyecto', label: 'Proyecto', description: 'Briefs, convocatorias y trabajos en curso' },
];

export const STEP_TITLES = [
  '¿Qué tipo de creativo eres?',
  'Crea tu acceso',
  'Tu identidad',
  'Tu estilo creativo',
  'Qué buscas aquí',
  'Todo listo',
] as const;

export const STEP_SUBTITLES = [
  'Así personalizamos tu experiencia desde el primer día.',
  'Email y contraseña. Menos de un minuto.',
  'Nombre y usuario. Lo mínimo para que te reconozcan.',
  'Disciplinas y estilos que te representan.',
  'Objetivos y formatos que quieres ver.',
  'Revisa y entra a explorar.',
] as const;

export const STEP_HINTS = [
  'Puedes cambiarlo después en ajustes.',
  'Usa un email que revises con frecuencia.',
  'La foto es opcional.',
  'Hasta 5 disciplinas y los estilos que quieras.',
  'Tu feed se adaptará a estas respuestas.',
  'Tu selección diaria te espera dentro.',
] as const;

export const WELCOME_VALUE_PROPS = VALUE_PILLARS;

export { PRODUCT };
