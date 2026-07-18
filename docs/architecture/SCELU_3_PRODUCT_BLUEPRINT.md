# SCELU 3.0 — PRODUCT BLUEPRINT

# Canonical Product Constitution · Constitución Técnica Oficial

| Campo | Valor |
|-------|--------|
| **Versión** | **3.1.0** |
| **Fecha** | 2026-07-18 |
| **Estado** | Normativo · Única fuente autorizada |
| **Display brand** | Creaap |
| **Producto interno** | Scelu 3.0 |
| **Categoría** | Creative Professional Operating System |
| **Horizonte** | 15 años · multi-equipo |
| **Deriva de** | [Product Constitution](../prompts/00.md) · Entregas 01–13 · A1–A10 |
| **Anclas de código** | `packages/types`, `scelu.config`, `product.ts`, Prisma |

---

## Jerarquía de autoridad

1. Product Constitution (`docs/prompts/00.md`)
2. **Este Product Blueprint v3.1**
3. Contratos A1–A10 + Entregas firmadas
4. Código (`packages/types`, config, schema Prisma)
5. Prompts / tickets / PRs

Si un PR o prompt contradice (1)–(2) → **STOP** → documentar conflicto → ADR o rechazo.

## Criterio de aceptación

Un ingeniero senior debe poder implementar un módulo nuevo **solo** con este documento + contratos hijos, sin pedir clarificación de producto sobre: categoría, Core Loop, entidades, eventos, reglas, anti-patterns y ownership.

## Índice normativo

| # | Sección |
|---|---------|
| 0 | Contradicciones y resoluciones |
| 01 | Product Philosophy |
| 02 | North Star |
| 03 | Core Loop Oficial |
| 04 | Product Flywheel |
| 05 | Domain Model (DDD) |
| 06 | Bounded Contexts |
| 07 | Ubiquitous Language |
| 08 | User Lifecycle |
| 09 | Domain Events |
| 10 | Business Rules |
| 11 | Use Cases |
| 12 | Product Architecture |
| 13 | Data Architecture |
| 14 | AI Architecture |
| 15 | Security Model |
| 16 | Observability |
| 17 | Performance |
| 18 | Anti-Patterns |
| 19 | Architecture Decision Records |
| 20 | Future Evolution |

---

# §0 — CONTRADICCIONES Y RESOLUCIONES

Formato: Fuentes · Conflicto · Por qué existe · Impacto · Alternativas · Decisión · Justificación.

### C-01 — Categoría: ecosistema profesional vs Creative Professional OS

| | |
|--|--|
| **Fuentes** | Constitución; E12/E13; A9 |
| **Por qué** | Evolución de lenguaje entre fases del proyecto |
| **Impacto** | Roadmaps vanity-social; paywalls sobre Discover |
| **Alternativas** | (a) pro social network (b) portfolio+jobs (c) **OS** |
| **Decisión** | Categoría = **Creative Professional Operating System**. Social / portfolio / marketplace / chat / feed = *superficies*, no la categoría. |
| **Justificación** | Constitución niega copias IG/TikTok/LinkedIn; OS formaliza la misión sin romperla. |

### C-02 — Múltiples loops vs un Core Loop

| | |
|--|--|
| **Fuentes** | Constitución (un ciclo); E01 §8 (4 loops); A7 growth |
| **Decisión** | **Un solo Core Loop (§03)**. Discover / Intent / Trust / Opportunity = fases o reforzadores. |
| **Justificación** | Evita OKRs que optimizan subloops en perjuicio del NSM. |

### C-03 — Affinity vs ASI

| | |
|--|--|
| **Decisión** | Affinity = compatibilidad viewer↔creator. ASI = solidez profesional. Badge off. Nunca alias. |
| **Justificación** | E01 §11; BR-04. |

### C-04 — A4 “CreativeIntent por implementar” vs E05 shipped

| | |
|--|--|
| **Decisión** | DNA **implementado** (`Profile.creativeIntent`, `/creative-identity`). Este Blueprint manda sobre A4 stale. |

### C-05 — Eventos duales (dotted vs `dna_*`)

| | |
|--|--|
| **Decisión** | Catálogo PascalCase §09; aliases legacy; nuevos emisores solo canónicos. |

### C-06 — Shell 5-tabs vs OS latent (flags off)

| | |
|--|--|
| **Decisión** | Tabs = shell canónico (evolve). OS surfaces por flag tras backend. **No** tab Opportunities. |
| **Justificación** | PRODUCT_PRINCIPLES; “evolve don’t rebuild”. |

### C-07 — E11 pendiente; E12/E13 adelantadas

| | |
|--|--|
| **Decisión** | E11 Full-Stack **obligatorio** antes de beta pública. Monetización/PLUS no sustituyen auth WS / media. |
| **Estado** | E11 pending; certificación **partial**. |

### C-08 — Roadmap “phase 11 Premium” vs Prompt 11 Full-Stack

| | |
|--|--|
| **Decisión** | Prompt/Entrega 11 = Full-Stack. En roadmap JSON usar IDs de fase, no solo número. |

### C-09 — NSM proxy (accept) vs definición (acreditación)

| | |
|--|--|
| **Decisión** | Definición producto = accept + close + accreditation. Smoke puede usar proxy hasta Trust runtime. |

### C-10 — Creaap vs Scelu

| | |
|--|--|
| **Decisión** | UI = Creaap; interno = Scelu. Sin rebrand de layout. |

### C-11 — “Plan Plus”

| | |
|--|--|
| **Decisión** | `PlanId` = `free \| pro \| studio \| business`. “Plus” marketing ≠ plan ID. Triad PLUS = StoryGraph / DNA / Trust. |

### C-12 — Hexagonal / CQRS vs monolito Nest actual

| | |
|--|--|
| **Fuentes** | Este prompt (Hexagonal/CQRS); Constitución + E06 (evolve) |
| **Alternativas** | (a) rewrite CQRS microservicios (b) status quo sin ports (c) **ports en módulos nuevos + CQRS selectivo** |
| **Decisión** | Hexagonal/ports en módulos nuevos; CQRS solo donde read-model aporte (Discover candidates, analytics). **No** rewrite monolito como prerequisito. |
| **Justificación** | YAGNI + E06; deuda E11 primero. |

### C-13 — Offline First vs “no write queue MVP”

| | |
|--|--|
| **Decisión** | Offline = lectura degradada + retry + diseño idempotente. Write queue = post-MVP explícito (ADR futuro). |
| **Justificación** | E02. |

---

# §01 — PRODUCT PHILOSOPHY

## 01.1 Qué es Scelu

Scelu es un **Creative Professional Operating System**: infraestructura digital que modela la identidad profesional de un creador, la comprende (CreativeDNA), la relaciona (Discover/Match), la potencia (colaboración + herramientas), la convierte en **reputación verificable** y esa reputación en **oportunidades y carrera**.

El contenido existe para representar personas.  
Las personas existen para construir relaciones.  
Las relaciones existen para crear proyectos.  
Los proyectos generan reputación.  
La reputación abre oportunidades.

## 01.2 Qué no es Scelu

| No es | Por qué aparece la tentación | Respuesta normativa |
|-------|------------------------------|---------------------|
| Red social de atención | Feed / Discover | Superficies al servicio del Core Loop; no optimizar dwell |
| Portfolio estático | Perfil / Library | Perfil Vivo = obra + proceso + créditos |
| Marketplace genérico | Economy futuro | Listings con evidencia; no subasta de alcance |
| ATS / CRM frío | Business plan | Entitlement diferido; no identidad del producto |
| Chat app | Connect | Mensajería = medio hacia colaboración |
| Plataforma de anuncios | Ads Free | Ads etiquetadas, free-only, no growth channel |

## 01.3 Problema principal

Los creativos no pueden convertir afinidad de craft en **colaboraciones serias con crédito verificable**. Las redes maximizan atención; los portfolios no conectan; el empleo creativo no confía en likes.

## 01.4 Usuarios (segmentos y JTBD)

| Segmento | Job To Be Done | Éxito observable |
|----------|----------------|------------------|
| Artista emergente | Ser descubierto por afines y lograr una collab | Primera collab verificada |
| Creador en crecimiento | Mostrar proceso/obra y reputación real | Portfolio process + créditos |
| Profesional / hiring | Contratar con evidencia | Opportunity apply-with-evidence |
| Manager / productor | Armar equipos confiables | Trust + Chemistry (futuro) |
| Marca / curador | Talento excepcional regional | Scene / twin match |
| Studio / Business (pago) | Herramientas de escala | Hub / ATS diferidos sin gatear NSM |

