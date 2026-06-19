# Creaap — APK Android de pruebas

Guía para generar e instalar un **APK release interno** en un dispositivo Android físico.

---

## Stack

| Componente | Tecnología |
|------------|------------|
| Mobile | **Expo SDK 52** + **expo-router** + React Native 0.76.9 |
| Build | **EAS Build** (nube Expo) — perfil `preview` → APK |
| Auth | Supabase Auth + API NestJS (`/api/v1`) |
| Monorepo | pnpm workspaces (`@creaap/mobile`, `@creaap/supabase`, `@creaap/types`) |

---

## Requisitos previos

1. **Cuenta Expo** (gratis): https://expo.dev/signup  
2. **Login EAS** en tu PC:
   ```powershell
   npx eas-cli login
   ```
3. **API corriendo** en tu PC durante las pruebas:
   ```powershell
   pnpm dev:api
   ```
4. **Misma WiFi** — PC y teléfono en la misma red (el APK apunta a `http://TU_IP:3001/api/v1`).

> **Nota:** No hay Java/Android SDK instalado localmente. El APK se genera en la **nube de Expo** (~10–20 min).

---

## Generar el APK (1 comando)

Desde la raíz del monorepo:

```powershell
pnpm build:android:preview
```

El script:
- Genera iconos válidos (1024×1024)
- Detecta tu IP LAN
- Embebe `EXPO_PUBLIC_API_URL` en el build
- Lanza `eas build --platform android --profile preview`

Al terminar, Expo muestra un **enlace de descarga del APK**.

También puedes listar builds:

```powershell
cd apps/mobile
npx eas-cli build:list --platform android --limit 1
```

---

## Primera vez en EAS

Si es la primera build del proyecto:

```powershell
cd apps/mobile
npx eas-cli build:configure
npx eas-cli build --platform android --profile preview
```

EAS creará el proyecto en expo.dev y gestionará el **keystore** de Android automáticamente.

---

## Instalar en Android

1. Descarga el `.apk` desde el enlace de Expo (o escanea el QR del dashboard).
2. En el teléfono: **Ajustes → Seguridad → Instalar apps desconocidas** (permite el navegador o gestor de archivos).
3. Abre el APK descargado e instala **Creaap**.
4. Asegúrate de que la **API está activa** en el PC (`pnpm dev:api`).
5. Abre la app → Welcome → Login.

**Cuenta demo:** `demo@creaap.app` / `demo12345`

---

## Flujos que puedes probar

| Flujo | Pantalla |
|-------|----------|
| Welcome / registro / login | `(auth)/*` |
| Onboarding | `(onboarding)` |
| Discover (swipe) | `(tabs)/discover` |
| Feed | `(tabs)/feed` |
| Perfil | `(tabs)/profile` |
| Búsqueda | `search` |
| Connect / chat | `(tabs)/connect`, `chat/[id]` |
| Crear post | `create` |
| Ajustes | `settings` |
| Biblioteca | `library` |

---

## Configuración clave

| Archivo | Propósito |
|---------|-----------|
| `apps/mobile/eas.json` | Perfil `preview` → `buildType: apk` |
| `apps/mobile/app.config.js` | Permisos Android, cleartext HTTP, plugins |
| `apps/mobile/.env.preview.example` | Plantilla de variables embebidas |
| `scripts/build-android-preview.ps1` | Script de build con IP LAN |
| `apps/api/src/cors.config.ts` | CORS para orígenes LAN en dev |

---

## Limitaciones de esta build

- **API en LAN** — el APK no funciona fuera de tu WiFi unless redeploys API to HTTPS.
- **HTTP cleartext** — solo para demo interna, no para Play Store.
- **Iconos** — placeholder con “C”; sustituir antes de producción.
- **Sin OTA** — cambios requieren nueva build (o configurar EAS Update).
- **OneDrive** — si `pnpm install` falla, pausa sincronización en la carpeta del proyecto.

---

## Alternativas

| Método | Cuándo usarlo |
|--------|----------------|
| `pnpm demo:phone` | Probar en navegador móvil sin instalar APK |
| `pnpm demo:mobile` | Expo Go (requiere app Expo Go) |
| Build local | Requiere Android Studio + JDK (no configurado en este PC) |

---

## Próximos pasos hacia producción

1. Desplegar API en **HTTPS** (Railway, Fly.io, etc.).
2. Actualizar `EXPO_PUBLIC_API_URL` en EAS Secrets.
3. Build perfil `production` (AAB para Play Store).
4. Iconos y splash finales de marca.
5. Quitar `usesCleartextTraffic` en release.
6. Configurar EAS Submit para Play Console.
