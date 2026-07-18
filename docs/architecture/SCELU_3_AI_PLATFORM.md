# SCELU 3.0 — AI PLATFORM ARCHITECTURE

# Creative Intelligence Engine · Constitución Oficial de Inteligencia Artificial

| Campo | Valor |
|-------|--------|
| **Versión** | **1.1.0** |
| **Fecha** | 2026-07-18 |
| **Estado** | Normativo · Única referencia IA |
| **Dominio** | [Product Blueprint](./SCELU_3_PRODUCT_BLUEPRINT.md) v3.1 |
| **Sistema** | [System Architecture](./SCELU_3_SYSTEM_ARCHITECTURE.md) v1.0 |
| **Ejecución** | [Implementation Playbook](./SCELU_3_IMPLEMENTATION_PLAYBOOK.md) v1.0 · **EPIC-19** |
| **Horizonte** | 10 años |
| **Principio** | La IA potencia el Core Loop. Nunca lo reemplaza ni maximiza dwell. |

---

## Jerarquía de autoridad

1. Product Constitution  
2. Product Blueprint (NSM, Core Loop, Affinity≠ASI, Free NSM, ethics)  
3. System Architecture (ai-service, Kafka, Feature Store placement)  
4. **Este AI Platform Architecture**  
5. Implementation Playbook / código  

**Regla:** ningún modelo puede gatear Discover/Feed/Collab/Chat, vender reputación/ASI, ni ocultar ranking factors.

## Índice

| # | Sección |
|---|---------|
| 0 | Estado actual → Target |
| 1 | Filosofía y misión CIE |
| 2 | Creative Intelligence Engine (core) |
| 3 | Arquitectura C4 / logical |
| 4 | Módulos obligatorios (especificación completa) |
| 3.3–3.5 | C4 Context/Component · matrices dependencia |
| 5 | Recommendation Engine (detalle) |
| 6 | Matching Engine (detalle) |
| 7 | Creative DNA Engine (detalle) |
| 8 | Knowledge Graph |
| 9 | Vector Database |
| 10 | ML platform (Feature Store, training, inference) |
| 11 | Datasets |
| 12 | AI Domain Events |
| 13 | Pipelines / MLOps |
| 14 | Explainable AI |
| 15 | Privacy |
| 16 | Observability |
| 17 | Performance budgets |
| 18 | Security |
| 19 | Cursor implementation packs |
| 20 | ADRs |
| 21 | Anti-patterns |
| 22 | Roadmap IA |
| 23 | Checklists |
| 24 | AI Governance |
| A | Apéndices (matrices, reason codes, packs) |

---

# §0 — ESTADO ACTUAL → TARGET

| Capacidad | Hoy (repo) | Target CIE |
|-----------|------------|------------|
| Ranking | Heurístico affinity + DNA seeds | Ranker versionado + fallback |
| DNA | `CreativeIntentProfile` JSONB + seeds | DNA Engine + embeddings |
| ASI | Soft backend, UI off | Fair Credit features → ASI v1 gated |
| Search | SQL | Hybrid BM25 + kNN |
| Graph | Implícito (Match/Collab) | Knowledge Graph proyectado |
| Feature store | In-proc taste TTL | Online Redis + offline store |
| Serving | Nest `recommendations` | `ai-service` + gRPC budget |
| Explain | `dna-seed` reason | Reason codes + confidence |
| MLOps | — | Registry, drift, canary |

**Strangler:** ampliar `recommendations` / `creative-identity` → extraer `ai-service` con gate de escala (System Arch §25).

---

# §1 — FILOSOFÍA Y MISIÓN

## 1.1 Qué es / qué no es

| CIE SÍ | CIE NO |
|--------|--------|
| Comprender identidad, intención, craft, confianza | Generar posts/arte por el usuario |
| Potenciar Discover/Match/Collab/Career | Chatbot genérico / asistente de ocio |
| Explicar por qué se muestra X | Caja negra de engagement |
| Aprender de trabajo real verificado | Maximizar ads o tiempo de pantalla |
| Fair ranking | Payola / ASI comprable |

## 1.2 Misión operativa

> Convertir señales de **intención + obra + colaboración verificable** en decisiones de ranking/matching/oportunidad **explicables**, que aumenten `verified_collaborations_per_mau` sin degradar confianza.

## 1.3 Principios (no negociables)

Explainable · Responsible · Privacy/Security by Design · Human-Centered · Trust First · Transparency · No dark patterns · No engagement addiction · No algorithmic manipulation · No hidden ranking · Fair ranking · Bias detection/mitigation · Continuous learning · AI Governance · AI Observability.

**Pregunta de diseño:** ¿Esta inferencia ayuda a una colaboración verificable o a una carrera más clara? Si solo aumenta dwell → **rechazar**.

---

# §2 — CREATIVE INTELLIGENCE ENGINE (CORE)

## 2.1 Objetivos

1. Representar al creador (DNA + portfolio + trust signals).  
2. Estimar Affinity (viewer↔creator) y, aparte, ASI (solidez).  
3. Ordenar Discover/Feed con diversidad y exploración ética.  
4. Apoyar Opportunity Twin y collab quality signals.  
5. Explicar cada decisión material al usuario/ops.  
6. Degradar con gracia a heurísticos (nunca SPOF).

## 2.2 Responsabilidades / límites

| Hace | No hace |
|------|---------|
| Features, score, rank, explain, embed | UI product rules / paywalls |
| Emitir AI events | Escribir Reputation por pago |
| Leer proyecciones | Mutar chat privado para train sin ADR |
| Shadow/canary models | Activar ASI badge sin flag producto |

## 2.3 Entradas / salidas

**In:** DNA, profile facets, posts/portfolio meta, swipes/saves/likes, matches, collab outcomes, accreditations, blocks/reports, opportunity briefs, context (time/locale/device class).  

**Out:** candidate scores, reason codes, confidence, embeddings, twin scores, moderation labels (assist), career gap hints, feature vectors.

## 2.4 Diagrama lógico

```mermaid
flowchart TB
  subgraph Ingest
    E[Kafka domain events]
    B[Batch ETL]
  end
  subgraph CIE
    CTX[Context Engine]
    MEM[Memory / Feature Store]
    DNA[Creative DNA Engine]
    ID[Creative Identity Engine]
    KG[Knowledge Graph]
    VEC[Vector Index]
    FE[Feature Assembly]
    RANK[Ranking Engine]
    MATCH[Matching Engine]
    DEC[Decision Engine]
    EXP[Explainability]
    FB[Feedback Engine]
    LEARN[Learning Engine]
  end
  E --> CTX --> FE
  B --> MEM
  DNA --> FE
  ID --> FE
  KG --> FE
  VEC --> FE
  FE --> RANK & MATCH
  RANK --> DEC
  MATCH --> DEC
  DEC --> EXP
  DEC --> Out[BFF / Discovery / Feed / Market]
  Out --> FB --> LEARN --> MEM
```

## 2.5 Aprendizaje

| Loop | Señal | Efecto |
|------|-------|--------|
| Online | swipe/save/collab | taste / bandit weights acotados |
| Offline | daily features | retrain ranker/embeddings |
| Trust | AccreditationVerified | Fair Credit / ASI features |
| Negative | report/block/decline | penalties |

## 2.6 Limitaciones

- Cold start sin DNA → exploration + onboarding CTA (no fake precision).  
- Latencia: ranking p95 budget (§17).  
- Datos LATAM sesgados → evaluación por disciplina/territorio.  
- Sin LLM career coach hasta entitlement + ethics gate (Blueprint deferred).

## 2.7 Escalabilidad

Stateless inferencers HPA; feature cache Redis; ANN index sharded; batch on jobs ns; Kafka lag SLO.

---

# §3 — ARQUITECTURA C4

## 3.1 Container

```mermaid
C4Container
title CIE Containers
Container(bff, "BFF / Discovery", "Nest")
Container(ai, "ai-service", "Nest/Python workers")
Container(fs, "Feature Store", "Redis + warehouse")
Container(kg, "Graph Store", "PG projection / Neo4j later")
Container(vec, "Vector DB", "OpenSearch kNN")
Container(reg, "Model Registry", "MLflow/S3")
Container(kafka, "Kafka", "events")
Rel(bff, ai, "Rank/Match gRPC <50ms budget")
Rel(ai, fs, "online features")
Rel(ai, vec, "kNN")
Rel(ai, kg, "paths/weights")
Rel(ai, reg, "load model version")
Rel(kafka, ai, "signals")
Rel(ai, kafka, "AI events")
```

## 3.2 Sequence — Discover card score

```mermaid
sequenceDiagram
  participant D as Discovery
  participant A as AI Ranking
  participant F as Feature Store
  participant E as Explain
  D->>A: Rank(viewerId, candidateIds[], context)
  A->>F: GetFeatures(viewer, candidates)
  F-->>A: vectors + DNA seeds
  A->>A: score + diversify
  A->>E: BuildReasons
  E-->>A: reasons[]
  A-->>D: ScoredCandidate[] (affinity, reasons, modelVersion)
  Note over D: Fallback heuristics if timeout/circuit open
```

## 3.3 C4 Context — CIE en Scelu