## 01.5 Valor diferencial

**Perfil Vivo + Feed Curado por Intención**, sostenidos por:

1. Creative Intent DNA  
2. StoryGraph (crédito narrativo)  
3. Trust Layer (acreditaciones / disputas)  
4. Fair Credit / ASI (trabajo real ≠ popularidad) — ASI UI gated  

Tesis A9: *Scelu convierte intención creativa y trabajo real en reputación verificable y colaboración profesional — no en popularidad.*

## 01.6 Visión a 10 años

Convertirse en la **infraestructura de inteligencia creativa** de referencia (LATAM → global): donde cualquier carrera creativa se modela, acredita y conecta a oportunidades sin pagar por reputación ni alcance.

Horizonte 15 años: multi-equipo, versionado de contratos, bounded contexts estables, eventos como API de integración.

## 01.7 Restricciones innegociables

1. Protagonista = creador, no algoritmo.  
2. Obra ≥ ~70% viewport en Discover.  
3. Exactamente **5 tabs** (Discover, Feed, Create, Connect, Profile).  
4. Free NSM nunca paywalled (Discover, Feed, Collab, Chat).  
5. Reputación / ASI no se compran.  
6. Evolucionar, no reconstruir.  
7. Backend + contrato antes de UI experimental.  
8. Ads: Free only · «Patrocinado» · ratio bajo · flag default off.  
9. Affinity ≠ ASI.  
10. Ethical growth / ethical monetization.

## 01.8 Principios de ingeniería (simultáneos)

DDD · Clean Architecture · EDA · Hexagonal (ports en módulos nuevos) · CQRS *cuando aporte* · SOLID · DRY · KISS · YAGNI · API First · Mobile First · AI First · Privacy/Security by Design · Accessibility First · Offline First *lectura* · Progressive Enhancement · Performance First · HCD · Explainable AI · Trust by Default.

**Validación de feature:** ¿Ayuda al creador? ¿Descubrimiento? ¿Confianza? ¿Menos fricción? ¿Reputación? ¿Colaboración? ¿Más humano? Si “no” → descartar o replantear (Constitución).

---

# §02 — NORTH STAR

## 02.1 North Star Metric (única)

| Campo | Valor |
|-------|--------|
| ID | `verified_collaborations_per_mau` |
| Código | `apps/mobile/src/config/product.ts` → `NORTH_STAR` |
| Definición | Colaboraciones **aceptadas y cerradas** con **acreditación individual completada** ÷ **MAU** |
| Unidad | Ratio (collabs verificadas / usuario activo mensual) |
| Anti-métricas | DAU vanity, dwell, likes brutos, followers, ASI comprado |

**Por qué representa el éxito:** mide el outcome de carrera (trabajo conjunto verificado), no el engagement. Alineado a “transformar afinidad en oportunidades reales”.

## 02.2 North Star Experience

La experiencia que el producto debe maximizar:

> Un creador calibra intención → descubre talento/obra afín → confía por evidencia → conecta → colabora → publica resultado con crédito → gana reputación usable → accede a oportunidades — y regresa por **utilidad**, no por presión de streak.

Nombre de producto: **Perfil Vivo + Feed Curado por Intención**.

## 02.3 North Star Journey

```
Register → Onboard/DNA → Discover → Interest → Living Profile → Trust
  → Connect → Collaborate → Publish+Accredit → Reputation → Opportunity
  → (return) Discover with better intent
```

Cada etapa tiene métrica de apoyo (§02.5). Ninguna etapa es “el producto” por sí sola.

## 02.4 North Star Outcome

**Outcome de usuario:** carrera creativa acelerada por colaboraciones verificables.  
**Outcome de negocio:** red de evidencia (StoryGraph + Trust) que mejora matching y justifica Premium *de herramientas* sin pay-to-win.

## 02.5 Métricas de apoyo (no reemplazan NSM)

| Etapa | KPI |
|-------|-----|
| Intent | DNA calibration rate; `CreativeDnaConfirmed` |
| Discover | Match rate; `dna-seed` CTR |
| Connect | Match → first message |
| Collaborate | Request → accept; close rate |
| Trust | Accreditation ≤ grace 14d |
| Opportunity | Apply-with-evidence rate (flag) |
| Premium | `premium_visited` → `premium_converted` |
| Health | Report rate; collab spam ratio |

## 02.6 Criterio de validación

Cualquier experimento A/B o feature flag que mejore dwell pero **baje** verified collabs / MAU (o trust health) se considera **regresión de producto**, no éxito.

---

# §03 — CORE LOOP OFICIAL (ÚNICO)

## 03.1 Diagrama conceptual

```
┌──────────────────────────────────────────────────────────────────┐
│                     SCELU CORE LOOP (oficial)                     │
│                                                                  │
│  INTENT ──► DISCOVER ──► EVIDENCE ──► TRUST ──► CONNECT          │
│     ▲                                               │            │
│     │                                               ▼            │
│  OPPORTUNITY ◄── REPUTATION ◄── PUBLISH+CREDIT ◄── COLLABORATE │
└──────────────────────────────────────────────────────────────────┘
```

**Regla de módulos:** todo módulo futuro debe fortalecer ≥1 etapa y no degradar Free NSM ni Trust.

## 03.2 Objetivo

Maximizar colaboraciones verificables entre creativos con afinidad de craft e intención profesional.

## 03.3 Entradas

| Entrada | Origen | Persistencia |
|---------|--------|--------------|
| CreativeDNA | Onboarding / `/creative-identity` | `Profile.creativeIntent` |
| Portfolio / proceso | Posts, PortfolioItem, process flag | Post / PortfolioItem / MediaAsset |
| Señales | Swipes, saves, likes, dwell cualificado | Swipe, Save, PostLike, RecommendationEvent |
| Contexto | Disciplina, territorio, rol | Profile + DNA |
| Briefs | Opportunities | Opportunity (+ futuro Twin) |

## 03.4 Acciones (orden canónico)

1. Calibrar DNA (ideal) o arrays legacy si flag off  
2. Descubrir personas/obra (Discover / Feed)  
3. Señalar interés (→ persona · ← contenido · ❤️ obra · save)  
4. Visitar Perfil Vivo  
5. Evaluar confianza (obra, créditos, verificación)  
6. Conectar (match / follow / DM)  
7. Colaborar (request → accept → trabajo)  
8. Publicar resultado + acreditar  
9. Reputación → oportunidades / mejor discover  

## 03.5 Resultados (salidas)

Match · Conversation · Collaboration accepted · Collaboration completed · Accreditation verified · Result Post · Opportunity application · Taste/DNA seeds actualizados

## 03.6 Retroalimentación

Mejor ranking por DNA + señales → menos ruido → collabs de mayor calidad → más evidencia StoryGraph → mejor reputación → mejores oportunidades → retorno por utilidad.

## 03.7 Aprendizaje del sistema

| Señal | Efecto | Explicabilidad |
|-------|--------|----------------|
| DNA seeds | Boost Discover/Feed | reason `dna-seed` |
| Swipes/saves | Taste / Affinity | score en DTO |
| Collabs verificadas | NSM + inputs ASI | factores documentados |
| Negative signals DNA | Penalización | peso −0.7 |
| Growth allowlist | Progress/digest | no dark events |

## 03.8 Eventos mínimos del loop

`CreativeDnaConfirmed` · `SwipeRecorded` · `MatchCreated` · `CollaborationRequested` · `CollaborationAccepted` · `CollaborationCompleted` · `AccreditationVerified` · `PostPublished` · `OpportunityApplied` · `ReputationRecalculated`

## 03.9 Persistencia por etapa

Identity/Career → Discovery signals → Social/Messaging → Collaboration/Trust → Content → Reputation → Economy/Growth (paralelos, no bloqueantes del loop)

## 03.10 Métricas / KPIs del loop

Ver §02. Funnel conversion entre etapas adyacentes; NSM como outcome.

## 03.11 Casos límite

| Caso | Comportamiento |
|------|----------------|
| DNA ausente | Ranking por affinity + onboarding arrays; CTA calibrar |
| Match sin mensaje | Digest / soft nudge; no spam |
| Collab accept sin close | No cuenta NSM; progress CTA a cerrar/acreditar |
| Grace acreditación expirada | Estado `accreditation_overdue`; disputa/policy Trust |
| Usuario Free + ads flag off | Cero slots patrocinados |
| Auth host down | Logout local con timeout; login 503 mapeado |

