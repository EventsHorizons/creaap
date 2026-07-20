import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import type { AccountTypeId } from '@features/authentication/presentation/components/register/registerConstants';

const KEY = 'creaap_register_draft';

export interface RegisterDraft {
  step: number;
  accountType: AccountTypeId | null;
  displayName: string;
  username: string;
  email: string;
  primaryDiscipline: string;
  location: string;
  bio: string;
  avatarUri: string | null;
  disciplines: string[];
  styles: string[];
  goals: string[];
  formats: string[];
}

export const EMPTY_REGISTER_DRAFT: RegisterDraft = {
  step: 0,
  accountType: null,
  displayName: '',
  username: '',
  email: '',
  primaryDiscipline: '',
  location: '',
  bio: '',
  avatarUri: null,
  disciplines: [],
  styles: [],
  goals: ['discover'],
  formats: ['video', 'imagen'],
};

async function readRaw(): Promise<string | null> {
  if (Platform.OS === 'web') {
    return localStorage.getItem(KEY);
  }
  return SecureStore.getItemAsync(KEY);
}

async function writeRaw(value: string): Promise<void> {
  if (Platform.OS === 'web') {
    localStorage.setItem(KEY, value);
    return;
  }
  await SecureStore.setItemAsync(KEY, value);
}

export async function loadRegisterDraft(): Promise<RegisterDraft> {
  try {
    const raw = await readRaw();
    if (!raw) return { ...EMPTY_REGISTER_DRAFT };
    return { ...EMPTY_REGISTER_DRAFT, ...JSON.parse(raw) };
  } catch {
    return { ...EMPTY_REGISTER_DRAFT };
  }
}

export async function saveRegisterDraft(draft: RegisterDraft): Promise<void> {
  await writeRaw(JSON.stringify(draft));
}

export async function clearRegisterDraft(): Promise<void> {
  if (Platform.OS === 'web') {
    localStorage.removeItem(KEY);
    return;
  }
  await SecureStore.deleteItemAsync(KEY);
}
