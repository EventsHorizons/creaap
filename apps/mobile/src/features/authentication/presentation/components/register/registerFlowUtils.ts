import {
  ACCOUNT_TYPES,
  CONTENT_FORMATS,
  USAGE_PREFERENCES,
  type AccountTypeId,
} from './registerConstants';

export function toggleItem(list: string[], item: string, max?: number): string[] {
  if (list.includes(item)) return list.filter((i) => i !== item);
  if (max && list.length >= max) return list;
  return [...list, item];
}

export function buildContentPreview(
  accountType: AccountTypeId | null,
  goalIds: string[],
  formatIds: string[],
): string {
  const typePreview = ACCOUNT_TYPES.find((t) => t.id === accountType)?.preview;
  const goalLabels = goalIds
    .map((id) => USAGE_PREFERENCES.find((g) => g.id === id)?.label)
    .filter(Boolean)
    .slice(0, 2);
  const formatLabels = formatIds
    .map((id) => CONTENT_FORMATS.find((f) => f.id === id)?.label)
    .filter(Boolean)
    .slice(0, 3);

  const parts = [
    typePreview,
    goalLabels.length ? `Enfocado en ${goalLabels.join(' y ').toLowerCase()}` : null,
    formatLabels.length ? `Contenido en ${formatLabels.join(', ').toLowerCase()}` : null,
  ].filter(Boolean);

  return parts.length ? `${parts.join('. ')}.` : 'Personalizado según tus respuestas.';
}

export interface RegisterDraftFields {
  accountType: AccountTypeId | null;
  email: string;
  displayName: string;
  username: string;
  primaryDiscipline: string;
  disciplines: string[];
  goals: string[];
  formats: string[];
}

export function getRegisterValidationHint(
  step: number,
  draft: RegisterDraftFields,
  password: string,
): string | null {
  switch (step) {
    case 0:
      return draft.accountType ? null : 'Elige un tipo de perfil para continuar';
    case 1:
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) return 'Introduce un email válido';
      if (password.length < 8) return 'La contraseña necesita al menos 8 caracteres';
      return null;
    case 2:
      if (draft.displayName.trim().length < 2) return 'Tu nombre debe tener al menos 2 caracteres';
      if (!/^[a-z0-9_]{3,30}$/.test(draft.username.trim().toLowerCase())) {
        return 'Usuario: 3–30 caracteres, solo letras minúsculas, números y _';
      }
      if (!draft.primaryDiscipline) return 'Elige tu disciplina principal';
      return null;
    case 3:
      return draft.disciplines.length === 0 ? 'Selecciona al menos una disciplina' : null;
    case 4:
      if (draft.goals.length === 0) return 'Marca al menos un objetivo';
      if (draft.formats.length === 0) return 'Elige al menos un formato';
      return null;
    default:
      return null;
  }
}