## 03.12 Errores del loop

| Error | UX | Sistema |
|-------|-----|---------|
| Swipe fail | Toast, no Alert bloqueante | Retry / no double haptic |
| Chat WS JWT mismatch | Error explícito (no silent) | BR-01 → E11 |
| Checkout sin Stripe | Stub local activa plan | `provider: none` |
| Flag OS sin backend | No activar flag | PRODUCT_PRINCIPLES |

## 03.13 Estados del loop (usuario en ciclo)

`intent_missing | discovering | evaluating | connecting | collaborating | verifying | reputational | opportunity_seeking`

Transiciones solo vía acciones/eventos; no “saltar” a opportunity_seeking sin evidencia (salvo browse Opportunities stack).

---

# §04 — PRODUCT FLYWHEEL

```
        ┌──────────── CreativeDNA ────────────┐
        │                                     │
        ▼                                     ▼
   Discover relevance ◄─────────────── Feed intention
        │                                     │
        ▼                                     ▼
   Matching quality                    Sponsored ethics
        │                              (Free only, labeled)
        ▼
   Trust denser ──► Collaborations ──► Reputation
        │                 │                 │
        │                 ▼                 ▼
        │            Premium tools     Marketplace*
        │            (analytics)       (deferred)
        │                 │
        │                 ▼
        │              AI assists
        │                 │
        └─────────────────┴──► mejor DNA / portfolio / evidence
```

\* Marketplace / Coach / ATS = entitlements diferidos.

| Superficie | Cómo fortalece el flywheel | Cómo NO debe crecer |
|------------|---------------------------|---------------------|
| Discover | DNA + affinity → matches | ASI badge prematuro; ads |
| Feed | Intent rerank; obra = evidencia | Dwell vanity |
| CreativeDNA | Seeds + explicación | Forzar wizard eterno |
| Trust | Acreditaciones al cierre | Bypass reputación |
| Reputation | Trabajo real | Compra de score |
| Collaborations | StoryGraph + crédito | Spam requests |
| Premium | Herramientas carrera | Soft-lock Discover |
| Marketplace | Listings con evidencia | Pay-to-win ranking |
| IA | Digest, twin, tips explicables | Fake personalization |
| Analytics | Owner-only insights | Vender alcance |

**Validación flywheel:** cada mejora en una superficie debe tener hipótesis de impacto en etapa adyacente del Core Loop.

---
# §05 — DOMAIN MODEL (DDD)

## 05.1 Propósito

Modelar el Creative Professional OS como dominio explícito: agregados, invariantes, eventos y ownership — independiente de Nest/Expo/Prisma.

## 05.2 Mapa agregado → persistencia actual

| Aggregate Root | Prisma / storage hoy | Context |
|----------------|----------------------|---------|
| `UserAccount` | `User`, `RefreshToken`, `PasswordResetToken` | Identity |
| `CreatorProfile` | `Profile`, `creativeIntent` JSONB, `PortfolioItem`, `ProfileBadge` | Career |
| `Post` | `Post`, `MediaAsset`, `PostLike`, `PostComment` | Portfolio/Content |
| `DiscoverSession` (lógico) | `Swipe`, candidates in-memory/service | Discovery |
| `Match` | `Match`, `Follow` | Community |
| `Collection` | `Collection`, `CollectionItem`, `Save` | Portfolio |
| `Conversation` | `Conversation`, `Message` | Community/Messaging |
| `Collaboration` | `CollaborationRequest` (+ StoryGraph futuro) | Collaboration |
| `Accreditation` | Trust flags / futuros models | Trust |
| `ReputationScore` | `ReputationScore` | Trust/Reputation |
| `Opportunity` | Opportunities module / posts PROJECT-CALL | Marketplace/Opp |
| `Subscription` | `Subscription`, `EntitlementOverride` | Economy |
| `Notification` | `Notification` | Notifications |
| `ModerationCase` | `Report`, `UserBlock`, `VerificationRequest` | Administration |
| `GrowthProgress` | `RecommendationEvent` entityType GROWTH | Analytics/Growth |

## 05.3 Entidades y Value Objects

### Value Objects canónicos

| VO | Reglas | Cardinalidad |
|----|--------|--------------|
| `CreativeDNA` / `CreativeIntentProfile` | `schemaVersion` requerida; un DNA activo por Profile | 1:1 Profile |
| `AffinityScore` | 0–99; explicable | por par viewer-creator |
| `ArtistSignatureIndex` | 0–99; ≠ Affinity; UI gated | por creator |
| `AsiSeedScore` | hint ≤72; ≠ ASI oficial | opcional en DNA |
| `PlanId` | free\|pro\|studio\|business | 1 activo efectivo |
| `EntitlementKey` | catálogo fijo | N por plan |
| `CreditSignature` | participante + rol + evidencia | N por Collaboration |
| `SponsoredSlot` | ratio + label obligatorio | 0..1 por ventana feed |
| `Discipline`, `Territory`, `IndustryRole` | vocabulario tipado | multi |

### Factories

| Factory | Crea | Invariantes |
|---------|------|-------------|
| `CreativeDNAFactory` | DNA desde onboarding/PATCH | schemaVersion; seeds derivados |
| `CollaborationFactory` | Collaboration desde accept | participantes ≥2 |
| `AccreditationFactory` | obligaciones al close | uno por participante |
| `SubscriptionFactory` | sub local/Stripe | plan ≠ free requiere provider path |
| `DiscoverCandidateFactory` | cards | affinity + DNA seeds |

### Repositories (ports)

`UserRepository`, `ProfileRepository`, `CreativeIdentityRepository`, `PostRepository`, `SwipeRepository`, `MatchRepository`, `ConversationRepository`, `CollaborationRepository`, `AccreditationRepository`, `OpportunityRepository`, `SubscriptionRepository`, `ReputationRepository`, `NotificationRepository`, `GrowthEventRepository`, `ModerationRepository`

**Adapter hoy:** Prisma en `apps/api`. Dominio no importa Prisma.

### Domain Services

| Service | Responsabilidad | No debe |
|---------|-----------------|---------|
| `AffinityScoringService` | Compatibilidad viewer↔creator | Renombrarse ASI |
| `AsiComputationService` | Solidez profesional | Exponerse UI sin flag |
| `IntentSeedService` | Seeds + reason `dna-seed` | Mutar Reputation |
| `EntitlementResolver` | Plan + overrides − deferred | Gatear `core.nsm` |
| `FairCreditPolicy` | Anti-farm caps | Vender puntos |
| `SponsorshipPlacement` | Free + ratio + label | Servir a Pro+ |

### Application Services (casos de uso orquestados)

Login, HydrateSession, CalibrateDNA, RecordSwipe, CreateMatch, RequestCollaboration, AcceptCollaboration, CompleteCollaboration, VerifyAccreditation, PublishPost, ActivateSubscription, EmitGrowthEvent, …

### Policies / Specifications

| Policy | Invariante |
|--------|------------|
| `FreeNsmUngatedPolicy` | Discover/Feed/Collab/Chat en free |
| `ReputationNotPurchasablePolicy` | Ningún pago altera score |
| `AccreditationGracePolicy` | 14 días |
| `AsiBadgeGateSpec` | flag + modelo validado |
| `SponsoredEligibilitySpec` | free ∧ flag ∧ ratio |
| `TabBarImmutabilityPolicy` | 5 tabs orden fijo |
| `SingleDnaModelSpec` | un schema CreativeDNA |

### Invariants globales

1. User ↔ Profile activo 1:1  
2. DNA schemaVersion soportada o migrada  
3. Collaboration completed exige camino de accreditation (deuda si flag off)  
4. `affinityScore` permanece en contratos Discover/Feed  
5. Sin Subscription activa → plan efectivo `free`  
6. Un agregado = una transacción de consistencia fuerte; cross-context = eventos  

### Ownership / Lifecycle / Cardinality

| Dato | Owner context | Lifecycle | Cardinality |
|------|---------------|-----------|-------------|
| Auth | Identity | §08 | 1 user |
| DNA | Career | absent→calibrated→stale | 1 |
| Swipes | Discovery | append-only señales | N |
| Messages | Messaging | conversation scoped | N |
| Credits | Trust | pending→verified→disputed | N/collab |
| Plan | Economy | §08 Premium | 1 efectivo |

### Dependencias entre agregados

