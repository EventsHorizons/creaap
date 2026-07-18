# A5 — Service Contract

**Actualizado:** Entrega 10 (2026-07-15)  
**Informes:** [`ENTREGA_06.md`](./ENTREGA_06.md) · [`ENTREGA_07.md`](./ENTREGA_07.md) · [`ENTREGA_10.md`](./ENTREGA_10.md)

> Contratos estables no se rompen. Prefijo API: `/api/v1`.

## Dominios (modular monolith)

| Dominio | Prefijo | Estado |
|---------|---------|--------|
| Auth / Supabase | `/auth`, `/auth/supabase` | Estable |
| Profiles / Portfolio | `/profiles` | Estable |
| Creative Identity / DNA | `/creative-identity` | **Activo E05–E06** |
| Discovery | `/discovery` | Estable (+ DNA seeds) |
| Feed | `/feed` | Estable (+ DNA seeds) |
| Recommendations | interno Nest | Activo |
| Collaborations | `/collaborations` | Estable (inbox) |
| Opportunities | `/opportunities` | Estable (lista) |
| Search | `/search` | Estable |
| Chat | `/chat` + WS `/realtime` | Estable (WS = app JWT) |
| Notifications | `/notifications` | Estable |
| Trust / Moderation | `/trust`, `/reports` | Estable |
| Media | `/media` | Estable |
| Retention | `/retention` | Estable |
| Admin | `/admin` | Estable |
| Health | `/health` | Estable |

## Creative Identity

| Método | Path | Notas |
|--------|------|-------|
| GET | `/creative-identity/me` | DNA + summary (inferido si vacío) |
| PATCH | `/creative-identity/me` | Body `{ intent: CreativeIntentUpdate }` |
| GET | `/creative-identity/asi/me` | **ASI v1** `ArtistSignatureIndex` — ≠ affinity |

## Growth / Retention (E10)

| Método | Path | Notas |
|--------|------|-------|
| GET | `/retention/home` | Incluye `progress` + `digest` (E10) |
| POST | `/retention/check-in` | Emite `session_check_in` |
| GET | `/growth/progress` | Señales profesionales 0–100 |
| GET | `/growth/digest` | Resumen semanal accionable |
| POST | `/growth/events` | Solo eventos client allowlist |

## Monetization / Premium (E12)

| Método | Path | Notas |
|--------|------|-------|
| GET | `/monetization/plans` | Catálogo Free/Pro/Studio/Business |
| GET | `/monetization/me` | Plan + entitlements (auth) |
| POST | `/billing/checkout-session` | Stripe o stub `provider: none` |
| POST | `/billing/webhook` | Stripe webhook (raw body cuando keys) |
| POST | `/billing/portal` | Customer portal stub/Stripe |
| GET | `/ads/feed-slots` | Slots patrocinados (flag + ratio) |
| GET | `/premium-analytics/me` | Analytics owner-only (flag) |

## Differentiation / PLUS (E13)

| Método | Path | Notas |
|--------|------|-------|
| GET | `/plus` | Catálogo PLUS + tesis |
| GET | `/plus/brand-flags` | 3 banderas de marca |
| GET | `/plus/:id` | Detalle PLUS |

Contrato: `plus/scelu-plus-v2.json` · A9.

Flags monetization default off: `premiumAnalytics`, `feedNativeSponsored` (E12).

## Profiles (legacy onboarding)

| Método | Path | Notas |
|--------|------|-------|
| PUT | `/profiles/me/onboarding` | Arrays disciplines/goals/formats |
| GET/PUT | `/profiles/me` | Perfil |
| CRUD | `/profiles/me/portfolio` | Portfolio |

## Discovery / Feed

| Método | Path | Ranking |
|--------|------|---------|
| GET | `/discovery` (cola) | Taste + **DNA seeds.discover** pool/boost |
| GET | `/feed` | Chrono candidates → Taste + **DNA seeds.feed** boost |

Respuestas conservan `affinityScore` (compatibilidad). ASI no se inyecta en cards hasta flag `discoverAsiBadge`.

## Seguridad

- HTTP: `AuthGuard('jwt')` — app JWT **o** Supabase (`JwtStrategy`)
- WS chat: solo app JWT hoy (deuda documentada)
- Throttling global 120/min

## Feature flags API

`apps/api/src/config/scelu.config.ts` — env `SCELU_*`. ASI badge default **false**.

## OpenAPI

Swagger aún no montado — backlog Entrega 06+ / 14. Contratos documentados aquí + tipos `@creaap/types`.

## Referencia

Prompt 6 — Backend Platform
