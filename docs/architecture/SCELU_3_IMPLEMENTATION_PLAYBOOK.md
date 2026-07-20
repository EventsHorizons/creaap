# SCELU 3.0 — IMPLEMENTATION PLAYBOOK

# AI-First Engineering Execution Guide · Manual Operativo Oficial para Cursor AI

| Campo | Valor |
|-------|--------|
| **Versión** | **1.0.0** |
| **Fecha** | 2026-07-18 |
| **Estado** | Normativo · Ejecutable |
| **Dominio** | [SCELU_3_PRODUCT_BLUEPRINT.md](./SCELU_3_PRODUCT_BLUEPRINT.md) v3.1 |
| **Sistema** | [SCELU_3_SYSTEM_ARCHITECTURE.md](./SCELU_3_SYSTEM_ARCHITECTURE.md) v1.0 |
| **Audiencia** | Cursor AI + ingenieros humanos |
| **Principio** | No describe el producto. Explica **cómo construirlo** sin improvisar. |

---

## Jerarquía de autoridad

1. Product Constitution  
2. Product Blueprint (dominio)  
3. System Architecture (infra)  
4. **Este Implementation Playbook**  
5. Código  

Si una tarea contradice (2) o (3) → **STOP** → documentar → no implementar.

## Índice

| # | Sección |
|---|---------|
| 0 | Alineación de stack (repo vs prompt) |
| 1 | Cómo usar este playbook con Cursor |
| 2 | Convenciones (código, git, commits, review) |
| 3 | Árbol de directorios canónico |
| 4 | Definition of Done global |
| 5 | Estrategias (flags, CI/CD, migraciones, rollback) |
| 6 | Plantillas (Feature / Story / Task / Cursor block) |
| 7 | Matriz de dependencias entre épicas |
| 8 | ÉPICAS 01–20 (ejecutables) |
| 9 | Orden de ejecución recomendado |
| 10 | ADRs de implementación |
| 11 | Anti-patterns de ejecución |
| 12 | Checklists operativos |

---

# §0 — ALINEACIÓN DE STACK

El prompt maestro lista tecnologías de referencia. **El repo manda** (System Arch strangler + evolve).

| Prompt | Repo / decisión playbook |
|--------|---------------------------|
| Redux Toolkit | **Zustand** (`stores/`) — no migrar |
| React Navigation | **Expo Router** (`app/`) — no migrar |
| NativeWind | **Theme tokens** (`src/theme`) — no introducir Tailwind RN sin ADR |
| Kafka / ES / K8s | Target por fases; hoy Nest modular + PG (+ Redis cuando gate) |
| Feature First | `modules/` API + features/components mobile |

**Regla Cursor:** no “modernizar” el stack en una tarea de feature.

---

# §1 — CÓMO USAR ESTE PLAYBOOK CON CURSOR

## 1.1 Rol de Cursor

Cursor = **implementador principal** bajo este playbook.  
Humano = **reviewer** de contratos, dominio y DoD.

## 1.2 Protocolo de una tarea (obligatorio)

```mermaid
flowchart LR
  A[Leer Story + Task] --> B[Leer Blueprint § relevante]
  B --> C[Leer System Arch § si toca infra]
  C --> D[Pegar Cursor Block de la Task]
  D --> E[Implementar SOLO archivos listados]
  E --> F[Tests + typecheck]
  F --> G[Actualizar docs listados]
  G --> H[Checklist DoD]
```

## 1.3 Reglas de sesión Cursor

1. **Una task = una sesión de cambio.** No mezclar épicas.  
2. No modificar dominios no listados en `Archivos afectados`.  
3. No cambiar estilos globales / tokens / tab bar.  
4. No introducir `any`. TypeScript estricto.  
5. No dejar `TODO` / código temporal / `console.log` de debug.  
6. No romper contratos públicos (`affinityScore`, `/api/v1`).  
7. Feature flags default **false** salvo task explícita.  
8. Al terminar: typecheck del package tocado + tests nuevos.

## 1.4 Pair programming humano↔IA

| Paso | Humano | Cursor |
|------|--------|--------|
| Plan | Elige EPIC → Story → Task | — |
| Spec | Confirma precondiciones | Lee playbook block |
| Code | — | Implementa |
| Review | Diff + DoD | Auto-fix si falla |
| Merge | Aprueba PR | Conventional commit |

## 1.5 Prompt mínimo para iniciar una task

```text
Implementa la task <TASK-ID> del Implementation Playbook.
Lee docs/architecture/SCELU_3_IMPLEMENTATION_PLAYBOOK.md sección de esa task.
Respeta Product Blueprint y System Architecture.
No modifiques archivos fuera de la lista.
Al final: typecheck + tests + checklist DoD.
```

---

