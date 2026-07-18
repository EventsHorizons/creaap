# Entrega 04 — Visual Language & Iconography System

**Fecha:** 2026-07-15  
**Prompt:** `docs/prompts/04.md`  
**Precondiciones:** Entregas 01–03  
**Lenguaje:** [`SCELU_ICON_LANGUAGE.md`](./SCELU_ICON_LANGUAGE.md)

---

## 1. Auditoría iconográfica

| Hallazgo | Clasificación |
|----------|----------------|
| Una sola librería `iconoir-react-native` (CursorIcon) | ✅ Mantener |
| Docs ICONOGRAPHY.md decían Lucide (obsoleto) | 🟡 Corregido en Scelu Icon Language |
| `AppIcon` / `CursorIcon` dual API | 🟡 Unificado en `<Icon />` |
| Heart = like obra **y** swipe persona (“Me gusta”) | 🟠 Clarificado: swipe = Me interesa |
| `circle-check` en toast éxito + verified | 🟠 Toast → `sparkles` (`action=success`) |
| VerifiedBadge `name="check"` sin glyph | 🟠 → `action=verified` |
| Imports dispersos `@/components/ui/Icon` | 🟡 Migrados a `@/components/icons` (~52 archivos) |
| Flag/ban icons Iconoir no cableados | 🔵 Posponer glifos dedicados; report usa shield |
| Stroke docs 1.5 vs brief ≈1.75 | ✅ Mantener 1.5 (A3); documentado |

---

## 2–8. Sistemas

Documentados en **Scelu Icon Language** + `iconMap.ts`: significados, tamaños, estados, motion de botones existente (`CreativeActionButton` spring), a11y labels en mapa.

---

## 9–10. Componente + iconMap

| Archivo | Rol |
|---------|-----|
| `components/icons/iconMap.ts` | Contrato acción→glyph |
| `components/icons/Icon.tsx` | `<Icon action\|name />` |
| `components/icons/index.ts` | Entrada oficial |
| `components/ui/CursorIcon.tsx` | Único binding Iconoir |
| `components/ui/Icon.tsx` | Re-export deprecated |

---

## 11. Migración

- Bulk rewrite de imports a `@/components/icons`.  
- Semántica Discover hint + interactionRules.  
- Feedback overlay + VerifiedBadge + CreativeActionButton vía mapa.  
- `AppIcon` sigue disponible como alias deprecated.

---

## 12–13. Validación y archivos

```text
pnpm --filter @creaap/mobile exec tsc --noEmit
```

### Creados

- `apps/mobile/src/components/icons/*`
- `docs/architecture/SCELU_ICON_LANGUAGE.md`
- `docs/architecture/ENTREGA_04.md`

### Modificados (selección)

- ~52 imports → `@/components/icons`
- `interactionRules.ts`, `DiscoverSwipeHint`, `VerifiedBadge`, `InteractionFeedbackOverlay`, `CreativeActionButton`, `icon-system.ts`, `ui/Icon.tsx`
- `A10_delivery_plan.md`, `README` architecture

---

## 14. Riesgos

| Riesgo | Mitigación |
|--------|------------|
| `message-circle` sirve comment y chat | Contexto + labels distintos; futuro glifo comment dedicado |
| report sin flag glyph | documentado; shield temporal |
| Alias AppIcon permanece | Deprecated; no romper callers |

---

## 15. Recomendaciones

1. Entrega **05:** Onboarding Intent — iconografía de disciplinas vía mapa.  
2. Añadir Flag/Ban Iconoir cuando el paquete lo exponga limpio.  
3. Actualizar `docs/ICONOGRAPHY.md` histórico a “ver Scelu Icon Language”.  
4. Web/admin: reutilizar contrato cuando compartan package.

---

## 16. Handoff → Entrega 05 (Intelligent Onboarding)

### Pedidos

1. Wizard Intent DNA bajo flag `extendedOnboardingIntent`.  
2. Backend `PATCH /profiles/intent` antes de UI full.  
3. Iconos de pasos vía `<Icon action=…>` / content map — no emojis.  
4. No romper registro actual (RegisterFlow subset).  
5. Lectura: Constitution, ENTREGA_01–04, `creativeIntent.ts`, A4/A5.

### DoD 05

Intent persistido + onboarding flagged sin fricción extra injustificada; scoring preparado para consumir intent.

---

## Informe Constitución

1. Diagnóstico: Iconoir único; ambigüedad like/persona y éxito/verified.  
2. Objetivos: Icon Language + iconMap + migración imports.  
3. Cambios: icons/*, semantics Discover, toast/verified, imports.  
4. Preservado: librería, stroke 1.5, tab glyphs.  
5. Riesgos: §14.  
6. Validación: tsc.  
7. Evidencia: §12–13.  
8. Pendientes: flag glyph, comment≠chat glyph.  
9. Siguiente: Entrega 05.
