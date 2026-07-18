# SCELU 3.0 — SYSTEM ARCHITECTURE

# Enterprise Architecture Constitution · Constitución Oficial de Arquitectura

| Campo | Valor |
|-------|--------|
| **Versión** | **1.0.0** |
| **Fecha** | 2026-07-18 |
| **Estado** | Normativo · Arquitectura física/lógica |
| **Dominio** | [SCELU_3_PRODUCT_BLUEPRINT.md](./SCELU_3_PRODUCT_BLUEPRINT.md) v3.1 — **inmutable** |
| **Producto** | Scelu 3.0 · Display: Creaap |
| **Horizonte** | 10 años · cloud-agnostic |
| **Principio maestro** | La arquitectura implementa el dominio. Nunca al revés. |

---

## Jerarquía de autoridad técnica

1. Product Constitution (`docs/prompts/00.md`)
2. Product Blueprint v3.1 (dominio, loop, NSM, eventos de negocio)
3. **Este System Architecture Constitution**
4. Contratos A1–A10 / Threat Model / Roadmap
5. Código e IaC

**Regla:** ningún ADR de infra puede cambiar NSM, Core Loop, Affinity≠ASI, Free NSM ungated, ni 5 tabs.

## Criterio de aceptación

Un equipo Senior (Backend, Mobile, SRE, Data, Security) debe poder desplegar, operar y extender Scelu usando **solo** este documento + Blueprint, sin reinterpretar el dominio.

## Índice

| # | Sección |
|---|---------|
| 0 | Estado actual → Target (Strangler) |
| 01 | System Overview |
| 02 | High Level Architecture |
| 03 | Physical Architecture |
| 04 | Logical Architecture |
| 05 | Microservices |
| 06 | API Platform |
| 07 | Backend for Frontend |
| 08 | Event Driven Architecture |
| 09 | Database Architecture |
| 10 | Cache Strategy |
| 11 | Search Architecture |
| 12 | Media Platform |
| 13 | Authentication |
| 14 | Authorization |
| 15 | AI Platform |
| 16 | Observability |
| 17 | Security |
| 18 | CI/CD |
| 19 | Performance |
| 20 | Resilience |
| 21 | Monitoring |
| 22 | Disaster Recovery |
| 23 | Architecture Decision Records |
| 24 | Anti-Patterns |
| 25 | Roadmap Tecnológico |

---

# §0 — ESTADO ACTUAL → TARGET (STRANGLER)

La Constitución **no** ordena un big-bang a microservicios. Alinea Blueprint ADR-005 (evolve) con el stack objetivo.

| Dimensión | Hoy (MVP / private beta) | Target (V1–V2 / escala) |
|-----------|--------------------------|-------------------------|
| Deploy unit | Monolito Nest modular `apps/api` | Servicios por bounded context + BFF |
| Events | Sync handlers + `RecommendationEvent` | Kafka + Outbox |
| Cache | In-process TTL | Redis cluster |
| Search | SQL `/search` | OpenSearch |
| Media | Local/S3 dual debt (E11) | S3-compatible + CDN + transcoder |
| Auth WS | App JWT only (BR-01) | Parity HTTP/WS (E11 gate) |
| Observability | Logs básicos | OTel + metrics + traces |
| Orchestration | Proceso Node / Docker compose | Kubernetes + Helm + GitOps |

**Gate de extracción de servicio:** p95 saturado · ownership de equipo · DB ya particionable · contrato de eventos estable · NSM path no regresa.

---

# §01 — SYSTEM OVERVIEW

## 01.1 Objetivos

| Objetivo | Métrica |
|----------|---------|
| Implementar Core Loop sin fricción | Latencia UC Discover/Swipe/Collab |
| Proteger NSM Free | 0 paywall en Discover/Feed/Collab/Chat |
| Disponibilidad carrera creativa | SLO API ≥ 99.9% post-V1 |
| Evolución multi-equipo 10 años | Contexts aislados, contratos versionados |
| Cloud agnóstico | Sin lock-in de managed APIs propietarios en dominio |

## 01.2 Restricciones

- Dominio Blueprint inmutable  
- Mobile-first (Expo/RN)  
- API First `/api/v1`  
- No vender reputación/ASI  
- E11 (auth WS + media) antes de beta pública  
- Twelve-Factor; secrets fuera del cliente  

## 01.3 Escalabilidad / Disponibilidad (targets)

| Fase | Usuarios | Disponibilidad API | RPO | RTO |
|------|----------|--------------------|-----|-----|
| MVP | <10k | best-effort | 24h | 8h |
| Beta | <50k | 99.5% | 4h | 2h |
| V1 | 100k–1M | 99.9% | 15m | 1h |
| Global | 10M+ | 99.95% multi-region | 5m | 30m |

## 01.4 Principios de arquitectura

Clean · Hexagonal · DDD · EDA · CQRS *selectivo* · Event Sourcing *selectivo* (StoryGraph/Audit) · API First · Cloud Native · 12-Factor · Zero Trust · Security/Privacy by Design · AI First · IaC · Immutable Infra · GitOps · HA · Fault Tolerance · Observability/Scalability/Resilience by Default.

## 01.5 Trade-offs globales

| Decisión | Ventaja | Desventaja | Riesgo |
|----------|---------|------------|--------|
| Strangler desde monolito | Velocidad + coherencia dominio | Deuda temporal | Extracción prematura |
| Kafka como bus | Replay, fan-out, desacoplo | Ops cost | Over-engineering pre-escala |
| Postgres como SoT | ACID Core Loop | Hot partitions | Mitigar con CQRS reads |
| BFF mobile | Payload mobile-optimal | Capa extra | Mantener contratos thin |

