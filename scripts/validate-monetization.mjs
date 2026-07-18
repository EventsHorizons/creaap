#!/usr/bin/env node
/**
 * validate:monetization — Entrega 12 gate
 * Ethical premium / ads / billing skeleton must stay coherent.
 */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

function fail(m) {
  console.error(`✗ ${m}`);
  process.exitCode = 1;
}
function ok(m) {
  console.log(`✓ ${m}`);
}

const requiredFiles = [
  'docs/architecture/A7_monetization_contract.md',
  'docs/architecture/ENTREGA_12.md',
  'apps/api/src/modules/monetization/monetization.module.ts',
  'apps/api/src/modules/entitlements/entitlements.module.ts',
  'apps/api/src/modules/billing/billing.module.ts',
  'apps/api/src/modules/ads/ads.module.ts',
  'apps/api/src/modules/ads/ads.constants.ts',
  'apps/api/src/modules/premium-analytics/premium-analytics.module.ts',
  'apps/mobile/app/premium/index.tsx',
  'apps/mobile/app/premium/pricing.tsx',
  'apps/mobile/src/components/ads/SponsoredFeedCard.tsx',
  'apps/mobile/src/components/premium/PremiumPaywallSheet.tsx',
  'supabase/migrations/20260715210000_subscriptions_entitlements.sql',
];

for (const f of requiredFiles) {
  if (existsSync(resolve(ROOT, f))) ok(`exists ${f}`);
  else fail(`missing ${f}`);
}

const a7 = readFileSync(resolve(ROOT, 'docs/architecture/A7_monetization_contract.md'), 'utf8');
for (const needle of [
  'Free',
  'Pro',
  'Studio',
  'Business',
  'pay-to-win',
  'Patrocinado',
  'NSM',
  'analytics.studio',
]) {
  if (a7.includes(needle)) ok(`A7 monetization mentions ${needle}`);
  else fail(`A7 monetization missing ${needle}`);
}

const adsConst = readFileSync(
  resolve(ROOT, 'apps/api/src/modules/ads/ads.constants.ts'),
  'utf8',
);
if (adsConst.includes("SPONSORED_LABEL = 'Patrocinado'")) ok('SPONSORED_LABEL = Patrocinado');
else fail('SPONSORED_LABEL must be Patrocinado');

const mobileAds = readFileSync(
  resolve(ROOT, 'apps/mobile/src/components/ads/sponsored.constants.ts'),
  'utf8',
);
if (mobileAds.includes("SPONSORED_LABEL = 'Patrocinado'")) ok('mobile SPONSORED_LABEL');
else fail('mobile SPONSORED_LABEL mismatch');

const features = readFileSync(resolve(ROOT, 'apps/mobile/src/config/features.ts'), 'utf8');
if (
  features.includes('feedNativeSponsored: false') &&
  features.includes('premiumAnalytics: false')
) {
  ok('ads/premium flags default false (mobile)');
} else fail('mobile feature flags must default off for ads/premium');

const apiFeatures = readFileSync(resolve(ROOT, 'apps/api/src/config/scelu.config.ts'), 'utf8');
if (
  apiFeatures.includes('feedNativeSponsored: false') &&
  apiFeatures.includes('premiumAnalytics: false')
) {
  ok('ads/premium flags default false (api)');
} else fail('api feature flags must default off for ads/premium');

const paywall = readFileSync(
  resolve(ROOT, 'apps/mobile/src/components/premium/PremiumPaywallSheet.tsx'),
  'utf8',
);
if (paywall.includes('nunca blocks') || paywall.includes('never blocks') || paywall.includes('no se bloquean')) {
  ok('soft paywall documents NSM non-blocking');
} else fail('paywall must document that NSM loops are not blocked');

const schema = readFileSync(resolve(ROOT, 'apps/api/prisma/schema.prisma'), 'utf8');
if (schema.includes('model Subscription') && schema.includes('model EntitlementOverride')) {
  ok('Prisma Subscription + EntitlementOverride');
} else fail('Prisma monetization models missing');

// Anti pay-to-win: ASI must stay default off
if (features.includes('discoverAsiBadge: false')) ok('ASI badge stays default off');
else fail('discoverAsiBadge must remain default false');

if (process.exitCode) {
  console.error('\nvalidate:monetization FAILED');
  process.exit(1);
}
console.log('\nvalidate:monetization OK');
