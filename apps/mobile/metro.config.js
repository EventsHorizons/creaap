const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

config.projectRoot = projectRoot;

if (!config.watchFolders.includes(monorepoRoot)) {
  config.watchFolders.push(monorepoRoot);
}

config.resolver.nodeModulesPaths = [
  path.resolve(monorepoRoot, 'node_modules'),
  path.resolve(projectRoot, 'node_modules'),
];

const fs = require('fs');

function resolvePackage(name) {
  const rootPkg = path.resolve(monorepoRoot, 'node_modules', name);
  if (fs.existsSync(rootPkg)) return rootPkg;
  return path.resolve(projectRoot, 'node_modules', name);
}

// Pin single copies — avoids Expo Go native/JS mismatch from duplicate hoists.
config.resolver.extraNodeModules = {
  react: resolvePackage('react'),
  'react-native': resolvePackage('react-native'),
  'react-native-svg': resolvePackage('react-native-svg'),
};

const storybookNativeEnabled = process.env.EXPO_PUBLIC_STORYBOOK_NATIVE === 'true';

const blockList = config.resolver.blockList;
const extraBlocks = [
  /apps[\\/]api[\\/]dist[\\/].*/,
  /[\\/]\\.git[\\/].*/,
];
if (!storybookNativeEnabled) {
  extraBlocks.push(/[\\/]\.rnstorybook[\\/].*/);
  extraBlocks.push(/\.stories\.(tsx?|jsx?)$/);
}
config.resolver.blockList = Array.isArray(blockList)
  ? [...blockList, ...extraBlocks]
  : extraBlocks;

const otelShim = path.resolve(projectRoot, 'src/lib/supabase/otel-shim.js');
const defaultResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === '@opentelemetry/api') {
    return { filePath: otelShim, type: 'sourceFile' };
  }
  if (defaultResolveRequest) {
    return defaultResolveRequest(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

if (storybookNativeEnabled) {
  try {
    const { generate } = require('@storybook/react-native/scripts/generate');
    generate({ configPath: path.resolve(projectRoot, '.rnstorybook') });
    config.transformer.unstable_allowRequireContext = true;
    if (!config.resolver.sourceExts.includes('mjs')) {
      config.resolver.sourceExts.push('mjs');
    }
  } catch (error) {
    console.warn('[metro] Storybook generate skipped:', error?.message ?? error);
  }
}

module.exports = config;