```
UserAccount → CreatorProfile → CreativeDNA
CreatorProfile → Post / PortfolioItem
Swipe(viewer, targetProfile) → Match?
Match → Conversation?
CollaborationRequest → Collaboration → Accreditation → ReputationScore
Subscription(user) → Entitlements → (gates Premium UI only)
```

**Evolución futura:** extraer Collaboration OS / StoryGraph aggregates sin romper CollaborationRequest actual (strangler).

---

# §06 — BOUNDED CONTEXTS

## 06.1 Mapa

```
Identity ──► Career ──► Discovery ◄──► Portfolio/Content
                │            │
                │            ▼
                │       Community (Match/Follow)
                │            │
                │            ▼
                │       Messaging
                │            │
                └──────────► Collaboration ──► Trust ──► Reputation
                                   │
                                   ▼
                            Projects / Opportunities / Marketplace*
                                   │
                    Economy · AI · Analytics · Search · Notifications · Settings · Admin
```

## 06.2 Catálogo de contextos

### Identity
- **Responsabilidades:** registro, login, sesiones, password reset, link `authId`
- **Límites:** no posee DNA ni Reputation
- **Contratos:** `/auth`, `/auth/supabase`
- **Eventos:** `UserRegistered`, `UserLoggedIn`, `UserLoggedOut`, `SessionExpired`
- **Deps:** Supabase Auth; emite a Career (ensure profile)

### Career
- **Responsabilidades:** Profile, DNA, onboarding, portfolio identity
- **Contratos:** `/profiles`, `/creative-identity`
- **Eventos:** `CreativeDna*`, `ProfileUpdated`, `OnboardingCompleted`
- **Deps:** Identity; consume Economy solo para badges UI premium no score

### Discovery
- **Responsabilidades:** queue, swipes, affinity
- **Contratos:** `/discovery`
- **Eventos:** `SwipeRecorded`, `DiscoverImpressionRecorded`
- **Deps:** Career (DNA seeds), Content (obra en card)

### Portfolio / Content
- **Responsabilidades:** Post, media, feed ranking assistance
- **Contratos:** `/feed`, `/media`, create flows
- **Eventos:** `PostPublished`, `PostLiked`, `PostSaved`

### Community
- **Responsabilidades:** Match, Follow, social graph
- **Eventos:** `MatchCreated`, `FollowCreated`

### Messaging
- **Responsabilidades:** Conversation, Message, WS `/realtime`
- **Límite:** WS hoy = app JWT only (deuda E11)
- **Eventos:** `MessageSent`, `ConversationOpened`

### Collaboration / Projects
- **Responsabilidades:** requests, lifecycle, StoryGraph (flag)
- **Contratos:** `/collaborations`
- **Eventos:** `Collaboration*`

### Trust
- **Responsabilidades:** Accreditation, disputes, blocks, reports, verification
- **Contratos:** `/trust`, `/reports`
- **Eventos:** `Accreditation*`, `TrustVerified`

### Reputation
- **Responsabilidades:** ReputationScore, ASI snapshot soft
- **Límite:** no writable desde Economy
- **Eventos:** `ReputationRecalculated`, `AsiSnapshotUpdated`

### Opportunities / Marketplace
- **Responsabilidades:** briefs, apply, twin (flag); marketplace listing diferido
- **Contratos:** `/opportunities`; entitlement `marketplace.list` diferido
- **Eventos:** `Opportunity*`

### Economy
- **Responsabilidades:** plans, subscriptions, ads, billing stub/Stripe, premium-analytics gate
- **Contratos:** `/monetization`, `/billing`, `/ads`, `/premium-analytics`
- **Eventos:** `Subscription*`, `SponsoredImpressionServed`
- **Límite:** no altera Discover order por pago; no muta Reputation

### AI
- **Responsabilidades:** seeds, scoring assistance, digest hints, twin (conceptual)
- **Límite:** Explainable; no dark AI
- **Deps:** Career, Discovery, Analytics

### Analytics / Growth
- **Responsabilidades:** progress, digest, allowlist events, retention home
- **Contratos:** `/growth`, `/retention`
- **Eventos:** growth allowlist

### Search
- **Contratos:** `/search`
- **Límite:** no redefinir ranking Discover

### Notifications
- **Contratos:** `/notifications`
- **Anti-noise:** caps diarios (A7)

### Settings
- **Responsabilidades:** preferencias UX; entry Premium; logout
- **Límite:** no lógica de dominio

### Administration
- **Contratos:** `/admin`
- **Eventos:** moderation actions (auditoría requerida)

## 06.3 Anti-corruption

| Desde → Hacia | Regla |
|---------------|-------|
| Mobile → Domain | Solo DTOs/API; no recalcular ASI |
| Economy → Reputation | **Prohibido** escribir scores |
| Discovery → Economy | Solo leer plan para ads eligibility |
| Growth → Core Loop | CTAs a etapas incompletas; no spam |

## 06.4 Evolución

Nuevos módulos = nuevo context o extensión con ADR. Prohibido “god module” en Nest que cruce Trust+Economy+Discovery en un service.

---

# §07 — UBIQUITOUS LANGUAGE

Cada término: Definición · Sinónimos prohibidos · Responsabilidad · Ejemplo.

| Término | Definición | Prohibido usar como | Ejemplo |
|---------|------------|---------------------|---------|
| **Scelu** | Producto/OS interno | “la red”, “el social” | Docs, tipos |
| **Creaap** | Marca display | Renombrar APIs | UI copy |
| **Creative Professional OS** | Categoría | “app de creativos” | Pitch |
| **Core Loop** | Ciclo único §03 | “loops” como productos | Roadmaps |
| **CreativeDNA** | Intent profile tipado | tags, bio | PATCH creative-identity |
| **Perfil Vivo** | Profile+obra+proceso+créditos | Behance clone | Profile tab |
| **Feed Curado por Intención** | Orden por DNA+señales | For You vanity | Feed tab |
| **Affinity** | Compatibilidad viewer↔creator | ASI | `affinityScore` |
| **ASI** | Solidez profesional | Affinity | `/asi/me` gated |
| **Match** | Emparejamiento social | Collaboration | Connect |
| **Collaboration** | Proyecto con lifecycle | Chat | `/collaborations` |
| **StoryGraph** | Fases+créditos firmados | Timeline genérico | flag storyGraph |
| **Accreditation** | Crédito verificable al cierre | Like | Trust |
| **Trust Layer** | Accreditations+disputas+verificación | Solo moderation | brand flag |
| **Fair Credit** | Score trabajo real anti-farm | Popularity | IP focus |
| **Opportunity** | Brief profesional | Post social | `/opportunities` |
| **Opportunity Twin** | Brief↔evidencia portfolio | Keyword search | flag |
| **NSM** | verified_collaborations_per_mau | DAU | product.ts |
| **Plan / Entitlement** | Economy gates | Feature flag | plans.catalog |
| **Feature flag** | Kill-switch superficie | Plan | features.ts |
| **Premium** | Herramientas carrera | Alcance comprado | `/premium` |
| **Patrocinado** | Ad nativa etiquetada | Organic boost oculto | SponsoredFeedCard |

**Validación PR:** usar términos de esta tabla en nombres de tipos/eventos; rechazar PRs que introduzcan sinónimos (`creatorScore` por ASI, `plusPlan`, etc.).

---

# §08 — USER LIFECYCLE

## 08.1 Diagrama de estados de cuenta

```
anonymous → registered → (email_unverified?) → active
active → restricted → active
active → deleted (soft)
```

Dentro de `active`:

```
onboarding_incomplete → onboarded
intent_absent → intent_calibrated → intent_stale → intent_recalibrated
```

## 08.2 Hitos de carrera (progression)

| Hito | Condición | Evento | Rol desbloqueado (lógico) |
|------|-----------|--------|---------------------------|
| Registro | User creado | `UserRegistered` | Member |
| Onboarding | arrays/DNA path done | `OnboardingCompleted` | Onboarded |
| Primer descubrimiento | primer swipe útil | `SwipeRecorded` | Discoverer |
| Primera colaboración | accept | `CollaborationAccepted` | Collaborator |
| Primera collab verificada | accreditation done | `AccreditationVerified` | VerifiedCollaborator |
| Primera oportunidad | apply/accept opp | `OpportunityApplied` | OpportunitySeeker |
| Primera reputación scored | ReputationScore | `ReputationRecalculated` | RankedCreator |
| Primer ingreso (pago) | Subscription active paid | `SubscriptionActivated` | PremiumMember |
| Empresa | plan business + org futuro | TBD ADR | Organization |
| Mentor | política futura (no MVP) | TBD | Mentor |
| Embajador | programa growth futuro | TBD | Ambassador |

