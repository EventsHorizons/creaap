# A8 — QA / Release Certification Contract

**Actualizado:** Entrega 09 (2026-07-15)  
**Informe:** [`ENTREGA_09.md`](./ENTREGA_09.md)  
**Certificación:** [`../qa/certification-status.json`](../qa/certification-status.json)  
**Threat model:** [`THREAT_MODEL_V1.md`](./THREAT_MODEL_V1.md)  
**Roadmap:** [`../roadmap/scelu-roadmap-v2.json`](../roadmap/scelu-roadmap-v2.json)

> Fuente de verdad para pruebas, gates de release y certificación de plataforma.

---

## Benchmarks calidad visual (obligatorio)

| Criterio | Benchmark | Qué se valida |
|----------|-----------|---------------|
| Legibilidad | Apple HIG, WCAG AA | contraste, jerarquía |
| Touch targets | Apple HIG (~44pt) | tabs, swipe CTAs, icon buttons |
| Feed performance | TikTok scroll | jank, skeleton, perceived speed |
| Empty states | Spotify, Linear | copy `screenStates` |
| Iconos | Entrega 04 | un solo `Icon` / iconMap |
| Jobs UX | LinkedIn | apply único, claridad |
| Trust UX | LinkedIn, IMDb | créditos ≠ likes |
| Security UX | Banking + Apple Settings | privacidad / sesiones (futuro Security Center) |

---

## 1. Matriz de módulos

| # | Módulo | Estado producto | Owner | Riesgo | Prioridad QA | Tipo prueba | Benchmark |
|---|--------|-----------------|-------|--------|--------------|-------------|-----------|
| 1 | Auth | MVP | Backend | Alto | P0 | func+sec | Banking UX |
| 2 | Onboarding / CreativeDNA | MVP flag | Product | Medio | P0 | func+UX | chips reveal |
| 3 | Sesión persistente | MVP | Mobile | Alto | P0 | func+sec | Apple session |
| 4 | Discover / swipe | MVP | Mobile | Medio | P0 | func+UX+perf | controlled swipe |
| 5 | Feed intención | MVP | Mobile | Medio | P0 | func+perf | TikTok/Spotify |
| 6 | Likes | MVP | Full-stack | Bajo | P0 | func | — |
| 7 | Guardados | MVP | Full-stack | Bajo | P0 | func | — |
| 8 | Comentarios | MVP | Full-stack | Medio | P1 | func+abuse | — |
| 9 | Perfil Vivo | MVP | Mobile | Medio | P0 | UX | editorial |
| 10 | Portfolio | MVP | Mobile | Medio | P1 | func | Behance |
| 11 | Crear contenido | MVP | Mobile | Medio | P0 | func | — |
| 12 | Upload media | MVP | Backend | Alto | P0 | sec+func | allowlist |
| 13 | Chat realtime | MVP | Backend | **Alto** WS | P0 | sec+func | — |
| 14 | Colaboraciones | MVP thin | Product | Alto | P0 | func+trust | evidencia |
| 15 | Comunidad / Connect | MVP | Mobile | Medio | P1 | UX | — |
| 16 | Notificaciones | MVP | Mobile | Medio | P1 | func+abuse | — |
| 17 | Search | MVP | Full-stack | Medio | P1 | func+sec | — |
| 18 | Oportunidades | Thin | Product | Medio | P1 | UX+sec | LinkedIn Jobs |
| 19 | Ads nativos | Flag off | Growth | Medio | P2 | flag | labeled ads |
| 20 | Premium analytics | Flag off | Growth | Alto | P2 | sec+RBAC | Spotify Artists |
| 21 | Visitas perfil | Partial/gap | Backend | Medio | P2 | privacy | — |
| 22 | Settings | MVP | Mobile | Medio | P1 | UX+sec | Apple Settings |
| 23 | Claro / oscuro | MVP | Mobile | Bajo | P0 | UX | WCAG |
| 24 | Accesibilidad | Partial | Mobile | Medio | P1 | a11y | Apple HIG / WCAG AA |
| 25 | Performance | Partial | Eng | Medio | P1 | perf | TikTok scroll |
| 26 | Seguridad | Partial | Security | **Alto** | P0 | sec | threat model |
| 27 | Android APK | Scripts | Mobile | Medio | P1 | release | — |
| 28 | Web | Partial | Web | Medio | P1 | smoke | — |
| 29 | Admin | MVP | Admin | Alto | P1 | sec+RBAC | — |
| 30 | Threat / abuse | Docs+MVP trust | Security | Alto | P0 | sec | THREAT_MODEL_V1 |

