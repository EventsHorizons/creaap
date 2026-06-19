/** @type {import('expo/config').ExpoConfig} */
const base = require('./app.json').expo;

module.exports = {
  ...base,
  name: 'Creaap',
  slug: 'creaap',
  version: '0.1.0',
  orientation: 'portrait',
  scheme: 'creaap',
  userInterfaceStyle: 'light',
  // Expo Go: desactivar New Architecture en demo (evita pantallas negras / fallos al cargar)
  newArchEnabled: false,
  icon: './assets/icon.png',
  splash: {
    image: './assets/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#FAFAFA',
  },
  ios: {
    ...base.ios,
    supportsTablet: true,
    bundleIdentifier: 'app.creaap.mobile',
    infoPlist: {
      NSCameraUsageDescription: 'Creaap usa la cámara para subir fotos y videos a tu perfil.',
      NSPhotoLibraryUsageDescription: 'Creaap accede a tu galería para seleccionar imágenes y videos.',
      NSMicrophoneUsageDescription: 'Creaap usa el micrófono al grabar video.',
      NSAppTransportSecurity: {
        NSAllowsArbitraryLoads: true,
      },
    },
  },
  android: {
    ...base.android,
    package: 'app.creaap.mobile',
    versionCode: 3,
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#FAFAFA',
    },
    intentFilters: [
      {
        action: 'VIEW',
        autoVerify: false,
        data: [
          { scheme: 'creaap', host: 'auth', pathPrefix: '/callback' },
          { scheme: 'creaap', host: 'auth', pathPrefix: '/reset-password' },
        ],
        category: ['BROWSABLE', 'DEFAULT'],
      },
    ],
    permissions: [
      'INTERNET',
      'ACCESS_NETWORK_STATE',
      'CAMERA',
      'READ_MEDIA_IMAGES',
      'READ_MEDIA_VIDEO',
      'READ_EXTERNAL_STORAGE',
    ],
  },
  web: {
    ...base.web,
    bundler: 'metro',
    favicon: './assets/favicon.png',
    name: 'Creaap',
    shortName: 'Creaap',
    display: 'standalone',
    orientation: 'portrait',
    themeColor: '#FAFAFA',
    backgroundColor: '#FAFAFA',
    startUrl: '/',
  },
  plugins: [
    'expo-router',
    'expo-secure-store',
    [
      'expo-build-properties',
      {
        android: {
          usesCleartextTraffic: true,
          compileSdkVersion: 35,
          targetSdkVersion: 35,
          minSdkVersion: 24,
        },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    ...base.extra,
    demoMode: process.env.CREAAP_DEMO === '1',
    eas: {
      projectId: 'b32e6568-31cc-4186-bdfd-9d5d7f49a4aa',
    },
  },
};
