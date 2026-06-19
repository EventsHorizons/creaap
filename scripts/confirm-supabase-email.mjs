#!/usr/bin/env node
/**
 * Confirma el email de un usuario en Supabase Auth (sin enlace por correo).
 * Uso: node scripts/confirm-supabase-email.mjs demo@creaap.app
 *      pnpm db:confirm-supabase-email -- tu@email.com
 */
import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

function loadEnv() {
  const envPath = resolve(root, 'apps/api/.env');
  if (!existsSync(envPath)) {
    console.error('No se encontró apps/api/.env');
    process.exit(1);
  }
  const env = {};
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, '');
  }
  return env;
}

const email = process.argv[2]?.trim().toLowerCase();
if (!email) {
  console.error('\nUso: pnpm db:confirm-supabase-email -- email@ejemplo.com\n');
  process.exit(1);
}

const env = loadEnv();
const url = env.SUPABASE_URL;
const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error('Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en apps/api/.env');
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: list, error: listErr } = await admin.auth.admin.listUsers({ perPage: 1000 });
if (listErr) {
  console.error('Error listando usuarios:', listErr.message);
  process.exit(1);
}

const user = list.users.find((u) => u.email?.toLowerCase() === email);
if (!user) {
  console.error(`\nNo existe usuario Supabase con email: ${email}`);
  console.error('Regístrate en la app primero o usa: pnpm db:create-supabase-users\n');
  process.exit(1);
}

const { data, error } = await admin.auth.admin.updateUserById(user.id, {
  email_confirm: true,
});

if (error) {
  console.error('Error confirmando:', error.message);
  process.exit(1);
}

console.log('\n✓ Email confirmado en Supabase');
console.log(`  Email:  ${data.user.email}`);
console.log(`  authId: ${data.user.id}`);
console.log('\nYa puedes iniciar sesión en la app con tu contraseña.\n');