```mermaid
C4Context
title Creative Intelligence Engine — System Context
Person(creator, "Creator", "Mobile/Web Creaap")
Person(ops, "Ops / Moderator", "Admin console")
System(cie, "Creative Intelligence Engine", "Ranking, matching, DNA features, explain")
System_Ext(blueprint, "Domain Services", "Discovery, Feed, Collab, Trust, Opp")
System_Ext(data, "Data Plane", "PG, Redis, OpenSearch, Kafka")
Rel(creator, blueprint, "Discover, Feed, Match")
Rel(blueprint, cie, "Rank/Match/Explain sync")
Rel(cie, data, "Features, vectors, graph")
Rel(ops, cie, "Bias reports, model promote")
Rel(data, cie, "Domain events async")
```

## 3.4 C4 Component — ai-service (target)

```mermaid
C4Component
title ai-service — Internal Components
Container(ai, "ai-service", "Nest + Python workers")
Component(ctx, "Context Engine", "Request context assembly")
Component(mem, "Memory Engine", "Session + taste cache")
Component(fe, "Feature Assembly", "Join online/offline features")
Component(rank, "Ranking Engine", "Score + diversify")
Component(match, "Matching Engine", "Pair compatibility")
Component(dec, "Decision Engine", "Policy + fairness gates")
Component(exp, "Explainability", "Reason builder")
Component(fb, "Feedback Engine", "Implicit labels")
Component(emb, "Embedding Workers", "DNA/portfolio/brief")
Component(mod, "Moderation Assist", "Labels only")
Rel(ctx, fe, "ContextVector")
Rel(mem, fe, "User features")
Rel(fe, rank, "FeatureMatrix")
Rel(fe, match, "PairFeatures")
Rel(rank, dec, "ScoredCandidates")
Rel(match, dec, "MatchScores")
Rel(dec, exp, "Attribution")
Rel(fb, mem, "Update taste")
```

## 3.5 Matriz de dependencias entre módulos

| Módulo | Depende de | Consumido por |
|--------|------------|---------------|
| Context Engine | — | Feature Assembly, Personalization |
| Memory Engine | Feedback, DNA | Feature Assembly, Ranking |
| Creative Identity Engine | Profile, DNA, Portfolio meta | DNA, Matching, Career |
| Creative DNA Engine | Identity, user PATCH | Ranking, Matching, Personalization, Graph |
| Knowledge Graph | Domain events | Discovery AI, Matching, Search |
| Vector DB / embeddings | DNA, posts, briefs | Search, Discovery AI, Twin |
| Feature Assembly | Memory, DNA, Graph, Vector | Ranking, Matching, Prediction |
| Ranking Engine | Features, Personalization | Decision, Recommendation |
| Matching Engine | Features, Graph | Decision, Collab Intel, Twin |
| Decision Engine | Ranking, Matching, Trust | All surfaces (gate) |
| Recommendation Engine | Ranking + Decision + Explain | Discovery, Feed |
| Discovery Engine (AI) | Vector, Graph, DNA | Discovery service |
| Personalization Engine | DNA, Context | Ranking, Feed |
| Prediction Engine | Features, history | Matching, Opp, Collab |
| Trust Intelligence | Reports, collab patterns | Decision, Moderation |
| Reputation Intelligence | Accreditations, StoryGraph | ASI soft, Decision |
| Feedback Engine | Swipes, serves | Learning, Memory |
| Learning Engine | Feedback, datasets | Registry, Feature Store |
| Explainability | All scorers | BFF, mobile ReasonHint |
| Moderation Intelligence | Content signals | Trust, admin |
| Analytics Intelligence | AI events | MLOps, product eval |
| Career / Opp / Portfolio Intel | Identity, DNA, portfolio | Growth, Market |

**Regla:** Decision Engine es **última capa** antes de servir — aplica Free NSM, blocks, exploration caps, anti-payola.

## 3.6 Flujo de datos — batch vs online

```mermaid
flowchart LR
  subgraph Online["Online path (<50ms)"]
    R1[Rank request] --> FS1[Redis features]
    FS1 --> SC[Score heuristic/model]
    SC --> POL[Decision policy]
    POL --> EX[Explain]
  end
  subgraph Async["Async path (seconds–hours)"]
    K[Kafka events] --> ETL[Feature ETL]
    ETL --> WH[Warehouse offline]
    WH --> TR[Train job]
    TR --> REG[Registry]
    REG --> SH[Shadow/Canary]
  end
  subgraph Index["Index path (minutes)"]
    ETL --> VEC[Re-embed]
    VEC --> OS[OpenSearch kNN]
    ETL --> KG[Graph projection]
  end
```

---

# §4 — MÓDULOS OBLIGATORIOS (ESPECIFICACIÓN COMPLETA)

> Plantilla normativa por módulo. Implementación = **MOD-XX** pack en §19.  
> Convención: **Affinity** = compatibilidad viewer↔creator · **ASI** = solidez profesional (separado, UI off).

---

### 4.1 Creative Identity Engine · MOD-01

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Vista unificada y versionada de identidad profesional (profile + DNA + portfolio meta + trust flags). |
| **Responsabilidad** | Agregar snapshots read-only para inferencia; no mutar dominio Profile. |
| **Entradas** | `ProfileUpdated`, `CreativeDnaConfirmed`, posts count, accreditations summary, blocks. |
| **Salidas** | `IdentitySnapshot` (DTO interno), `IdentitySnapshotRefreshed` event. |
| **Modelos** | Rules v1; embedding de bio/tags v2 (opcional). |
| **Datos** | `Profile`, `creativeIntent` JSONB, post aggregates, verified collab count. |
| **Eventos in** | `ProfileUpdated`, `CreativeDnaGenerated`, `CreativeDnaConfirmed`, `AccreditationVerified`. |
| **Eventos out** | `IdentitySnapshotRefreshed`. |
| **Persistencia** | Cache Redis `identity:{userId}` TTL 5m; source of truth = PG Profile. |
| **Escalabilidad** | Invalidate-on-event; batch refresh nightly para inactive churn. |
| **Riesgos** | PII en logs; snapshot stale en cold path. |
| **Métricas** | freshness_p95, cache_hit_ratio, rebuild_latency. |
| **KPIs** | snapshot age < 5m p95; 0 PII leaks en infer logs. |

**Cursor · MOD-01:** `creative-identity/identity-snapshot.service.ts` · port `IdentitySnapshotPort` · tests unit aggregate · **Est.** 4h · **DoD:** snapshot usable por scoring sin N+1 PG.

---

### 4.2 Creative DNA Engine · MOD-02

Ver **§7** (detalle normativo). Resumen operativo:

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Representar, validar y derivar señales de intención creativa (`CreativeIntentProfile`). |
| **Responsabilidad** | CRUD DNA vía `/creative-identity`; seeds; embeddings derivados; **nunca** overwrite silencioso. |
| **Entradas** | PATCH onboarding, explicit calibrations, schema migrations. |
| **Salidas** | Seeds (`feed\|discover\|collaboration\|opportunities`), `dna_emb_v*`, feature vector, reason inputs. |
| **Modelos** | Allowlist enums; hash/embed stub → learned embed v2. |
| **Datos** | `packages/types` `CreativeIntentProfile`; weights `INTENT_SIGNAL_WEIGHTS`. |
| **Eventos** | `CreativeDnaGenerated`, `CreativeDnaConfirmed`, `CreativeDnaUpdated` (alias). |
| **Persistencia** | `Profile.creativeIntent` JSONB; Redis seeds cache. |
| **Escalabilidad** | O(1) read per user; embed async on confirm. |
| **Riesgos** | Sesgo disciplina/territorio; `asiSeedScore` confundido con ASI. |
| **Métricas** | calibration_rate, schema_version mix, seed coverage. |
| **KPIs** | ≥60% MAU con DNA partial+ en beta; bias audit quarterly. |

**Cursor · MOD-02:** existente `creative-identity/*` + `ai/embeddings/dna-embedder.ts` (PACK-AI-06).

---

### 4.3 Recommendation Engine · MOD-03

Ver **§5**. Orquestador de ranking + policy + explain para Discover/Feed.

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Ordenar candidatos por relevancia profesional explicable, con diversidad y exploración ética. |
| **Responsabilidad** | Pipeline L1→L3; emitir `RecommendationServed`; **no** ownership de swipe TX. |
| **Entradas** | candidateIds[], viewer context, features, DNA seeds, blocks. |
| **Salidas** | `ScoredCandidate[]` con `affinityScore`, reasons, confidence, modelVersion. |
| **Modelos** | Heuristic v0 → learned ranker v1; MMR diversity; ε-greedy acotado. |
| **Datos** | Interactions 24m, DNA, portfolio signals, graph neighbors. |
| **Eventos** | in: swipes/saves; out: `RecommendationServed`, `RecommendationAccepted/Rejected`. |
| **Persistencia** | Taste Redis; offline weights warehouse. |
| **Escalabilidad** | ≤100 candidates/request; horizontal inferencers. |
| **Riesgos** | Popularity monoculture; dwell-as-feature (prohibido). |
| **Métricas** | NDCG proxy, diversity@k, exploration_rate, fallback_ratio. |
| **KPIs** | collab_accept uplift vs control; p95 ≤50ms; explain coverage 100%. |

**Cursor · MOD-03:** `recommendations/*` + PACK-AI-01…04, 12.

---

