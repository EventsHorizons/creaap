# Entrega 08 — Roadmap de Implementación 2.0 (Security-First)

**Fecha:** 2026-07-15  
**Prompt:** `docs/prompts/08.md`  
**Precondiciones:** Entregas 00–07  
**Modo:** Planificación — **sin features de producto**

---

## 1. Auditoría de estado (Paso 1)

### 1.1 Módulos API → estado → riesgo seguridad → prioridad

| Módulo | Estado | Owner | Riesgo seg. | Prioridad |
|--------|--------|-------|-------------|-----------|
| auth / supabase | MVP | Backend | Medio (auth HTTP OK) | P0 ops |
| profiles / media | MVP | Backend | Medio (upload OK magic-bytes) | P1 |
| discovery / feed / swipes | MVP | Recs | Bajo–medio | — |
| creative-identity / ASI | MVP | Backend | Medio (PII intent) | P0 migrate SQL |
| recommendations | Partial (svc) | Recs | Medio (gaming) | P0 loop |
| chat (+ WS) | MVP | Backend | **Alto** (WS ≠ Supabase) | **P0** |
| collaborations / matches | MVP | Product | Alto spam | P0 OS |
| opportunities | Thin MVP | Product | Medio spam | P1 |
| notifications / email | Partial | Mobile+BE | Medio PII push | P1 |
| trust / moderation / admin | MVP | Security | Alto | P0 harden |
| search / collections / social / retention | MVP | — | Bajo | — |
| health | Partial | Ops | Bajo | P1 |

### 1.2 Mobile

Discover / Feed / Connect / Chat / Notifications / Profile / Create / Search / Opportunities / Collaborations / Onboarding: **presentes**. DNA panel + tips bajo flags (E07). ASI badge **off**.

### 1.3 Postura seguridad (hoy)

| Control | Estado |
|---------|--------|
| JWT híbrido HTTP | Sí |
| Throttler global | Sí (120/min) |
| ValidationPipe whitelist | Sí |
| CORS allowlist | Sí |
| Media magic-bytes | Sí |
| AdminGuard | Sí |
| Helmet | **No** |
| Swagger | **No** |
| WS Supabase JWT | **No** |

---

## 2. Roadmap 17 fases (Paso 2)

Fuente canónica: [`docs/roadmap/scelu-roadmap-v2.json`](../roadmap/scelu-roadmap-v2.json)

| # | Fase | Status | Prioridad |
|---|------|--------|-----------|
| 1 | Foundation | done | P0 |
| 2 | Product clarity | done | P0 |
| 3 | Creative fingerprint | done | P0 |
| 4 | UX/UI redesign | done | P0 |
| 5 | Design system | done | P0 |
| 6 | Mobile refactor | done | P0 |
| 7 | Backend hardening | **in_progress** | P0 |
| 8 | Intent recommendation loop | **in_progress** | P0 |
| 9 | Narrative collaboration | planned | P0 |
| 10 | Security & trust hardening | planned | P0 |
| 11 | Premium / monetization | planned | P1 |
| 12 | Community & opportunities | planned | P1 |
| 13 | Notifications / push | planned | P1 |
| 14 | Performance | planned | P1 |
| 15 | Beta QA | **next** | P0 |
| 16 | Security review / pentest | planned | P0 |
| 17 | Production launch | planned | P0 |

Cada fase incluye: objective, tasks, modules, dependsOn, threats, mitigations, acceptance, estimate, owner, uiReference, securityUxReference, **securityGate SG-NN**.

### Orden recomendado (pendientes)

`7 → 8 → 15 → 9 → 10 → 13 → 14 → 12 → 11 → 16 → 17`

---

## 3. Riesgos bloqueantes + threat model (Paso 3)

| ID | Severidad | Título |
|----|-----------|--------|
| BR-01 | high | WS chat auth solo app JWT |
| BR-02 | high | creativeIntent SQL remoto |
| BR-03 | medium | Helmet / Swagger ausentes |
| BR-04 | medium | ASI badge prematuro |

Threat model: [`THREAT_MODEL_V1.md`](./THREAT_MODEL_V1.md)  
A10 actualizado: [`A10_delivery_plan.md`](./A10_delivery_plan.md)

---

## 4. Validación automatizada (Paso 4)

```bash
pnpm validate:roadmap
pnpm validate:security-gates
```

Scripts:

- `scripts/validate-roadmap.mjs`
- `scripts/validate-security-gates.mjs`

