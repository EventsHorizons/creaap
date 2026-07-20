export const FEED_DISCIPLINE_FILTERS = [
  'Todos',
  'Arte Digital',
  'Ilustración',
  'Fotografía',
  'Música',
  'Animación',
  'Diseño',
  'Escritura',
  'Modelado 3D',
  'Arquitectura',
  'Cine',
  'Performance',
] as const;

export type FeedDisciplineFilter = (typeof FEED_DISCIPLINE_FILTERS)[number];

export const FEED_SEARCH_PLACEHOLDER = 'Buscar creativos, obras o proyectos...';