---

# §02 — HIGH LEVEL ARCHITECTURE

## 02.1 C4 Context

```mermaid
C4Context
title Scelu 3.0 — System Context
Person(creator, "Creator", "Creaap mobile/web")
Person(hirer, "Hirer / Brand", "Opportunities")
Person(admin, "Moderator", "Admin console")
System(scelu, "Scelu Platform", "Creative Professional OS")
System_Ext(supabaseAuth, "Identity Provider", "Supabase Auth / OIDC")
System_Ext(stripe, "Payments", "Stripe")
System_Ext(push, "Push Provider", "FCM/APNs")
System_Ext(email, "Email Provider", "Transactional mail")
Rel(creator, scelu, "HTTPS / WSS")
Rel(hirer, scelu, "HTTPS")
Rel(admin, scelu, "HTTPS")
Rel(scelu, supabaseAuth, "Validate JWT / OAuth")
Rel(scelu, stripe, "Billing webhooks")
Rel(scelu, push, "Push")
Rel(scelu, email, "Email")
```

## 02.2 C4 Container (target)

```mermaid
C4Container
title Scelu 3.0 — Containers (Target)
Person(u, "User")
Container(mobile, "Mobile App", "Expo RN")
Container(web, "Web", "Next.js")
Container(adminUi, "Admin UI", "Next.js")
Container(gw, "API Gateway", "NGINX / Ingress")
Container(bffM, "BFF Mobile", "Nest")
Container(bffW, "BFF Web", "Nest")
Container(bffA, "BFF Admin", "Nest")
Container(svc, "Domain Services", "Nest microservices")
Container(kafka, "Kafka", "Event bus")
Container(pg, "PostgreSQL", "SoT per service DB")
Container(redis, "Redis", "Cache / locks / RL")
Container(os, "OpenSearch", "Search")
Container(s3, "Object Storage", "S3-compatible")
Container(ai, "AI Platform", "Inference + features")
Container(otel, "Observability", "OTel/Prometheus/Grafana")
Rel(u, mobile, "UI")
Rel(mobile, gw, "HTTPS/WSS")
Rel(gw, bffM, "route")
Rel(bffM, svc, "gRPC/REST internal")
Rel(svc, kafka, "produce/consume")
Rel(svc, pg, "SQL")
Rel(svc, redis, "cache")
Rel(svc, os, "index")
Rel(svc, s3, "media")
Rel(svc, ai, "rank/match")
Rel(svc, otel, "telemetry")
```

## 02.3 Interacciones lógicas

```
Mobile/Web/Admin
    → Ingress / API Gateway (TLS, WAF, RL)
        → BFF (agg, authn context, mobile shaping)
            → Domain Microservices (sync commands)
            → Kafka (async facts)
                → Consumers: Search indexer, AI features, Notifications, Analytics, Reputation
            → Redis / Postgres / OpenSearch / S3
        → Realtime Gateway (WS/SSE)
    → CDN (media)
```

## 02.4 Matriz de comunicación (resumen)

| From → To | Sync | Async |
|-----------|------|-------|
| BFF → Identity/Profile/Discovery/… | REST/gRPC | — |
| Discovery → AI Ranking | gRPC | Kafka `discovery.signals` |
| Collaboration → Trust | — | `collaboration.completed` |
| Trust → Reputation | — | `accreditation.verified` |
| Economy → (no Reputation write) | entitlements read | billing events |
| All → Notifications | — | domain events |
| All → Analytics | — | facts + metrics |

---

# §03 — PHYSICAL ARCHITECTURE

## 03.1 C4 Deployment (referencia cloud-agnóstica)

```mermaid
flowchart TB
  subgraph Edge
    DNS[DNS Anycast]
    CDN[CDN]
    WAF[WAF / DDoS]
  end
  subgraph RegionA[Region Primary]
    IG[Ingress Controller NGINX]
    subgraph K8s[Kubernetes Cluster]
      NS_edge[ns: edge - gateway/bff]
      NS_core[ns: core - domain services]
      NS_data[ns: data - operators optional]
      NS_obs[ns: observability]
      NS_jobs[ns: jobs - workers]
    end
    PG[(PostgreSQL HA)]
    RD[(Redis HA)]
    KF[Kafka HA]
    OS[OpenSearch]
    S3[(Object Storage)]
  end
  subgraph RegionB[Region Secondary - DR]
    PG2[(Postgres Replica / Promote)]
  end
  DNS --> CDN --> WAF --> IG
  IG --> NS_edge --> NS_core
  NS_core --> PG & RD & KF & OS & S3
  PG -.->|async replica| PG2
```

## 03.2 Clusters / Namespaces

| Namespace | Workloads |
|-----------|-----------|
| `edge` | Ingress, API Gateway, BFFs, Realtime GW |
| `core` | Domain microservices |
| `jobs` | Outbox relay, consumers, transcoders |
| `ai` | Model serving, feature jobs |
| `obs` | OTel collector, Prometheus, Grafana, Loki |
| `security` | External Secrets, policy agents |

## 03.3 Pods / Autoscaling

- HPA por CPU/RPS/lag Kafka  
- Discovery/Feed/BFF: scale horizontal agresivo  
- Identity/Payments: scale cuidadoso + PDB  
- Workers: KEDA on consumer lag  

## 03.4 Ingress / LB / Networking

- TLS 1.2+ terminación en Ingress  
- NetworkPolicies default-deny + allowlists  
- Internal mesh opcional (Linkerd/Istio) post-V1  
- Separar plano público vs admin (IP allow / extra auth)  

## 03.5 Multi-región / DR / CDN / DNS