# §2 — CONVENCIONES

## 2.1 Nombres

| Tipo | Convención | Ejemplo |
|------|------------|---------|
| Epic | `EPIC-NN` | `EPIC-06` |
| Story | `US-NN-XX` | `US-06-01` |
| Task | `T-NN-XX-YY` | `T-06-01-03` |
| Nest module | kebab folder | `creative-identity/` |
| Mobile component | PascalCase | `DiscoverCard.tsx` |
| Hook | `use` + camel | `useDiscoverQueue` |
| Event | PascalCase Blueprint | `SwipeRecorded` |
| Flag | camel + env SCELU_ | `creativeIntentPanel` |
| Prisma model | PascalCase | `CollaborationRequest` |
| DTO class | suffix Dto | `CreateSwipeDto` |

## 2.2 Commits (Conventional Commits)

```
feat(discover): record swipe with dna-seed reason
fix(auth): clear session before supabase signOut
docs(playbook): add EPIC-14 trust tasks
test(collab): accept request state machine
chore(flags): default discoverAsiBadge false
refactor(api): extract entitlement resolver port
```

Scopes: `auth|dna|profile|discover|feed|collab|trust|chat|media|billing|growth|mobile|api|infra|docs`

## 2.3 Git strategy

**Trunk-based** (System Arch S-ADR-011):

- `main` protegido  
- Branch: `feat/T-06-01-03-short-name` o `fix/...`  
- PR pequeño = 1 task (ideal) o 1 story máx  
- Squash merge OK si mensaje conventional  

**No GitFlow** (salvo release branches `release/x.y` cuando haya store submit).

## 2.4 Versionado semántico

- App mobile: Expo version / `PRODUCT_IDENTITY.version`  
- API: `/api/v1` additive; breaking → ADR + v2 path  
- Docs: Blueprint/System/Playbook semver independiente  

## 2.5 Code review

Checklist reviewer:

- [ ] Respeta bounded context  
- [ ] No AP-/SAP- del Blueprint/System  
- [ ] Tests nuevos  
- [ ] Flags/defaults seguros  
- [ ] Sin cambios de tab bar / tokens  
- [ ] Eventos/analytics si aplica  
- [ ] Migraciones forward-safe  

## 2.6 Code generation rules (Cursor)

- TypeScript estricto; cero `any`  
- ESLint + Prettier del monorepo  
- Composición > herencia  
- Extraer componentes reutilizables solo si se usan ≥2 veces **o** task lo pide  
- Documentar exports públicos  
- Separar: DTO / service / controller / UI  

---

# §3 — ÁRBOL DE DIRECTORIOS CANÓNICO

```
apps/api/src/
  modules/<context>/          # Nest feature modules (bounded context)
    *.controller.ts
    *.service.ts
    dto/
    listeners/                # domain event handlers (cuando existan)
  config/scelu.config.ts
  prisma/ → apps/api/prisma/schema.prisma

apps/mobile/
  app/                        # Expo Router — thin re-exports
  src/
    core/                     # API, config, navigation
    design-system/            # theme tokens + (future ui primitives)
    shared/                   # cross-feature utils
    features/                 # Feature First modules
      discover/               # PILOT — migrated
    components/               # legacy domain UI (migrating → features)
    hooks/                    # legacy (migrating → features/*/infrastructure)
    stores/                   # legacy client state
    lib/supabase/
    theme/                    # shim → design-system/theme
    services/                 # shim → core/api
    config/                   # shim → core/config
    utils/                    # shim → shared/utils

packages/types/src/           # contratos compartidos
plus/scelu-plus-v2.json
docs/architecture/            # Blueprint, System, Playbook
supabase/migrations/
```

**Regla (FE-ADR-001):** el target mobile es `src/features/` Feature First. Durante migración, **mover** dominios desde `components/` (no duplicar). Shims re-export en rutas legacy hasta fase de limpieza. Ver [`SCELU_3_FRONTEND_ARCHITECTURE.md`](./SCELU_3_FRONTEND_ARCHITECTURE.md).

---

# §4 — DEFINITION OF DONE (GLOBAL)

Una task **no** está terminada hasta:

- [ ] Compila (`tsc` / Expo)  
- [ ] No rompe tests existentes  
- [ ] Tiene pruebas nuevas (unit y/o integration según task)  
- [ ] Documentación tocada si cambió contrato  
- [ ] Sigue Blueprint + System Arch + este playbook  
- [ ] Sin deuda (`TODO`, hacks, `any`)  
- [ ] Observabilidad: log/evento/métrica según task  
- [ ] Errores manejados (códigos HTTP / toast UX)  
- [ ] Validaciones (DTO / zod / class-validator)  
- [ ] Performance aceptable (no N+1 nuevo, no re-render storm)  
- [ ] Seguridad (authz, no secrets, no IDOR)  