**Nota:** Mentor/Embajador/Empresa org **no** están inventados en runtime; solo estados futuros permitidos (§20). No gamificar con XP.

## 08.3 Transiciones Premium

`free → active(pro|studio|business) → past_due → canceled → expired`  
También `trialing` (diferido). Provider `none|stripe`.

## 08.4 Errores de lifecycle

| Caso | Manejo |
|------|--------|
| Logout con Auth down | Clear local + timeout signOut |
| Hydrate timeout | clear tokens; isHydrated true |
| Restricted (moderation) | Deny write UCs; read limitado |

## 08.5 Validación

Funnels observan hitos; Growth progress signals: identity, disciplines, dna, portfolio, publish, collab (A7) — % complete, no puntos.

---

# §09 — DOMAIN EVENTS

## 09.1 Contrato de evento

Todo Domain Event oficial:

| Campo | Requisito |
|-------|-----------|
| `eventId` | UUID/ULID único |
| `type` | PascalCase del catálogo |
| `occurredAt` | ISO-8601 |
| `producer` | bounded context |
| `aggregateId` | id del AR |
| `aggregateType` | nombre AR |
| `payload` | schema versionado |
| `schemaVersion` | int |
| `causationId` / `correlationId` | tracing |
| Idempotencia | consumidores dedupe por `eventId` |
| Persistencia | outbox/recomendación/event store según fase |
| Reintentos | at-least-once; handler idempotente |
| Errores | DLQ / log estructurado; no silenciar |

## 09.2 Catálogo (payload mínimo · origen · consumidores)

### Identity
| Evento | Payload | Origen | Consumidores |
|--------|---------|--------|--------------|
| `UserRegistered` | userId, emailHash?, method | Identity | Career(ensure profile), Analytics |
| `UserLoggedIn` | userId, method | Identity | Growth session |
| `UserLoggedOut` | userId | Identity | clear caches |
| `PasswordResetRequested` | userId | Identity | Notify |
| `EmailVerified` | userId | Identity | Career |
| `SessionExpired` | userId | Identity | Mobile hydrate |

### Career / DNA
| Evento | Payload | Origen | Consumidores |
|--------|---------|--------|--------------|
| `CreativeDnaGenerated` | userId, schemaVersion | Career | Discovery seeds, Growth |
| `CreativeDnaConfirmed` | userId, fieldsChanged[] | Career | Discovery, Feed, Growth |
| `ProfileUpdated` | userId, fields[] | Career | Search index |
| `OnboardingCompleted` | userId | Career | Growth |
| `PortfolioItemPublished` | itemId, userId | Career/Content | Feed |
| `PortfolioProcessUpdated` | itemId, stages[] | Career | Analytics |

### Discovery / Content
| Evento | Payload | Origen | Consumidores |
|--------|---------|--------|--------------|
| `SwipeRecorded` | viewerId, targetId, direction, kind | Discovery | Taste, Match? |
| `DiscoverImpressionRecorded` | viewerId, targetId | Discovery | Analytics |
| `PostPublished` | postId, authorId | Content | Feed, Growth |
| `PostLiked` | postId, userId | Content | Taste |
| `PostSaved` | postId, userId, collectionId? | Content | Library |
| `FeedImpressionRecorded` | userId, postId | Content | Analytics |

### Community / Messaging
| Evento | Payload | Origen | Consumidores |
|--------|---------|--------|--------------|
| `MatchCreated` | matchId, userA, userB | Community | Messaging, Notify |
| `FollowCreated` | followerId, followeeId | Community | Growth |
| `ConnectionRequested` | alias lógico de follow/match request si aplica | — | — |
| `ConnectionAccepted` | MatchCreated preferido | — | — |
| `MessageSent` | conversationId, messageId, senderId | Messaging | Notify |
| `ConversationOpened` | conversationId, userId | Messaging | Analytics |

### Collaboration / Trust
| Evento | Payload | Origen | Consumidores |
|--------|---------|--------|--------------|
| `CollaborationRequested` | requestId, from, to | Collaboration | Notify |
| `CollaborationAccepted` | collaborationId | Collaboration | Growth NSM proxy |
| `CollaborationDeclined` | requestId | Collaboration | Analytics |
| `CollaborationStarted` | collaborationId | Collaboration | StoryGraph |
| `CollaborationCompleted` | collaborationId | Collaboration | Trust accreditations |
| `AccreditationRequested` | accreditationId, userId, collabId | Trust | Notify |
| `AccreditationVerified` | accreditationId | Trust | Reputation, NSM |
| `AccreditationDisputed` | accreditationId | Trust | Admin |
| `TrustVerified` | userId, kind | Trust | Profile badge |

### Reputation / Career outcomes
| Evento | Payload | Origen | Consumidores |
|--------|---------|--------|--------------|
| `ReputationRecalculated` | userId, score, factors | Reputation | Profile |
| `AsiSnapshotUpdated` | userId, score | Reputation | gated UI |
| `CareerMilestoneUnlocked` | userId, milestoneId | Career/Growth | Notify |

### Opportunities
| Evento | Payload | Origen | Consumidores |
|--------|---------|--------|--------------|
| `OpportunityPublished` | opportunityId | Opportunities | Search, Notify |
| `OpportunityMatched` | opportunityId, userId, twinScore | AI/Opp | Notify |
| `OpportunityApplied` | applicationId | Opportunities | Notify owner |
| `OpportunityAccepted` | applicationId | Opportunities | Collaboration? |
| `OpportunityFilled` | opportunityId | Opportunities | Analytics |

### Economy
| Evento | Payload | Origen | Consumidores |
|--------|---------|--------|--------------|
| `CheckoutStarted` | userId, plan, interval | Economy | Analytics |
| `SubscriptionActivated` | userId, plan, provider | Economy | Entitlements cache |
| `SubscriptionCanceled` | userId | Economy | Entitlements |
| `PremiumActivated` | alias SubscriptionActivated | — | — |
| `EntitlementOverrideApplied` | userId, key, enabled | Economy | Resolver |
| `SponsoredImpressionServed` | userId, slotId | Ads | Analytics |

### Growth
| Evento | Payload | Origen | Consumidores |
|--------|---------|--------|--------------|
| `OnboardingStarted` | userId | Growth/Mobile | Analytics |
| `FirstCollaborationAccepted` | userId, collabId | Growth | Progress |
| `DigestOpened` | userId, weekKey | Growth | Analytics |
| `PremiumVisited` | userId, surface | Growth | Funnel |
| `PremiumConverted` | userId, plan | Growth | Revenue |
| `SessionCheckIn` | userId, dayKey | Growth | Retention |

## 09.3 Aliases legacy → canónico

| Legacy | Canónico |
|--------|----------|
| `intent.calibrated` | `CreativeDnaConfirmed` |
| `dna_generated` / `creative_dna_generated` | `CreativeDnaGenerated` |
| `dna_confirmed` / `creative_dna_confirmed` | `CreativeDnaConfirmed` |
| `swipe.recorded` | `SwipeRecorded` |
| `collaboration.closed` | `CollaborationCompleted` |
| `accreditation.verified` | `AccreditationVerified` |
| `opportunity.applied` | `OpportunityApplied` |

## 09.4 Persistencia / reintentos (fase actual vs target)

| Fase | Persistencia | Delivery |
|------|--------------|----------|
| Hoy | RecommendationEvent + side effects sync | Sync handlers |
| Target E11+ | Outbox table + worker | At-least-once, idempotent consumers |

**Errores:** handler falla → retry exponencial → DLQ; nunca corromper agregado.

---
# §10 — BUSINESS RULES

Nada implícito. Formato: ID · Contexto · Regla · Validación · Error.

## 10.1 Identity
| ID | Regla | Validación | Error |
|----|-------|------------|-------|
| BR-ID-01 | Sesión inválida limpia tokens locales | hydrate/logout | redirect welcome |
| BR-ID-02 | Logout limpia user Zustand **antes** de red | orden en `logout()` | UI no cuelga |
| BR-ID-03 | HTTP acepta JWT app **o** Supabase | AuthGuard | 401 |
| BR-ID-04 | WS chat solo JWT app hasta E11 | gateway | 401/explicit fail |