| Capacidad | Estrategia |
|-----------|------------|
| CDN | Media + static web |
| DNS | Health-checked failover |
| Multi-region | Active-passive → active-active reads V2 |
| DR | §22 |

## 03.6 Coste aproximado (orden de magnitud, cloud genérico)

| Fase | Est. mensual infra* |
|------|---------------------|
| MVP (compose/single region small) | $50–300 |
| Beta K8s small | $800–2.5k |
| V1 HA | $5k–20k |
| Multi-region 10M | $50k+ |

\*Excluye egress media masivo y LLM inference.

---

# §04 — LOGICAL ARCHITECTURE

## 04.1 Capas (Hexagonal)

```
┌─────────────────────────────────────────┐
│ Adapters In: HTTP/WS/BFF/Consumers      │
├─────────────────────────────────────────┤
│ Application: Use Cases / Commands/Queries│
├─────────────────────────────────────────┤
│ Domain: Aggregates / Policies / Events  │
├─────────────────────────────────────────┤
│ Adapters Out: PG / Redis / Kafka / S3   │
└─────────────────────────────────────────┘
```

## 04.2 Ownership / Boundaries

Ownership = Bounded Context del Blueprint §06.  
**Database-per-service** en target. En monolito actual: *schema modules lógicos* + disciplina de no joins cross-context en código nuevo.

## 04.3 Dependencias permitidas

```
BFF → Services (fan-out)
Services → own DB
Services → Kafka (produce)
Services → Redis
Services → AI (read models / inference)
Services ↛ other service DB
Economy ↛ Reputation writes
Mobile ↛ PG/Kafka
```

## 04.4 CQRS / Event Sourcing (cuándo)

| Patrón | Dónde | Por qué |
|--------|-------|---------|
| CQRS | Discover candidates, Feed timeline, Analytics, `/monetization/me` | Lecturas calientes ≠ writes |
| Event Sourcing | StoryGraph timeline, Audit, Accreditation trail | Replay + dispute |
| CRUD + events | Profile, Posts, Subscriptions | Simplicidad |

---
# §05 — MICROSERVICES

Cada servicio mapea un Bounded Context del Blueprint. Extracción solo con gate §0.

## 05.1 Catálogo

| Service | Responsabilidad | DB | Eventos out (ej.) | Scale axis | Riesgo |
|---------|-----------------|----|-------------------|------------|--------|
| **identity-service** | Auth session app, link IdP, refresh | `identity` | UserRegistered, SessionExpired | sticky low | takeover |
| **profile-service** | Profile CRUD, onboarding arrays | `profile` | ProfileUpdated | read-heavy | IDOR |
| **creativedna-service** | DNA PATCH/GET, seeds | `dna` | CreativeDna* | CPU light | schema drift |
| **discovery-service** | Queue, swipes, affinity orchestration | `discovery` | SwipeRecorded | RPS | farm |
| **feed-service** | Timeline, impressions | `feed` | FeedImpression* | RPS | hot keys |
| **portfolio-service** | PortfolioItem, process mode | `portfolio` | Portfolio* | media fan-in | — |
| **projects-service** | Project aggregates (futuro OS) | `projects` | Project* | — | overlap collab |
| **collaboration-service** | Requests, lifecycle, StoryGraph | `collab` | Collaboration* | write | consistency |
| **trust-service** | Accreditation, disputes, blocks, reports | `trust` | Accreditation*, TrustVerified | write | abuse |
| **reputation-service** | Scores, ASI soft | `reputation` | Reputation*, Asi* | compute | payola attempts |
| **marketplace-service** | Opportunities, listings deferred | `market` | Opportunity* | — | compliance |
| **payments-service** | Stripe/stub, subscriptions | `billing` | Subscription* | low RPS | PCI/webhook |
| **entitlements-service** | Resolve plan+overrides | `billing` or cache | — | hot read | stale cache |
| **notifications-service** | In-app/push/email | `notify` | — consumes many | burst | spam |
| **ai-service** | Ranking, twin, moderation assist | feature store | — | GPU/CPU | bias |
| **search-service** | Query API over OpenSearch | — | consumes index | RPS | stale |
| **media-service** | Upload, sign URL, transcode jobs | `media` meta | MediaReady | IO | malware |
| **analytics-service** | Growth events, funnels | `analytics` | — | ingest | PII |
| **admin-service** | Moderation console API | views | Audit* | low | privilege |
| **audit-service** | Immutable audit log | `audit` | — | append | retention |
| **featureflags-service** | Flags remote config | `flags` / LaunchDarkly-like | FlagChanged | HA | misconfig |
| **realtime-gateway** | WS/SSE fanout | — | — | conn count | auth parity |
| **recommendation-worker** | Taste updates (may merge AI) | — | consumes signals | lag | — |

*Hoy:* la mayoría viven como **módulos Nest** en un deploy. Nombres de servicio = frontera lógica obligatoria en código nuevo (`modules/<context>`).

## 05.2 Plantilla por servicio (contrato mínimo)

Cada servicio **debe** documentar en repo `services/<name>/ARCHITECTURE.md`:

1. Responsabilidad / límites  
2. Dependencias sync/async  
3. Eventos in/out + schemas  
4. DB schema ownership  
5. Endpoints públicos/internal  
6. Escalabilidad (HPA metrics)  
7. Errores canónicos  
8. Versionado API  
9. SLIs + dashboards  
10. Runbook restore  

## 05.3 Ejemplo detallado — discovery-service

