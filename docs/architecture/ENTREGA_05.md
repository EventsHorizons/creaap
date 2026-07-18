# Entrega 05 — Creative Identity Engine

**Fecha:** 2026-07-15  
**Prompt:** `docs/prompts/05.md`  
**Precondiciones:** Entregas 00–04  
**Principio:** un solo modelo (`CreativeDNA` = `CreativeIntentProfile`); evolución under flag.

---

## 1. Auditoría onboarding actual

| Pieza | Estado |
|-------|--------|
| `RegisterFlow` steps 2–5 | Disciplina, estilo, goals, formats → `PUT /profiles/me/onboarding` |
| QuickRegister | Solo credenciales / nombre |
| Intent types + `creativeIntent.ts` | Contrato + catálogos; UI no consumía |
| `extendedOnboardingIntent` | Flag muerto → ahora cableado |
| Persistencia Intent | **No existía** → `Profile.creativeIntent` JSON |
| Scoring | Solo arrays → ahora + Intent/seeds/negatives |

---

## 2. Arquitectura Creative Identity Engine

```
Register (existente)
    └─ flag OFF → completeOnboarding → Discover
    └─ flag ON  → /(onboarding)/intent (chips)
                      ├─ completeOnboarding (arrays)
                      └─ PATCH /creative-identity/me (DNA)
                            └─ taste invalidate → Discover/Feed
```

Módulo API: `apps/api/src/modules/creative-identity/`

---

## 3. Modelo CreativeDNA

```ts
type CreativeDNA = CreativeIntentProfile;
interface CreativeDnaDocument extends CreativeIntentProfile {
  seeds?: CreativeDnaSeeds;
  asiSeedScore?: number; // soft hint, ≠ ASI oficial
  summary?: string;
}
```

Fuente: `packages/types/src/scelu.ts`. Sin duplicar estructuras.

---

## 4. Motor de inferencia (v1)

Heurístico en `CreativeIdentityService`:
- Inferencia desde arrays legacy si no hay JSON
- `buildSummary` narrativo
- `buildSeeds` feed/discover/collab/opportunities
- `asiSeedScore` cap 72 (placeholder)

---

## 5. Flujo UX (flag ON)

4 pasos chips: Rol → Colaborar → Ambición → Afinar (negatives) + omitir.  
RegisterFlow actual **sin cambio** cuando flag OFF.

---

## 6–8. Backend / Frontend / Recs

| Capa | Entrega |
|------|---------|
| Prisma `creativeIntent Json?` | Schema + SQL migration file |
| `GET/PATCH /creative-identity/me` | Sí |
| TasteProfile + intent weights | Sí |
| IntentCalibrateFlow + route | Sí |
| Eventos `dna_generated` / `dna_confirmed` | RecommendationEvent |

---

## 9. Persistencia Supabase

Archivo: `supabase/migrations/20260715200000_profile_creative_intent.sql`

```sql
ALTER TABLE "Profile" ADD COLUMN IF NOT EXISTS "creativeIntent" JSONB;
```

`prisma generate` OK. `prisma db push` falló (pooler tenant ENOTFOUND) — **aplicar SQL en dashboard/CLI**.

---

## 10–11. Eventos y métricas

Eventos: `dna_generated`, `dna_confirmed` (metadata `creative_identity`).  
Métricas producto (D1, abandono por pantalla): documentadas; instrumentación analytics full → Entrega 10.

---

## 12–13. Validación / archivos

```text
pnpm --filter @creaap/api exec prisma generate
pnpm --filter @creaap/api exec tsc --noEmit
pnpm --filter @creaap/mobile exec tsc --noEmit
pnpm --filter @creaap/types exec tsc --noEmit
```

### Creados

- `modules/creative-identity/*`
- `supabase/migrations/20260715200000_profile_creative_intent.sql`
- `hooks/useCreativeIdentity.ts`
- `components/onboarding/IntentCalibrateFlow.tsx`
- `app/(onboarding)/intent.tsx`
- `ENTREGA_05.md`

### Modificados

- `packages/types` CreativeDNA
- `prisma/schema.prisma`
- `taste-profile.service.ts`
- `app.module.ts`
- `RegisterFlow.tsx` (branch flag)
- `A10`, README architecture

---

## 14. Riesgos

| Riesgo | Mitigación |
|--------|------------|
| Columna no aplicada en remote | SQL migration + aplicar manualmente |
| Flag OFF = cero cambios UX | Default false |
| Intent upsert sin columna | Aplicar migration antes de staging |
| ASI seed ≠ ASI | Documentado; badge sigue off |

---

## 15. Recomendaciones

1. Aplicar migration SQL en Supabase.  
2. Probar con `EXPO_PUBLIC_SCELU_EXTENDED_ONBOARDING_INTENT=true`.  
3. Entrega 06: endurecer candidate gen + events schema.  
4. Panel perfil `creativeIntentPanel` para editar DNA post-onboarding.

---

## 16. Handoff → Entrega 06 (Backend / Recs)

### Pedidos

1. Consumir seeds en Discovery/Feed candidate pools.  
2. Contratos A5 para creative-identity.  
3. Auth WS unification (deuda E01).  
4. No rename affinity→ASI.  
5. Lectura: ENTREGA_05, creative-identity.service, taste-profile, A4/A5.

### DoD 06

API estable, recs documentadas, intent integrado en ranking con métricas.

---

## Informe Constitución

1. Diagnóstico: onboarding array-only; Intent tipado sin persistir.  
2. Objetivos: CreativeDNA único + API + flag UI + scoring.  
3. Cambios: módulo identity, JSON, wizard flagged, taste wire.  
4. Preservado: RegisterFlow default, tabs, identidad visual.  
5. Riesgos: §14.  
6. Validación: tsc + prisma generate.  
7. Evidencia: §12–13.  
8. Pendiente: apply SQL remote; analytics D1.  
9. Siguiente: Entrega 06.