---

# §5 — ESTRATEGIAS OPERATIVAS

## 5.1 Feature flags

- Default **false**  
- API `SCELU_*` + mobile `EXPO_PUBLIC_SCELU_*` espejo  
- Kill-switch antes que rollback binario  
- Task que active flag en staging = task separada de implementación  

## 5.2 Migraciones

- Prisma schema → `prisma migrate` + mirror SQL en `supabase/migrations/` cuando aplique  
- Forward-safe only  
- Nunca destructive en prod sin ADR + backup  

## 5.3 Rollback

1. Flag off  
2. Revert deploy (Helm/GitOps o proceso proceso)  
3. DB: restore solo si migración lo requiere (evitar)  
4. Comunicar cohort  

## 5.4 CI/CD

```
lint → typecheck → unit → validate:* → build → staging smoke → canary
```

Scripts existentes: `validate:qa`, `validate:security-gates`, `validate:monetization`, `validate:plus`, `e2e`.

## 5.5 Testing First (práctico)

| Capa | Qué |
|------|-----|
| Unit | Policies, scoring pure, reducers/stores |
| Integration | Nest module + Prisma test DB |
| E2E | P0 NSM path (A8) |
| Contract | OpenAPI/DTO snapshots cuando existan |

## 5.6 Offline

Solo lectura degradada + retry (Blueprint). Write queue = task futura con ADR, no sneaky.

---

# §6 — PLANTILLAS

## 6.1 Feature sheet (usar por story grande)

```markdown
### FEATURE: <name>
- Objetivo:
- Descripción:
- Dependencias:
- Precondiciones:
- Archivos afectados:
- Nuevos archivos:
- Servicios / Hooks / Componentes / Pantallas:
- Eventos / Endpoints / Modelos / DTO / Schemas:
- Validaciones / Pruebas / Documentación:
- Checklist / Rollback / Riesgos:
- Tiempo estimado: / Prioridad: P0|P1|P2
```

## 6.2 User Story

```markdown
### US-XX-YY — Título
- Actor: / Objetivo:
- Flujo principal: / Alternativos: / Errores:
- Eventos: / Criterios de aceptación:
- Estimación: / Prioridad: / Riesgos:
```

## 6.3 Task + Cursor Block

```markdown
### T-XX-YY-ZZ — Título
- Descripción / Objetivo:
- Archivos: (crear|modificar)
- Dependencias: tasks previas
- Tiempo: 1–4h
- Checklist: [ ] code [ ] test [ ] docs [ ] DoD
- Pruebas: unit|integration|e2e
- Perf / Security / Observability: (bullets)

#### Cursor Block
Objetivo: ...
Archivos a modificar: ...
Archivos a crear: ...
Restricciones:
- No modificar otros módulos
- No romper contratos públicos
- No duplicar lógica
- No cambiar estilos globales / tab bar
- Mantener flags default false
Buenas prácticas: DDD ports si toca dominio nuevo; strict TS
Errores a evitar: any, TODO, silent catch, affinity≠ASI confusion
Validaciones: DTO + tests
Al finalizar: typecheck package + tests nuevos
```

---
# §7 — MATRIZ DE DEPENDENCIAS ENTRE ÉPICAS

```mermaid
flowchart TB
  E01[EPIC-01 Foundation] --> E02[EPIC-02 Auth]
  E02 --> E03[EPIC-03 Onboarding]
  E03 --> E04[EPIC-04 CreativeDNA]
  E02 --> E05[EPIC-05 Profile]
  E04 --> E05
  E04 --> E06[EPIC-06 Discover]
  E05 --> E06
  E06 --> E07[EPIC-07 Portfolio]
  E06 --> E10[EPIC-10 Feed]
  E06 --> E11[EPIC-11 Messaging]
  E06 --> E09[EPIC-09 Collaboration]
  E09 --> E14[EPIC-14 Trust]
  E14 --> E15[EPIC-15 Reputation]
  E09 --> E08[EPIC-08 Projects]
  E05 --> E13[EPIC-13 Marketplace]
  E14 --> E13
  E02 --> E12[EPIC-12 Notifications]
  E02 --> E16[EPIC-16 Premium]
  E02 --> E17[EPIC-17 Admin]
  E04 --> E18[EPIC-18 Analytics]
  E06 --> E19[EPIC-19 AI]
  E01 --> E20[EPIC-20 Optimization]
```

| Epic | Bloquea beta pública | Notas |
|------|----------------------|-------|
| 02 Auth (E11 parity) | **Sí** | BR-01 |
| 14 Trust runtime | Parcial NSM | Acreditación real |
| 16 Premium | No | Soft only |
| 19 AI | No | Fallback heuristics |

---