## 10.2 Career / DNA
| ID | Regla | Validación | Error |
|----|-------|------------|-------|
| BR-CA-01 | Un solo modelo CreativeDNA | types + PATCH | 400 schema |
| BR-CA-02 | `asiSeedScore` ≤ 72 y ≠ ASI | clamp | ignore overflow |
| BR-CA-03 | Intent weights oficiales | INTENT_SIGNAL_WEIGHTS | — |
| BR-CA-04 | Recalibración emite Confirmed no Generated | first vs next PATCH | — |

## 10.3 Discovery / Feed
| ID | Regla | Validación | Error |
|----|-------|------------|-------|
| BR-DI-01 | RIGHT = like persona; LEFT = interés contenido | swipe API | 400 |
| BR-DI-02 | ❤️ = like obra (post) | feed/discover rail | — |
| BR-DI-03 | Affinity en DTO Discover/Feed | contract tests | break = fail CI |
| BR-DI-04 | ASI badge solo si `discoverAsiBadge` | flag | no call asi/me |
| BR-DI-05 | Un haptic por swipe commit | mobile | — |
| BR-DI-06 | Errores swipe → toast no Alert | UX | — |

## 10.4 Ads
| ID | Regla | Validación | Error |
|----|-------|------------|-------|
| BR-AD-01 | Ads solo Free | EntitlementResolver | skip slot |
| BR-AD-02 | Flag `feedNativeSponsored` default off | env | — |
| BR-AD-03 | Ratio default 20 (min 5) | config | — |
| BR-AD-04 | Label obligatorio «Patrocinado» | UI | reject render |

## 10.5 Collaboration / Trust
| ID | Regla | Validación | Error |
|----|-------|------------|-------|
| BR-CO-01 | Accept requiere request pending | state machine | 409 |
| BR-CO-02 | Complete → camino accreditation | policy | deuda si flag off |
| BR-CO-03 | Grace acreditación 14 días | SCELU_API_CONFIG | overdue state |
| BR-CO-04 | NSM solo con accreditation completed | analytics def | — |
| BR-CO-05 | No bypass Trust para “cerrar a mano” score | code review | AP |

## 10.6 Reputation
| ID | Regla | Validación | Error |
|----|-------|------------|-------|
| BR-RE-01 | Reputation/ASI no comprables | Economy isolation | 403 |
| BR-RE-02 | Adjust solo vía Dispute policy | Trust | 403 |
| BR-RE-03 | Caps anti-farm Fair Credit | FairCreditPolicy | clamp |

## 10.7 Economy / Premium
| ID | Regla | Validación | Error |
|----|-------|------------|-------|
| BR-EC-01 | Plans: free/pro/studio/business @ 0/12/29/79 USD mo | catalog | 400 unknown |
| BR-EC-02 | Free NSM ungated | FreeNsmUngatedPolicy | — |
| BR-EC-03 | Soft paywall only (hub/settings) | UI audit | — |
| BR-EC-04 | Deferred entitlements no runtime enforce | DEFERRED set | — |
| BR-EC-05 | Stub billing `provider:none` puede activar plan local | BillingService | — |
| BR-EC-06 | No soft-lock Discover | UI | AP-08 |

## 10.8 Growth
| ID | Regla | Validación | Error |
|----|-------|------------|-------|
| BR-GR-01 | Client events allowlist only | API | 400 |
| BR-GR-02 | Progress = % señales profesionales no XP | formula | — |
| BR-GR-03 | Caps notify: 1/day tipos ruidosos | A7 table | drop |
| BR-GR-04 | No ads como canal growth | policy | — |

## 10.9 Navigation / UX
| ID | Regla | Validación | Error |
|----|-------|------------|-------|
| BR-UX-01 | Exactamente 5 tabs orden fijo | modules.ts | PR reject |
| BR-UX-02 | Opportunities en stack no tab | routes | — |
| BR-UX-03 | AsyncScreen: loading→error→empty→ready | screens | — |
| BR-UX-04 | WCAG AA; hit ≥44; reduceMotion | a11y | — |

## 10.10 Design
| ID | Regla | Validación | Error |
|----|-------|------------|-------|
| BR-DS-01 | Tokens Amethyst/Coral; zero elevation core | design contract | — |
| BR-DS-02 | Iconoir vía `<Icon />` only | lint/review | — |
| BR-DS-03 | Gradient solo interacción documentada | A3 | — |

## 10.11 Seguridad (producto)
| ID | Regla | Validación | Error |
|----|-------|------------|-------|
| BR-SE-01 | Throttle 120/min global | Nest | 429 |
| BR-SE-02 | Media allowlist + magic bytes | upload | 400 |
| BR-SE-03 | AdminGuard en admin routes | guards | 403 |

---

# §11 — USE CASES

Notación: Actor · Objetivo · Pre · Flujo principal · Alternativos · Errores · Eventos · Persistencia · Resultado.

### UC-01 Registrar cuenta
- **Actor:** Visitante  
- **Objetivo:** Crear identidad  
- **Pre:** App disponible  
- **Principal:** Welcome → register → Identity crea User+Profile → session  
- **Alt:** OAuth provider; needs OTP  
- **Errores:** email taken; Auth down → 503  
- **Eventos:** `UserRegistered`  
- **Persistencia:** User, Profile  
- **Resultado:** registered  

### UC-02 Login
- **Principal:** credentials → session → hydrate me  
- **Alt:** OAuth  
- **Errores:** 401 bad creds; 503 infra  
- **Eventos:** `UserLoggedIn`  
- **Resultado:** active session  

### UC-03 Logout
- **Principal:** confirm → clear user → navigate welcome → local signOut timeout → wipe storage  
- **Errores:** network hang ignorado tras clear  
- **Eventos:** `UserLoggedOut`  
- **Resultado:** guest  

### UC-04 Completar onboarding / DNA
- **Pre:** auth; flag extended opcional  
- **Principal:** chips/arrays → completeOnboarding ± PATCH DNA → Discover  
- **Eventos:** `OnboardingCompleted`, `CreativeDnaGenerated|Confirmed`  
- **Resultado:** onboarded ± calibrated  

### UC-05 Descubrir y swipe
- **Principal:** load queue → impression → swipe → taste update → maybe match  
- **Errores:** toast on fail  
- **Eventos:** `SwipeRecorded`, `MatchCreated?`  
- **Persistencia:** Swipe, Match?  

### UC-06 Consumir Feed y guardar
- **Eventos:** `FeedImpressionRecorded`, `PostLiked`, `PostSaved`  

### UC-07 Visitar Perfil Vivo y conectar
- **Principal:** open profile → obra/DNA panel → follow/match/DM/collab CTA  
- **Eventos:** `FollowCreated` / `MatchCreated`  

### UC-08 Chat post-match
- **Pre:** match; WS auth app JWT  
- **Errores:** WS fail explícito (BR-01)  
- **Eventos:** `MessageSent`  

### UC-09 Solicitar colaboración
- **Eventos:** `CollaborationRequested`  
- **Persistencia:** CollaborationRequest  

### UC-10 Aceptar / declinar colaboración
- **Eventos:** `CollaborationAccepted|Declined`  
- **Resultado:** proxy NSM si accept  

### UC-11 Completar colaboración y acreditar
- **Principal:** complete → AccreditationFactory → verify ≤14d  
- **Eventos:** `CollaborationCompleted`, `AccreditationVerified`  
- **Resultado:** NSM eligible  

### UC-12 Publicar obra / resultado
- **Eventos:** `PostPublished`  
- **Persistencia:** Post, MediaAsset  

### UC-13 Aplicar a Opportunity (flag)
- **Eventos:** `OpportunityApplied` (+ `OpportunityMatched` si twin)  

### UC-14 Activar Premium
- **Principal:** checkout-session → Subscription active → entitlements  
- **Alt:** stub provider none  
- **Eventos:** `CheckoutStarted`, `SubscriptionActivated`, `PremiumConverted`  

### UC-15 Ver Analytics Studio
- **Pre:** entitlement o preview flag  
- **Resultado:** metrics owner-only  

### UC-16 Reportar / bloquear
- **Persistencia:** Report / UserBlock  
- **Resultado:** moderation queue  

### UC-17 Growth digest / return
- **Eventos:** `DigestOpened`, `SessionCheckIn`  
- **Anti:** empty daily push  

### UC-18 Admin moderation action
- **Pre:** AdminGuard  
- **Resultado:** acción auditada; no mute Reputation sin Dispute  

**Cobertura:** cada UC debe tener test de contrato o e2e P0 cuando toque NSM path.

---

# §12 — PRODUCT ARCHITECTURE