| Campo | Valor |
|-------|--------|
| **Responsabilidad** | Candidate generation, swipe recording, affinity request to AI |
| **Límites** | No persiste DNA; no escribe Reputation; no ads placement (feed/ads) |
| **Deps** | profile (read), creativedna seeds (read/cache), ai-service, kafka |
| **DB** | swipes, impressions; **no** profiles table |
| **Endpoints** | `GET /internal/discovery/queue`, `POST /internal/discovery/swipes` |
| **Eventos** | out: `SwipeRecorded`; in: `CreativeDnaConfirmed`, `ProfileUpdated` |
| **Scale** | HPA on RPS + p95; cache candidates in Redis |
| **Errores** | 429 farm; 503 AI degraded → heuristic fallback |
| **Obs** | swipe_rate, queue_latency, fallback_ratio |
| **Coste** | Alto en MAU; dominante CPU ranking |
| **Recuperación** | Replay signals from Kafka; rebuild taste |

## 05.4 Matriz de escalabilidad

| Service | Horizontal | Stateful | Bottleneck |
|---------|------------|----------|------------|
| discovery/feed/bff | Yes | No | CPU/IO |
| identity/payments | Limited | Sessions | Correctness |
| kafka consumers | Yes | Offset | Lag |
| postgres | Vertical + read replicas | Yes | Connections |
| realtime-gw | Yes sticky | Conns | Memory |

## 05.5 Versionado servicios

- API pública semver via Gateway (`v1`)  
- Eventos: schemaId + compatibility FORWARD  
- Deploy: independent; contract tests in CI  

---

# §06 — API PLATFORM

## 06.1 Estilos

| Estilo | Uso |
|--------|-----|
| **REST** | Comandos/CRUD externos `/api/v1` |
| **GraphQL** | Opcional BFF web agregación (no dominio core MVP) |
| **gRPC** | Service-to-service interno |
| **WebSocket** | Chat realtime |
| **SSE** | Digests/notify stream liviano (opcional) |

## 06.2 Contratos

- OpenAPI 3.1 por BFF y por servicio internal  
- Tipos compartidos `@creaap/types` alineados Blueprint  
- **No breaking** en v1: additive only  

## 06.3 Headers

| Header | Uso |
|--------|-----|
| `Authorization: Bearer` | JWT |
| `X-Request-Id` | tracing |
| `X-Idempotency-Key` | POST pagos/collab |
| `X-Client-Platform` | ios/android/web |
| `Accept-Language` | i18n futuro |

## 06.4 Errores

```json
{ "error": { "code": "COLLAB_STATE_CONFLICT", "message": "...", "requestId": "...", "details": {} } }
```

Map HTTP: 400 validation · 401 auth · 403 authz · 404 · 409 conflict · 429 · 503 degraded.

## 06.5 Rate limits

| Scope | Default |
|-------|---------|
| Global IP/user | 120/min (hoy) → token bucket Redis |
| Auth login | stricter |
| Swipe | anti-farm |
| Collab request | anti-spam |
| Admin | separate |

## 06.6 Idempotencia / Paginación / Filtros / Sort / Cache

- Idempotency-Key TTL 24h en Redis para POST críticos  
- Cursor pagination (no offset profundo) en feed/discover  
- Filtros allowlist; sort allowlist  
- Cache-Control en BFF reads; `ETag` perfiles públicos  

---

# §07 — BACKEND FOR FRONTEND

| BFF | Clientes | Responsabilidades | No hace |
|-----|----------|-------------------|---------|
| **bff-mobile** | Expo | Auth context, aggregate Discover card DTO, flag evaluation, payload size, WS ticket | Reglas de dominio / scores inventados |
| **bff-web** | Next public/web | SSR-friendly reads, SEO profile | Write paths sensibles sin auth |
| **bff-admin** | Admin Next | Aggregation moderation queues, audit | Skip AdminGuard |

**Comunicación:** BFF → sync services; subscriptions vía realtime-gw.  
**Evolución:** hoy el monolito Nest **es** BFF+services; separar BFF cuando mobile payload/chattiness lo exija.

```mermaid
sequenceDiagram
  participant M as Mobile
  participant B as BFF Mobile
  participant D as Discovery
  participant A as AI
  participant P as Profile
  M->>B: GET /bff/discover/queue
  B->>D: GetCandidates
  D->>A: Rank(viewer)
  A-->>D: scored ids
  D->>P: Batch profiles
  P-->>D: cards
  D-->>B: candidates+affinity
  B-->>M: mobile DTO + reasons
```

---

# §08 — EVENT DRIVEN ARCHITECTURE

## 08.1 Topología

```
Service TX → Outbox table → Relay → Kafka topic → Consumers → (idempotent) handlers
                                      ↓ fail
                                   DLQ topic → alert → replay
```

## 08.2 Topics (canónicos)

| Topic | Key | Ordering | Producers | Consumers |
|-------|-----|----------|-----------|-----------|
| `identity.events` | userId | per user | identity | profile, analytics |
| `career.events` | userId | per user | profile, dna | discovery, search, growth |
| `discovery.signals` | viewerId | per viewer | discovery | ai, analytics |
| `content.events` | postId | per post | feed/portfolio | search, notify |
| `social.events` | pairHash | per pair | match/follow | notify, messaging |
| `messaging.events` | conversationId | per conv | chat | notify |
| `collaboration.events` | collabId | per collab | collab | trust, growth, notify |
| `trust.events` | userId/collabId | per entity | trust | reputation, notify, admin |
| `reputation.events` | userId | per user | reputation | profile read model |
| `marketplace.events` | opportunityId | per opp | market | search, notify |
| `economy.events` | userId | per user | payments | entitlements cache, analytics |
| `growth.events` | userId | per user | analytics/growth | — |
| `media.events` | assetId | per asset | media | feed, portfolio |
| `*.dlq` | original key | — | relay | ops |