# §8 — ÉPICAS 01–20

Leyenda prioridad: **P0** Core Loop / E11 · **P1** OS deepen · **P2** scale/optimize  
Estado: `done` | `partial` | `todo` respecto al monorepo actual.

---

## EPIC-01 — Foundation

| | |
|--|--|
| **Objetivo** | Tooling, configs, health, flags, types compartidos, CI gates |
| **Problema** | Sin base, cada feature inventa estructura |
| **Valor** | Velocidad segura multi-equipo |
| **Deps** | — |
| **Submódulos** | monorepo, eslint, scelu.config, features.ts, health |
| **Métricas** | CI green rate; time-to-typecheck |
| **DoD** | `pnpm` scripts documentados; flags default false; health OK |
| **Estado** | partial |

### US-01-01 — Feature flags espejo API/Mobile
- Actor: Engineer · Objetivo: un flag = dos env  
- Aceptación: cada flag en `scelu.config` + `features.ts` + `.env.example`  
- Prioridad: P0 · Est: 3h

#### T-01-01-01 — Auditar y documentar matriz de flags
- Archivos: `apps/api/src/config/scelu.config.ts`, `apps/mobile/src/config/features.ts`, `.env.example`  
- Tiempo: 2h  
- **Cursor Block:** Comparar listas; añadir faltantes en `.env.example` con default false; no activar flags; actualizar tabla en este playbook Apéndice Flags si cambias nombres. No tocar UI.

#### T-01-01-02 — Test unitario: flag parser defaults false
- Crear: test en api o mobile según dónde viva el parser  
- Tiempo: 1h  
- **Cursor Block:** Solo tests; no cambiar runtime defaults a true.

### US-01-02 — Health + ready probes
- Aceptación: `/api/v1/health` live; ready chequea PG  
- P0 · 4h

#### T-01-02-01 — Separar live/ready si aún unidos
- Módulos: `health`  
- **Cursor Block:** No romper clientes que usen `/health`; additive endpoints OK.

---

## EPIC-02 — Authentication

| | |
|--|--|
| **Objetivo** | Login/registro/logout/hydrate seguros; **WS parity E11** |
| **Deps** | EPIC-01 |
| **DoD** | UC-01..03 Blueprint; logout no cuelga; BR-01 cerrado |
| **Estado** | partial (logout fixed; WS debt) |
| **Métricas** | login success; logout success; WS auth fail rate → 0 |

### US-02-01 — Logout local-first (regresión guard)
- Actor: User · Ya implementado; añadir test e2e/unit  
- P0 · 2h

#### T-02-01-01 — Test authStore.logout clears user before await network
- Archivos: `apps/mobile/src/stores/authStore.ts` + test  
- **Cursor Block:** No cambiar UX settings; solo reforzar orden clear→cleanup y test.

### US-02-02 — WS chat acepta mismo trust que HTTP (E11)
- Actor: User post-match  
- Flujo: connect `/realtime` con Supabase **o** app JWT según diseño System Arch §13  
- Errores: explícitos, no silent  
- Eventos: —  
- Aceptación: cliente Supabase-session puede chatear; e2e P0-NSM-02  
- Riesgos: security regression  
- P0 · 16h total (split tasks)

#### T-02-02-01 — Diseñar claim verification shared helper
- Crear: `apps/api/src/modules/auth/token-verifier.ts`  
- Modificar: `jwt.strategy.ts`, `chat.gateway.ts`  
- Tiempo: 4h  
- **Cursor Block:** Extraer verificación JWT híbrida; gateway usa mismo helper que HTTP. No cambiar contratos REST. Tests unit del verifier. No tocar mobile aún.

#### T-02-02-02 — Gateway: aceptar tokens verificados por helper
- Modificar: `chat.gateway.ts`  
- Tiempo: 3h  
- Tests integration WS mock  
- **Cursor Block:** Solo gateway + tests. Fail cerrado con error event al client.

#### T-02-02-03 — Mobile socket auth usa access token vigente
- Modificar: `apps/mobile/src/services/socket.ts`  
- Tiempo: 2h  
- **Cursor Block:** No cambiar UI chat; solo auth handshake.

#### T-02-02-04 — E2E smoke chat post-login Supabase
- Tiempo: 3h  
- **Cursor Block:** Ampliar e2e existente; no flaky sleeps largos.

### US-02-03 — Helmet + security headers
- P0 · 2h · Módulo main Nest  
- **Cursor Block T-02-03-01:** Añadir Helmet sin romper CORS; test smoke health.

---

## EPIC-03 — Onboarding

| | |
|--|--|
| **Objetivo** | Registro → disciplinas/goals → Discover |
| **Deps** | Auth |
| **DoD** | OnboardingCompleted event; no forzar DNA si flag off |
| **Estado** | done/partial |

