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
  activeLabel?: string;
  verb: string;
  description: string;
  /** Whether this action feeds the recommendation engine */
  tracksTaste: boolean;
  haptic: Haptics.ImpactFeedbackStyle;
  activeFeedback?: 'coral' | 'amethyst' | 'wave';
}

/**
 * Interaction semantics ΓÇö each action has ONE meaning:
 *
 * | Acci├│n          | Significado                                      | ├ümbito   |
 * |-----------------|--------------------------------------------------|----------|
 * | Swipe derecha   | Me interesa ΓÇö afinidad con el creativo (puede match) | Perfil |
 * | Swipe izquierda | Pasar ΓÇö no te interesa ahora                         | Perfil |
 * | Seguir          | Seguir ΓÇö ver sus publicaciones en tu feed            | Perfil |
 * | Guardar         | Guardar ΓÇö referencia privada                         | Post/Perfil |
 * | Me gusta (Γ¥ñ∩╕Å)   | Me gusta ΓÇö aprecio esta obra/publicaci├│n             | Post   |
 * | Comentar        | Comentar ΓÇö conversaci├│n sobre la pieza             | Post     |
 * | Compartir       | Compartir ΓÇö enviar fuera de Creaap                 | Cualquiera |
 * | Colaborar       | Colaborar ΓÇö proponer un proyecto conjunto          | Perfil   |
 */
export const INTERACTION_RULES: Record<InteractionId, InteractionRule> = {
  swipe_right: {
    id: 'swipe_right',
    label: 'Me interesa',
    verb: 'Me interesa',
    description: 'Te interesa este creativo. Si tambi├⌐n le interesas, hac├⌐is match.',
    tracksTaste: true,
    haptic: Haptics.ImpactFeedbackStyle.Medium,
    activeFeedback: 'coral',
  },
  swipe_left: {
    id: 'swipe_left',
    label: 'Pasar',
    verb: 'Pasar',
    description: 'No te interesa ahora. Ver├ís otros perfiles.',
    tracksTaste: true,
    haptic: Haptics.ImpactFeedbackStyle.Light,
    activeFeedback: 'amethyst',
  },
  follow: {
    id: 'follow',
    label: 'Seguir',
    activeLabel: 'Siguiendo',
    verb: 'Seguir',
    description: 'Sigue a este creativo para ver su obra en tu feed.',
    tracksTaste: true,
    haptic: Haptics.ImpactFeedbackStyle.Light,
    activeFeedback: 'wave',
  },
  save: {
    id: 'save',
    label: 'Guardar',
    activeLabel: 'Guardado',
    verb: 'Guardar',
    description: 'Guarda en tu colecci├│n para revisarlo despu├⌐s.',
    tracksTaste: true,
    haptic: Haptics.ImpactFeedbackStyle.Light,
    activeFeedback: 'coral',
  },
  like: {
    id: 'like',
    label: 'Me gusta',
    activeLabel: 'Te gusta',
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
    description: 'Deja un comentario sobre esta publicaci├│n.',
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
    description: 'Env├¡a una solicitud de colaboraci├│n (Ajustes ΓåÆ Colaboraciones).',
    tracksTaste: true,
    haptic: Haptics.ImpactFeedbackStyle.Medium,
    activeFeedback: 'wave',
  },
  message: {
    id: 'message',
    label: 'Mensaje',
    verb: 'Mensaje',
    description: 'Abre una conversaci├│n directa.',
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
