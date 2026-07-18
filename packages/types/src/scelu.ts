/**
 * Scelu 2.0 — contratos compartidos (mobile + API).
 * Fuente canónica para feature flags, intención creativa y PLUS.
 */

/** Identificadores de capacidades PLUS (Prompt 13). */
export type SceluPlusId =
  | 'storyGraph'
  | 'creativeIntentDna'
  | 'fairCreditScore'
  | 'sceneRadarLatam'
  | 'collaborationOs'
  | 'livePortfolioProcess'
  | 'sponsoredOpportunities'
  | 'revenuePath'
  | 'artistSignatureIndex'
  | 'creativeTrustLayer'
  | 'teamChemistryPredictor'
  | 'opportunityTwin';

/** Flags de evolución Scelu 2.0 — activar por fase sin romper UI base. */
export interface SceluFeatureFlags {
  /** Panel "Tu dirección creativa" en perfil (PLUS 2). */
  creativeIntentPanel: boolean;
  /** Wizard extendido post-registro con huella creativa (Prompt 5). */
  extendedOnboardingIntent: boolean;
  /** Feed mezcla cards de oportunidad laboral (Prompt 15). */
  feedOpportunityCards: boolean;
  /** Slot de contenido patrocinado nativo en feed (PLUS 7, post-beta). */
  feedNativeSponsored: boolean;
  /** Modo Proceso/Resultado en portafolio (PLUS 6). */
  portfolioProcessMode: boolean;
  /** Timeline narrativa en colaboraciones (PLUS 1). */
  storyGraphCollaborations: boolean;
  /** Acreditaciones verificables al cerrar colaboración (PLUS 10). */
  trustAccreditations: boolean;
  /** Bloque "Oportunidades para ti" en perfil. */
  profileOpportunityBlock: boolean;
  /** Indicador ASI / compatibilidad en discover (PLUS 9). */
  discoverAsiBadge: boolean;
  /** Apply con evidencia de portafolio (Opportunity Twin, PLUS 12). */
  opportunityApplyWithEvidence: boolean;
  /** Scene Radar LATAM — mapa de escenas (PLUS 4). */
  sceneRadarLatam: boolean;
  /** Premium analytics y visitas de perfil (Prompt 12). */
  premiumAnalytics: boolean;
  /** Revenue path panel (PLUS 8). */
  revenuePathPanel: boolean;
  /** Team chemistry en propuestas de colaboración (PLUS 11). */
  teamChemistryHint: boolean;
}

/** Objetivos profesionales capturados en onboarding inteligente. */
export type CreativeCareerGoal =
  | 'learn'
  | 'create'
  | 'collaborate'
  | 'monetize'
  | 'hire'
  | 'get_hired'
  | 'showcase'
  | 'discover_talent';

/** Intención comercial / profesional. */
export type CreativeCommercialIntent =
  | 'hobby'
  | 'side_project'
  | 'freelance'
  | 'studio'
  | 'label_agency'
  | 'industry_pro';

/** Disponibilidad para colaborar. */
export type CollaborationAvailability =
  | 'open_now'
  | 'selective'
  | 'paused'
  | 'not_available';

/** Ritmo de actividad deseado en la plataforma. */
export type CreativeActivityPace = 'daily' | 'weekly' | 'project_based' | 'passive';

/** Ambición de carrera (calibración algoritmo). */
export type CareerAmbition =
  | 'local_scene'
  | 'regional'
  | 'international'
  | 'studio_building'
  | 'collective';

/**
 * Huella creativa / Creative Intent DNA (Prompt 5).
 * Extensible sobre OnboardingData existente.
 */
export interface CreativeIntentProfile {
  /** Disciplina principal. */
  primaryDiscipline: string;
  /** Disciplinas secundarias. */
  secondaryDisciplines: string[];
  /** Rol en la industria (productor, director, ilustrador…). */
  industryRole: string;
  /** emerging | intermediate | professional | veteran */
  experienceLevel: string;
  /** Ciudad, país o escena creativa. */
  territory: string;
  /** Objetivo principal de carrera. */
  primaryGoal: CreativeCareerGoal;
  /** Intención comercial. */
  commercialIntent: CreativeCommercialIntent;
  /** Tipos de colaboración buscados. */
  collaborationTypes: string[];
  /** Perfil de talento que quiere descubrir. */
  discoveryPreferences: string[];
  /** Público objetivo. */
  targetAudience: string[];
  /** Estilos / enfoque creativo. */
  creativeStyles: string[];
  /** Formatos que produce. */
  producesFormats: string[];
  /** Formatos que consume. */
  consumesFormats: string[];
  /** Disponibilidad colaborativa. */
  availability: CollaborationAvailability;
  /** Intereses de aprendizaje. */
  learningInterests: string[];
  /** Oportunidades deseadas (jobs, gigs, residencias…). */
  desiredOpportunities: string[];
  /** Referencias creativas (tags, artistas, mood). */
  creativeReferences: string[];
  /** Ritmo de actividad. */
  activityPace: CreativeActivityPace;
  /** Ambición de carrera. */
  careerAmbition: CareerAmbition;
  /** Señales negativas — qué no quiere ver. */
  negativeSignals: string[];
  /** Versión del esquema de intención. */
  schemaVersion: number;
  /** ISO timestamp última calibración. */
  calibratedAt?: string;
}