### 4.4 Discovery Engine (AI assist) · MOD-04

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Generar pools de candidatos (seed pools, ANN neighbors, graph hops) para Discovery service. |
| **Responsabilidad** | Candidate generation assist; Discovery service mantiene queue TX e impressions. |
| **Entradas** | viewer DNA, taste, territory, discipline filters soft. |
| **Salidas** | `CandidatePool` { ids[], provenance[], poolVersion }. |
| **Modelos** | Seed overlap; kNN portfolio/dna; graph 1-hop verified collab. |
| **Datos** | OpenSearch indices; graph projection; DNA seeds. |
| **Eventos** | consume `SwipeRecorded`; produce pool metrics internal. |
| **Persistencia** | Precomputed pools optional Redis 1–5m. |
| **Escalabilidad** | Pre-filter cheap; ANN top-K bounded. |
| **Riesgos** | Filter bubble; excluding new creators. |
| **Métricas** | pool_hit_rate, candidate_freshness, overlap_diversity. |
| **KPIs** | unique creators shown/session; cold-start coverage. |

**Cursor · MOD-04:** `discovery/candidate-pool.service.ts` (new) · interface `CandidatePoolPort` · **Est.** 8h.

---

### 4.5 Career Intelligence Engine · MOD-05

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Detectar gaps vs Core Loop (DNA, portfolio, collab) y sugerir CTAs de crecimiento. |
| **Responsabilidad** | Hints only; **no** LLM coach; **no** gamification XP. |
| **Entradas** | Identity snapshot, growth progress, collab history. |
| **Salidas** | `CareerGapHint[]` { gapType, severity, ctaCode, evidence }. |
| **Modelos** | Rule engine v1; sequence model deferred. |
| **Datos** | DNA completeness, process posts ratio, verified collabs. |
| **Eventos** | out: `CareerProgressDetected`. |
| **Persistencia** | Batch digest cache 24h. |
| **Escalabilidad** | Batch nightly per user cohort. |
| **Riesgos** | Nagging UX; false gaps. |
| **Métricas** | cta_click_rate, gap_resolution_30d. |
| **KPIs** | CTA→DNA calibrate rate; 0 coach LLM until ADR. |

**Cursor · MOD-05:** `growth/career-intel.service.ts` · flag `careerDigestHints` · **Est.** 6h.

---

### 4.6 Opportunity Intelligence Engine · MOD-06

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Calcular Opportunity Twin: fit brief estructurado ↔ evidencia portfolio. |
| **Responsabilidad** | twinScore + evidence refs; apply-with-evidence assist. |
| **Entradas** | Opportunity brief, portfolio embeddings, DNA skills. |
| **Salidas** | `TwinScoreResult` { twinScore, evidencePostIds[], confidence, reasons[] }. |
| **Modelos** | Lexical overlap + embedding cosine; calibrated v2. |
| **Datos** | Brief fields, post tags, disciplines, accreditations. |
| **Eventos** | out: `OpportunityMatched`. |
| **Persistencia** | Score cache per (userId, opportunityId) 1h. |
| **Escalabilidad** | Batch precompute for active listings OK. |
| **Riesgos** | False positive twin → spam applies. |
| **Métricas** | apply_with_evidence_rate, hire_proxy, FP rate. |
| **KPIs** | twin precision on labeled sample; flag `opportunityApplyWithEvidence`. |

**Cursor · MOD-06:** PACK-AI-08 · `opportunities/twin-scorer.service.ts`.

---

### 4.7 Trust Intelligence Engine · MOD-07

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Señales de riesgo: spam collab, farm rings, dispute priors. |
| **Responsabilidad** | Assist scores; **humano** decide bans/suspensions. |
| **Entradas** | swipe velocity, collab patterns, reports, graph anomalies. |
| **Salidas** | `trustRiskScore` 0–1, `riskFactors[]`. |
| **Modelos** | Rules + anomaly detection v1; graph clustering v2. |
| **Datos** | Reports, blocks, accreditation disputes, device class aggregates. |
| **Eventos** | consume `ReportCreated`, `CollaborationClosed`. |
| **Persistencia** | Risk features Redis; audit log append-only. |
| **Escalabilidad** | Async enrichment; sync gate only hard blocks list. |
| **Riesgos** | False positives on emerging markets. |
| **Métricas** | precision/recall spam; appeal overturn rate. |
| **KPIs** | FN collab spam < SLO; 0 auto-ban critical. |

**Cursor · MOD-07:** `trust/trust-intel.service.ts` · **Est.** 8h · human-in-loop only.

---

### 4.8 Collaboration Intelligence Engine · MOD-08

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Estimar fit de roles complementarios y (futuro) chemistry hint. |
| **Responsabilidad** | collabFitScore pre-accept; flag `teamChemistryHint` post-MVP. |
| **Entradas** | pair DNA, roles, prior collab graph, availability. |
| **Salidas** | `CollabFitResult` { fitScore, complementarity, reasons[] }. |
| **Modelos** | Role complementarity matrix + Matching dimensions. |
| **Datos** | DNA roles, collab history, Match records. |
| **Eventos** | out: `ProjectRecommended` (futuro OS). |
| **Persistencia** | Ephemeral per request. |
| **Escalabilidad** | Same as Matching. |
| **Riesgos** | Overfitting to past collab cliques. |
| **Métricas** | accept_rate when fit>threshold. |
| **KPIs** | verified collab completion uplift. |

**Cursor · MOD-08:** extend PACK-AI-07 · `ai/matching/collab-fit.service.ts` · **Est.** 5h.

---

### 4.9 Reputation Intelligence Engine · MOD-09

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Features Fair Credit / ASI (**≠ Affinity**); solidez profesional verificable. |
| **Responsabilidad** | `AsiFeatureVector`; soft snapshot; **no** badge UI until flag. |
| **Entradas** | accreditations, StoryGraph completion, portfolio depth, intent consistency. |
| **Salidas** | `AsiFeatureVector`, `ReputationFeaturesUpdated`. |
| **Modelos** | Weighted Fair Credit v1; calibration vs verified collabs. |
| **Datos** | Accreditations, collab phases, process coverage. |
| **Eventos** | consume `AccreditationVerified`, `CollaborationClosed`. |
| **Persistencia** | Feature store offline; soft score cache. |
| **Escalabilidad** | Batch daily; not in hot Discover path v1. |
| **Riesgos** | Vanity metrics inflation; payola. |
| **Métricas** | calibration_error, slice bias by discipline. |
| **KPIs** | ASI correlates verified collab; `discoverAsiBadge` off. |

**Cursor · MOD-09:** `creative-identity/asi.service.ts` (exists) · extend Fair Credit features · **Est.** 6h.

---

### 4.10 Portfolio Intelligence Engine · MOD-10

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Features de calidad/completitud: process coverage, diversity of work, activity rhythm. |
| **Responsabilidad** | portfolioQualityScore as **feature only**; premium insights owner-only. |
| **Entradas** | posts metadata, media types, process flags, collections. |
| **Salidas** | `PortfolioFeatureVector`, optional `SkillPredicted` (explain-only). |
| **Modelos** | Heuristic completeness v1; CV/NLP deferred with consent. |
| **Datos** | Post types, tags, timestamps, process mode flag. |
| **Eventos** | consume `PostCreated`, `PostUpdated`. |
| **Persistencia** | Offline features daily. |
| **Escalabilidad** | Batch; embed posts async. |
| **Riesgos** | Penalizing project-based cadence. |
| **Métricas** | feature_null_rate, owner_insight_engagement. |
| **KPIs** | no reach boost from quality score alone (Decision Engine). |

**Cursor · MOD-10:** `profiles/portfolio-intel.service.ts` · **Est.** 6h.

---

### 4.11 Search Intelligence Engine · MOD-11

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Hybrid search: lexical BM25 + semantic kNN + DNA-aware boosts. |
| **Responsabilidad** | Query understanding light; ranked hits with reasons. |
| **Entradas** | query string, filters, viewer DNA optional. |
| **Salidas** | `SearchHit[]` { id, score, matchType, snippet }. |
| **Modelos** | BM25 + kNN RRF; query embed v2. |
| **Datos** | OpenSearch indices: creators, posts, opportunities. |
| **Eventos** | consume index events; internal search telemetry. |
| **Persistencia** | OpenSearch clusters; index versioned. |
| **Escalabilidad** | p95 kNN ≤40ms; pagination capped. |
| **Riesgos** | Semantic drift; index lag. |
| **Métricas** | NDCG@10 proxy, zero_result_rate, latency. |
| **KPIs** | search→profile_view→match funnel. |

**Cursor · MOD-11:** `search/hybrid-search.service.ts` · OpenSearch client · **Est.** 12h (V1 gate).

---

### 4.12 Moderation Intelligence Engine · MOD-12

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Assist labels text/media toxicity, spam, policy hints. |
| **Responsabilidad** | Labels + confidence; **nunca** auto-ban critical sin humano. |
| **Entradas** | report payload, message/post text hash, media metadata. |
| **Salidas** | `ModerationLabel[]` { category, confidence, modelVersion }. |
| **Modelos** | Heuristic + classifier v1; multimodal deferred. |
| **Datos** | Human labels, appeal outcomes. |
| **Eventos** | consume `ReportCreated`; no train on DMs without ADR. |
| **Persistencia** | Label store restricted access. |
| **Escalabilidad** | Async queue; sync only pre-filter obvious spam. |
| **Riesgos** | Cultural bias LATAM slang; false positives. |
| **Métricas** | P/R per category; appeal overturn. |
| **KPIs** | moderator throughput; 0 auto-ban without policy ADR. |