## 12.1 Vista de sistema

```
[Expo Mobile/Web] --HTTPS/JSON--> [NestJS /api/v1] --Prisma--> [Postgres]
       |                              |-- JWT validate --> Supabase Auth
       |                              |-- Media --------> Storage (dual debt)
       |                              |-- Billing ------> Stripe stub/skeleton
       +-- Socket.IO /realtime ------> Chat Gateway (app JWT)
```

## 12.2 Capas (Clean + Hexagonal target)

| Capa | Hoy | Target |
|------|-----|--------|
| Experience | Expo Router, flags, TanStack Query | idem |
| Application | Nest modules/services | Use-case services explícitos |
| Domain | implícito en services | Aggregates/policies extractables |
| Infrastructure | Prisma, Supabase, Stripe | Ports/adapters |

## 12.3 Interacciones por capability

| Capability | Componentes |
|------------|-------------|
| Frontend | apps/mobile (primary), web/admin secondary |
| Backend | apps/api Nest modular monolith |
| Database | Postgres via Prisma; supabase migrations mirror |
| Cache | in-proc taste TTL; Redis futuro con métricas |
| Realtime | Socket.IO chat |
| Messaging | Chat module |
| Search | `/search` module |
| Analytics | Growth events + premium-analytics |
| AI | Recommendations + DNA seeds + ASI soft |
| Notifications | `/notifications` + retention types |
| Billing | `/billing` |
| Marketplace | deferred entitlement |
| Premium | `/monetization` + `/premium` UI |
| Trust | `/trust` |
| Moderation | reports + admin |

## 12.4 Dependencias prohibidas

Mobile ↛ Prisma  
Economy ↛ Reputation writers  
Discovery ↛ Stripe  

## 12.5 Evolución

E11 unifica auth WS + media authority. Extracción de servicios solo con carga medida (E01/E06).

---

# §13 — DATA ARCHITECTURE

## 13.1 Ownership por dato

Ver §05. Ownership = bounded context writer único.

## 13.2 Consistency

| Caso | Modelo |
|------|--------|
| Accept collaboration | Strong TX en CollaborationRequest |
| Reputation after accreditation | Eventual via event handler |
| DNA → Discover seeds | Near-real-time invalidate taste |
| Subscription activate | Strong TX Subscription; entitlements read model |

## 13.3 Transactions

Un agregado por transacción. Cross-aggregate: domain event + idempotent consumer.

## 13.4 Indexes (principios)

- FK indexes en userId, status compuestos (`Subscription_userId_status`)  
- Discover candidates: evitar full scan; pools acotados hoy  
- Events: (userId, type, createdAt) para growth  

## 13.5 Read / Write models

| Write | Read |
|-------|------|
| Swipe append | Discover queue DTO con affinity |
| Collaboration state | Inbox lists |
| Subscription | `/monetization/me` resolved entitlements |
| Reputation factors | Profile reputation projection |
| ASI soft cache in factors | `/asi/me` gated |

CQRS ligero: read DTOs ≠ tablas crudas; no event sourcing completo (YAGNI).

## 13.6 Versionado

- DNA `schemaVersion`  
- Event `schemaVersion`  
- API `/api/v1` sin breaking; additive fields OK  

## 13.7 Soft delete / auditoría / historial

- User soft-delete preferido  
- Reports/moderation audit trail requerido (ampliar)  
- Accreditation dispute historial obligatorio cuando Trust on  
- RecommendationEvent como append-only telemetría  

## 13.8 Validación datos

Prisma schema canónico; migrations en `supabase/migrations` espejo. No schema drift silencioso.

---

# §14 — AI ARCHITECTURE — Creative Intelligence Engine

## 14.1 Propósito

Sistema explicable que **aprende señales de intención y comportamiento**, **predice afinidad y (futuro) twin/opportunity fit**, **explica** reasons (`dna-seed`, affinity factors), **nunca** vende reputación.

## 14.2 Qué aprende

- DNA calibrations y estabilidad  
- Swipes/saves/collabs cualificados  
- Negative signals  
- (Futuro) StoryGraph completion quality  

## 14.3 Qué predice

| Predicción | Estado | Uso |
|------------|--------|-----|
| AffinityScore | Activo | Orden Discover/Feed assistance |
| DNA seeds match | Activo | reason `dna-seed` |
| ASI | Soft backend | UI off |
| Opportunity Twin | Flag/contrato | apply evidence |
| Team Chemistry | Flag post-MVP | hint |

## 14.4 Qué explica

Top reasons visibles; no caja negra opaca en superficies usuario. Explainable AI = principio.

## 14.5 Datos utilizados

Profile, DNA, Posts, Swipes, Saves, Collabs, Accreditations, Reputation factors — **mínimo necesario**. No entrenar con chat privado sin ADR privacy.

## 14.6 Evolución

v1 heurísticos → v2 features Fair Credit → v3 modelos con evaluación de sesgo LATAM (disciplina, ciudad, idioma).

## 14.7 Sesgos

- Revisar por disciplina/territorio/idioma  
- Caps vanity engagement  
- Diversity boost leve (peso ASI 0.03)  
- Auditoría humana en disputas  

## 14.8 Privacidad

- Purpose limitation  
- No vender embeddings personales  
- Secrets fuera de EXPO_PUBLIC  
- User delete → cascade policies  

## 14.9 Mejoras por superficie

| Superficie | Mejora AI |
|------------|-----------|
| Discover | seeds + affinity |
| Feed | intent rerank |
| Matching | DNA + collab history futuro |
| Career | digest CTAs a gaps DNA/portfolio/collab |

## 14.10 Anti-AI-patterns

Fake personalization · dark engagement models · ASI payola · training on private DMs without consent ADR.

---

# §15 — SECURITY MODEL

## 15.1 Authentication
- Hybrid HTTP JWT (app | Supabase)  
- WS: app JWT only hasta E11 (BR-01)  
- Logout local-first  

## 15.2 Authorization
- AuthGuard routes privadas  
- AdminGuard admin  
- Owner checks perfiles/analytics  
- IDOR prevention (SG-16)  

## 15.3 Roles (producto)
| Rol | Permisos |
|-----|----------|
| Guest | auth surfaces |
| User | NSM surfaces |
| Premium* | entitlements |
| Moderator/Admin | admin module |
| System | workers |

\* Premium = plan entitlements, no rol de seguridad separado obligatorio.

## 15.4 Privacy
- Privacy by Design  
- Soft delete  
- Minimize PII in logs  
- CreativeDNA sensitive  

## 15.5 Encryption / Secrets
- TLS in transit  
- Secrets en env/CI; no client secrets privilegiados  
- SG-01 credential leak  

## 15.6 Rate limits
- 120 req/min global  
- Auth/collab tighter en roadmap SG  

## 15.7 Fraud / Trust / Abuse
- Collab spam throttle  
- Swipe farm detection  
- Media magic-bytes  
- Fair Credit anti-farm  
- Reports/blocks  
- Threat model: `THREAT_MODEL_V1.md`  
- Gates SG-01…17  

## 15.8 Validación
`pnpm validate:security-gates`; Helmet pendiente (BR-03); pentest fase 16.

---

# §16 — OBSERVABILITY

## 16.1 Logging
Estructurado por requestId/correlationId; sin secrets; niveles info/warn/error.

## 16.2 Tracing
correlationId en domain events; OpenTelemetry target post-E11.

## 16.3 Monitoring / Alertas
API health `/health`; error rate; WS auth fail rate; Auth 5xx; latency p95.

## 16.4 Metrics / Analytics / Funnels
NSM + §02.5; growth allowlist; premium funnel; dna-seed CTR.

## 16.5 Feature flags
`SCELU_*` / `EXPO_PUBLIC_SCELU_*`; default false; kill-switch orden: flags → API revert → OTA.

## 16.6 Experiments
Flags + métricas Core Loop; no experimentos que gateen NSM.

## 16.7 Dashboards
Cert status JSON; roadmap validators; future NSM dashboard.

**Validación:** `pnpm validate:qa`, `validate:roadmap`, `validate:monetization`, `validate:plus`.

---

# §17 — PERFORMANCE

## 17.1 Objetivos (MVP → beta)

| Métrica | Objetivo |
|---------|----------|
| TTI web Discover | < 3s red razonable |
| API p95 lectura Discover/Feed | < 500ms (sin cold) |
| Swipe feedback | < 100ms UI; persist async |
| Memoria mobile | sin leaks en deck virtualizado |
| Batería | menos timers; reduceMotion |
| WS reconnect | backoff; error visible |

