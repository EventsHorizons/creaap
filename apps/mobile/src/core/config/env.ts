/** Parsea flags booleanos desde variables EXPO_PUBLIC_* */
export function readEnvFlag(key: string, fallback = false): boolean {
  const raw = process.env[key]?.trim().toLowerCase();
  if (raw === '1' || raw === 'true' || raw === 'yes') return true;
  if (raw === '0' || raw === 'false' || raw === 'no') return false;
  return fallback;
}