## 08.3 Schemas

- Avro/JSON Schema Registry  
- Campos: eventId, type, occurredAt, producer, aggregateId, schemaVersion, payload, correlationId  
- Types = Blueprint §09 PascalCase  

## 08.4 Delivery semantics

| Aspecto | Política |
|---------|----------|
| Produce | At-least-once via outbox |
| Consume | Idempotent by eventId store |
| Retry | Exponential + jitter |
| DLQ | After N=10 |
| Replay | From offset / time; consumers must tolerate dupes |
| Compensación | Sagas solo collab/payments; no inventar 2PC global |

## 08.5 Event Sourcing selectivo

StoryGraph + Audit + Accreditation trail = event-sourced streams.  
Resto = state + domain events.

---

# §09 — DATABASE ARCHITECTURE

## 09.1 Principios

- PostgreSQL = system of record  
- **Database-per-service** (target)  
- Monolito hoy: un PG con ownership lógico por schema/`/*` module discipline  
- No shared mutable tables cross-service  

## 09.2 Schemas / Ownership (target)

| DB/Schema | Owner service |
|-----------|---------------|
| identity | identity-service |
| profile | profile-service |
| dna | creativedna-service |
| discovery | discovery-service |
| feed | feed-service |
| collab | collaboration-service |
| trust | trust-service |
| reputation | reputation-service |
| billing | payments/entitlements |
| media | media-service |
| analytics | analytics-service |
| audit | audit-service |

## 09.3 Write / Read models

| Write | Read |
|-------|------|
| OLTP aggregates | Discover queue materializado Redis/OS |
| Subscription rows | Entitlements projection |
| Swipes append | Taste profile doc |
| Collab state | Inbox DTO |

## 09.4 Replication / Partitioning / Indexes

- Primary + async replicas (reads BFF)  
- Partition RecommendationEvent / swipes by time  
- Indexes: `(userId, status)`, `(viewerId, createdAt)`, FKs  
- Connection pooling (PgBouncer)  

## 09.5 Transactions / Consistency

- Single-aggregate strong consistency  
- Cross-context: events + eventual  
- Collab accept: TX local; notify async  

## 09.6 Optimización

- Evitar N+1 (AP)  
- EXPLAIN en hot paths  
- Batch profile hydration  
- Vacuum/analyze monitored  

---

# §10 — CACHE STRATEGY (Redis)

| Uso | Key pattern | TTL | Invalidación |
|-----|-------------|-----|--------------|
| Session / refresh meta | `sess:{id}` | align JWT | logout |
| Taste profile | `taste:{userId}` | 5–15m | Swipe/DNA events |
| Discover candidates | `disc:{userId}` | 60–180s | soft TTL |
| Entitlements | `ent:{userId}` | 60s | Subscription* |
| Idempotency | `idem:{key}` | 24h | — |
| Rate limit | `rl:{scope}:{id}` | window | — |
| Distributed lock | `lock:{resource}` | short | release |
| Feature flags | `ff:{key}` | 30s | FlagChanged |

**Queues:** BullMQ/Redis solo jobs efímeros; **no** reemplaza Kafka para hechos de dominio.  
**Riesgo:** thundering herd → jitter TTL; stampede locks.

---

# §11 — SEARCH ARCHITECTURE (OpenSearch)

## 11.1 Índices

| Index | Docs | Campos clave |
|-------|------|--------------|
| `creators` | profiles | disciplines, territory, DNA facets, reputation band |
| `posts` | published posts | tags, author, media type |
| `opportunities` | open opps | skills, location, type |
| `suggest` | completion | usernames, tags |

## 11.2 Sync

Kafka consumers `career/content/marketplace.events` → upsert.  
Reindex job nightly + on-demand.

## 11.3 Ranking / relevancia

BM25 + filters DNA + (futuro) vector kNN embeddings from AI.  
**No** ASI payola en sort.

## 11.4 Features

Autocomplete · Geo (territory) · Semantic (embeddings phase V2) · Highlight.

---

# §12 — MEDIA PLATFORM

```
Client → media-service (authz)
  → Signed PUT URL → S3-compatible
  → Event MediaUploaded → transcoder worker
  → derivatives (image sizes, video posters)
  → CDN signed GET
```

| Aspecto | Política |
|---------|----------|
| Types | allowlist + magic bytes |
| Max size | config per type |
| Virus | async scan queue post-E11 |
| Transcoding | images sharp; video deferred worker |
| Storage | buckets: avatars, posts, private |
| Optimization | WebP/AVIF; adaptive bitrate futuro |
| Recovery | versioned buckets; lifecycle cold |

**E11:** una sola autoridad media (eliminar dual API/Supabase drift).

---
# §13 — AUTHENTICATION

## 13.1 Modelo objetivo

| Capacidad | Diseño |
|-----------|--------|
| Primary IdP | OIDC (Supabase Auth hoy; IdP swappable) |
| API access | JWT short-lived access |
| Refresh | Rotating refresh tokens (server-side store) |
| Mobile | SecureStore / httpOnly where web |
| MFA | TOTP/WebAuthn phase V1+ |
| Passwordless | Magic link / OTP (ya parcial) |
| Biometrics | Device-bound unlock of refresh (client) |
| Device trust | deviceId + risk score future |
| OAuth social | Existing providers via IdP |

## 13.2 Flujos

```mermaid
sequenceDiagram
  participant App
  participant BFF
  participant IdP
  participant Identity
  App->>BFF: login
  BFF->>IdP: password/OAuth
  IdP-->>BFF: IdP JWT
  BFF->>Identity: link/ensure user
  Identity-->>BFF: app access+refresh
  BFF-->>App: tokens
  Note over App,Identity: WS ticket minted with same trust root post-E11
```