---

## 5. Checklists (Paso 5 — handoff QA)

### 5.1 Seguridad pre-beta

- [ ] SG-07: WS parity + Helmet  
- [ ] Throttle auth estricto verificado  
- [ ] AdminGuard en admin/moderation  
- [ ] Media limits + magic-bytes  
- [ ] Sin secretos en bundle Expo  
- [ ] Columna creativeIntent verificada  
- [ ] Staging aislado  

### 5.2 Seguridad pre-prod

- [ ] Pentest High+ cerrado  
- [ ] Backup restore drill  
- [ ] Contactos incident response  
- [ ] Dependency audit  
- [ ] CORS prod allowlist  
- [ ] Redacción PII en logs  
- [ ] Kill-switch flags  

### 5.3 Launch

- [ ] Health green  
- [ ] Smoke NSM cycle green  
- [ ] Android signed  
- [ ] Secrets rotated  
- [ ] Alerts wired  
- [ ] Report/abuse path  
- [ ] Flags defaults safe  
- [ ] Privacy links  
- [ ] Rollback plan  

### 5.4 QA ciclo crítico (Entrega 09)

1. Discover swipe → Match  
2. Chat open (token Supabase **y** app JWT)  
3. Collab request → accept  
4. Feed tip dna-seed visible  
5. Profile DNA panel (flag on staging)  
6. Report/block path  

### 5.5 Flags staging matrix

| Flag | Staging recomendado | Prod default |
|------|---------------------|--------------|
| `extendedOnboardingIntent` | on (cohort) | off→on gradual |
| `creativeIntentPanel` | on | off→on |
| `discoverAsiBadge` | **off** | **off** |
| `feedNativeSponsored` | off | off |
| `opportunityApplyWithEvidence` | off | off |

---

## 6. Definition of Done (Entrega 08)

| ID | Criterio | Medida | Estado |
|----|----------|--------|--------|
| DOD-08-1 | Madurez roadmap | 17 fases + gates en JSON | ✓ |
| DOD-08-2 | Dependencias | dependsOn acíclico + order | ✓ |
| DOD-08-3 | Riesgos | ≥4 blockingRisks | ✓ |
| DOD-08-4 | Seguridad | SG-01…17 + threat model + checklists | ✓ |
| DOD-08-5 | Validez QA | `validate:roadmap` exit 0 + handoff 09 | ✓ |

---

## 7. Handoff → Entrega 09 (QA / Release)

### Pedidos

1. Ejecutar gates QA A8 (crear si falta).  
2. Smoke e2e ciclo NSM; fallar build si chat WS no acepta Supabase (o documentar waiver).  
3. Observabilidad mínima (request id / error tracking).  
4. Cerrar o waivar BR-01/BR-02 antes de beta pública.  
5. Lectura: ENTREGA_08, A10, THREAT_MODEL_V1, roadmap JSON.

### DoD 09

Suites/gates automatizables; checklist launch draft firmable; zero Critical sin waiver.

---

## Bloque final (Constitución)

| Campo | Valor |
|-------|-------|
| Inputs usados | A1–A5, A9, A10, THREAT_MODEL_V1, ENTREGA_01–07, scelu.md, prompts/00+08 |
| Outputs actualizados | A10, roadmap JSON, threat model, ENTREGA_08, package.json scripts |
| Dependencias cruzadas | Prompts 6–7 (estado), **9** (siguiente), 11/14/15/16 (fases futuras) |
| Riesgo inconsistencia | **Bajo** — fases 1–6 marcadas done alineadas a E01–E07 |
| Riesgo seguridad | **Alto residual** (WS) — mitigación fase 7 P0 |
| Decisiones bloqueadas | Tabs=5; ASI badge off; affinity≠ASI; evolve≠rebuild; security transversal |
| Estado entrega | **Completada** |
| Siguiente | **Prompt 09 — QA / Release 2.0** |

---

## Informe Constitución

1. Diagnóstico: core E01–E07 sólido; hardening y QA son el cuello.  
2. Objetivos: roadmap ejecutable + gates seguridad + validación automática.  
3. Cambios: JSON, scripts, A10, threat model, este informe.  
4. Preservado: producto/features intactos.  
5. Riesgos: BR-01…04.  
6. Validación: `pnpm validate:roadmap`.  
7. Evidencia: §4.  
8. Pendientes: ejecución fase 7/15 en ingeniería.  
9. Siguiente: Entrega 09.