---

## 2. Casos P0

### 2.1 Ciclo NSM (norte: colaboración verificable)

| ID | Caso | Pasos | Éxito | Fallo |
|----|------|-------|-------|-------|
| P0-NSM-01 | Discover→Match | Login → Inicio → swipe right → match modal | Modal + Chat CTA | Error toast / crash |
| P0-NSM-02 | Chat post-match | Abrir conversación, enviar mensaje | Persistencia + entrega | Disconnect loop / 401 WS |
| P0-NSM-03 | Collab request | Desde match/perfil → request → accept | Estado ACCEPTED | Spam sin throttle |
| P0-FEED-01 | Feed tip DNA | Usuario con DNA → tip `dna-seed` si aplica | Hint visible | Crash / blank |
| P0-AUTH-01 | Sesión | Login → kill app → reopen | Sesión viva o reauth claro | Soft-lock |
| P0-AUTH-02 | Token inválido | API con Bearer basura | 401 | 200 con data |
| P0-SEC-01 | Rutas privadas | GET discovery/feed sin token | 401/403 | Data leak |
| P0-MEDIA-01 | Upload tipo inválido | Ext/mimetype no allowlist | Rechazo | Acepta ejecutable |
| P0-FLAG-01 | ASI badge | `discoverAsiBadge=false` | Sin badge ASI | Badge/affinity confusión |
| P0-DNA-01 | Panel DNA | Flag panel on → GET identity | Summary o empty CTA | 500 |

### 2.2 Casos edge (muestra)

| ID | Edge |
|----|------|
| E-01 | Discover vacío → empty state + copy |
| E-02 | Feed offline → error + retry |
| E-03 | Swipe rápido doble → sin doble match inconsistente |
| E-04 | Logout mid-chat → unauthorized limpio |
| E-05 | Upload > límite size → error entendible |

---

## 3. Criterios de bloqueo

**Bloquea release / beta pública** si:

- P0-NSM-01…03 fallan en staging
- P0-SEC-01 o P0-AUTH-02 fallan
- Media acepta tipos peligrosos
- Critical/High vulns abiertas sin waiver
- BR-01 sin waiver documentado (beta pública)
- Regresión tabs (≠5) o contratos A5 rotos
- ASI badge on sin aprobación producto

**No bloquea beta privada** (con waiver):

- Helmet ausente (BR-03) si CORS+Throttle OK
- Swagger ausente
- Opportunities thin UX
- a11y profunda incompleta

---

## 4. Smoke

### 4.1 Automatizado

```bash
pnpm validate:qa
pnpm e2e                 # static + live si API up
E2E_REQUIRE_LIVE=1 pnpm e2e   # CI con API
pnpm test:e2e-supabase   # integración Supabase (legado)
```

### 4.2 Manual mobile (checklist)

- [ ] Arranque sin crash
- [ ] Login / sesión
- [ ] Tabs: Inicio, Publicaciones, Crear, Conexiones, Perfil
- [ ] Discover swipe + empty/error
- [ ] Feed scroll + empty/error (`AsyncScreenBody`)
- [ ] Perfil propio + DNA panel (si flag)
- [ ] Crear → preview
- [ ] Connect lista
- [ ] Notifications
- [ ] Search
- [ ] Opportunities list
- [ ] Settings + claro/oscuro
- [ ] Iconos vía `Icon` (no librería suelta)

### 4.3 Web / Admin smoke

- [ ] Web: home + auth automatizable
- [ ] Admin: login admin + ruta no-admin 403
- [ ] Moderation entry gated

---

## 5. Security QA