**Cursor · MOD-12:** PACK-AI-09 · `ai/moderation/assist.ts`.

---

### 4.13 Analytics Intelligence Engine · MOD-13

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Offline eval NSM uplift, funnel AI metrics, experiment analysis. |
| **Responsabilidad** | Measurement only; **no** dark telemetry; **no** product analytics replacement. |
| **Entradas** | AI events, experiment assignments, collab outcomes. |
| **Salidas** | dashboards, experiment reports, promote/rollback recommendations. |
| **Modelos** | CUPED / stratified tests; causal inference deferred. |
| **Datos** | Warehouse AI event tables. |
| **Eventos** | consume all §12 AI events. |
| **Persistencia** | Analytics DB / BI tool. |
| **Escalabilidad** | Batch; near-real-time for SLO dashboards. |
| **Riesgos** | Optimizing wrong metric (dwell). |
| **Métricas** | experiment_power, NSM_proxy_delta. |
| **KPIs** | primary metric = verified_collaborations_per_mau. |

**Cursor · MOD-13:** `apps/api/scripts/ai-experiment-report.ts` · **Est.** 4h.

---

### 4.14 Learning Engine · MOD-14

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Orquestar retrain, eval gates, promote/rollback/canary/shadow. |
| **Responsabilidad** | MLOps scheduler; bias report required to promote. |
| **Entradas** | datasets §11, eval metrics, drift alerts. |
| **Salidas** | model artifacts in registry, deployment manifests. |
| **Modelos** | Training pipelines per model family. |
| **Datos** | Versioned datasets, reproducibility seeds. |
| **Eventos** | out: `BiasAuditCompleted`, `ModelShadowScored`. |
| **Persistencia** | MLflow/S3 registry; `config/ai-models.json`. |
| **Escalabilidad** | GPU jobs isolated; no train on prod DB hot path. |
| **Riesgos** | Silent promote; data leakage. |
| **Métricas** | eval_gate_pass_rate, rollback_count. |
| **KPIs** | 100% promotes with bias report (AI-ADR-011). |

**Cursor · MOD-14:** `config/ai-models.json` + CI train stub · PACK-AI-10, 12 · **Est.** 8h.

---

### 4.15 Feedback Engine · MOD-15

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Mapear acciones usuario → ejemplos etiquetados implícitos para learning. |
| **Responsabilidad** | Label extraction; consent scopes; no creepy inference. |
| **Entradas** | swipes, saves, match accept/decline, collab outcomes, explicit dismiss. |
| **Salidas** | labeled rows to warehouse; taste updates to Memory. |
| **Modelos** | Implicit feedback mapping rules. |
| **Datos** | Interactions with requestId linkage to RecommendationServed. |
| **Eventos** | `RecommendationAccepted`, `RecommendationRejected`, `SwipeRecorded`. |
| **Persistencia** | Warehouse 24m rolling; Redis taste. |
| **Escalabilidad** | Kafka consumer horizontal. |
| **Riesgos** | Positional bias; label noise. |
| **Métricas** | label_volume, serve→action latency. |
| **KPIs** | feedback linkage rate >95% for serves. |

**Cursor · MOD-15:** wire swipe→feedback in `swipes.service.ts` · **Est.** 4h.

---

### 4.16 Context Engine · MOD-16

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Ensamblar contexto de request: surface, locale, time bucket, platform, session. |
| **Responsabilidad** | ContextVector; no cross-app tracking. |
| **Entradas** | HTTP headers, BFF context, surface enum. |
| **Salidas** | `ContextVector` { surface, locale, timeBucket, platform, sessionId }. |
| **Modelos** | None v1 (deterministic). |
| **Datos** | Request metadata only. |
| **Eventos** | none persistent. |
| **Persistencia** | Ephemeral per request. |
| **Escalabilidad** | Negligible CPU. |
| **Riesgos** | Over-contextualization → filter bubble. |
| **Métricas** | context_coverage. |
| **KPIs** | surface-aware weights in Personalization only. |

**Cursor · MOD-16:** `ai/context/context.builder.ts` · **Est.** 2h.

---

### 4.17 Memory Engine · MOD-17

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Short-term session prefs + long-term taste durable features. |
| **Responsabilidad** | Read/write taste; TTL discipline; erase on account delete. |
| **Entradas** | Feedback events, explicit prefs. |
| **Salidas** | user taste vector, recent negatives, session boosts. |
| **Modelos** | Exponential decay on negatives; bounded bandit state. |
| **Datos** | Swipe history aggregated, saves. |
| **Eventos** | consume Feedback; produce feature updates. |
| **Persistencia** | Redis session (short TTL); Redis/warehouse long-term. |
| **Escalabilidad** | Sharded by userId; hot key mitigation. |
| **Riesgos** | Stale taste; GDPR erase miss. |
| **Métricas** | cache_hit, taste_freshness, erase_success. |
| **KPIs** | delete user → 0 taste keys in 24h. |

**Cursor · MOD-17:** `recommendations/taste-profile.service.ts` (exists) + PACK-AI-05 Redis.

---

### 4.18 Decision Engine · MOD-18

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Capa de política post-modelo: blocks, entitlements, exploration caps, fairness, anti-payola. |
| **Responsabilidad** | **Último gate** antes de servir; enforce Free NSM, hide ASI, strip paid boost. |
| **Entradas** | ScoredCandidates, trustRisk, blocks, entitlements, ads rules. |
| **Salidas** | filtered+reordered list, policy audit trail. |
| **Modelos** | Deterministic policy engine (no ML). |
| **Datos** | Block list, feature flags, plan entitlements. |
| **Eventos** | internal policy_applied logs. |
| **Persistencia** | Audit sampled to observability. |
| **Escalabilidad** | O(n) candidates; must stay <5ms. |
| **Riesgos** | Policy drift; accidental payola. |
| **Métricas** | filtered_count, payola_blocked_count. |
| **KPIs** | 0 paid reach in organic score; 100% block enforcement. |

**Cursor · MOD-18:** `ai/decision/decision.engine.ts` · tests payola/block · **Est.** 6h · **P0**.

---

### 4.19 Ranking Engine · MOD-19

Parte integral de Recommendation (§5). Responsabilidad: L1–L3 scoring + MMR + exploration mix.

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Convertir features → affinity scores ordenables. |
| **Entradas** | FeatureMatrix, modelVersion, exploration config. |
| **Salidas** | raw scores pre-policy. |
| **Modelos** | Heuristic weights → learned ranker. |
| **KPIs** | p95 ≤45ms scoring phase; reproducible with seed+version. |

**Cursor · MOD-19:** `recommendations/scoring.service.ts` (exists).

---

### 4.20 Matching Engine · MOD-20

Ver **§6** completo.

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Compatibilidad multi-dimensional viewer↔creator (Affinity craft, goals, complementarity, trust). |
| **Salidas** | matchScore, complementarityScore, reasons[], modelVersion. |
| **KPIs** | match→collab accept uplift; explain coverage 100%. |

**Cursor · MOD-20:** PACK-AI-07.

---

### 4.21 Personalization Engine · MOD-21

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Weight sets por superficie (Discover vs Feed) derivados de DNA + context. |
| **Responsabilidad** | Adjust ranking weights; **≠** addiction/FOMO tuning. |
| **Entradas** | DNA primaryGoal, surface, ContextVector. |
| **Salidas** | `PersonalizationWeights` { discover, feed }. |
| **Modelos** | Rule maps v1; learned weights v2 with guardrails. |
| **Datos** | DNA goals, surface enum. |
| **Eventos** | none. |
| **Persistencia** | Config + per-user overrides explicit only. |
| **Escalabilidad** | Computed per request <1ms. |
| **Riesgos** | Over-personalization bubble. |
| **Métricas** | weight_distribution, cross-discipline exposure. |
| **KPIs** | diversity@k floor maintained. |

**Cursor · MOD-21:** `ai/personalization/weights.service.ts` · **Est.** 4h.

---

### 4.22 Prediction Engine · MOD-22

| Dimensión | Especificación |
|-----------|----------------|
| **Objetivo** | Probabilidades calibradas: collab accept, reply, twin hire proxy. |
| **Responsabilidad** | Ordering assist only; thresholds transparent in ops docs. |
| **Entradas** | pair features, historical outcomes. |
| **Salidas** | `PredictionResult` { prob, calibrated, featureAttribution[] }. |
| **Modelos** | Logistic/heuristic v1 → calibrated GBM v2. |
| **Datos** | Historical match/collab/apply outcomes. |
| **Eventos** | internal only v1. |
| **Persistencia** | Offline model; online lookup table optional. |
| **Escalabilidad** | Batch precompute pairs deferred. |
| **Riesgos** | Uncalibrated probs → bad UX ordering. |
| **Métricas** | Brier score, calibration plot. |
| **KPIs** | used only as tie-breaker after Affinity. |

**Cursor · MOD-22:** `ai/prediction/predict.service.ts` · flag off default · **Est.** 6h.

---

# §5 — RECOMMENDATION ENGINE (DETALLE)

## 5.1 Pipeline

```
Candidate Gen → Feature Join → Score (Affinity model)
  → Policy Filter → Diversity/MMR → Exploration Mix
  → Explain → Serve → Feedback
```

## 5.2 Ranking / Re-ranking

| Stage | Función |
|-------|---------|
| L1 | Cheap filters (block, discipline gate soft) |
| L2 | Affinity model / heuristic |
| L3 | Re-rank: DNA seed boost, freshness, diversity, anti-popularity cap |

