# Creaap — Informe QA y estabilización (v0.1.1)

**Fecha:** Junio 2026  
**Alcance:** Mobile (Expo), API (NestJS), Admin, Web pública  
**Objetivo:** Base estable para pruebas internas y validación con usuarios reales.

---

## Estado general

| Área | Estado | Notas |
|------|--------|-------|
| Mobile — flujos core | **Estable** | Auth guards completos; error states en tabs principales |
| API | **Estable con reservas** | Hardening WS + throttling auth aplicado |
| Admin | **Funcional, no production-ready** | Protección solo cliente |
| Web | **Marketing/explore** | Lint pasa |
| Lint monorepo | **Pasa** | `pnpm lint` — 6/6 packages |

**Veredicto:** Listo para **pruebas internas controladas** y **sesiones de usuario moderadas (5–8 participantes)**. No listo para producción pública sin resolver pendientes de admin, CORS production, mediaUrl y uploads públicos.

---

## Fase 1 — Auditoría de funcionamiento

### Flujos revisados

| Flujo | Estado | Observaciones |
|-------|--------|---------------|
| Registro / Login / Logout | OK | Validación cliente en registro; `RequireGuest` en auth |
| Onboarding (3 pasos) | OK | `RequireOnboarding`; `interests` corregido (usa goals) |
| Discover (swipe, scroll, match) | OK | Hints corregidos (Desplaza / Me gusta / Inspira) |
| Feed (scroll, guardar, autor) | OK | Error vs vacío separados |
| Perfil público | OK | Colaborar, Guardar, portfolio |
| Create (publicar) | OK | Validación contenido vacío + media requerida |
| Connect (matches, chat list) | OK | Retry en error; título ES |
| Chat en tiempo real | Mejorado | Empty state; WS auth alineado con HTTP |
| Library / colecciones | Parcial | Error + retry; sin pantalla detalle |
| Settings / tema | OK | Tab bar respeta light/dark |
| Oportunidades | OK | Error + retry |
| Admin panel | Parcial | API protegida; UI sin middleware |

### Rutas protegidas (mobile)

| Guard | Rutas |
|-------|-------|
| `RequireAuth` | tabs, create, settings, chat, profile, opportunities |
| `RequireGuest` | welcome, login, register |
| `RequireOnboarding` | onboarding (solo usuarios autenticados sin completar) |

---

## Fase 2 — Pruebas funcionales (checklist manual)

Ejecutar con: `demo@creaap.app` / `demo12345`, API en `:3001`, seed aplicado.

### Auth
- [ ] Registro nuevo usuario → onboarding → Discover
- [ ] Registro con username inválido → error antes de API
- [ ] Login credenciales incorrectas → mensaje de error
- [ ] Usuario logueado no puede volver a login/register
- [ ] Logout → redirige a welcome; tabs inaccesibles
- [ ] Token expirado → refresh automático; upload también

### Discover
- [ ] Scroll vertical → siguiente perfil
- [ ] Swipe derecha (like) → avanza y persiste
- [ ] Swipe izquierda (inspira) → avanza
- [ ] Long-press → guardar / ver perfil
- [ ] Match → modal → mensaje o colaboración → chat

### Feed & Create
- [ ] Feed carga posts paginados
- [ ] Guardar post → feedback
- [ ] Crear post vacío → bloqueado con alerta
- [ ] Crear post IMAGE / TEXT → aparece en feed

### Connect & Chat
- [ ] Match tap → abre conversación
- [ ] Chat vacío muestra mensaje guía
- [ ] Enviar mensaje → aparece en burbuja
- [ ] Segundo dispositivo/usuario → mensaje en tiempo real

### Library
- [ ] API caída → error + Reintentar (no “vacío”)
- [ ] Guardar desde Discover → itemCount sube

---

## Fase 3 — Seguridad

### Corregido en esta fase (v0.1.1)

| ID | Severidad | Issue | Fix |
|----|-----------|-------|-----|
| SEC-01 | CRITICAL | WebSocket join sin verificar membresía | `assertParticipant` antes de join |
| SEC-02 | CRITICAL | Admin PATCH devolvía `passwordHash` | `select` explícito |
| SEC-03 | CRITICAL | JWT secret inconsistente | `resolveJwtSecret()` compartido |
| SEC-04 | HIGH | Rate limiting inactivo | `ThrottlerGuard` global |
| SEC-05 | HIGH | Usuarios SUSPENDED/BANNED activos | Check login, refresh, JWT |
| SEC-06 | HIGH | Mobile sin guard de rutas | `RequireAuth` + `RequireGuest` + `RequireOnboarding` |
| SEC-07 | HIGH | Sesión zombie tras 401 | `setSessionExpiredHandler` |
| SEC-16 | HIGH | WS sin check de status ACTIVE | DB lookup en `handleConnection` |
| SEC-17 | HIGH | WS mensajes sin validación | Min 1 / max 2000 chars |
| SEC-18 | MEDIUM | Auth sin throttle específico | 5 reg/min, 10 login/min, 20 refresh/min |
| SEC-19 | MEDIUM | WS CORS `*` hardcoded | Alineado con `CORS_ORIGIN` env |

### Pendiente (antes de producción)