### US-03-01 — Onboarding arrays legacy estable
- P1 · Mantener `PUT /profiles/me/onboarding`

#### T-03-01-01 — Contract test onboarding payload
- **Cursor Block:** Solo tests + DTO validation tighten; no UI redesign.

---

## EPIC-04 — Creative DNA

| | |
|--|--|
| **Objetivo** | Calibrar DNA; seeds; panel flag |
| **Deps** | Onboarding, Profile |
| **DoD** | CreativeDnaGenerated/Confirmed; ranking reason `dna-seed`; ASI seed ≠ ASI |
| **Estado** | partial |
| **Métricas** | calibration rate; dna-seed CTR |

### US-04-01 — PATCH DNA emite eventos canónicos
- P0 · 4h

#### T-04-01-01 — Mapear growth events a nombres Blueprint (+ alias)
- Modificar: `creative-identity.service.ts`, growth emitters  
- **Cursor Block:** Mantener aliases legacy; emitir canónicos; no cambiar UI.

### US-04-02 — IntentCalibrateFlow solo con flag
- P1 · mobile onboarding intent  
- **Cursor Block T-04-02-01:** Guardas de flag; no activar default true.

### US-04-03 — ProfileCreativeDnaPanel
- Flag `creativeIntentPanel`  
- **Cursor Block T-04-03-01:** Fetch GET `/creative-identity/me`; empty/error states; no llamar `/asi/me`.

---

## EPIC-05 — Profile (Perfil Vivo)

| | |
|--|--|
| **Objetivo** | Identidad viva: obra, proceso (flag), DNA, CTAs collab |
| **Deps** | DNA, Portfolio |
| **DoD** | No rediseño Amethyst; process mode flag off default |
| **Estado** | partial |

### US-05-01 — Portfolio process mode bajo flag
#### T-05-01-01 — API campos process sin UI si flag off
#### T-05-01-02 — UI process toggle solo flag on  
**Cursor:** No cambiar layout general del profile.

### US-05-02 — CTA colaboración desde perfil público
#### T-05-02-01 — Wire request collab button → collaborations API  
**Cursor:** Un solo dominio UI profile + call API; no tocar Discover.

---

## EPIC-06 — Discover

| | |
|--|--|
| **Objetivo** | Queue, swipes, affinity DTO, dna-seed tips |
| **Deps** | DNA, Profile |
| **DoD** | RIGHT/LEFT semantics; affinityScore presente; ASI badge off |
| **Estado** | done/improve |
| **Métricas** | match rate; swipe success |

### US-06-01 — Guardrail ASI badge never without flag
#### T-06-01-01 — Assert mobile never imports asi/me unless flag  
**Cursor:** Grep + test/lint guard; no UI ASI.

### US-06-02 — Swipe error → toast not Alert
#### T-06-02-01 — Verificar InteractionFeedback; test  
**Cursor:** Solo Discover error path.

### US-06-03 — Persist SwipeRecorded telemetry
#### T-06-03-01 — Emit RecommendationEvent / future outbox hook  
**Cursor:** No cambiar scoring weights salvo task dedicada.

---

## EPIC-07 — Portfolio / Library

| | |
|--|--|
| **Objetivo** | Saves, collections, portfolio items |
| **Deps** | Profile, Media |
| **DoD** | Save events; library empty/error states |
| **Estado** | partial |

### US-07-01 — Save post idempotent
#### T-07-01-01 — API upsert save + test  
#### T-07-01-02 — Hook useSavePost + UI bookmark  
**Cursor:** No ads; no feed rewrite.

---

## EPIC-08 — Projects (Collaboration OS prep)

| | |
|--|--|
| **Objetivo** | Modelo Project/StoryGraph mínimo detrás de flag |
| **Deps** | Collaboration |
| **DoD** | Flag `storyGraphCollaborations`; sin tab nueva |
| **Estado** | todo |

### US-08-01 — Schema StoryNode (migration)
#### T-08-01-01 — Prisma models + migration forward-safe  
**Cursor:** Solo schema + migration SQL mirror; no UI.

### US-08-02 — API milestones stub flag-gated
#### T-08-02-01 — Endpoints internal + 404 if flag off  
**Cursor:** No activar flag.

---

## EPIC-09 — Collaboration

| | |
|--|--|
| **Objetivo** | Request → accept → complete (NSM path) |
| **Deps** | Discover/Match/Chat |
| **DoD** | State machine BR-CO-*; events Blueprint |
| **Estado** | partial |
| **Métricas** | accept rate; close rate |

### US-09-01 — Accept/decline state machine hardened
#### T-09-01-01 — Service guards 409 illegal transitions + tests  
**Cursor:** Solo `collaborations` module.