## 5.3 Cold start

1. Onboarding arrays / DNA partial → seed pools.  
2. Popularity **within discipline** capped.  
3. Force exploration ε.  
4. CTA calibrate DNA (product), no fake “perfect matches”.

## 5.4 Diversidad / exploración / explotación

- MMR / sliding window discipline diversity.  
- ε-greedy or Thompson **acotado** (ε max config).  
- Exploitation never 100% (anti monoculture).  

## 5.5 Relevancia / freshness / serendipity / decay

| Factor | Regla |
|--------|-------|
| Relevancia | Affinity + DNA overlap |
| Freshness | Half-life posts; no castigar ritmos project-based en ASI |
| Serendipity | Adjacent discipline small boost |
| Decay | Swipe negatives decay affinity features |

## 5.6 Contexto / feedback / explainability

Context Engine surface-aware.  
Feedback: RIGHT/LEFT/❤️/save/dwell cualificado (dwell **no** vanity primary).  
Explain: top-k reason codes (`dna-seed`, `shared-discipline`, `collab-history`, …) + confidence 0–1.

## 5.7 Contrato de salida (API internal)

```ts
type ScoredCandidate = {
  candidateId: string;
  affinityScore: number; // 0–99 contract público
  confidence: number;    // 0–1
  reasons: { code: string; weight: number }[];
  modelVersion: string;
  exploration?: boolean;
};
```

**Prohibido** renombrar `affinityScore` a ASI.

---

# §6 — MATCHING ENGINE (DETALLE)

## 6.1 Dimensiones de compatibilidad

| Dimensión | Señales | Peso guía v1 |
|-----------|---------|--------------|
| Affinity craft | styles, formats, DNA | alto |
| Complementariedad | roles producer↔artist | medio |
| Objetivos | primaryGoal overlap | alto |
| Disponibilidad | availability VO | medio |
| Ubicación/territorio | territory | medio-bajo |
| Experiencia | experienceLevel band | bajo |
| Valores/negatives | negativeSignals | penalización |
| Confianza | blocks=0, prior collabs | gate |
| Especialidad | primaryDiscipline | alto |
| Estilo creativo | creativeStyles | alto |

**Affinity** = matching viewer↔creator.  
**ASI** = no entra como único sort key; feature opcional post-gate.

## 6.2 Salida

`matchScore`, `complementarityScore`, `reasons[]`, `modelVersion`.

## 6.3 Uso

Pre-rank pairs; collab CTA hints; Opportunity Twin input.

---

# §7 — CREATIVE DNA ENGINE (DETALLE)

## 7.1 Nacimiento

Onboarding / PATCH `/creative-identity` → `CreativeDnaGenerated` | `Confirmed` → seeds (`feed|discover|collaboration|opportunities`) → Feature Store.

## 7.2 Evolución / aprendizaje

| Trigger | Cambio |
|---------|--------|
| Explicit PATCH | Confirmed; version++ |
| Implicit (opcional futuro) | Soft suggestions only; **nunca** silent overwrite sin UX |
| Schema migration | schemaVersion bump + migrate |

## 7.3 Validación / sesgos

- Enum allowlists  
- Negative signals weight −0.7 (Blueprint)  
- Audit distribución disciplinas/territorios  
- `asiSeedScore` ≤72 ≠ ASI  

## 7.4 Representación

- Canonical: `CreativeIntentProfile` (`packages/types`)  
- Derived: seed tokens, embedding `dna_emb_v*`  
- Query: GET me; internal GetDnaFeatures(userId)

## 7.5 Influencia

| Superficie | Efecto |
|------------|--------|
| Discover | seed pools + boost + reason `dna-seed` |
| Feed | rerank preference |
| Matching | goal/style dimensions |
| Reputation | intent_consistency feature only (peso bajo ASI) |

## 7.6 Limitaciones

DNA incompleto ≠ usuario inválido. Ranking degrada a arrays legacy.

## 7.7 Secuencia — DNA confirm → seeds → ranking

```mermaid
sequenceDiagram
  participant U as User
  participant CI as creative-identity
  participant DNA as DNA Engine
  participant K as Kafka
  participant FS as Feature Store
  participant R as Ranking
  U->>CI: PATCH /creative-identity
  CI->>DNA: validate + version++
  DNA->>K: CreativeDnaConfirmed
  K->>FS: invalidate + rebuild seeds
  FS->>R: GetDnaFeatures on next rank
  R-->>U: affinity + reason dna-seed
```

---

# §8 — KNOWLEDGE GRAPH

## 8.1 Entidades

`Creator` · `Discipline` · `Style` · `Post` · `Collaboration` · `Accreditation` · `Opportunity` · `Skill` · `Territory` · `Organization` (futuro)

## 8.2 Relaciones (ejemplos)

| Edge | Peso |
|------|------|
| CREATOR-[:PRACTICES]->Discipline | strength |
| CREATOR-[:HAS_STYLE]->Style | strength |
| CREATOR-[:AUTHORED]->Post | — |
| CREATOR-[:COLLABORATED_WITH]->Creator | verified weight↑ |
| COLLAB-[:ACCREDITED]->Creator | Fair Credit |
| CREATOR-[:APPLIED]->Opportunity | — |
| CREATOR-[:MATCHED]->Creator | affinity snapshot |

## 8.3 Actualización

Kafka consumers → graph projection (Postgres recursive / dedicated store later).  
Queries: neighbors verified collab, style proximity.

## 8.4 Escalabilidad

Start: SQL projection tables. Neo4j/Neptune only con gate de query complexity.

## 8.5 Consultas canónicas

| Query | Uso | Complejidad |
|-------|-----|-------------|
| `neighbors_verified_collab(userId, k)` | Matching boost | O(k) index |
| `style_proximity(userId, k)` | Discovery pool | O(k) ANN+graph |
| `discipline_community(discipline, k)` | Cold start | O(k) |
| `accreditation_path(userA, userB)` | Trust / explain | 2-hop max v1 |

## 8.6 Eventos graph

| Evento dominio | Proyección |
|----------------|------------|
| `MatchCreated` | CREATOR-[:MATCHED]->CREATOR |
| `CollaborationClosed` + accredit | COLLAB edges + weights |
| `CreativeDnaConfirmed` | discipline/style nodes |
| `PostCreated` | AUTHORED edge + index |

---

# §9 — VECTOR DATABASE

## 9.1 Embeddings catalog

| Embedding | Source text/media | Dim | Model id | Update trigger |
|-----------|-------------------|-----|----------|----------------|
| `dna_emb` | CreativeIntentProfile serialized | 256→768 | `dna_emb_v*` | DNA confirm |
| `portfolio_emb` | bio + post tags aggregate | 768 | `portfolio_emb_v*` | post batch nightly |
| `post_emb` | caption + tags | 768 | `post_emb_v*` | PostCreated |
| `brief_emb` | opportunity brief | 768 | `brief_emb_v*` | listing publish |

## 9.2 Indexación

```mermaid
flowchart LR
  E[Embed worker] --> N[Normalize L2]
  N --> M[Metadata: userId, emb_model, schemaVersion]
  M --> OS[OpenSearch kNN index]
  OS --> HNSW[HNSW params tuned per index]
```

**Metadata obligatoria:** `entityId`, `entityType`, `emb_model`, `createdAt`, `schemaVersion`.  
**Delete:** user erase → delete_by_query entityId.

## 9.3 Similarity Search

- Metric: **cosine** (vectors L2-normalized).  
- Default k: 50 candidates → rerank in Ranking Engine.  
- Filters: discipline, territory (pre-filter before kNN when selective).

## 9.4 Hybrid Search

Reciprocal Rank Fusion (RRF): `score = Σ 1/(k + rank_i)` with k=60.  
Lexical: BM25 on displayName, bio, tags.  
Semantic: kNN on `portfolio_emb` / `post_emb`.  
DNA boost: optional, applied in Search Intelligence not in raw kNN.

## 9.5 Versionado y rebuild

Model bump → dual-write indices `creators_v{N}` → alias swap → retire old.  
Rebuild SLA: <4h for 1M vectors with batch workers.

## 9.6 Optimización

| Técnica | Cuándo |
|---------|--------|
| HNSW ef_search tune | latency vs recall tradeoff |
| Quantization PQ (V2) | cost at 10M+ vectors |
| Shard by entityType | posts vs creators |
| Cache hot queries | Redis 60s for repeated search |

**No** embeddings de DMs privados.

---

# §10 — MACHINE LEARNING PLATFORM

## 10.1 Feature Store

| Tier | Tecnología | Latencia | Ejemplos features |
|------|------------|----------|-------------------|
| Online | Redis cluster | <5ms p95 | `f_taste_vector`, `f_dna_seeds`, `f_recent_negatives`, `f_block_list_hash` |
| Offline | PG analytics / warehouse | batch daily | `f_verified_collabs_90d`, `f_portfolio_process_ratio`, `f_intent_stability_30d` |
| Streaming | Kafka → Flink (V2) | seconds | swipe aggregates, live negatives |

Feature names **versionados**: `f_dna_primary_discipline_v1`. Breaking change → suffix `_v2` + parallel serve shadow.

## 10.2 Feature Store — contrato lectura

