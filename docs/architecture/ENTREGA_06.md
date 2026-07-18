# Entrega 06 — Backend Platform & Intelligent Services

**Fecha:** 2026-07-15  
**Prompt:** `docs/prompts/06.md`  
**Principio:** evolucionar el modular monolith existente — no reconstruir.

---

## 1. Auditoría backend

| Dominio | Veredicto |
|---------|-----------|
| Auth hybrid JWT+Supabase | Mantener; WS chat aún solo app JWT |
| Profiles + Creative Identity | Mantener / ampliar |
| Recommendations (taste/score) | Mejorar con DNA seeds en pool+rerank |
| Discover / Feed | Mantener contratos; ranking DNA-aware |
| Collaborations inbox | Mantener (OS = futura) |
| ASI | **Nuevo** motor v1 (badge off) |
| Swagger / Redis / CQRS | Posponer (sin justificación de ruptura) |
| Collab engine completo | Posponer (contradiciría “no rebuild”) |

Conflictos con el prompt maximalista se resolvieron a favor de la Constitución.

---

## 2. Arquitectura por dominios

Modular Nest existente + CreativeIdentity (DNA + ASI).  
RecommendationService sigue siendo el motor compartido de ranking.

```
CreativeDNA (Profile.creativeIntent)
        ↓ seeds
TasteProfile + Candidate pool + DNA boost
        ↓
Discover / Feed / Search (affinityScore)
        ↓
AsiService (ArtistSignatureIndex) — endpoint propio
```

---

## 3. Modelo de datos

Sin entidades duplicadas. DNA en `Profile.creativeIntent`.  
ASI se calcula on-read y se cachea soft en `ReputationScore.factors.asi`.

---

## 4–11. Motores

| Motor | Entrega 06 |
|-------|------------|
| CreativeDNA | Centro de personalización (seeds → pool/boost) |
| Recommendation | Discover pool seed+recent; Feed rerank seed |
| ASI v1 | `GET /creative-identity/asi/me` explicable |
| Feed / Discover engines | Misma API; lógica ranking enriquecida |
| Collab / Media / Chat / Notifs | Sin rewrite |
| Search | Sin cambios de contrato |

---

## 12–18. Seguridad / Observabilidad / Swagger / Tests

- Seguridad: existentes (JWT, throttle, guards).  
- Health: operativo.  
- Swagger / suite 80%: **no** en esta entrega (evitar scope creep); documentado en A5.  
- Validación: `prisma generate` + `tsc` API.

---

## 19. Evidencias

### Creados

- `modules/recommendations/dna-seed.util.ts`
- `modules/creative-identity/asi.service.ts`
- `docs/architecture/ENTREGA_06.md`

### Modificados

- `recommendation.service.ts` (DNA pool + boost)
- `creative-identity.controller.ts` / `.module.ts`
- `A5_service_contract.md`, `A10_delivery_plan.md`, README

### Comandos

```text
pnpm --filter @creaap/api exec tsc --noEmit
pnpm --filter @creaap/api exec prisma generate
```

---

## 20. Documentación

A5 actualizado. Asi ≠ affinity reafirmado.

---

## 21. Handoff → Entrega 07 (Frontend Mobile)

### Pedidos

1. Consumir DNA summary / calibración en UI under flags.  
2. **No** mostrar badge ASI salvo `discoverAsiBadge`.  
3. Discover/Feed: aprovechar reasons `dna-seed` si se muestran tips.  
4. No reescribir navegación.  
5. Lectura: ENTREGA_06, A5, A2, creative-identity + recommendation.

### DoD 07

Mobile consume contratos estables; DNA/flag surfaces; cero regresión tabs.

---

## Informe Constitución

1. Diagnóstico: monolito modular sólido; DNA en taste pero no en candidate pool.  
2. Objetivos: seeds en Discover/Feed + ASI v1 + A5.  
3. Cambios: dna-seed util, recommendation pool/boost, AsiService endpoint.  
4. Preservado: DTOs affinity, flags, módulos collab/chat.  
5. Riesgos: ASI sin badge; WS auth pendiente.  
6. Validación: tsc API.  
7. Evidencia: §19.  
8. Pendientes: Swagger, WS Supabase, apply creativeIntent SQL si falta.  
9. Siguiente: Entrega 07.