### US-09-02 — Complete collaboration endpoint
#### T-09-02-01 — POST complete → status completed + event  
**Cursor:** Emit CollaborationCompleted; no Reputation write aquí (Trust consume).

### US-09-03 — Mobile inbox polish AsyncScreenBody
#### T-09-03-01 — loading/error/empty/ready  
**Cursor:** No nueva navegación tab.

---

## EPIC-10 — Feed

| | |
|--|--|
| **Objetivo** | Feed intención + sponsored slots éticos |
| **Deps** | DNA, Ads entitlements |
| **DoD** | Sponsored free-only labeled; ratio; flag off default |
| **Estado** | partial |

### US-10-01 — Sponsored insertion respects BR-AD-*
#### T-10-01-01 — Unit test placement Free-only + label  
**Cursor:** `ads.service` + feed merge; no show to pro plan.

### US-10-02 — dna-seed preference in feed ranking tip
#### T-10-02-01 — Expose reason in DTO; mobile tip component  
**Cursor:** No ASI.

---

## EPIC-11 — Messaging

| | |
|--|--|
| **Objetivo** | Chat post-match fiable |
| **Deps** | Auth E11, Match |
| **DoD** | P0-NSM-02; errores visibles |
| **Estado** | partial |

### US-11-01 — Message send ACK + error banner
#### T-11-01-01 — Gateway ack events + mobile handler  
**Cursor:** Tras T-02-02-*; no rediseñar chat UI completa.

---

## EPIC-12 — Notifications

| | |
|--|--|
| **Objetivo** | In-app + caps anti-noise A7 |
| **Deps** | Auth, Growth |
| **DoD** | Caps 1/day tipos ruidosos; allowlist |
| **Estado** | partial |

### US-12-01 — Enforce notify caps server-side
#### T-12-01-01 — retention-notifications caps + tests  
**Cursor:** Solo notifications/retention; no push vendor aún si no existe.

---

## EPIC-13 — Marketplace / Opportunities

| | |
|--|--|
| **Objetivo** | Opportunities stack; apply-with-evidence flag |
| **Deps** | Profile, Trust |
| **DoD** | No tab Opportunities; Twin flag off |
| **Estado** | partial |

### US-13-01 — List opportunities stable contract
#### T-13-01-01 — Contract test GET /opportunities  
**Cursor:** No marketplace commissions.

### US-13-02 — Apply with evidence stub flag-gated
#### T-13-02-01 — DTO + 404/403 if flag off  
**Cursor:** Solo opportunities module.

---

## EPIC-14 — Trust Layer

| | |
|--|--|
| **Objetivo** | Accreditation al close; grace 14d; disputes |
| **Deps** | Collaboration complete |
| **DoD** | NSM definition path; flag `trustAccreditations` |
| **Estado** | todo/partial |
| **Métricas** | accreditation completion ≤14d |

### US-14-01 — Accreditation model + migration
#### T-14-01-01 — Prisma Accreditation + migration  
**Cursor:** Schema only + types; no UI.

### US-14-02 — On CollaborationCompleted create pending accreditations
#### T-14-02-01 — Listener/service; idempotent  
**Cursor:** No escribir ReputationScore aquí.

### US-14-03 — Verify accreditation endpoint
#### T-14-03-01 — Participant-only; emit AccreditationVerified  
**Cursor:** Trust module only.

### US-14-04 — Mobile accreditation checklist UI flag-gated
#### T-14-04-01 — Screen/stack entry from collab detail  
**Cursor:** Flag off default; no tab bar change.

---

## EPIC-15 — Reputation

| | |
|--|--|
| **Objetivo** | Recalc on accreditation; ASI soft gated |
| **Deps** | Trust |
| **DoD** | Economy cannot write; badge off |
| **Estado** | partial |

### US-15-01 — Consume AccreditationVerified → ReputationRecalculated
#### T-15-01-01 — Handler + pure scoring function + tests  
**Cursor:** No UI badge; no payment hooks.

### US-15-02 — Guard: billing module cannot import reputation writer
#### T-15-02-01 — Lint/architecture test or eslint boundary  
**Cursor:** Enforce SAP-15.

---

## EPIC-16 — Premium / Economy

| | |
|--|--|
| **Objetivo** | Plans, stub checkout, soft paywall, analytics flag |
| **Deps** | Auth |
| **DoD** | Free NSM ungated; soft paywall only |
| **Estado** | partial |

### US-16-01 — monetization/me reflects Subscription
#### T-16-01-01 — Integration test demo pro plan  
**Cursor:** No Stripe live keys required.

### US-16-02 — Soft paywall never on Discover
#### T-16-02-01 — Grep + test: no paywall import in discover screens  
**Cursor:** Solo verificación/guardrails.

