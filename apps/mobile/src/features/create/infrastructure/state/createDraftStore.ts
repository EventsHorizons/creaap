import { create } from 'zustand';
import type { CreateContentKind } from '@features/create/presentation/components/createContentTypes';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const KEY = 'creaap_create_draft';

export type CreateDraft = {
  kind: CreateContentKind | null;
  step: number;
  title: string;
  body: string;
  tags: string[];
  localUri: string | null;
  mediaKind: 'IMAGE' | 'VIDEO' | 'AUDIO' | null;
  visibility: 'PUBLIC' | 'PRIVATE' | 'UNLISTED';
  savedAt: number | null;
};

const EMPTY: CreateDraft = {
  kind: null,
  step: 0,
  title: '',
  body: '',
  tags: [],
  localUri: null,
  mediaKind: null,
  visibility: 'PUBLIC',
  savedAt: null,
};

type CreateDraftState = CreateDraft & {
  hydrated: boolean;
  hydrate: () => Promise<void>;
  patch: (partial: Partial<CreateDraft>) => void;
  saveDraft: () => Promise<void>;
  clearDraft: () => Promise<void>;
};

async function readRaw() {
  if (Platform.OS === 'web') return localStorage.getItem(KEY);
  return SecureStore.getItemAsync(KEY);
}

async function writeRaw(value: string) {
  if (Platform.OS === 'web') {
    localStorage.setItem(KEY, value);
    return;
  }
  await SecureStore.setItemAsync(KEY, value);
}

async function removeRaw() {
  if (Platform.OS === 'web') {
    localStorage.removeItem(KEY);
    return;
  }
  await SecureStore.deleteItemAsync(KEY);
}

export const useCreateDraftStore = create<CreateDraftState>((set, get) => ({
  ...EMPTY,
  hydrated: false,

  hydrate: async () => {
    try {
      const raw = await readRaw();
      if (raw) {
        const parsed = JSON.parse(raw) as CreateDraft;
        set({ ...EMPTY, ...parsed, hydrated: true });
        return;
      }
    } catch {
      // ignore corrupt draft
    }
    set({ hydrated: true });
  },

  patch: (partial) => set(partial),

  saveDraft: async () => {
    const state = get();
    const draft: CreateDraft = {
      kind: state.kind,
      step: state.step,
      title: state.title,
      body: state.body,
      tags: state.tags,
      localUri: state.localUri,
      mediaKind: state.mediaKind,
      visibility: state.visibility,
      savedAt: Date.now(),
    };
    await writeRaw(JSON.stringify(draft));
    set({ savedAt: draft.savedAt });
  },

  clearDraft: async () => {
    await removeRaw();
    set({ ...EMPTY, hydrated: true });
  },
}));