/** Payload parcial para PATCH de intención. */
export type CreativeIntentUpdate = Partial<Omit<CreativeIntentProfile, 'schemaVersion'>>;

/**
 * CreativeDNA — modelo canónico Entrega 05.
 * Alias del Intent Profile: un solo modelo, sin duplicar estructuras.
 */
export type CreativeDNA = CreativeIntentProfile;

/** Semillas de personalización derivadas del DNA. */
export interface CreativeDnaSeeds {
  feed: string[];
  discover: string[];
  collaboration: string[];
  opportunities: string[];
}

/** Documento persistido (Intent + seeds opcionales). */
export interface CreativeDnaDocument extends CreativeIntentProfile {
  seeds?: CreativeDnaSeeds;
  /** Hint suave pre-ASI (0–100); no es ASI oficial. */
  asiSeedScore?: number;
  /** Narrativa corta para reveal onboarding. */
  summary?: string;
}

/** Señal algorítmica derivada de intención o comportamiento. */
export interface CreativeIntentSignal {
  key: string;
  weight: number;
  source: 'onboarding' | 'behavior' | 'explicit_edit';
  updatedAt: string;
}

/** Metadatos de un PLUS para UI y producto. */
export interface SceluPlusDefinition {
  id: SceluPlusId;
  title: string;
  summary: string;
  featureFlag?: keyof SceluFeatureFlags;
  phase: 'mvp' | 'beta' | 'post_beta';
  kpi: string;
}

/**
 * Artist Signature Index (ASI) — contrato de producto (Entrega 01).
 *
 * ASI ≠ affinityScore.
 * - affinityScore: compatibilidad viewer ↔ creator (ranking actual).
 * - ASI: solidez profesional del creador (obra, collabs verificadas, crédito justo).
 *
 * No activar `discoverAsiBadge` hasta implementar este modelo en backend.
 */
export type AsiVariableId =
  | 'portfolio_quality'
  | 'verified_collaborations'
  | 'fair_credit'
  | 'intent_consistency'
  | 'qualified_engagement'
  | 'filtered_reputation'
  | 'freshness'
  | 'diversity_boost';

export interface AsiVariableWeight {
  id: AsiVariableId;
  /** Peso relativo guía v1 (suma ≈ 1.0). */
  weight: number;
  description: string;
}

/** Pesos guía ASI v1 — no son ranking en producción todavía. */
export const ASI_VARIABLE_WEIGHTS_V1: readonly AsiVariableWeight[] = [
  {
    id: 'portfolio_quality',
    weight: 0.22,
    description: 'Completitud y evidencia de proceso en portafolio',
  },
  {
    id: 'verified_collaborations',
    weight: 0.25,
    description: 'Colaboraciones cerradas con acreditación',
  },
  {
    id: 'fair_credit',
    weight: 0.15,
    description: 'Crédito justo / acreditaciones verificables',
  },
  {
    id: 'intent_consistency',
    weight: 0.1,
    description: 'Creative Intent DNA calibrado y estable',
  },
  {
    id: 'qualified_engagement',
    weight: 0.12,
    description: 'Saves, collabs e hires — no dwell vanity',
  },
  {
    id: 'filtered_reputation',
    weight: 0.08,
    description: 'Reputación comunitaria con caps anti-farm',
  },
  {
    id: 'freshness',
    weight: 0.05,
    description: 'Actividad reciente sin castigar ritmo project-based',
  },
  {
    id: 'diversity_boost',
    weight: 0.03,
    description: 'Exploración anti-monocultivo de escenas',
  },
] as const;

export interface ArtistSignatureIndex {
  /** Score normalizado 0–100. */
  score: number;
  schemaVersion: number;
  variables: Partial<Record<AsiVariableId, number>>;
  /** Top reasons explicables al usuario. */
  reasons: string[];
  computedAt: string;
}
