/**
 * Identidad de producto Scelu 2.0 / Creaap.
 * Copy centralizado — no altera layout ni estética al importar.
 *
 * displayName: lo que ve el usuario (Creaap, hasta migración de marca).
 * internalName: nomenclatura en docs y prompts (Scelu).
 */

export const PRODUCT_IDENTITY = {
  displayName: 'Creaap',
  internalName: 'Scelu',
  /** Product Blueprint normativo: docs/architecture/SCELU_3_PRODUCT_BLUEPRINT.md */
  version: '3.0',
  market: 'LATAM',
} as const;

/** North Star — colaboraciones con evidencia verificable (Prompt 1). */
export const NORTH_STAR = {
  metric: 'verified_collaborations_per_mau',
  label: 'Colaboraciones verificadas por usuario activo',
  description:
    'Colaboraciones aceptadas y cerradas con acreditación individual completada, dividido por MAU.',
} as const;

export const PRODUCT = {
  tagline: 'Encuentra creativos afines. Colabora en proyectos reales.',

  audience: 'Para artistas y creadores',

  pitch:
    'Creaap conecta creativos por estilo e intención profesional. Descubre talento afín, muestra tu obra y convierte afinidad en colaboración real.',

  difference:
    'Aquí importa tu estilo, tu proceso y tu obra — no los likes ni un CV frío.',

  /** Diferencial Scelu 2.0 (Prompt 1). */
  coreExperience: 'Perfil Vivo + Feed Curado por Intención',

  ctaStart: 'Crear cuenta gratis',
  ctaLogin: 'Ya tengo cuenta',
} as const;

export const VALUE_PILLARS = [
  { title: 'Descubre', text: 'Talentos con tu estilo, disciplina e intención' },
  { title: 'Muestra', text: 'Portafolio vivo con obra y proceso' },
  { title: 'Colabora', text: 'Del match al proyecto con crédito verificable' },
  { title: 'Crece', text: 'Oportunidades laborales con ADN artístico' },
] as const;

/** Principios de producto — guardrails de evolución (scelu.md §4). */
export const PRODUCT_PRINCIPLES = [
  'No romper la tab bar ni los flujos aprendidos',
  'Obra creativa como protagonista visual',
  'Backend antes que UI para cada módulo nuevo',
  'Feature flags para superficies experimentales',
  'Reputación por trabajo real, no vanity metrics',
] as const;
