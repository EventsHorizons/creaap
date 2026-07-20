import type {
  CareerAmbition,
  CollaborationAvailability,
  CreativeActivityPace,
  CreativeCareerGoal,
  CreativeCommercialIntent,
} from '@creaap/types';

/**
 * Creative Intent DNA — dimensiones y opciones (Prompt 5).
 * Fuente canónica para onboarding extendido y API de intención.
 * El registro actual usa subconjuntos en registerConstants.ts.
 */

export const CREATIVE_INTENT_SCHEMA_VERSION = 1;

export const EXPERIENCE_LEVELS = [
  { id: 'emerging', label: 'Emergente', description: 'Primeros proyectos o estudios' },
  { id: 'intermediate', label: 'Intermedio', description: 'Portfolio consistente y clientes ocasionales' },
  { id: 'professional', label: 'Profesional', description: 'Trabajo sostenido en la industria' },
  { id: 'veteran', label: 'Consolidado', description: 'Trayectoria reconocida en tu escena' },
] as const;

export const INDUSTRY_ROLES = [
  'Artista',
  'Director creativo',
  'Productor',
  'Ilustrador/a',
  'Fotógrafo/a',
  'Diseñador/a',
  'Músico/a',
  'Compositor/a',
  'Editor/a',
  'Motion designer',
  'Curador/a',
  'Manager',
  'Estudiante',
  'Otro',
] as const;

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
  'Moda',
  'Arquitectura',
  'Artes escénicas',
] as const;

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
  'Surrealista',
  'Afrofuturismo',
  'Latinoamericano',
] as const;

export const CAREER_GOALS: { id: CreativeCareerGoal; label: string; description: string }[] = [
  { id: 'learn', label: 'Aprender', description: 'Mejorar técnica y referencias' },
  { id: 'create', label: 'Crear', description: 'Publicar y construir obra propia' },
  { id: 'collaborate', label: 'Colaborar', description: 'Unirme a proyectos con otros' },
  { id: 'monetize', label: 'Monetizar', description: 'Convertir mi trabajo en ingresos' },
  { id: 'hire', label: 'Contratar', description: 'Encontrar talento para mis proyectos' },
  { id: 'get_hired', label: 'Ser contratado', description: 'Oportunidades laborales y gigs' },
  { id: 'showcase', label: 'Exhibir', description: 'Visibilidad y reputación profesional' },
  { id: 'discover_talent', label: 'Descubrir talento', description: 'Curar y conectar con creativos' },
];

export const COMMERCIAL_INTENTS: {
  id: CreativeCommercialIntent;
  label: string;
}[] = [
  { id: 'hobby', label: 'Pasión / hobby' },
  { id: 'side_project', label: 'Proyecto paralelo' },
  { id: 'freelance', label: 'Freelance' },
  { id: 'studio', label: 'Estudio / sello propio' },
  { id: 'label_agency', label: 'Sello, agencia o productora' },
  { id: 'industry_pro', label: 'Profesional de industria' },
];

export const COLLABORATION_TYPES = [
  'Co-creación artística',
  'Sesión / shooting',
  'Producción musical',
  'Dirección de arte',
  'Remix / feature',
  'Exposición / instalación',
  'Proyecto audiovisual',
  'Mentoría',
  'Colectivo / crew',
] as const;

export const DISCOVERY_PREFERENCES = [
  'Artistas multidisciplina',
  'Emergentes de mi ciudad',
  'Estilo similar al mío',
  'Complementarios a mi rol',
  'Productores / managers',
  'Marcas y curadores',
  'Colectivos y escenas',
] as const;

export const TARGET_AUDIENCES = [
  'Comunidad local',
  'Audiencia digital',
  'Industria (labels, agencias)',
  'Galerías y venues',
  'Marcas comerciales',
  'Prensa y medios',
  'Colectivos underground',
] as const;

export const CONTENT_FORMATS = [
  { id: 'video', label: 'Video' },
  { id: 'imagen', label: 'Imagen' },
  { id: 'audio', label: 'Audio' },
  { id: 'texto', label: 'Texto' },
  { id: 'proyecto', label: 'Proyecto' },
  { id: 'live', label: 'En vivo / performance' },
  { id: 'mixed', label: 'Multimedia' },
] as const;

export const CONSUMES_FORMATS = CONTENT_FORMATS;

export const COLLABORATION_AVAILABILITY: {
  id: CollaborationAvailability;
  label: string;
}[] = [
  { id: 'open_now', label: 'Abierto a colaborar' },
  { id: 'selective', label: 'Selectivo' },
  { id: 'paused', label: 'Pausa temporal' },
  { id: 'not_available', label: 'No disponible' },
];

export const LEARNING_INTERESTS = [
  'Nueva técnica',
  'Producción',
  'Negocios creativos',
  'Marketing artístico',
  'Dirección',
  'Postproducción',
  'Composición',
  'Branding',
] as const;

export const DESIRED_OPPORTUNITIES = [
  'Gigs y freelance',
  'Residencias',
  'Convocatorias',
  'Festivales',
  'Contratos fijos',
  'Comisiones',
  'Patrocinios',
  'Colaboraciones pagadas',
] as const;

export const ACTIVITY_PACES: { id: CreativeActivityPace; label: string }[] = [
  { id: 'daily', label: 'Activo a diario' },
  { id: 'weekly', label: 'Varias veces por semana' },
  { id: 'project_based', label: 'Por proyecto' },
  { id: 'passive', label: 'Exploración pasiva' },
];

export const CAREER_AMBITIONS: { id: CareerAmbition; label: string }[] = [
  { id: 'local_scene', label: 'Escena local' },
  { id: 'regional', label: 'Regional LATAM' },
  { id: 'international', label: 'Internacional' },
  { id: 'studio_building', label: 'Construir estudio/sello' },
  { id: 'collective', label: 'Colectivo / crew estable' },
];

export const NEGATIVE_SIGNALS = [
  'Contenido genérico viral',
  'Spam comercial',
  'Estilos que no me interesan',
  'Perfiles sin obra',
  'Oportunidades no pagadas',
  'Contenido NSFW',
] as const;

/** Pasos del wizard extendido (Prompt 5) — máx. 8 pantallas. */
export const EXTENDED_ONBOARDING_STEPS = [
  { id: 'discipline', title: 'Tu disciplina', fields: ['primaryDiscipline', 'secondaryDisciplines'] },
  { id: 'role', title: 'Tu rol', fields: ['industryRole', 'experienceLevel'] },
  { id: 'territory', title: 'Tu escena', fields: ['territory', 'careerAmbition'] },
  { id: 'goals', title: 'Tu dirección', fields: ['primaryGoal', 'commercialIntent'] },
  { id: 'collab', title: 'Colaboración', fields: ['collaborationTypes', 'availability'] },
  { id: 'taste', title: 'Estilo y formatos', fields: ['creativeStyles', 'producesFormats', 'consumesFormats'] },
  { id: 'opportunities', title: 'Oportunidades', fields: ['desiredOpportunities', 'learningInterests'] },
  { id: 'calibrate', title: 'Calibración', fields: ['discoveryPreferences', 'negativeSignals'] },
] as const;

/** Pesos iniciales para recomendación (Prompt 5 → A4). */
export const INTENT_SIGNAL_WEIGHTS: Record<string, number> = {
  primaryDiscipline: 1.0,
  secondaryDisciplines: 0.6,
  creativeStyles: 0.8,
  primaryGoal: 0.9,
  territory: 0.5,
  producesFormats: 0.4,
  negativeSignals: -0.7,
};