### US-16-03 — Stripe checkout skeleton behind env
#### T-16-03-01 — Document + no-op if no key  
**Cursor:** BillingService only.

---

## EPIC-17 — Administration

| | |
|--|--|
| **Objetivo** | Moderation queues, AdminGuard, audit trail |
| **Deps** | Trust reports |
| **DoD** | No informal reputation edits |
| **Estado** | partial |

### US-17-01 — Audit log on admin actions
#### T-17-01-01 — Persist admin action + test  
**Cursor:** admin module; deny reputation score PATCH.

---

## EPIC-18 — Analytics / Growth

| | |
|--|--|
| **Objetivo** | Progress, digest, allowlist events, NSM dashboards later |
| **Deps** | DNA, Collab |
| **DoD** | Allowlist only; no dark events |
| **Estado** | partial |

### US-18-01 — Reject unknown growth client events
#### T-18-01-01 — 400 on non-allowlist + test  
**Cursor:** growth.controller/service only.

### US-18-02 — Instrument CollaborationAccepted → growth first_* 
#### T-18-02-01 — Idempotent first_collaboration_accepted  
**Cursor:** No spam duplicates.

---

### PACK-AI / EPIC-19
Ver catálogo completo y DoD en [`SCELU_3_AI_PLATFORM.md`](./SCELU_3_AI_PLATFORM.md) §19.
Prioridad P0: PACK-AI-01 → 02 → 03 (contracts, explain, fallback).


---

## EPIC-20 — Optimization / Platform

| | |
|--|--|
| **Objetivo** | Redis intro, OTel, N+1 fixes, perf budgets |
| **Deps** | Foundation; scale gates |
| **DoD** | System Arch §19/§16 checklists parciales |
| **Estado** | todo |

### US-20-01 — Introduce Redis taste cache (gate: load)
#### T-20-01-01 — Redis client + taste TTL; fallback memory  
**Cursor:** No Kafka yet; feature-detect REDIS_URL.

### US-20-02 — OpenTelemetry minimal Nest instrumentation
#### T-20-02-01 — OTel SDK optional via env  
**Cursor:** No breaking; default off in local.

### US-20-03 — Fix one documented N+1 in feed/profile
#### T-20-03-01 — Batch query + test  
**Cursor:** Single module only.

---
# §9 — ORDEN DE EJECUCIÓN RECOMENDADO

## 9.1 Ahora → Beta pública

```
EPIC-02 (E11 WS + Helmet)
  → EPIC-09 complete path
  → EPIC-14 accreditation MVP
  → EPIC-15 reputation consume
  → EPIC-11 messaging harden
  → EPIC-06/10 guardrails
  → validate:qa + e2e P0
```

## 9.2 Paralelo seguro (flags off)

EPIC-16 polish · EPIC-18 allowlist · EPIC-04 event naming · EPIC-13 stubs

## 9.3 Post-cert / escala

EPIC-08 StoryGraph · EPIC-19 AI CB · EPIC-20 Redis/OTel · extract services (System Arch §25)

```mermaid
gantt
  title Scelu implementation waves
  dateFormat  YYYY-MM-DD
  section P0
  E11 Auth WS           :a1, 2026-07-20, 7d
  Collab complete       :a2, after a1, 5d
  Trust accreditation   :a3, after a2, 7d
  section P1
  Messaging harden      :b1, after a1, 5d
  DNA events canon      :b2, 2026-07-20, 3d
  section P2
  Redis taste           :c1, after a3, 5d
  StoryGraph schema     :c2, after a3, 7d
```

---

# §10 — ADRs DE IMPLEMENTACIÓN

### I-ADR-001 — Trunk-based + task branches
Decisión: una task ≈ un PR.  
Trade-off: más PRs / menos riesgo.

### I-ADR-002 — No migrar a Redux/NativeWind
Decisión: Zustand + Expo Router + theme tokens.  
Justificación: evolve; prompt tech list = referencia no mandato.

### I-ADR-003 — Un dominio por PR
Decisión: prohibido multi-epic commits.  
Justificación: Playbook restricciones.

### I-ADR-004 — Flags antes que UI OS
Decisión: backend → flag → UI (PRODUCT_PRINCIPLES).  

### I-ADR-005 — Tests en la misma task
Decisión: no “test follow-up” PRs para lógica de dominio.  

### I-ADR-006 — Documentación mínima por cambio de contrato
Decisión: A5 / types / playbook story note.  

### I-ADR-007 — Cursor Block obligatorio en task P0
Decisión: toda task P0 del playbook incluye Cursor Block; tasks nuevas deben añadirlo.

### I-ADR-008 — Media/Auth unificación = EPIC-02 + media tasks E11
Decisión: no diluir en EPIC-20.

---

# §11 — ANTI-PATTERNS DE EJECUCIÓN