## 13.3 Reglas

- Logout: clear local first (Blueprint UC-03)  
- E11: **misma confianza** HTTP y WS (cerrar BR-01)  
- Zero Trust: cada request autentica; no network locality  

## 13.4 Trade-offs

| Opción | +/- |
|--------|-----|
| Solo Supabase JWT everywhere | Simple / acoplamiento IdP |
| App JWT + IdP | Control claims / complejidad hybrid (hoy) |
| Target | App session issued post-IdP verify; WS parity |

---

# §14 — AUTHORIZATION

## 14.1 Modelos

| Modelo | Uso |
|--------|-----|
| **RBAC** | guest, user, premium_entitled (derived), moderator, admin, system |
| **ABAC** | ownership (`resource.ownerId == subject`), plan entitlements, flags, territory (future) |
| **ReBAC** (futuro) | collab membership, org roles |

## 14.2 Policies (ejemplos)

| Policy | Efecto |
|--------|--------|
| `canReadProfile(public\|self\|connected)` | visibility |
| `canSwipe` | authenticated + not blocked |
| `canRequestCollab` | rate + not blocked |
| `canCloseCollab` | participant |
| `canVerifyAccreditation` | participant \| moderator |
| `canViewAnalytics` | owner + entitlement/preview |
| `canModerate` | admin role |
| `EconomyCannotWriteReputation` | hard deny |

## 14.3 Enforcement points

- API Gateway coarse RL  
- BFF authn context  
- Service guards (Nest) fine-grained  
- DB RLS optional defense-in-depth on Supabase tables  

---

# §15 — AI PLATFORM

## 15.1 Componentes

```
Feature Store (batch/stream)
    → Training / Heuristic Config
    → Model Serving (ranking, twin, moderation assist)
    → Explanation API (reasons)
Vector Index (OpenSearch kNN / dedicated)
    ← Embeddings Worker (portfolio, DNA text)
```

## 15.2 Engines

| Engine | Input | Output | Explain |
|--------|-------|--------|---------|
| Recommendation / Ranking | DNA, signals, affinity features | ordered ids + scores | `dna-seed`, factors |
| Matching | pair features | affinity | top reasons |
| Opportunity Twin | brief + portfolio | twinScore | evidence refs |
| Moderation AI | text/media | labels | human review required |
| Career assist | progress gaps | CTA hints | no fake coach LLM until deferred ok |

## 15.3 Serving

- Sync gRPC from discovery (<50ms budget p95)  
- Fallback heuristics if AI down (resilience)  
- Feature store offline daily + online Redis features  

## 15.4 Guardrails

- No training on private DMs without privacy ADR  
- Bias eval LATAM  
- ASI UI gated  
- No payola features  

## 15.5 Coste

Inference ranking = coste variable dominante a escala; cache features agresivo.

---

# §16 — OBSERVABILITY

## 16.1 Stack

OpenTelemetry SDK → Collector → Metrics (Prometheus) · Traces (Tempo/Jaeger) · Logs (Loki) · Grafana.

## 16.2 Correlación

`traceId` / `X-Request-Id` / event `correlationId` end-to-end mobile→BFF→service→Kafka.

## 16.3 Health

| Check | Tipo |
|-------|------|
| `/health/live` | process up |
| `/health/ready` | PG/Redis/Kafka deps |
| Dependency probes | per client |

## 16.4 SLO / SLI / SLA (V1)

| SLI | SLO |
|-----|-----|
| Availability API gateway | 99.9% |
| Discover BFF p95 | < 500ms |
| Swipe success rate | > 99.5% |
| Kafka consumer lag critical topics | < 60s p99 |
| Error ratio 5xx | < 0.1% |

SLA cliente comercial: definir en legal post-V1; no prometer 99.99 sin multi-region.

## 16.5 Checklist observabilidad

- [ ] OTel en BFF + core services  
- [ ] RED/USE dashboards  
- [ ] NSM business dashboard  
- [ ] Alertas paging on SLO burn  
- [ ] Trace sampling 1–10% + always errors  
- [ ] Log PII scrubbing  

---

# §17 — SECURITY

## 17.1 Controles

| Área | Control |
|------|---------|
| Encryption in transit | TLS 1.2+ |
| Encryption at rest | PG/S3/Redis managed encryption |
| Secrets | Vault / cloud secret manager + External Secrets; rotación |
| Network | NetworkPolicies, private subnets, no public PG |
| WAF / DDoS | Edge WAF |
| Headers | Helmet (BR-03), CSP admin/web |
| OWASP API Top 10 | CI checks + reviews |
| Threat detection | Anomaly RL, collab spam, swipe farm |
| Audit | audit-service append-only |
| Supply chain | lockfiles, Dependabot, image scan |

## 17.2 Zero Trust

Authenticate every hop; mTLS service mesh post-V1; least privilege IAM for cloud roles.

## 17.3 Checklist seguridad

- [ ] E11 WS auth parity  
- [ ] Helmet  
- [ ] Media magic-bytes + AV scan  
- [ ] Secrets not in EXPO_PUBLIC  
- [ ] SG-01…17 roadmap gates  
- [ ] Pentest before production (fase 16)  
- [ ] Threat model updated annually  

Ref: `THREAT_MODEL_V1.md`.

---

# §18 — CI/CD

## 18.1 Git

Trunk-based + short PRs; `main` protected; release tags semver.

## 18.2 Pipeline (GitHub Actions)

