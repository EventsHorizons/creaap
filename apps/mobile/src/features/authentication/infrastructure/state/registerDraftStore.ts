import { create } from 'zustand';
import type { AccountTypeId } from '@features/authentication/presentation/components/register/registerConstants';
import {
  EMPTY_REGISTER_DRAFT,
  loadRegisterDraft,
  saveRegisterDraft,
  clearRegisterDraft,
  type RegisterDraft,
} from './registerDraftStorage';

interface RegisterDraftState extends RegisterDraft {
  hydrated: boolean;
  hydrate: () => Promise<void>;
  patch: (data: Partial<RegisterDraft>) => void;
  setStep: (step: number) => void;
  reset: () => Promise<void>;
}

export const useRegisterDraftStore = create<RegisterDraftState>((set, get) => ({
  ...EMPTY_REGISTER_DRAFT,
  hydrated: false,

  hydrate: async () => {
    const draft = await loadRegisterDraft();
    set({ ...draft, hydrated: true });
  },

  patch: (data) => {
    const next = { ...get(), ...data };
    set(data);
    void saveRegisterDraft({
      step: next.step,
      accountType: next.accountType,
      displayName: next.displayName,
      username: next.username,
      email: next.email,
      primaryDiscipline: next.primaryDiscipline,
      location: next.location,
      bio: next.bio,
      avatarUri: next.avatarUri,
      disciplines: next.disciplines,
      styles: next.styles,
      goals: next.goals,
      formats: next.formats,
    });
  },

  setStep: (step) => {
    get().patch({ step });
  },

  reset: async () => {
    await clearRegisterDraft();
    set({ ...EMPTY_REGISTER_DRAFT, hydrated: true });
  },
}));

export type { RegisterDraft } from './registerDraftStorage';
