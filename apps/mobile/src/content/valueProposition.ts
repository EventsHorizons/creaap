/**
 * Mensaje central de Creaap — fuente única para copy de producto.
 *
 * Qué es: red para creativos (arte, diseño, música, foto, video…)
 * Para quién: quien crea y busca colaborar, no solo likes
 * Diferencia: conexión por estilo y disciplina → colaboración real
 */

export const PRODUCT = {
  /** Una línea — hero y pitch */
  tagline: 'Encuentra creativos afines. Colabora en proyectos reales.',

  /** Contexto de audiencia */
  audience: 'Para artistas y creadores',

  /** Explicación en 2 frases — welcome, stores */
  pitch:
    'Creaap conecta creativos por estilo y disciplina. Descubre talento afín, muestra tu obra y encuentra con quién trabajar.',

  /** Por qué no es otra red (sutil, sin nombrar competidores en UI principal) */
  difference:
    'Aquí importa tu estilo y tu obra, no los likes ni el currículum.',

  /** CTA principal registro */
  ctaStart: 'Crear cuenta gratis',

  /** CTA secundario */
  ctaLogin: 'Ya tengo cuenta',
} as const;

export const VALUE_PILLARS = [
  { title: 'Descubre', text: 'Creativos con tu estilo y disciplina' },
  { title: 'Muestra', text: 'Tu obra en video, foto y audio' },
  { title: 'Colabora', text: 'Del match al proyecto, en un solo lugar' },
] as const;
