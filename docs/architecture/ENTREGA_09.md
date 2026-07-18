# Entrega 09 — Platform Validation & Release Certification

**Fecha:** 2026-07-15  
**Prompt:** `docs/prompts/09.md`  
**Precondiciones:** Entregas 00–08  
**Modo:** QA / gates / certificación — **sin features de producto**

---

## 1. Auditoría (Paso 1)

Reutiliza postura E08. Hallazgos materializados en certificación:

| Tema | Hallazgo |
|------|----------|
| WS chat | App JWT only → **BR-01** |
| Helmet | Ausente → **BR-03** |
| creativeIntent SQL | Verificar remoto → **BR-02** |
| Controles OK | Throttle, ValidationPipe, CORS, AdminGuard, media allowlist, ASI off |
| e2e previo | Solo `test:e2e-supabase` ad hoc → ahora `e2e/` + `validate:qa` |

---

## 2. Artefactos creados

| Artefacto | Path |
|-----------|------|
| A8 QA contract | `docs/architecture/A8_qa_release.md` |
| Certificación | `docs/qa/certification-status.json` → **partial** |
| e2e suite | `e2e/run.mjs`, `static-security.mjs`, `live-api.mjs` |
| Gate | `scripts/validate-qa.mjs` → `pnpm validate:qa` |
| Threat model | ya en `THREAT_MODEL_V1.md` |

---

## 3. Automatización (Pasos 3–4)

```bash
pnpm validate:qa
pnpm e2e
# Con API local:
# E2E_REQUIRE_LIVE=1 pnpm e2e
# E2E_STRICT_WS=1 pnpm e2e   # falla a propósito hasta fix BR-01
```

Live API: health + 401 en rutas privadas + JWT inválido + validación login. Auth feliz path si `E2E_EMAIL`/`E2E_PASSWORD`.

---

## 4. Smoke / release (Pasos 5–6)

Checklists en A8 §§4–8. Rollback: flags → revert API → OTA/store → restore si DB.

---

## 5. Certificación (Paso 7)

**Estado: PARCIALMENTE CERTIFICADA**

- Beta **privada**: permitida con condiciones.  
- Beta **pública**: bloqueada (BR-01, Helmet, smoke live staging).  
- Producción: bloqueada (SG-16 + launch).

No se declara «release ready» total — alineado a Constitución (no esconder riesgos).

---

## 6. Definition of Done

| ID | Criterio | Medida | Estado |
|----|----------|--------|--------|
| DOD-09-1 | Cobertura flujos críticos | Matriz P0 + NSM en A8 | ✓ |
| DOD-09-2 | Cobertura seguridad | static e2e + threat model + waivers | ✓ |
| DOD-09-3 | Cobertura performance | Checklist A8 §6 (manual/E14) | ✓ doc |
| DOD-09-4 | Cobertura a11y | Checklist A8 §7 | ✓ doc |
| DOD-09-5 | Readiness beta/release | `certification-status.json` partial + `validate:qa` | ✓ |

---

## 7. Handoff → Entrega 10 (Growth / Retención)

### Pedidos

1. No crecer adquisición hasta BR-01 fijado o cohort privada.  
2. Instrumentar eventos retención solo bajo privacidad A8.  
3. Loops activación apoyados en DNA/Discover ya shipped.  
4. No activar ads/ASI badge.  
5. Lectura: A8, certificación JSON, A7 (si existe) / crear métricas growth en E10.

### DoD 10

Eventos retention medibles; sin degradar seguridad ni P0 NSM.

---

## Bloque final

| Campo | Valor |
|-------|-------|
| Inputs | A1–A5, A8(nuevo), A9, A10, THREAT_MODEL_V1, E01–E08, roadmap |
| Outputs | A8, A10, ENTREGA_09, e2e/, validate:qa, certification-status |
| Dependencias | Prompt 8 (gates), **10** siguiente; 7 para cerrar BR-01 |
| Riesgo inconsistencia | Bajo |
| Riesgo seguridad | **Alto residual** (WS) — waiver beta privada |
| Decisiones bloqueadas | Partial ≠ full cert; ASI off; tabs=5 |
| Estado entrega | **Completada** (certificación **parcial**) |
| Siguiente | **Prompt 10 — Growth / Retención** |

---

## Informe Constitución

1. Diagnóstico: core usable; gaps seguridad WS/Helmet.  
2. Objetivos: sistema QA + certificación honesta.  
3. Cambios: A8, e2e, validate:qa, cert JSON.  
4. Preservado: producto sin features nuevas.  
5. Riesgos: BR-01/02/03.  
6. Validación: `pnpm validate:qa` + `pnpm e2e`.  
7. Evidencia: A8 + cert JSON.  
8. Pendientes: fix WS, Helmet, live CI permanente.  
9. Siguiente: Entrega 10.