| ID | Severidad | Issue | Recomendación |
|----|-----------|-------|---------------|
| SEC-08 | HIGH | CORS `*` + credentials | Orígenes explícitos en `.env` |
| SEC-10 | HIGH | `mediaUrl` arbitrario en posts | Validar `mediaAssetId` + ownership |
| SEC-11 | HIGH | Admin: auth solo cliente | Next.js middleware + role check |
| SEC-12 | MEDIUM | Refresh tokens en plaintext | Hash en DB |
| SEC-13 | MEDIUM | Uploads públicos en `/uploads` | Signed URLs o proxy autenticado |
| SEC-14 | MEDIUM | Upload: solo extensión, no MIME | Magic-byte validation |
| SEC-15 | LOW | Sin Helmet | `@nestjs/helmet` |

---

## Fase 4 — UX

### Mejoras aplicadas (v0.1.1)
- Guards de navegación (no login duplicado, onboarding protegido)
- Library/Connect: error ≠ vacío; botón Reintentar
- Tab bar light mode corregido
- Labels ES: Biblioteca, Conectar, hints Discover
- Validación registro y create antes de API
- Chat empty state
- Onboarding envía `interests` = goals (datos correctos)

### Fricción pendiente
- Library: colecciones no abren detalle
- Settings solo desde Discover (gear)
- Gestos Discover requieren hints (sin tutorial interactivo)
- Chat header genérico ("Chat") sin nombre del participante
- Notificaciones en Connect son display-only (sin mark-as-read)
- Design system aura solo en Discover; resto legacy

---

## Fase 5 — Accesibilidad y consistencia

| Item | Estado |
|------|--------|
| Tab bar contraste light mode | Corregido |
| `accessibilityLabel` en Pressables | Parcial |
| Botones alternativos a gestos swipe | Pendiente |
| Touch targets 44pt | Parcial (IconButton 36px) |
| Consistencia visual cross-tab | Pendiente (aura vs legacy) |

---

## Fase 6 — Rendimiento

| Item | Estado |
|------|--------|
| Discover FlatList window | Optimizado |
| Feed paginación | OK |
| Chat polling 5s + socket | Redundante; desactivar poll con socket activo (pendiente) |
| Imágenes feed | RN Image sin cache; migrar a `expo-image` (pendiente) |

---

## Fase 7 — Correcciones aplicadas (v0.1.1)

### Mobile
- `RequireGuest`, `RequireOnboarding` guards
- Library/Connect error + refetch
- Upload con token refresh
- Register validation, create validation
- Onboarding `interests` fix
- BottomTabBar theme-aware
- Chat empty state
- Discover hint labels

### API
- WS ACTIVE status check + message validation
- Shared `resolveJwtSecret`
- Auth endpoint throttling
- WS CORS from env

---

## Post-pruebas internas — Junio 2026 (v0.1.2)

### Hallazgos de sesiones internas consolidados

| ID | Prioridad | Hallazgo | Estado |
|----|-----------|----------|--------|
| T-01 | Crítico | 401 en arranque por tokens legacy en localStorage | **Resuelto** — validación JWT local + limpieza sesión Supabase huérfana |
| T-02 | Crítico | Metro web 500 (bundle JSON) por Supabase OTel | **Resuelto** — pin 2.49.1 + shim Metro |
| T-03 | Crítico | Login API 500 (migración `authId`) | **Resuelto** — migrate deploy Supabase |
| T-04 | Importante | App muy lenta al entrar en tabs | **Mejorado** — lazy tabs, queries por foco, dedupe auth, RetentionCheckIn diferido |
| T-05 | Importante | Chat polling 15s + WebSocket redundante | **Resuelto** — polling solo si WS falla |
| T-06 | Importante | Header chat genérico "Chat" | **Resuelto** — nombre del participante en título |
| T-07 | Importante | Supabase Auth híbrido roto (client ON, API OFF) | **Resuelto** — `isSupabaseAuthActive()` + fallback JWT legacy |
| T-08 | Menor | Settings solo accesible desde Perfil | **Pendiente** — Perfil tiene acceso; añadir atajo en Feed opcional |
| T-09 | Menor | Gestos Discover requieren hints | **Parcial** — hint overlay existe; falta tutorial interactivo |
| T-10 | Menor | Imágenes sin caché (scroll lento) | **Pendiente** — migrar a `expo-image` |

### Smoke test post-corrección (automático)

Con `demo@creaap.app` / `demo12345`:

- `POST /auth/login` → 200
- `GET /discovery/queue` → 200
- `GET /feed` → 200
- `GET /matches` → 200
- `GET /chat/conversations` → 200
- `GET /notifications` → 200
- `GET /retention/home` → 200
- `pnpm lint` (6 packages) → OK

---


1. Admin middleware + verificación de rol post-login
2. CORS production config
3. Validación `mediaAssetId` en feed
4. Pantalla detalle de colección (Library)
5. Notificaciones tappable + mark-as-read
6. Unificar design system aura en Feed/Connect/Library
7. Eliminar componentes legacy muertos (`CreativeProfileCard`, `FabButton`, `PressAccent`)

---

## Comandos de verificación

```powershell
docker compose up -d postgres
pnpm db:seed          # con API detenida
pnpm dev:api
cd apps/mobile
npx expo start --web --port 8081 --clear
```

Health: `GET http://localhost:3001/api/v1/health`  
Demo: `demo@creaap.app` / `demo12345`

---

## Plan de pruebas con usuarios

Ver [`USER_TESTING.md`](./USER_TESTING.md) para escenarios, métricas y preguntas de feedback.