| ID | Prohibido |
|----|-----------|
| XAP-01 | Implementar una épica entera en una sesión |
| XAP-02 | Modificar Discover + Billing en el mismo PR |
| XAP-03 | Activar `discoverAsiBadge` “para ver” |
| XAP-04 | Soft-lock Discover en Premium task |
| XAP-05 | Dejar TODO / any / commented-out code |
| XAP-06 | Cambiar tab bar u orden de tabs |
| XAP-07 | Duplicar CreativeDNA schema |
| XAP-08 | Escribir Reputation desde billing |
| XAP-09 | Introducir Kafka “porque el doc target lo dice” sin gate |
| XAP-10 | Cambiar estilos globales en feature PR |
| XAP-11 | Commits sin conventional commit |
| XAP-12 | PR sin test cuando toca state machine / money / auth |
| XAP-13 | Renombrar affinity→ASI |
| XAP-14 | Nueva dependencia npm sin justificación en task |

---

# §12 — CHECKLISTS OPERATIVOS

## 12.1 Antes de pedir a Cursor

- [ ] Task ID elegido  
- [ ] Deps tasks done  
- [ ] Flag impact entendido  
- [ ] Archivos objetivo listados  

## 12.2 Después de Cursor

- [ ] Diff solo archivos esperados  
- [ ] Typecheck package  
- [ ] Tests nuevos green  
- [ ] Manual smoke del UC  
- [ ] Docs si contrato  
- [ ] Commit conventional  
- [ ] PR template DoD  

## 12.3 Security per task

- [ ] Authz checked  
- [ ] DTO validation  
- [ ] No secrets committed  
- [ ] No IDOR on new IDs  
- [ ] Rate limit considered if public write  

## 12.4 Observability per feature story

- [ ] Log on failure paths  
- [ ] Domain/growth event if Blueprint requires  
- [ ] No PII in logs  

## 12.5 Performance per UI task

- [ ] No extra re-render loops  
- [ ] Lists virtualized if long  
- [ ] Images sized  
- [ ] Queries batched  

---

# APÉNDICE A — Matriz Story → Módulos código

| Epic | API modules | Mobile paths |
|------|-------------|--------------|
| 02 Auth | `auth`, `supabase`, `chat` gateway | `stores/authStore`, `lib/supabase`, `services/socket` |
| 04 DNA | `creative-identity`, `recommendations` | `onboarding/intent`, DNA panel |
| 06 Discover | `discovery`, `swipes`, `recommendations` | `app/(tabs)/discover` |
| 09 Collab | `collaborations` | `app/collaborations` |
| 10 Feed | `feed`, `ads` | `app/(tabs)/feed` |
| 14 Trust | `trust` | collab detail / settings |
| 16 Premium | `monetization`, `billing`, `entitlements`, `premium-analytics` | `app/premium`, components/premium |
| 18 Growth | `growth`, `retention` | RetentionHomePanel |

# APÉNDICE B — Estimaciones agregadas (orden)

| Wave | Tasks foco | Horas eng. approx |
|------|------------|-------------------|
| E11 Auth | T-02-02-* + Helmet | 14–20h |
| Collab+Trust NSM | T-09-02 + T-14-* | 24–40h |
| Guardrails | T-06-01, T-16-02, T-18-01 | 6–10h |
| Platform Redis/OTel | T-20-* | 12–20h |

# APÉNDICE C — Release / versionado app

1. Completar wave DoD  
2. `validate:*` green  
3. Tag `vX.Y.Z`  
4. Flags staging matrix (E08)  
5. Store/OTA solo con cert path  

# APÉNDICE D — Plantilla PR

```markdown
## Task
T-XX-YY-ZZ

## Summary
- 

## DoD
- [ ] compiles
- [ ] tests
- [ ] docs
- [ ] no domain leak
- [ ] flags safe

## Risk
-

## Rollback
flag off / revert
```

# APÉNDICE E — Cómo añadir una nueva Task al playbook

1. Identificar Epic + Story  
2. Estimar ≤4h; si mayor, partir  
3. Listar archivos exactos  
4. Escribir Cursor Block completo  
5. Tests + obs + security bullets  
6. Actualizar matriz deps si aplica  
7. Commit `docs(playbook): add T-...`

---

## CIERRE

Este Implementation Playbook es el **manual operativo oficial** para construir Scelu con Cursor AI.

Flujo canónico:

**Epic → Story → Task → Cursor Block → Code → Tests → DoD → Conventional Commit → PR.**

Si no hay Task ID, **no se implementa**.  
Si la Task contradice Blueprint o System Architecture, **no se implementa**.  
Si el PR toca dos épicas, **se rechaza**.

Calidad > velocidad teatral. El Core Loop y el NSM mandan.