```ts
interface FeatureStorePort {
  getUserFeatures(userId: string, keys: string[]): Promise<Record<string, number | string[]>>;
  getPairFeatures(viewerId: string, candidateId: string): Promise<PairFeatureVector>;
  invalidate(userId: string, reason: string): Promise<void>;
}
```

## 10.3 Training Pipeline

```mermaid
flowchart TB
  DS[Datasets §11 validated] --> FE[Feature engineering]
  FE --> SPLIT[Stratified split by discipline/territory]
  SPLIT --> TRAIN[Train Affinity ranker / embedder]
  TRAIN --> EVAL[Offline metrics + bias slices]
  EVAL -->|pass| REG[Model Registry]
  EVAL -->|fail| REJECT[Reject + alert]
  REG --> SHADOW[Shadow deploy 7d min]
  SHADOW --> CANARY[Canary 5→25→100%]
```

**Reproducibility:** fixed seed, data hash, code git SHA in artifact metadata.

## 10.4 Inference Pipeline

| Mode | Path | SLA | Fallback |
|------|------|-----|----------|
| Online | Discover rank | p95 ≤50ms | heuristic v0 |
| Online | Match pair | p95 ≤30ms | DNA overlap only |
| Batch | Twin score all applicants | minutes | skip if flag off |
| Batch | Career digest | nightly | rules only |
| Shadow | 100% traffic duplicate | async log | n/a |

## 10.5 Model Registry

| Campo | Requerido |
|-------|-----------|
| modelId | `affinity-ranker-v3` |
| version | semver |
| metrics | AUC, NDCG proxy, bias report id |
| dataHash | training set fingerprint |
| owner | team + on-call |
| status | shadow \| canary \| prod \| retired |

Storage: MLflow + S3-compatible; `config/ai-models.json` points active prod version per surface.

## 10.6 Model Evaluation

| Metric | Gate prod | Notes |
|--------|-----------|-------|
| NDCG@20 proxy | ≥ baseline + ε | offline |
| collab_accept uplift | ≥0 or justified | A/B |
| bias_max_slice_delta | < threshold | discipline × territory |
| fallback_ratio | <1% | online |
| latency_p95 | ≤ budget | online |

## 10.7 Batch vs Online Prediction

- **Online:** Ranking, Matching sync en request path.  
- **Batch:** Embeddings re-index, twin precompute, ASI features, career digest.  
- **Never:** batch overwrite user-visible DNA without explicit UX.

## 10.8 Serving modes

Online prediction (Discover) · Batch (career digest hints) · Shadow (log only) · Canary (% traffic).

---

# §11 — DATASETS

| Dataset | Contenido | Retención | Privacidad |
|---------|-----------|-----------|------------|
| Interactions | swipes/saves | 24m rolling | userId hashed in train exports |
| DNA snapshots | versioned profiles | account life | sensitive |
| Collab outcomes | accept/close/accredit | 36m | |
| Moderation labels | human+model | policy | restricted |
| Embeddings | vectors | model life | delete on user erase |

**Calidad:** schema checks, null rates, label agreement.  
**Etiquetado:** humano para moderación; implícito para ranking.  
**GDPR:** delete cascades embeddings + features (§15).

---

# §12 — AI DOMAIN EVENTS

Además de Blueprint §09, catálogo normativo AI. **Idempotencia:** `eventId` + `schemaVersion` required.

## 12.1 Catálogo completo

| Evento | Payload clave | Productores | Consumidores | Persistencia |
|--------|---------------|-------------|--------------|--------------|
| `CreativeDnaGenerated` | userId, profile, schemaVersion | DNA Engine | FS, Analytics | Kafka + audit |
| `CreativeDnaConfirmed` | userId, profile, seeds[] | DNA Engine | FS, vec, Ranking | Kafka |
| `CreativeDnaUpdated` | alias Confirmed/Generated | DNA Engine | FS, vec | Kafka |
| `IdentitySnapshotRefreshed` | userId, snapshotVersion | Identity Engine | FS | Kafka |
| `RecommendationServed` | viewerId, candidateIds[], modelVersion, reasons[], requestId | Ranking | Analytics, Feedback | Kafka + sample PG |
| `RecommendationAccepted` | viewerId, candidateId, action, requestId | Feedback | Learning, Memory | Kafka |
| `RecommendationRejected` | viewerId, candidateId, action, requestId | Feedback | Learning, Memory | Kafka |
| `OpportunityMatched` | opportunityId, userId, twinScore, evidenceIds[] | Opp Intel | Notify, Analytics | Kafka |
| `ProjectRecommended` | collabId, userIds[], fitScore | Collab Intel | Notify (futuro) | Kafka |
| `UserSimilarityCalculated` | pairKey, affinity, complementarity | Matching | Redis cache | Kafka optional |
| `SkillPredicted` | userId, skills[], confidence | Portfolio Intel | Explain only | Kafka |
| `CareerProgressDetected` | userId, gaps[], severity | Career Intel | Growth | Kafka |
| `ReputationFeaturesUpdated` | userId, asiFeatures, version | Rep Intel | ASI soft | Kafka |
| `ModelShadowScored` | requestId, shadowScores[], prodVersion | Serving | Learning, Analytics | Kafka |
| `BiasAuditCompleted` | modelVersion, reportId, slices[] | MLOps | Governance | S3 + audit |
| `TrustRiskElevated` | userId, riskScore, factors[] | Trust Intel | Decision, Admin | Kafka restricted |
| `ModerationLabelGenerated` | contentId, labels[], modelVersion | Moderation Intel | Admin queue | Kafka restricted |
| `EmbeddingIndexed` | entityType, entityId, embModel, version | Embed worker | Vector DB | Kafka |
| `FeatureStoreUpdated` | userId, featureSet, version | ETL | Online FS | Kafka |

## 12.2 Matriz evento → módulo

```mermaid
flowchart LR
  subgraph Domain
    SW[SwipeRecorded]
    DNA[CreativeDnaConfirmed]
    ACC[AccreditationVerified]
    REP[ReportCreated]
  end
  subgraph CIE
    FB[Feedback Engine]
    MEM[Memory Engine]
    FS[Feature Store]
    LE[Learning Engine]
    DE[Decision Engine]
  end
  SW --> FB --> MEM
  DNA --> FS
  ACC --> FS
  REP --> Trust[Trust Intel] --> DE
  FS --> Rank[Ranking Engine]
```

## 12.3 Contrato base evento AI

```ts
type AiDomainEvent<T> = {
  eventId: string;
  eventType: string;
  schemaVersion: number;
  occurredAt: string;
  correlationId?: string;
  producer: string;       // e.g. "ai-service/ranking"
  modelVersion?: string;
  payload: T;
};
```

**Prohibido:** PII raw (email, phone, DM body) en payload Kafka AI.

---

# §13 — PIPELINES / MLOPS

```mermaid
flowchart LR
  Data[Validated datasets] --> Train[Train job]
  Train --> Eval[Eval + bias]
  Eval -->|pass| Reg[Registry]
  Reg --> Shadow[Shadow deploy]
  Shadow --> Canary[Canary %]
  Canary --> Prod[Production]
  Prod --> Monitor[Drift / perf / bias]
  Monitor -->|fail| Rollback
```

A/B: flag + modelVersion assignment; primary metric **NSM proxy / collab quality**, no dwell.  
Feedback loop: §4.15 → datasets → train.  
CI: data schema tests · training reproducibility seed · artifact scan.

---

# §14 — EXPLAINABLE AI

Toda decisión user-visible:

| Campo | Requerido |
|-------|-----------|
| Why shown | reason codes humanizados |
| Factors | top 3 weights |
| Confidence | 0–1 band |
| Data used | categorías (DNA, activity)—no raw PII dump |

Ops: full feature attribution logs sampled.  
**Prohibido:** “porque el algoritmo lo dice”.

---

# §15 — PRIVACY

| Control | Diseño |
|---------|--------|
| Consent | purpose: personalization / analytics / improve matching |
| Anonymization | train exports hashed; k-anonymity where needed |
| Retention | §11 |
| Erasure | delete features, embeddings, graph nodes on account delete |
| Portability | export DNA + interaction summary |
| Audit | access logs feature store |
| Legal | GDPR-like; DPIA for new model families |

**No** train on private messages without privacy ADR + consent.

---

# §16 — OBSERVABILIDAD IA

| Señal | Uso |
|-------|-----|
| inference_latency_ms | SLO |
| fallback_ratio | Resilience |
| model_version_traffic | Canary |
| reason_code_distribution | Sanity |
| drift_psi | Alert |
| bias_slice_metrics | Governance |
| embedding_qps | Cost |
| RecommendationServed rate | Funnel |

Dashboards: CIE Overview · Discover AI · Bias · Cost.

---

# §17 — PERFORMANCE

| Path | Budget p95 |
|------|------------|
| Rank(viewer, ≤100 ids) | **≤ 50ms** (System Arch) |
| Embed query kNN | ≤ 40ms |
| Full Discover BFF | ≤ 500ms incl. AI |
| Twin batch | minutes OK |
| Memory per replica | sized to model |

Cost: track $ / 1k RecommendationServed; cache features agresivo.

---

# §18 — SECURITY

| Amenaza | Defensa |
|---------|---------|
| Model theft | private registry; no client models weights |
| Embedding inversion | access control; no public raw vectors |
| Graph scrape | authz + RL |
| Data exfil | least privilege FS |
| Poisoning | auth signals only; anomaly on swipe farm |
| Adversarial ranking | rate limits; trust gates |
| Prompt injection | N/A genAI surfaces until coach; then sanitize |
| Supply chain | pin artifacts; SBOM |

