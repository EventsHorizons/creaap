# Creaap — Demo móvil exportable

**Stack:** Expo 52 · React Native 0.76 · expo-router  
**Generado:** build web en `apps/mobile/dist/` (PWA instalable)

---

## Opciones de demo en teléfono

| Método | Plataforma | Instalación | Mejor para |
|--------|------------|-------------|------------|
| **A. Expo Go** | Android + iOS | App Expo Go + QR | Prueba rápida nativa |
| **B. Web PWA** | Cualquier móvil | Navegador → “Añadir a inicio” | Sin instalar stores |
| **C. APK (EAS)** | Android | APK descargable | Demo offline del bundle |

---

## Requisitos comunes

1. **PC y teléfono en la misma WiFi** (opciones A y B)
2. **API corriendo** en tu PC (`pnpm dev:api`) — escucha en `0.0.0.0:3001`
3. **Supabase** ya configurado en `.env` (auth en la nube, funciona desde móvil)
4. **Firewall Windows:** permitir Node en puertos **3001** y **8081**

### Cuentas demo

| Email | Password |
|-------|----------|
| demo@creaap.app | demo12345 |
| lucia@creaap.app | lucia12345 |
| pablo@creaap.app | pablo12345 |

---

## A. Expo Go (recomendado — app nativa)

```powershell
# Desde la raíz del monorepo
pnpm demo:mobile
```

1. Instala **Expo Go** ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))
2. Escanea el **QR** de la terminal
3. La app abre con hot reload

**Red restrictiva / otra WiFi:**
```powershell
pnpm demo:mobile:tunnel
```

La API sigue en tu PC; el bundle JS viaja por túnel Expo.

---

## B. Web PWA (navegador móvil)

### Generar build (ya ejecutado una vez; repite si cambias código)

```powershell
pnpm demo:export:web
```

Salida: `apps/mobile/dist/` con API embebida a tu IP LAN (ej. `http://192.168.0.5:3001/api/v1`).

### Servir en la red local

Terminal 1:
```powershell
pnpm dev:api
```

Terminal 2:
```powershell
pnpm demo:serve:web
```

En el teléfono abre: **`http://TU_IP_LAN:8081`**  
(ej. `http://192.168.0.5:8081`)

**Instalar como PWA:** menú del navegador → “Añadir a pantalla de inicio”.

---

## C. APK Android (EAS Build)

Requiere cuenta gratuita en [expo.dev](https://expo.dev).

```powershell
cd apps/mobile
npm i -g eas-cli
eas login
eas build:configure   # solo la primera vez
```

Antes del build, define la URL de API en `eas.json` → profile `preview` → env  
o crea `apps/mobile/.env` con `EXPO_PUBLIC_API_URL=http://TU_IP:3001/api/v1`.

```powershell
cd apps/mobile
eas build -p android --profile preview
```

Descarga el **APK** desde el dashboard de Expo e instálalo en Android (“Orígenes desconocidos”).

Para iOS sin Mac: TestFlight vía `eas build -p ios --profile preview` (requiere Apple Developer).

---

## Archivos añadidos (sin cambiar UI)

| Archivo | Propósito |
|---------|-----------|
| `apps/mobile/app.config.js` | Permisos, PWA, cleartext HTTP demo |
| `apps/mobile/eas.json` | Perfiles EAS (APK preview) |
| `apps/mobile/.env.demo.example` | Plantilla env para demo LAN |
| `scripts/demo/*.ps1` | Arranque automatizado |
| `apps/api/src/main.ts` | API en `0.0.0.0` (accesible desde móvil) |

---

## Errores frecuentes en móvil

| Síntoma | Causa | Solución |
|---------|-------|----------|
| Login falla / network error | API no alcanzable | Misma WiFi; `pnpm dev:api`; firewall |
| Pantalla blanca Expo Go | Metro no corre | Reinicia `pnpm demo:mobile` |
| Web no carga en móvil | IP incorrecta | Regenera export: `pnpm demo:export:web` |
| Chat no conecta | WebSocket a IP LAN | API debe estar en 3001 accesible |
| Android HTTP bloqueado | Cleartext | Ya habilitado en `app.config.js` (solo demo) |

---

## Producción (recomendaciones)

- Desplegar API en HTTPS (Railway, Fly.io, Render)
- `EXPO_PUBLIC_API_URL=https://api.tudominio.com/api/v1`
- Quitar `usesCleartextTraffic` y `NSAllowsArbitraryLoads`
- Build con EAS `production` + App Store / Play Store
- Iconos: reemplazar placeholders en `apps/mobile/assets/` (actualmente mínimos)