## 17.2 Caching
Taste TTL in-proc; QueryClient conservador; CDN media futuro.

## 17.3 Escalabilidad
Pools candidatos acotados; no O(n²) scoring global; Redis/cache compartido cuando métricas lo pidan.

## 17.4 Sync
Pull-to-refresh; no offline write queue MVP.

## 17.5 Query optimization
Índices FK; evitar N+1 en feed/profile; batch where needed (Postgres skill).

## 17.6 Validación
Load smoke en staging antes de public beta; performance phase roadmap 14.

---

# §18 — ANTI-PATTERNS (PROHIBIDO)

| ID | Prohibición | Por qué |
|----|-------------|---------|
| AP-01 | Duplicar lógica de scoring en mobile | Drift Affinity/ASI |
| AP-02 | Duplicar entidades DNA | Dual source of truth |
| AP-03 | Bypass Trust Layer | NSM falso |
| AP-04 | Comprar reputación/ASI/alcance | Ética + moat |
| AP-05 | Modificar Reputation admin informal | Abuse |
| AP-06 | “Editar DNA” sin eventos/version | Auditoría |
| AP-07 | Romper / saltear Core Loop como home | Identidad OS |
| AP-08 | Soft-lock Discover/Feed/Collab/Chat | Constitución NSM |
| AP-09 | Endpoints redundantes mismo UC | DRY/API First |
| AP-10 | Acoplamiento Economy→Reputation | Isolation |
| AP-11 | Nueva tab Opportunities | IA lock |
| AP-12 | Activar flags OS sin backend | UX vacía |
| AP-13 | Alias Affinity↔ASI | Confianza |
| AP-14 | Dark patterns / spam login / streak adicción | Ethical growth |
| AP-15 | Ads sin label / ads a Pro+ | Ethical monetization |
| AP-16 | Rebuild tabs/marca/monolito “porque sí” | Evolve |
| AP-17 | Icon libs fuera de Iconoir/`Icon` | Design |
| AP-18 | Elevation core UI | Design contract |
| AP-19 | Growth events fuera allowlist | Abuse telemetry |
| AP-20 | PlanId `plus` | Catálogo |
| AP-21 | Write queue offline no ADR | Scope |
| AP-22 | CQRS rewrite global | YAGNI |
| AP-23 | Chat privado a training AI sin ADR | Privacy |
| AP-24 | God Nest module cross-context | DDD |

---

# §19 — ARCHITECTURE DECISION RECORDS

Cada ADR: Contexto · Problema · Alternativas · Análisis · Decisión · Consecuencias · Trade-offs · Justificación.

### ADR-001 — Categoría Creative Professional OS
- **Decisión:** OS; superficies subordinadas.  
- **Trade-off:** menos features “social vanity” a corto plazo.  
- **Justificación:** Constitución + A9.

### ADR-002 — Un solo Core Loop
- **Decisión:** §03 único.  
- **Trade-off:** subloops no tienen OKR propio dominante.

### ADR-003 — Affinity ≠ ASI
- **Decisión:** separados; badge off.  
- **Trade-off:** menos “score flashy” en UI.

### ADR-004 — Tab bar 5 inmutable
- **Decisión:** orden fijo.  
- **Trade-off:** Opportunities en stack.

### ADR-005 — Evolve, don’t rebuild
- **Decisión:** monorepo Nest+Expo.  
- **Trade-off:** deuda auth/media hasta E11.

### ADR-006 — Flags default off
- **Decisión:** progressive enhancement.  
- **Trade-off:** OS latent en defaults.

### ADR-007 — NSM verified collabs / MAU
- **Decisión:** definición con acreditación.  
- **Trade-off:** métrica dura hasta Trust runtime.

### ADR-008 — Monetización = herramientas no alcance
- **Decisión:** soft paywall; Free NSM.  
- **Trade-off:** menor ARPU corto vs confianza.

### ADR-009 — PLUS triad brand
- **Decisión:** StoryGraph, DNA, Trust; IP Fair Credit.  

### ADR-010 — Display Creaap / internal Scelu

### ADR-011 — E11 antes de beta pública
- **Decisión:** Full-Stack bloqueante.  
- **Trade-off:** E12/E13 adelantados como contratos.

### ADR-012 — Domain Events PascalCase + aliases

### ADR-013 — Billing stub-first
- **Decisión:** provider none.  

### ADR-014 — Security gates launch
- **Decisión:** SG-* + threat model.  

### ADR-015 — Hexagonal selectivo / CQRS selectivo
- **Decisión:** C-12; no rewrite.  
- **Trade-off:** dominio aún parcialmente anémico; extraer incremental.

### ADR-016 — Offline read-only MVP
- **Decisión:** C-13.  

### ADR-017 — Iconoir + zero elevation
- **Decisión:** E03/E04.  

### ADR-018 — Sponsored free-only labeled
- **Decisión:** E12 ethics.  

---

# §20 — FUTURE EVOLUTION (10–15 años)

## 20.1 Cambios permitidos
- Nuevos bounded contexts con ADR  
- Nuevos eventos additive  
- Nuevos entitlements sin gatear NSM  
- Extracción servicios por carga  
- StoryGraph/Trust/Fair Credit runtime  
- Org accounts / Business ATS cuando contrato  
- IAP/Stripe live  
- Outbox/event bus  
- Multi-region  
- Modelos AI con evaluación de sesgo  

## 20.2 Cambios prohibidos (sin ADR constitucional)
- Reemplazar NSM por dwell  
- Vender reputación/ASI  
- Romper 5 tabs sin experimento aprobado + Blueprint amend  
- Renombrar Affinity→ASI  
- Paywall Core Loop  
- Rebrand layout destructivo “por moda”  
- Entrenar AI con DMs sin privacy ADR  
- Duplicar DNA models  

## 20.3 Versionado y compatibilidad
- Blueprint semver: MINOR = secciones additive; MAJOR = cambio de categoría/NSM/loop  
- API v1 additive; v2 solo con migration guide  
- DNA schemaVersion migraciones forward-safe  

## 20.4 Extensiones previstas
| Extensión | Condición |
|-----------|-----------|
| Collaboration OS full | StoryGraph flag + E11 |
| Marketplace live | entitlement + compliance |
| Career Coach LLM | deferred + ethics |
| Scene Radar LATAM | beta |
| Mentors / Ambassadors | growth program ADR |
| Multiplayer orgs | Business plan |

## 20.5 Escalabilidad
Monolito modular → servicios solo con métricas; read replicas; cache distribuido; media CDN; search index dedicado.

## 20.6 Criterio de longevidad
Si un cambio no se puede explicar con: **Core Loop → Context → UC → Event → Rule → ADR**, no entra al producto.

---

# APÉNDICE A — Mapa a código

| Concepto | Path |
|----------|------|
| NSM / principles | `apps/mobile/src/config/product.ts` |
| Flags mobile | `apps/mobile/src/config/features.ts` |
| Flags API | `apps/api/src/config/scelu.config.ts` |
| Types | `packages/types/src/scelu.ts` |
| Plans | `apps/api/src/modules/entitlements/plans.catalog.ts` |
| PLUS | `plus/scelu-plus-v2.json` |
| Schema | `apps/api/prisma/schema.prisma` |
| Roadmap | `docs/roadmap/scelu-roadmap-v2.json` |
| Threat model | `docs/architecture/THREAT_MODEL_V1.md` |
| Cert | `docs/qa/certification-status.json` |

# APÉNDICE B — Estado (2026-07-18)

| Item | Estado |
|------|--------|
| E01–E10 | Done (cert partial) |
| E11 Full-Stack | **Pending** |
| E12 Monetization | Partial |
| E13 PLUS | Done |
| Blueprint 3.1 | **Normativo** |

# APÉNDICE C — DoD de cumplimiento del Blueprint

- [ ] Todo PR referencia contexto + UC o ADR  
- [ ] Nuevos eventos en §09  
- [ ] Nuevas reglas en §10  
- [ ] No AP-* introducidos  
- [ ] Flags default seguros  
- [ ] NSM path no gateado  

---

## CIERRE

Este documento es la **Constitución Técnica oficial de Scelu 3.0**.

No es una visión. Es el sistema.

Toda implementación futura debe trazarse a:

**Philosophy → North Star → Core Loop → Bounded Context → Domain → Event → Rule → Use Case → ADR.**

Si no se puede trazar, **no pertenece a Scelu**.
