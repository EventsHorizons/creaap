# Entrega 10 — Growth, Retención & Activación 2.0

**Fecha:** 2026-07-15  
**Prompt:** `docs/prompts/10.md`  
**Precondiciones:** E00–E09 (certificación **parcial**)  
**Principio:** valor > clicks; NSM = colaboraciones; sin ads/ASI.

---

## 1. Auditoría

| Pieza | Veredicto |
|-------|-----------|
| Retention check-in / home / notifs | **Mantener** + enriquecer |
| RecommendationEvent | **Reutilizar** como bus de growth |
| Streak UI | Mantener sutil (no presión) |
| A7 | **Crear** |
| Digests inline / progreso profesional | **Crear** |
| Ads / ASI growth | **No** |

---

## 2. Implementación

### Backend
- Módulo `apps/api/src/modules/growth/`
- Eventos canónicos + `GET progress|digest` + `POST events` (allowlist client)
- `RetentionHome` incluye `progress` + `digest`
- Wiring: DNA, follow, collab request/accept, session check-in

### Mobile
- `GrowthProgressCard` + `GrowthDigestCard` en `RetentionHomePanel`
- `trackGrowthEvent` helper
- Empty feed copy orientada a intención

### Docs
- `A7_growth_contract.md`
- A5 / A10 actualizados

---

## 3. Día 1 → Día 7 (flujo)

1. **D1:** onboarding (+ DNA flag) → Discover → progress card sugiere siguiente señal.  
2. **D1–D2:** daily picks + tip dna-seed.  
3. **D3+:** streak milestone only 3/7…  
4. **D7:** weekly digest + pulse (anti-dupe por weekKey).  
5. **Return ≥24h:** welcome + RETURN_SUMMARY si hay actividad.

---

## 4. Validación

```bash
pnpm --filter @creaap/api exec tsc --noEmit
pnpm --filter @creaap/mobile exec tsc --noEmit
pnpm validate:qa
```

---

## 5. Definition of Done

| ID | Criterio | Estado |
|----|----------|--------|
| DOD-10-1 | Activación: progress + DNA events | ✓ |
| DOD-10-2 | Retención: digest + check-in event | ✓ |
| DOD-10-3 | Salud: anti-ruido notifs existentes + sin dark patterns | ✓ |
| DOD-10-4 | Utilidad: CTAs con razón / empty feed intención | ✓ |
| DOD-10-5 | Confianza: sin ads/ASI; client events allowlist | ✓ |

---

## 6. Handoff → Entrega 11 (Full-Stack)

1. Integrar módulos growth↔collab OS narrativo.  
2. Prefs de notificación granulares.  
3. Cerrar BR-01 antes de growth agresivo.  
4. No monetizar hasta contratos E12.  
5. Lectura: A7, A8, A5 growth paths.

---

## Bloque final

| Campo | Valor |
|-------|-------|
| Inputs | A1–A5, A7(nuevo), A8–A10, E09 cert partial |
| Outputs | A7, ENTREGA_10, growth module, RetentionHome extendido |
| Dependencias | Prompt 9 (gates), **11** siguiente |
| Riesgo inconsistencia | Bajo |
| Riesgo abuso/ruido | Medio residual (opportunity notif) — dedupe 1/día |
| Decisiones bloqueadas | No dark patterns; ASI/ads off; progreso ≠ XP infantil |
| Estado | **Completada** |
| Siguiente | **Prompt 11 — Full-Stack** |

---

## Informe Constitución

1. Diagnóstico: retention útil pero sin contrato de eventos/progreso.  
2. Objetivos: A7 + growth API + superficies digest/progreso.  
3. Cambios: §2.  
4. Preservado: tabs, no ads, streak sutil.  
5. Riesgos: BR-01 limita re-engagement chat.  
6. Validación: tsc.  
7. Evidencia: A7 + código growth.  
8. Pendientes: prefs notif; first_save/first_post wiring fino.  
9. Siguiente: Entrega 11.
