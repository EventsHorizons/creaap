/**
 * Copy canónico de estados async (Entrega 02).
 * Una sola fuente para loading/error/empty en pantallas críticas.
 */

export const ASYNC_COPY = {
  errorTitle: 'Error al cargar',
  retryLabel: 'Reintentar',
} as const;

export const DISCOVER_STATES = {
  errorDescription: 'No pudimos conectar con el servidor. Revisa tu conexión.',
  emptyTitle: 'No hay perfiles nuevos',
  emptyDescription:
    'Vuelve mañana o revisa tu selección de hoy. Creativos afines aparecen según tu estilo y Creative DNA.',
  swipeError: 'No se pudo registrar tu acción. Comprueba la conexión.',
  matchChatUnavailable: 'No se pudo abrir el chat.',
  matchCollabUnavailable: 'No se pudo enviar la propuesta.',
} as const;

export const CONNECT_STATES = {
  errorDescription: 'No pudimos cargar tus conexiones. Revisa tu conexión.',
  emptyTitle: 'Aún no tienes conexiones',
  emptyDescription:
    'En Inicio, desliza a la derecha en perfiles que te interesen. Si hay match, podéis hablar y colaborar.',
  messagesHint: 'Toca un match para enviar el primer mensaje',
  messagesLoading: 'Cargando mensajes…',
} as const;

export const NOTIFICATIONS_STATES = {
  errorDescription: 'No pudimos cargar tus notificaciones. Revisa tu conexión.',
  emptyTitle: 'Sin novedades',
  emptyDescription: 'Aquí verás matches, colaboraciones, comentarios y seguidores.',
} as const;

export const FEED_STATES = {
  errorDescription: 'No pudimos cargar el feed. Revisa tu conexión.',
  emptyTitle: 'Tu feed está vacío',
  emptyDescription:
    'Publica tu obra o explora creativos afines en Inicio. Cuanto más clara sea tu intención, más útil será este espacio.',
  emptyFilteredTitle: 'Sin resultados',
  emptyFilteredDescription: 'Prueba otro término o cambia el filtro.',
  clearFiltersLabel: 'Limpiar filtros',
} as const;