| Control | Evidencia | Estado |
|---------|-----------|--------|
| ValidationPipe whitelist | `main.ts` + e2e static | PASS |
| Throttler | `app.module` | PASS |
| CORS | `cors.config` | PASS |
| JWT HTTP híbrido | `jwt.strategy` | PASS |
| WS Supabase | `chat.gateway` | **FAIL / waived BR-01** |
| Helmet | `main.ts` | **FAIL / waived BR-03** |
| AdminGuard | guard file | PASS |
| Media allowlist | `media.service` | PASS |
| Anonymous 401 | e2e live | CONDITIONAL |
| Rate auth | trust/supabase throttle | PARTIAL |
| Threat model | THREAT_MODEL_V1 | PASS doc |

Security review plan: ejecutar SG-16 (pentest) antes de prod; interim self-check OWASP ASVS L1 subset en E14.

---

## 6. Performance

| Check | Target | Método |
|-------|--------|--------|
| Feed first content | skeleton &lt; 300ms percibido | manual + profiling E14 |
| Discover swipe | 60fps en device mid | manual |
| Bundle awareness | monorepo budgets E14 | — |
| API hot paths | cursor pagination | code review |

---

## 7. Accesibilidad

| Check | Target | Método |
|-------|--------|--------|
| Touch ~44pt | tabs / primary CTAs | auditoría manual |
| Contraste | WCAG AA tokens críticos | theme review |
| Labels | icon buttons `accessibilityLabel` | muestreo Discover/Feed |
| Focus order | web | smoke web |

---

## 8. Release

### 8.1 Pre-release checklist

- [ ] `pnpm validate:qa` verde
- [ ] `pnpm e2e` verde (live en staging)
- [ ] Health OK
- [ ] Flags staging matrix (E08 §5.5)
- [ ] BR-01 waiver firmado **o** fix desplegado
- [ ] creativeIntent columna verificada
- [ ] Android preview build OK
- [ ] Rollback plan leído por on-call

### 8.2 Post-release checklist

- [ ] Health + error rate baseline
- [ ] Smoke NSM en prod/staging-prod
- [ ] Flags confirmadas
- [ ] Canal abuse/report operativo
- [ ] Notas de release publicadas internamente

### 8.3 Rollback plan

1. **Flag kill-switch** — desactivar features nuevas (`extendedOnboardingIntent`, etc.).  
2. **Revert deploy API** — imagen/commit anterior.  
3. **Mobile** — OTA si Expo Updates; si no, store previous build.  
4. **DB** — migraciones solo forward-safe; restore backup si corrupción (drill E17).  
5. **Comunicar** — cohorte beta + status page interna.

### 8.4 Criterios salida a producción

Ver `certification-status.json` → `production.allowed === true` **y** SG-16 + launch checklist E08.

---

## 9. Beta

### Beta privada

- **Permitida:** sí (certificación `partial`)  
- Cohorte cerrada, N≤50 recomendado  
- Chat: usuarios con app JWT o documentar limitación Supabase  
- Telemetría mínima / feedback form  
- ASI badge **off**

### Beta pública

- **No permitida** hasta BR-01 cerrado + SG-07 Helmet + smoke live permanente  
- Criterio: `betaPublic.allowed=true` en certificación

---

## 10. Certificación

| Nivel | Condición actual |
|-------|------------------|
| **Certified** | No — High blockers abiertos |
| **Partial** | **Sí** — 2026-07-15 |
| **Blocked** | No — beta privada viable |

Criterios de certificación de plataforma (DoD):

1. Flujos P0 documentados + gates automatizados verdes.  
2. Seguridad básica validada (static+live) con waivers explícitos.  
3. Performance/a11y con checklist (no regresión cruda).  
4. Release + rollback escritos.  
5. Estado en `docs/qa/certification-status.json` coherente.

---

## Gates npm

| Script | Propósito |
|--------|-----------|
| `pnpm validate:qa` | A8 + cert + static e2e + security-gates |
| `pnpm validate:security-gates` | Roadmap SG-* |
| `pnpm e2e` | Smoke platform |
| `pnpm validate:roadmap` | Roadmap JSON |

---

## Referencia

Prompt 09 — Platform Validation & Release Certification