---
# §19 — CURSOR IMPLEMENTATION PACKS

Cada pack = unidad Playbook-compatible (≤1–2 PRs). Respeta EPIC-19 y strangler.  
**Mapa MOD → PACK:** ver Apéndice D.

## 19.0 Convenciones de implementación

| Artefacto | Convención |
|-----------|------------|
| Nest module folder | `apps/api/src/modules/ai/<engine>/` o extend existing |
| Types | `packages/types/src/ai/*.ts` |
| Ports | `*.port.ts` interfaces for hexagonal |
| Events | PascalCase Blueprint; emit via outbox stub pre-Kafka |
| Tests | `*.spec.ts` colocated; pure functions 100% branch target |
| Flags | `SCELU_*` env; default **false** experimental |
| Docs | pointer in PR to this doc § section |

## Árbol objetivo (incremental)

```
apps/api/src/modules/
  recommendations/          # CIE v0 — Ranking + taste
  creative-identity/          # DNA + ASI soft
  discovery/                  # candidate pool assist
  ai/                         # facade (strangler target)
    context/
    decision/
    embeddings/
    features/
    matching/
    moderation/
    personalization/
    prediction/
    resilience/
packages/types/src/ai/        # ScoredCandidate, ReasonCode, ModelVersion
config/ai-models.json         # active modelVersion registry
apps/mobile/src/components/ai/  # ReasonHint only (no ASI)
apps/api/scripts/             # bias-report, experiment-report
```

## 19.1 Endpoints internos (target ai-service)

| Método | Path | Módulo | Request DTO | Response DTO |
|--------|------|--------|-------------|--------------|
| POST | `/internal/ai/v1/rank` | MOD-03/19 | `RankRequestDto` | `RankResponseDto` |
| POST | `/internal/ai/v1/match` | MOD-20 | `MatchPairRequestDto` | `MatchPairResponseDto` |
| POST | `/internal/ai/v1/twin` | MOD-06 | `TwinScoreRequestDto` | `TwinScoreResponseDto` |
| POST | `/internal/ai/v1/moderate/assist` | MOD-12 | `ModerateAssistDto` | `ModerationLabelDto[]` |
| GET | `/internal/ai/v1/features/:userId` | MOD-17 | — | `UserFeaturesDto` |
| GET | `/internal/ai/v1/health` | — | — | `{ status, modelVersions }` |

**Auth:** mTLS / internal JWT service-to-service only. Never public.

## 19.2 Interfaces canónicas (TypeScript)

```ts
// packages/types/src/ai/ranking.ts
export type ReasonCode =
  | 'dna-seed' | 'shared-discipline' | 'shared-style' | 'goal-align'
  | 'territory-near' | 'collab-history' | 'portfolio-signal' | 'exploration'
  | 'negative-suppressed';

export interface RankReason { code: ReasonCode; weight: number; labelKey: string; }

export interface ScoredCandidate {
  candidateId: string;
  affinityScore: number;  // 0–99 — NEVER rename to ASI
  confidence: number;       // 0–1
  reasons: RankReason[];
  modelVersion: string;
  exploration?: boolean;
}

export interface RankRequest {
  viewerId: string;
  candidateIds: string[];
  surface: 'discover' | 'feed';
  context: ContextVector;
  requestId: string;
}
```

---

### PACK-AI-01 — Contracts & reason codes
| | |
|--|--|
| **Objetivo** | Tipos canónicos Affinity result + ReasonCode enum |
| **Crear** | `packages/types/src/ai/ranking.ts`, export barrel |
| **Modificar** | discovery/feed DTO mappers si hace falta additive |
| **Tests** | type tests / snapshot reasons |
| **Docs** | este doc §5.7 |
| **DoD** | `affinityScore` intacto; ASI no en mobile DTO |
| **Riesgos** | breaking clients |
| **Est.** | 3h |
| **Cursor** | Solo packages/types (+ re-export). No UI. No renombrar affinity. |

### PACK-AI-02 — Explain builder
| | |
|--|--|
| **Objetivo** | `buildReasons(features) → Reason[]` puro |
| **Crear** | `recommendations/explain/reason-builder.ts` |
| **Tests** | unit cases dna-seed / shared-discipline / negative |
| **DoD** | deterministic; documentado |
| **Est.** | 3h |
| **Cursor** | Función pura + tests. Wire opcional en scoring sin cambiar pesos globales salvo necesario. |

### PACK-AI-03 — Circuit breaker + heuristic fallback
| | |
|--|--|
| **Objetivo** | Timeout ranking; `fallback_ratio` metric |
| **Modificar** | `recommendation.service.ts` / scoring |
| **Crear** | `ai/resilience/circuit.ts` (o inline) |
| **Tests** | timeout → heuristic path |
| **Obs** | log fallback |
| **DoD** | Discover nunca 500 por AI down |
| **Est.** | 4h |
| **Cursor** | EPIC-19 US-19-01. No tocar billing. |

### PACK-AI-04 — RecommendationServed event
| | |
|--|--|
| **Objetivo** | Emitir evento AI al servir queue |
| **Modificar** | discovery service post-rank |
| **Persist** | RecommendationEvent o outbox stub |
| **DoD** | idempotent-ish per requestId |
| **Est.** | 3h |
| **Cursor** | No PII en payload; modelVersion required. |

### PACK-AI-05 — Feature snapshot Redis (optional REDIS_URL)
| | |
|--|--|
| **Objetivo** | Cache taste/DNA seeds online features |
| **Crear** | `ai/features/online-store.ts` |
| **DoD** | memory fallback si no Redis |
| **Est.** | 5h |
| **Cursor** | Feature-detect env; no require Redis local. |

### PACK-AI-06 — DNA embedding stub
| | |
|--|--|
| **Objetivo** | Interface `embedDna(profile): Float32Array` + hash placeholder |
| **Crear** | `ai/embeddings/dna-embedder.ts` |
| **DoD** | no external API keys required; version id `dna_emb_hash_v0` |
| **Est.** | 4h |
| **Cursor** | No llamar OpenAI sin ADR+secrets. Stub deterministic. |

### PACK-AI-07 — Matching score service
| | |
|--|--|
| **Objetivo** | `scorePair(viewer, candidate)` dimensions §6 |
| **Crear** | `ai/matching/matching.service.ts` |
| **Tests** | complement vs same-role |
| **DoD** | reasons included |
| **Est.** | 5h |

### PACK-AI-08 — Opportunity Twin scorer (flag)
| | |
|--|--|
| **Objetivo** | twinScore + evidence refs |
| **Modificar** | opportunities module behind flag |
| **DoD** | 404/disabled if flag off |
| **Est.** | 6h |
| **Cursor** | No marketplace payments. |

### PACK-AI-09 — Moderation assist stub
| | |
|--|--|
| **Objetivo** | label text toxicity heuristic; human required |
| **Crear** | `ai/moderation/assist.ts` |
| **DoD** | never auto-ban |
| **Est.** | 3h |

### PACK-AI-10 — Bias eval notebook/script
| | |
|--|--|
| **Objetivo** | Script slice metrics by discipline/territory |
| **Crear** | `apps/api/scripts/ai-bias-report.ts` |
| **DoD** | runs on sample; outputs markdown |
| **Est.** | 4h |
| **Cursor** | No production traffic change. |

### PACK-AI-11 — Mobile ReasonHint only
| | |
|--|--|
| **Objetivo** | Mostrar reason codes humanizados ya existentes (`dna-seed`) |
| **Modificar** | MatchReasonHint / Discover tip |
| **DoD** | no ASI; no new tab |
| **Est.** | 2h |
| **Cursor** | Copy only; no design system overhaul. |

### PACK-AI-12 — Model registry manifest
| | |
|--|--|
| **Objetivo** | `config/ai-models.json` active modelVersion |
| **DoD** | ranking reads version; logged on serve |
| **Est.** | 2h |

---

# §20 — ADRs (IA)

### AI-ADR-001 — CIE ≠ chatbot / content generator
Decisión: inteligencia de comprensión y ranking; no gen de obra.

### AI-ADR-002 — Affinity público; ASI separado y gated
Decisión: contrato `affinityScore`; ASI soft only.

### AI-ADR-003 — Heuristic fallback mandatory
Decisión: AI nunca SPOF del Core Loop.

### AI-ADR-004 — Explainability required for user-visible rank
Decisión: reason codes en serve path.

### AI-ADR-005 — No dwell-primary objective
Decisión: optimize collab quality / NSM proxies.

### AI-ADR-006 — No DM training without privacy ADR
Decisión: prohibido.

### AI-ADR-007 — Embeddings start local/hash; external LLM gated
Decisión: no secret sprawl; coach deferred.

### AI-ADR-008 — Graph via SQL projection first
Decisión: YAGNI Neo4j.

### AI-ADR-009 — OpenSearch kNN for vectors at search phase
Decisión: System Arch alignment.

### AI-ADR-010 — Human-in-the-loop moderation
Decisión: assist only.

### AI-ADR-011 — Promote models only with bias report
Decisión: governance gate.

### AI-ADR-012 — Economy cannot buy rank features
Decisión: Decision Engine strips payola.

---

# §21 — ANTI-PATTERNS (IA)