```
lint → typecheck → unit → contract → build image → scan
  → deploy staging (GitOps) → smoke e2e
  → manual/auto promote prod (canary)
```

## 18.3 Quality gates

- Typecheck packages  
- `validate:security-gates`, `validate:qa`, `validate:monetization`, `validate:plus`  
- Coverage floors on domain policies  
- OpenAPI diff (no breaking)  

## 18.4 Deploy strategies

| Env | Strategy |
|-----|----------|
| Staging | rolling |
| Prod | canary 5%→25%→100% or blue/green for BFF |
| Rollback | Helm revision / GitOps revert < 5 min |
| Flags | kill-switch before code rollback |

## 18.5 IaC / GitOps

Terraform/OpenTofu (cloud) + Helm charts; Argo CD / Flux sync; immutable image tags (digest).

## 18.6 Checklist despliegue

- [ ] Migrations forward-safe  
- [ ] Feature flags default safe  
- [ ] Ready probes green  
- [ ] Dashboards linked in PR  
- [ ] Runbook updated  

---

# §19 — PERFORMANCE

## 19.1 Objetivos

| Superficie | Objetivo |
|------------|----------|
| Mobile TTI Discover | < 3s warm |
| BFF Discover p95 | < 500ms |
| Swipe UI feedback | < 100ms |
| Chat message p95 | < 300ms deliver |
| Media upload init | < 400ms signed URL |
| Search p95 | < 400ms |

## 19.2 Técnicas

CDN · Redis · cursor pagination · batch hydration · compression (gzip/br) · image derivatives · virtualized lists · connection pooling · async non-critical writes · AI timeout+fallback · Kafka async fanout.

## 19.3 Concurrency / Autoscaling

HPA on RPS/latency; worker concurrency limited by PG pool; bulkheads per dependency.

## 19.4 Checklist rendimiento

- [ ] Load test Discover/Swipe before public beta  
- [ ] N+1 guards  
- [ ] Cache hit ratio taste > 80%  
- [ ] Payload mobile budget tracked  

---

# §20 — RESILIENCE

| Pattern | Aplicación |
|---------|------------|
| Timeout | All egress clients |
| Retry + jitter | Idempotent GETs / Kafka produce via outbox |
| Circuit breaker | AI, Search, Stripe |
| Fallback | Heuristic ranking if AI open |
| Bulkhead | Pools aislados PG/Redis/AI |
| Graceful degradation | Read-only mode; hide non-NSM surfaces |
| Shed load | 503 + Retry-After on overload |
| Chaos | Game days staging (kill pod, partition Kafka) |

**Core Loop priority under degrade:** Auth → Discover read → Swipe accept → Chat best-effort → Premium/Ads first to shed.

---

# §21 — MONITORING

## 21.1 Capas de métricas

| Capa | Ejemplos |
|------|----------|
| Backend | RPS, p95, 5xx, saturation |
| Frontend | crash-free, TTI, API error rate |
| Infra | node CPU/mem, disk, network |
| Kafka | lag, ISR, produce fail |
| Redis | hit ratio, evictions |
| PostgreSQL | connections, locks, replication lag |
| IA | inference p95, fallback_ratio |
| Business | NSM, match rate, collab accept, premium convert, dna-seed CTR |

## 21.2 Alertas

Paging: SLO burn, PG down, Kafka lag critical, auth spike 5xx.  
Ticket: cache hit drop, AI fallback high.

---

# §22 — DISASTER RECOVERY

| Elemento | Política MVP | V1 |
|----------|--------------|----|
| PG backups | daily | continuous PITR |
| Snapshots S3 | versioning | cross-region |
| Kafka | multi-AZ | mirror Maker DR |
| Redis | AOF/RDB | rebuild from SoT OK |
| RPO | 24h | 15m |
| RTO | 8h | 1h |
| Restore tests | quarterly | monthly |
| Chaos / failover drill | — | biannual |

**Runbook:** detect → declare incident → promote replica → repoint DNS → verify NSM path → postmortem 72h.

---

# §23 — ARCHITECTURE DECISION RECORDS (SISTEMA)

### S-ADR-001 — Strangler Fig desde monolito Nest
- **Contexto:** Blueprint evolve; stack objetivo microservicios.  
- **Alternativas:** big-bang / status quo eterno / **strangler**.  
- **Decisión:** Monolito modular = deploy actual; servicios = fronteras + extracción por gate.  
- **Trade-off:** dual-run temporal.  

### S-ADR-002 — Kafka como bus de hechos de dominio
- **Decisión:** Target bus; Outbox obligatorio. Pre-escala: outbox→worker in-proc OK.  
- **No:** Redis pub/sub como SoT de eventos.  

### S-ADR-003 — Database-per-service (target)
- **Decisión:** Un writer ownership. Shared PG solo en fase monolito con disciplina.  

### S-ADR-004 — BFF dedicado mobile
- **Decisión:** Separar cuando chattiness lo exija; hoy Nest actúa de BFF.  

### S-ADR-005 — Postgres SoT; OpenSearch proyección
- **Decisión:** Search no es SoT.  

### S-ADR-006 — Redis cache/RL/idempotency; no event bus
- **Decisión:** §10.  

### S-ADR-007 — Cloud agnostic IaC
- **Decisión:** S3-compatible, K8s, PG; evitar APIs de dominio propietarias.  

### S-ADR-008 — CQRS selectivo; ES selectivo
- **Decisión:** Alinea Blueprint C-12.  

### S-ADR-009 — Zero Trust + E11 auth parity gate
- **Decisión:** Beta pública bloqueada sin WS/HTTP parity.  

### S-ADR-010 — Economy isolation from Reputation
- **Decisión:** Network + code policy deny.  

