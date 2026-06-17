import * as Haptics from 'expo-haptics';

/** Canonical interaction identifiers used across the app. */
export type InteractionId =
  | 'swipe_right'
  | 'swipe_left'
  | 'follow'
  | 'save'
  | 'like'
  | 'comment'
  | 'share'
  | 'collaborate'
  | 'message';

export interface InteractionRule {
  id: InteractionId;
  label: string;
  verb: string;
  description: string;
  /** Whether this action feeds the recommendation engine */
  tracksTaste: boolean;
  haptic: Haptics.ImpactFeedbackStyle;
  activeFeedback?: 'coral' | 'amethyst' | 'wave';
}

/**
 * Interaction semantics — each action has ONE meaning:
 *
 * | Acción          | Significado                                      | Ámbito   |
 * |-----------------|--------------------------------------------------|----------|
 * | Swipe derecha   | Conectar — interés en la persona (puede hacer match) | Perfil   |
 * | Swipe izquierda | Inspirar — me gusta su estilo creativo           | Perfil   |
 * | Seguir          | Seguir — ver sus publicaciones en tu feed          | Perfil   |
 * | Guardar         | Guardar — referencia privada para después          | Post/Perfil |
 * | Me gusta        | Me gusta — aprecio este contenido                  | Post     |
 * | Comentar        | Comentar — conversación sobre la pieza             | Post     |
 * | Compartir       | Compartir — enviar fuera de Creaap                 | Cualquiera |
 * | Colaborar       | Colaborar — proponer un proyecto conjunto          | Perfil   |
 */
export const INTERACTION_RULES: Record<InteractionId, InteractionRule> = {
  swipe_right: {
    id: 'swipe_right',
    label: 'Conectar',
    verb: 'Conectar',
    description: 'Te interesa colaborar. Si la otra persona también, hacéis match.',
    tracksTaste: true,
    haptic: Haptics.ImpactFeedbackStyle.Medium,
    activeFeedback: 'coral',
  },
  swipe_left: {
    id: 'swipe_left',
    label: 'Inspirar',
    verb: 'Inspirar',
    description: 'Te inspira su estilo. Verás más obra parecida.',
    tracksTaste: true,
    haptic: Haptics.ImpactFeedbackStyle.Light,
    activeFeedback: 'amethyst',
  },
  follow: {
    id: 'follow',
    label: 'Seguir',
    verb: 'Seguir',
    description: 'Sigue a este creativo para ver su obra en tu feed.',
    tracksTaste: true,
    haptic: Haptics.ImpactFeedbackStyle.Light,
    activeFeedback: 'wave',
  },
  save: {
    id: 'save',
    label: 'Guardar',
    verb: 'Guardar',
    description: 'Guarda en tu colección para revisarlo después.',
    tracksTaste: true,
    haptic: Haptics.ImpactFeedbackStyle.Light,
    activeFeedback: 'coral',
  },
  like: {
    id: 'like',
    label: 'Me gusta',
    verb: 'Me gusta',
    description: 'Muestra que te gusta esta pieza.',
    tracksTaste: true,
    haptic: Haptics.ImpactFeedbackStyle.Light,
    activeFeedback: 'coral',
  },
  comment: {
    id: 'comment',
    label: 'Comentar',
    verb: 'Comentar',
    description: 'Deja un comentario sobre esta publicación.',
    tracksTaste: false,
    haptic: Haptics.ImpactFeedbackStyle.Light,
  },
  share: {
    id: 'share',
    label: 'Compartir',
    verb: 'Compartir',
    description: 'Comparte fuera de Creaap.',
    tracksTaste: false,
    haptic: Haptics.ImpactFeedbackStyle.Light,
  },
  collaborate: {
    id: 'collaborate',
    label: 'Proponer',
    verb: 'Proponer',
    description: 'Envía una solicitud de colaboración (Ajustes → Colaboraciones).',
    tracksTaste: true,
    haptic: Haptics.ImpactFeedbackStyle.Medium,
    activeFeedback: 'wave',
  },
  message: {
    id: 'message',
    label: 'Mensaje',
    verb: 'Mensaje',
    description: 'Abre una conversación directa.',
    tracksTaste: false,
    haptic: Haptics.ImpactFeedbackStyle.Light,
  },
};

export function getInteractionRule(id: InteractionId): InteractionRule {
  return INTERACTION_RULES[id];
}

export async function fireInteractionHaptic(id: InteractionId) {
  const rule = INTERACTION_RULES[id];
  await Haptics.impactAsync(rule.haptic).catch(() => undefined);
}

/** Maps CreativeActionButton action prop to interaction rules */
export const CREATIVE_ACTION_TO_INTERACTION: Partial<
  Record<'save' | 'like' | 'collaborate' | 'follow' | 'share' | 'message', InteractionId>
> = {
  save: 'save',
  like: 'like',
  collaborate: 'collaborate',
  follow: 'follow',
  share: 'share',
  message: 'message',
};
