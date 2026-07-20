import type { SceluFeatureFlags, SceluPlusDefinition, SceluPlusId } from '@creaap/types';

/**
 * Definición de los 12 PLUS Scelu (Prompt 13).
 * Cada PLUS enlaza a un feature flag cuando aplica.
 */
export const SCELU_PLUS: Record<SceluPlusId, SceluPlusDefinition> = {
  storyGraph: {
    id: 'storyGraph',
    title: 'StoryGraph de Colaboración Verificable',
    summary: 'Timeline narrativa de proyectos con créditos por etapa.',
    featureFlag: 'storyGraphCollaborations',
    phase: 'mvp',
    kpi: '% proyectos con StoryGraph completo',
  },
  creativeIntentDna: {
    id: 'creativeIntentDna',
    title: 'Creative Intent DNA',
    summary: 'Perfil dinámico de intención profesional y creativa.',
    featureFlag: 'creativeIntentPanel',
    phase: 'mvp',
    kpi: 'Relevancia percibida feed/discover',
  },
  fairCreditScore: {
    id: 'fairCreditScore',
    title: 'Fair Credit Score',
    summary: 'Reputación por trabajo real, no popularidad.',
    phase: 'beta',
    kpi: 'Tasa de repetición de equipos alto score',
  },
  sceneRadarLatam: {
    id: 'sceneRadarLatam',
    title: 'Scene Radar LATAM',
    summary: 'Mapa de escenas creativas por ciudad y territorio.',
    featureFlag: 'sceneRadarLatam',
    phase: 'beta',
    kpi: 'Matches interciudad efectivos',
  },
  collaborationOs: {
    id: 'collaborationOs',
    title: 'Collaboration OS',
    summary: 'Brief, roles, tareas y cierre con acreditación.',
    featureFlag: 'storyGraphCollaborations',
    phase: 'mvp',
    kpi: 'Tasa de finalización de colaboraciones',
  },
  livePortfolioProcess: {
    id: 'livePortfolioProcess',
    title: 'Portafolio Vivo con Evidencia de Proceso',
    summary: 'Modo Proceso y Resultado por pieza.',
    featureFlag: 'portfolioProcessMode',
    phase: 'mvp',
    kpi: 'Conversión perfil → invitación',
  },
  sponsoredOpportunities: {
    id: 'sponsoredOpportunities',
    title: 'Sponsored Opportunities Éticas',
    summary: 'Patrocinio con curaduría y etiqueta clara.',
    featureFlag: 'feedNativeSponsored',
    phase: 'post_beta',
    kpi: 'CTR cualificado sin caída de confianza',
  },
  revenuePath: {
    id: 'revenuePath',
    title: 'Revenue Path para Creadores',
    summary: 'Rutas de monetización accionables.',
    featureFlag: 'revenuePathPanel',
    phase: 'post_beta',
    kpi: 'Ingreso promedio por creador activo',
  },
  artistSignatureIndex: {
    id: 'artistSignatureIndex',
    title: 'Artist Signature Index (ASI)',
    summary: 'Ranking explicable de talento integral.',
    featureFlag: 'discoverAsiBadge',
    phase: 'beta',
    kpi: 'Precisión percibida top talent',
  },
  creativeTrustLayer: {
    id: 'creativeTrustLayer',
    title: 'Creative Trust Layer',
    summary: 'Acreditaciones verificables y disputas auditables.',
    featureFlag: 'trustAccreditations',
    phase: 'mvp',
    kpi: '% colaboraciones con acreditación verificada',
  },
  teamChemistryPredictor: {
    id: 'teamChemistryPredictor',
    title: 'Team Chemistry Predictor',
    summary: 'Compatibilidad de equipo antes de iniciar proyecto.',
    featureFlag: 'teamChemistryHint',
    phase: 'beta',
    kpi: 'Reducción abandono colaboraciones nuevas',
  },
  opportunityTwin: {
    id: 'opportunityTwin',
    title: 'Opportunity Twin',
    summary: 'Brief-to-talent matching con evidencia de portafolio.',
    featureFlag: 'opportunityApplyWithEvidence',
    phase: 'mvp',
    kpi: 'Apply con evidencia / apply total',
  },
};

export const SCELU_PLUS_LIST = Object.values(SCELU_PLUS);

export function getPlusByFeatureFlag(
  flag: keyof SceluFeatureFlags,
): SceluPlusDefinition | undefined {
  return SCELU_PLUS_LIST.find((plus) => plus.featureFlag === flag);
}
