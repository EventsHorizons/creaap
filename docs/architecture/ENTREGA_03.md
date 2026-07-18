# Entrega 03 — Design System Architecture & Visual Language

**Fecha:** 2026-07-15  
**Constitución:** `docs/prompts/00.md`  
**Precondiciones:** Entregas 01–02  
**Prompt:** `docs/prompts/03.md`  
**Contrato:** [`A3_design_contract.md`](./A3_design_contract.md)

---

## 1. Auditoría visual completa

### Mantener

- Identidad Amethyst / Coral / Ivory–Ink  
- Tipografía Outfit + JetBrains Mono  
- Zero elevation + hairline  
- Gradiente solo en interacción  
- Iconoir via `AppIcon` / `CursorIcon`  
- UI kit existente (Button, Chip, EmptyState, skeletons, tab bar)

### Mejorar

- Consumo mixto `spacing`/`radius` vs `layout`  
- Aliases `fonts.medium` vs `fonts.sansMedium`  
- Valores mágicos (`paddingVertical: 8`, `borderRadius: 999`)  
- Toast overlay con sombras (contradecía zero elevation)

### Refactorizar (incremental)

- Migrar pantallas restantes a `layout.*`  
- Web/admin: alineación futura a mismos tokens semánticos  
- Docs DESIGN_SYSTEM.md hex vs `brand.*` (ligera derivación documentada; no romper look)

### Reemplazar

- Ningún componente estable. Justificación insuficiente para rebuild visual.

---

## 2. Filosofía del Design System

Marco editorial minimalista · obra protagonista · confianza profesional · expresividad solo al interactuar.  
Creatividad en el contenido del usuario, no en chrome de UI.

---

## 3–9. Tokens oficiales

Centralizados en código:

| Sistema | Archivo |
|---------|---------|
| Brand / gradients | `theme/tokens.ts` |
| Semantic light/dark | `theme/palettes.ts` |
| Layout space/radius | `theme/layout.ts` |
| Mapa prompt↔código + A11Y | `theme/design-tokens.ts` |
| Typography / fonts / shadow / icon sizes | `theme/index.ts` |
| Motion | `theme/motion-system.ts` |
| Buttons sizes | `theme/buttons.ts` |
| Icons | `components/ui/icon-system.ts` |

Detalle semántico: A3.  
Tipografía completa: `docs/TYPOGRAPHY.md` (sigue vigente; tamaños en código son fuente operativa).

**Sombras:** `shadow.sm|md|lg` = none (elevación cero documentada).

---

## 10. Catálogo de componentes

Ver A3 § Componentes. Dominio (Discover card, Profile hero, Opportunity list) = composición sobre el kit, no sistema paralelo.

Estados de sistema async: Entrega 02 (`EmptyState`, `LoadingSkeleton`, `AsyncScreenBody`).

Nativos ads / charts / offline dedicado: 🔵 Posponer (flags post-beta / sin UI).

---

## 11. Estados de componentes

Contrato mínimo por control interactivo: default · pressed · disabled · loading · selected (si aplica) · error (inputs/async).  
Hover/focus: web/admin; mobile prioriza pressed + focus a11y donde aplique.

---

## 12. Guía de uso

1. Código nuevo: solo `layout`, `useTheme().colors/theme`, `typography`, `fonts.sans*|mono*`.  
2. No hardcodear hex de marca fuera de `tokens.ts`.  
3. No añadir elevation/shadow a UI core.  
4. Gradiente solo en momentos de interacción documentados.  
5. Iconos solo vía sistema Iconoir wrapper.  
6. Hit target ≥ 44; reduceMotion respetado en motion presets.

---

## 13. Implementación en código

1. Extraído `layout.ts` (+ `3xl`/`4xl`) como canónico.  
2. `design-tokens.ts` + exports `DESIGN_TOKEN_MAP`, `A11Y`.  
3. Migración a tokens canónicos:
   - `InteractionFeedbackOverlay` (sin shadow)  
   - `(tabs)/connect`  
   - `(tabs)/notifications`  
4. `Chip`: `paddingVertical` → `layout.space.sm`.  
5. Docs A3 + ENTREGA_03 + A10.

**Look conservado:** misma paleta, tipografía y radios clínicos; toast pierde sombra (alineación a DS existente).

---

## 14. Evidencias técnicas

### Creados

- `docs/architecture/ENTREGA_03.md`
- `docs/architecture/A3_design_contract.md`
- `apps/mobile/src/theme/layout.ts`
- `apps/mobile/src/theme/design-tokens.ts`

### Modificados

- `apps/mobile/src/theme/index.ts`
- `apps/mobile/src/components/ui/InteractionFeedbackOverlay.tsx`
- `apps/mobile/src/components/ui/Chip.tsx`
- `apps/mobile/app/(tabs)/connect.tsx`
- `apps/mobile/app/(tabs)/notifications.tsx`
- `docs/architecture/A10_delivery_plan.md`
- `docs/architecture/README.md`

### Validación

```text
pnpm --filter @creaap/mobile exec tsc --noEmit
```

---

## 15. Riesgos

| Riesgo | Mitigación |
|--------|------------|
| Migración parcial deja deuda `spacing` | Documentado; backlog Entrega 07 |
| Toast sin shadow se percibe “plano” | Intencional (DS); hairline suficiente |
| Web/admin tokens divergentes | Handoff + futura package shared tokens |
| Hex docs vs brand.* | A3 declara código como verdad operativa |

---

## 16. Recomendaciones

1. Entrega **04**: auditoría completa Iconoir / semanticIcons / inconsistencias de nombre.  
2. Continuar migración `spacing`→`layout` en Search/Feed/Profile.  
3. Extraer `@creaap/tokens` compartido cuando web/admin consuman los mismos valores.  
4. No inventar nueva paleta ni cards redondeadas tipo “AI default”.

---

## 17. Handoff → Entrega 04 (Iconografía)

### Pedidos

1. Inventario de todos los `AppIcon` / `CursorIcon` names usados.  
2. Completar `semanticIcons` (Discover like persona vs like obra).  
3. Reglas stroke/size/align en tabs, rails, empty states.  
4. Prohibir imports directos de iconoir.  
5. Sin cambiar librería; Iconoir permanece.

### Lectura

- `docs/prompts/00.md`, `04.md`  
- `ENTREGA_03.md`, `A3_design_contract.md`  
- `docs/ICONOGRAPHY.md`  
- `apps/mobile/src/components/ui/icon-system.ts`, `Icon.tsx`, `CursorIcon.tsx`

### DoD 04

Una sola gramática de iconos; mapa semántico completo; cero librerías mezcladas.

---

## Informe Constitución

1. Diagnóstico: DS sólido con deuda de aliases.  
2. Objetivos: contrato canónico + migrar consumo clave.  
3. Cambios: layout/design-tokens, 3 superficies migradas, A3.  
4. Preservado: Amethyst/Coral, tipografía, tabs, zero-elevation philosophy.  
5. Riesgos: §15.  
6. Validación: tsc mobile.  
7. Evidencia: §14.  
8. Pendientes: migración global spacing; package tokens shared.  
9. Siguiente: Entrega 04 Iconografía.
