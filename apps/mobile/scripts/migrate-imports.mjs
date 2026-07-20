/**
 * One-time codemod: legacy @/ paths → canonical @core/@features/@design-system/@shared
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

const REPLACEMENTS = [
  ['@/components/ui/icon-system', '@design-system/components/icon-system'],
  ['@/components/ui/', '@design-system/components/'],
  ['@/components/icons/', '@design-system/icons/'],
  ['@/components/icons', '@design-system/icons'],
  ['@/components/navigation/', '@design-system/navigation/'],
  ['@/components/experience/ExperienceProvider', '@core/providers/ExperienceProvider'],
  ['@/components/tabs/TabDataProvider', '@core/providers/TabDataProvider'],
  ['@/services/supabaseSession', '@core/api/supabaseSession'],
  ['@/services/recentSearches', '@core/api/recentSearches'],
  ['@/services/upload', '@core/api/upload'],
  ['@/services/socket', '@core/api/socket'],
  ['@/services/api', '@core/api/api'],
  ['@/config/', '@core/config/'],
  ['@/theme/ThemeContext', '@design-system/theme/ThemeContext'],
  ['@/theme/palettes', '@design-system/theme/palettes'],
  ['@/theme/pointer-events', '@design-system/theme/pointer-events'],
  ['@/theme/tab-bar', '@design-system/theme/tab-bar'],
  ['@/theme/layout', '@design-system/theme/layout'],
  ['@/theme/tokens', '@design-system/theme/tokens'],
  ['@/theme/buttons', '@design-system/theme/buttons'],
  ['@/theme/motion-system', '@design-system/theme/motion-system'],
  ['@/theme/design-tokens', '@design-system/theme/design-tokens'],
  ["from '@/theme'", "from '@design-system/theme'"],
  ['@/utils/', '@shared/utils/'],
  ['@/stores/authStore', '@features/authentication/infrastructure/state/authStore'],
  ['@/stores/registerDraftStore', '@features/authentication/infrastructure/state/registerDraftStore'],
  ['@/stores/registerDraftStorage', '@features/authentication/infrastructure/state/registerDraftStorage'],
  ['@/stores/createDraftStore', '@features/create/infrastructure/state/createDraftStore'],
  ['@/stores/settingsPreferencesStore', '@features/settings/infrastructure/state/settingsPreferencesStore'],
  ['@/stores/settingsPreferencesStorage', '@features/settings/infrastructure/state/settingsPreferencesStorage'],
  ['@/stores/themeStore', '@design-system/theme/themeStore'],
  ['@/stores/interactionFeedbackStore', '@shared/feedback/interactionFeedbackStore'],
  ['@/stores/discoverSessionStore', '@features/discover/infrastructure/state/discover-session.store'],
  ['@/hooks/useSupabaseRealtime', '@core/providers/useSupabaseRealtime'],
  ['@/hooks/useFeed', '@features/feed/infrastructure/queries/useFeed'],
  ['@/hooks/feedCache', '@features/feed/infrastructure/queries/feedCache'],
  ['@/hooks/useConnect', '@features/connect/infrastructure/queries/useConnect'],
  ['@/hooks/useChatActions', '@features/connect/infrastructure/queries/useChatActions'],
  ['@/hooks/useCollaborations', '@features/connect/infrastructure/queries/useCollaborations'],
  ['@/hooks/useCreativeIdentity', '@features/creative-dna/infrastructure/queries/useCreativeIdentity'],
  ['@/hooks/useNotifications', '@features/notifications/infrastructure/queries/useNotifications'],
  ['@/hooks/usePortfolio', '@features/profile/infrastructure/queries/usePortfolio'],
  ['@/hooks/useSocial', '@features/profile/infrastructure/queries/useSocial'],
  ['@/hooks/useSearch', '@features/search/infrastructure/queries/useSearch'],
  ['@/hooks/useRecentSearches', '@features/search/infrastructure/queries/useRecentSearches'],
  ['@/hooks/useRetention', '@features/retention/infrastructure/queries/useRetention'],
  ['@/hooks/useTrust', '@features/trust/infrastructure/queries/useTrust'],
  ['@/hooks/useCollections', '@features/library/infrastructure/queries/useCollections'],
  ['@/hooks/useSupabaseAuth', '@features/authentication/infrastructure/queries/useSupabaseAuth'],
  ['@/hooks/useAuthDeepLink', '@features/authentication/infrastructure/queries/useAuthDeepLink'],
  ['@/hooks/useMediaPicker', '@features/create/infrastructure/hooks/useMediaPicker'],
  ['@/hooks/useSceluFeatures', '@core/config/useSceluFeatures'],
  ['@/hooks/useGrowthEvents', '@core/config/useGrowthEvents'],
  ['@/hooks/useDebouncedValue', '@shared/hooks/useDebouncedValue'],
  ['@/hooks/useEnteringAnimation', '@shared/hooks/useEnteringAnimation'],
  ['@/hooks/useTabFocused', '@shared/hooks/useTabFocused'],
  ['@/hooks/useSafeTabBarHeight', '@shared/hooks/useSafeTabBarHeight'],
  ['@/hooks/useWebCardGesture', '@shared/hooks/useWebCardGesture'],
  ['@/hooks/useWebStackA11yFix', '@shared/hooks/useWebStackA11yFix'],
  ['@/hooks/useOptimisticToggle', '@shared/hooks/useOptimisticToggle'],
  ['@/hooks/useExperience', '@shared/hooks/useExperience'],
  ['@/hooks/useDiscover', '@features/discover/infrastructure/queries/use-discover'],
  ['@/interactions/useInteractions', '@features/social/infrastructure/queries/use-interactions'],
  ['@/interactions/interactionRules', '@features/social/domain/interaction-rules'],
  ['@/navigation/safeGoBack', '@core/navigation/safe-go-back'],
  ['@/components/register', '@features/authentication/presentation/components/register'],
  ['@/components/register/', '@features/authentication/presentation/components/register/'],
  ['@/components/interactions/', '@features/social/presentation/components/interactions/'],
  ['@/components/onboarding/', '@features/creative-dna/presentation/components/'],
  ['@/components/auth/', '@features/authentication/presentation/components/'],
  ['@/components/discover/', '@features/discover/presentation/components/'],
  ['@/components/feed/', '@features/feed/presentation/components/'],
  ['@/components/profile/', '@features/profile/presentation/components/'],
  ['@/components/search/', '@features/search/presentation/components/'],
  ['@/components/create/', '@features/create/presentation/components/'],
  ['@/components/settings/', '@features/settings/presentation/components/'],
  ['@/components/premium/', '@features/premium/presentation/components/'],
  ['@/components/trust/', '@features/trust/presentation/components/'],
  ['@/components/retention/', '@features/retention/presentation/components/'],
  ['@/components/notifications/', '@features/notifications/presentation/components/'],
  ['@/components/ads/', '@features/ads/presentation/components/'],
  ['@/components/social/', '@features/social/presentation/components/'],
];

function walk(dir, files = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (name === 'node_modules' || name === 'scripts') continue;
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, files);
    else if (/\.(tsx?|jsx?)$/.test(name)) files.push(p);
  }
  return files;
}

let changed = 0;
for (const file of walk(root)) {
  if (file.includes(`${path.sep}scripts${path.sep}migrate-imports`)) continue;
  let src = fs.readFileSync(file, 'utf8');
  const orig = src;
  for (const [from, to] of REPLACEMENTS) {
    src = src.split(from).join(to);
  }
  if (src !== orig) {
    fs.writeFileSync(file, src, 'utf8');
    changed++;
  }
}
console.log(`Updated ${changed} files`);