### S-ADR-011 — GitOps + canary
- **Decisión:** §18.  

### S-ADR-012 — AI fallback heuristics
- **Decisión:** Ranking nunca SPOF del Core Loop.  

### S-ADR-013 — Media single authority (E11)
- **Decisión:** Eliminar dual storage.  

### S-ADR-014 — Feature flags as release primitive
- **Decisión:** Kill-switch antes que rollback binario.  

---

# §24 — ANTI-PATTERNS (ARQUITECTURA)

| ID | Prohibido |
|----|-----------|
| SAP-01 | Monolitos ocultos (mega-service sin boundary) |
| SAP-02 | Bases de datos compartidas mutables entre services |
| SAP-03 | Acoplamiento fuerte sync chains >2 hops sin budget |
| SAP-04 | Lógica de dominio duplicada en BFF/mobile |
| SAP-05 | Eventos sin schemaVersion |
| SAP-06 | Consultas N+1 en hot paths |
| SAP-07 | Dependencias circulares de servicios |
| SAP-08 | Servicios gigantes multi-context |
| SAP-09 | APIs inconsistentes error/pagination |
| SAP-10 | Hardcoded config/secrets |
| SAP-11 | Kafka como cola de jobs efímeros (usar workers Redis) |
| SAP-12 | Redis como SoT de dominio |
| SAP-13 | Extracción de microservicio sin gate de escala |
| SAP-14 | Chat/AI training sin privacy ADR |
| SAP-15 | Cross-write Economy→Reputation |
| SAP-16 | Deploy sin migración forward-safe |
| SAP-17 | Ignorar DLQ |
| SAP-18 | Public DB / wide-open security groups |

---

# §25 — ROADMAP TECNOLÓGICO

## 25.1 Por fase de producto

| Fase | Arquitectura | Hitos tech |
|------|--------------|------------|
| **MVP (hoy)** | Modular monolith + PG + Socket.IO | Flags, DNA, affinity |
| **E11 / Pre-beta** | Auth WS parity, media authority, Helmet | Cert → public beta path |
| **Beta** | Docker Compose/K8s small, Redis intro, OTel basic | Outbox table |
| **V1** | K8s HA, Redis HA, Kafka, OpenSearch, BFF split start | SLO 99.9%, canary |
| **V2** | Services extracted (discovery, media, collab, notify), AI serving | ES StoryGraph |
| **Regional** | Multi-AZ + read replicas multi-region | CDN global |
| **Global** | Active-active reads, regional Kafka, edge BFF | 99.95% |

## 25.2 Por escala de usuarios

| Usuarios | Debe existir | No aún |
|----------|--------------|--------|
| **100k** | Redis, OTel, PgBouncer, CDN media | Full mesh |
| **1M** | Kafka, OpenSearch, HPA/KEDA, canary | Multi-primary PG |
| **10M** | Service split hot paths, vector search, multi-region reads | Custom proto everything |
| **100M** | Cell architecture, regional isolation, advanced ES | — |

## 25.3 Matriz de extracción sugerida (orden)

1. media-service  
2. notifications-service  
3. discovery-service (+ ai ranking)  
4. realtime-gateway  
5. collaboration + trust  
6. payments/entitlements  
7. search indexer  
8. analytics  

## 25.4 Coste vs valor

Extraer temprano **aumenta** coste ops sin beneficio NSM → prohibido (SAP-13).

---

# APÉNDICE A — Matriz de ownership (resumen)

| Dato | Writer | Readers |
|------|--------|---------|
| Session/User | identity | all via JWT |
| Profile | profile | discovery, search, bff |
| DNA | creativedna | discovery, ai, feed |
| Swipes | discovery | ai, analytics |
| Posts | feed/portfolio | search, bff |
| Collab | collaboration | trust, growth |
| Accreditation | trust | reputation |
| Reputation | reputation | profile read |
| Subscription | payments | entitlements, ads |
| Media meta | media | feed, portfolio |

# APÉNDICE B — Checklists operativos

**Seguridad:** §17.3 · **Observabilidad:** §16.5 · **Deploy:** §18.6 · **Performance:** §19.4

# APÉNDICE C — Relación con monorepo actual

| Path hoy | Rol en Constitución |
|----------|---------------------|
| `apps/api` | Monolito = edge BFF + core modules |
| `apps/mobile` | Client mobile |
| `apps/web`, `apps/admin` | Web/Admin clients |
| `packages/types` | Contratos dominio |
| `supabase/` | IdP + migrations mirror |
| `docs/architecture/*` | Normas |

# APÉNDICE D — Diagrama de secuencia Core Loop (infra)

```mermaid
sequenceDiagram
  participant M as Mobile
  participant B as BFF
  participant D as Discovery
  participant C as Collab
  participant T as Trust
  participant R as Reputation
  participant K as Kafka
  M->>B: Swipe
  B->>D: RecordSwipe
  D->>K: SwipeRecorded
  M->>B: RequestCollab
  B->>C: CreateRequest
  C->>K: CollaborationRequested
  Note over C,T: accept → complete
  C->>K: CollaborationCompleted
  K->>T: consume
  T->>K: AccreditationVerified
  K->>R: consume
  R->>K: ReputationRecalculated
```

---

## CIERRE

Esta es la **Constitución Oficial de Arquitectura de Scelu 3.0**.

Implementa el Product Blueprint; no lo redefine.

Toda decisión de infra debe trazarse a:

**Domain Context → Service Boundary → Data Ownership → Event Contract → SLO → ADR.**

Si un cambio no mejora el Core Loop, la confiabilidad del NSM path, o la operabilidad multi-equipo — **no se construye**.
