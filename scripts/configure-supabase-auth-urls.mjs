#!/usr/bin/env node
/**
 * Configura Site URL y Redirect URLs en Supabase Cloud para que los correos funcionen.
 *
 * Requiere token personal: https://supabase.com/dashboard/account/tokens
 *   $env:SUPABASE_ACCESS_TOKEN = "sbp_..."
 *
 * Uso:
 *   node scripts/configure-supabase-auth-urls.mjs
 *   node scripts/configure-supabase-auth-urls.mjs --web http://192.168.0.5:8088
 */
import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const PROJECT_REF = 'iaoayvwohiwuajffsrfn';

function loadEnv() {
  const envPath = resolve(root, 'apps/api/.env');
  if (!existsSync(envPath)) return {};
  const env = {};
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, '');
  }
  return env;
}

const webArg = process.argv.find((a) => a.startsWith('--web='))?.split('=')[1]
  ?? (process.argv.includes('--web') ? process.argv[process.argv.indexOf('--web') + 1] : null);

const env = loadEnv();
const token = process.env.SUPABASE_ACCESS_TOKEN?.trim();
const webOrigin = webArg ?? env.AUTH_REDIRECT_URL?.replace(/\/auth\/callback$/, '') ?? 'http://192.168.0.5:8088';

const redirectUrls = [
  `${webOrigin}/auth/callback`,
  `${webOrigin}/auth/reset-password`,
  `${webOrigin}/**`,
  'creaap://auth/callback',
  'creaap://auth/reset-password',
  'creaap://**',
  'http://localhost:8081/**',
  'http://localhost:8088/**',
  'http://localhost:19006/**',
  'exp://**',
];

const payload = {
  site_url: `${webOrigin}/auth/callback`,
  uri_allow_list: redirectUrls.join(','),
  mailer_autoconfirm: false,
};

console.log('\n=== Supabase Auth URL config ===\n');
console.log('Site URL:', payload.site_url);
console.log('Redirect URLs:\n', redirectUrls.map((u) => `  • ${u}`).join('\n'));

if (!token) {
  console.log('\n⚠ SUPABASE_ACCESS_TOKEN no configurado.');
  console.log('Copia esto manualmente en Supabase Dashboard → Authentication → URL Configuration:\n');
  console.log(`  Site URL: ${payload.site_url}`);
  console.log('  Redirect URLs (una por línea):');
  for (const u of redirectUrls) console.log(`    ${u}`);
  console.log('\n  Authentication → Email → Confirm email: ON\n');
  process.exit(0);
}

const res = await fetch(`https://api.supabase.com/v1/projects/${PROJECT_REF}/config/auth`, {
  method: 'PATCH',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(payload),
});

const body = await res.text();
if (!res.ok) {
  console.error('\n✗ Error actualizando config:', res.status, body);
  process.exit(1);
}

console.log('\n✓ Supabase Auth URLs actualizadas en cloud.');
console.log('  Confirm email debe estar ON en Dashboard → Authentication → Email\n');