| ID | Prohibido |
|----|-----------|
| AIAP-01 | Maximizar dwell / session time como reward |
| AIAP-02 | Hidden ranking without reasons |
| AIAP-03 | Alias Affinity↔ASI |
| AIAP-04 | Payola / boost paid en score orgánico |
| AIAP-05 | Auto-ban sin humano |
| AIAP-06 | Train on private chat |
| AIAP-07 | Silent DNA overwrite from implicit signals |
| AIAP-08 | Client-side secret model keys |
| AIAP-09 | Single global popularity sort |
| AIAP-10 | Dark FOMO notifications driven by model |
| AIAP-11 | Ship canary without shadow |
| AIAP-12 | Ignore fallback_ratio alerts |
| AIAP-13 | Feature store PII in plaintext logs |
| AIAP-14 | Recommending blocked users |

---

# §22 — ROADMAP TECNOLÓGICO IA

| Fase | Capacidad |
|------|-----------|
| **Now** | Heuristics + DNA seeds + reasons + fallback CB |
| **Beta** | RecommendationServed · Redis features · bias script |
| **V1** | ai-service extract · registry · OpenSearch hybrid · Twin flag |
| **V2** | Learned Affinity ranker · embeddings real · KG richer |
| **V3** | Fair Credit → ASI eval · chemistry · coach LLM ethics |
| **Global** | Multi-region features · cost-aware routing |

Métrica de promoción de fase: NSM proxy ↑ o trust health ↑, no DAU vanity.

---

# §23 — CHECKLISTS

## 23.1 Implementación módulo
- [ ] Pack ID / Playbook task  
- [ ] Contracts types  
- [ ] Tests  
- [ ] Reasons / explain if user-visible  
- [ ] Fallback path  
- [ ] Events / logs  
- [ ] Flag default false if experimental  
- [ ] Docs pointer updated  

## 23.2 Seguridad IA
- [ ] No secrets in client  
- [ ] Authz on infer APIs  
- [ ] RL on score endpoints  
- [ ] No PII in training export unchecked  
- [ ] Poisoning/farm signals filtered  

## 23.3 Calidad modelo
- [ ] Eval metrics recorded  
- [ ] Bias slices  
- [ ] Reproducibility seed  
- [ ] modelVersion logged on serve  

## 23.4 Rendimiento
- [ ] p95 within budget  
- [ ] Cache hit monitored  
- [ ] Payload size candidates capped  

## 23.5 IA Responsable
- [ ] User benefit statement  
- [ ] No dark pattern  
- [ ] Explainable  
- [ ] Human override path  
- [ ] NSM alignment statement in PR  

---

# §24 — AI GOVERNANCE

## 24.1 Modelo de gobernanza

| Rol | Responsabilidad |
|-----|-----------------|
| Product Owner | NSM alignment; reject dwell-optimizing models |
| AI Lead | Architecture compliance; ADR authorship |
| MLOps | Registry, deploy, rollback, drift |
| Data Science | Train/eval/bias reports |
| Security | Threat review per new model family |
| Moderation Ops | Human-in-loop for MOD-12 critical |

## 24.2 Ciclo de vida de modelos

```mermaid
stateDiagram-v2
  [*] --> Proposed
  Proposed --> Training: dataset approved
  Training --> Evaluating: artifacts built
  Evaluating --> Shadow: gates pass + bias report
  Shadow --> Canary: 7d no regression
  Canary --> Production: A/B NSM proxy OK
  Production --> Retired: superseded
  Evaluating --> Rejected: gate fail
  Production --> Rollback: SLO/drift/bias alert
  Rollback --> Shadow: fix + re-eval
```

## 24.3 Change control

1. **Propuesta:** problem statement + NSM hypothesis + no-dwell attestation.  
2. **Dataset review:** privacy, retention, consent scope.  
3. **Bias report:** mandatory slices (discipline, territory, language, experience band).  
4. **Shadow:** min 7d, compare prod vs shadow on logged traffic.  
5. **Canary:** 5% → 25% → 100% with rollback trigger on fallback_ratio or NSM drop.  
6. **Post-deploy:** 30d monitoring window; annual re-certification.

## 24.4 Incident response IA

| Severidad | Trigger | Acción |
|-----------|---------|--------|
| SEV1 | Hidden ranking / payola leak | Rollback model + hotfix Decision Engine |
| SEV2 | fallback_ratio >5% 15m | Page MLOps; enable heuristic only |
| SEV3 | bias slice delta > threshold | Halt promote; shadow only |
| SEV4 | drift PSI alert | Schedule retrain; no user impact |

## 24.5 Auditoría y reproducibilidad

Toda decisión user-visible logueada con: `requestId`, `modelVersion`, `reasons[]`, `policyVersion`.  
Retención logs attribution: 90d sampled + 100% on dispute.  
Reproducir score offline: `modelVersion` + feature snapshot hash + input ids.

---

# APÉNDICE A — Matriz módulo → servicio runtime

| Módulo CIE | Runtime hoy | Target |
|------------|-------------|--------|
| DNA | creative-identity | creativedna + ai features |
| Ranking/Recs | recommendations | ai-service |
| Matching | recommendations/scoring | ai-service matching |
| Discovery AI | discovery+recs | discovery + ai |
| Opp Twin | opportunities | ai + market |
| Reputation features | reputation soft | reputation-intel |
| Moderation | moderation rules | moderation-intel assist |
| Search | search SQL | search-intel + OS |

# APÉNDICE B — Reason codes v1 (canónicos)

| Code | Significado |
|------|-------------|
| `dna-seed` | Overlap DNA seeds |
| `shared-discipline` | Misma disciplina primaria |
| `shared-style` | Estilos creativos |
| `goal-align` | primaryGoal |
| `territory-near` | Territorio |
| `collab-history` | Collabs verificadas previas |
| `portfolio-signal` | Calidad/actividad portfolio |
| `exploration` | Slot exploración |
| `negative-suppressed` | Filtrado por negativeSignals |

# APÉNDICE D — Mapa MOD → PACK → EPIC

| MOD | Módulo | PACK(s) | Prioridad | Est. total |
|-----|--------|---------|-----------|------------|
| MOD-01 | Creative Identity | NEW-MOD-01 | P1 | 4h |
| MOD-02 | Creative DNA | exist + PACK-AI-06 | P0 | 4h |
| MOD-03 | Recommendation | PACK-AI-01–04, 12 | P0 | 15h |
| MOD-04 | Discovery AI | NEW-MOD-04 | P1 | 8h |
| MOD-05 | Career Intel | NEW-MOD-05 | P2 | 6h |
| MOD-06 | Opportunity Twin | PACK-AI-08 | P1 | 6h |
| MOD-07 | Trust Intel | NEW-MOD-07 | P1 | 8h |
| MOD-08 | Collab Intel | PACK-AI-07 ext | P2 | 5h |
| MOD-09 | Reputation/ASI | exist asi.service | P2 | 6h |
| MOD-10 | Portfolio Intel | NEW-MOD-10 | P2 | 6h |
| MOD-11 | Search Intel | NEW-MOD-11 | V1 | 12h |
| MOD-12 | Moderation | PACK-AI-09 | P1 | 3h |
| MOD-13 | Analytics Intel | PACK-AI-10 ext | P2 | 4h |
| MOD-14 | Learning | PACK-AI-12 | P1 | 8h |
| MOD-15 | Feedback | NEW-MOD-15 | P0 | 4h |
| MOD-16 | Context | NEW-MOD-16 | P0 | 2h |
| MOD-17 | Memory | PACK-AI-05 | P0 | 5h |
| MOD-18 | Decision Engine | NEW-MOD-18 | **P0** | 6h |
| MOD-19 | Ranking | exist scoring | P0 | — |
| MOD-20 | Matching | PACK-AI-07 | P0 | 5h |
| MOD-21 | Personalization | NEW-MOD-21 | P1 | 4h |
| MOD-22 | Prediction | NEW-MOD-22 | P3 | 6h |

**Orden P0 sugerido:** 01→02→03→16→17→18→15→07→20→11 (mobile).

# APÉNDICE E — Matriz superficie → módulos CIE

| Superficie producto | Módulos CIE activos | Métrica éxito |
|--------------------|---------------------|---------------|
| Discover | DNA, Ranking, Decision, Explain, Discovery AI | collab accept rate |
| Feed | DNA, Personalization, Ranking, Decision | save/match intent |
| Match | Matching, Prediction, Explain | match→collab |
| Collab | Collab Intel, Trust, Reputation features | verified close |
| Opportunities | Twin, Portfolio, Matching | apply-with-evidence |
| Search | Search Intel, Vector, Graph | search→match |
| Profile/Growth | Career, Portfolio, DNA | DNA calibration |
| Admin/Trust | Moderation, Trust, Analytics | dispute resolution |

# APÉNDICE C — Relación con EPIC-19 Playbook

PACK-AI-01…12 implementan US-19-* y extienden Foundation features.  
Orden sugerido: 01→02→03→04→12→05→07→11→06→08→09→10.

---

## CIERRE

Este documento es la **Arquitectura Oficial de Inteligencia Artificial de Scelu**.

El Creative Intelligence Engine **comprende** para potenciar carreras — no genera contenido, no adicta, no vende reputación.

Toda inferencia debe ser:

**explicable · auditable · versionable · reproducible · alineada al NSM.**

Si un modelo no puede explicar por qué ayuda al Core Loop, **no se despliega**.
