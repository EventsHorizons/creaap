#!/usr/bin/env node
/**
 * Activa (confirma email) todos los usuarios Supabase existentes.
 * Uso: pnpm db:confirm-all-emails
 */
import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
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

const admin = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

let page = 1;
let confirmed = 0;
let total = 0;

while (page <= 50) {
  const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
  if (error) {
    console.error(error.message);
    process.exit(1);
  }
  for (const user of data.users) {
    total += 1;
    if (!user.email_confirmed_at) {
      await admin.auth.admin.updateUserById(user.id, { email_confirm: true });
      confirmed += 1;
      console.log(`✓ ${user.email}`);
    }
  }
  if (data.users.length < 200) break;
  page += 1;
}

console.log(`\nListo: ${confirmed} activados de ${total} usuarios.\n`);
