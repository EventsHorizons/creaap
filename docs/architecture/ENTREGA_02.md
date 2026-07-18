# Entrega 02 — Experience Architecture & UX System

**Fecha:** 2026-07-15  
**Constitución:** `docs/prompts/00.md`  
**Precondiciones:** Entrega 01 (`ENTREGA_01.md`, A1)  
**Prompt:** `docs/prompts/02.md`

---

## 1. Auditoría completa de UX actual

### Fortalezas

- Tab bar 5 slots clara; vocabulario `NAV` centralizado.
- Discover gestual + hint primera visita; Feed virtualizado.
- Design system tokens / theme light-dark ya existente.
- `EmptyState` + `LoadingSkeleton` en la mayoría de tabs.
- Feedback de éxito vía `InteractionFeedbackOverlay`.

### Debilidades encontradas (pre-fix)

| Problema | Severidad | Pantalla |
|----------|-----------|----------|
| Doble haptic en swipe (card + registerSwipe) | Crítico | Discover |
| Errores de swipe con `Alert` vs toasts del resto | Importante | Discover |
| Connect bloqueaba UI hasta matches **y** conversations | Importante | Connect |
| Notifications sin rama `isError` (parecía “Sin novedades”) | Crítico | Notifs |
| Ambigüedad “Me gusta” persona vs obra | Importante | Discover |
| Left swipe: copy “Pasar” vs semántica CONTENT_INTEREST | Importante | Discover |
| Settings/Search empties personalizados | Mejora futura | Varias |
| Sin Offline state dedicado | Mejora futura | Global |
| Tokens theme deprecated mezclados | Mejora futura | Global |

### Clasificación de pantallas críticas

| Pantalla | Objetivo único | Veredicto |
|----------|----------------|-----------|
| Welcome / Auth | Entrar | ✅ Mantener |
| Registro / Onboarding | Calibrar identidad | 🟡 Mejorar (Intent 05) |
| Discover | Descubrir talento | ✅ Mantener (+ estados) |
| Feed | Consumir obra | ✅ Mantener |
| Search | Encontrar | 🟡 Mejorar empty |
| Profile | Confiar / mostrar | 🟡 Mejorar Perfil Vivo |
| Portfolio | Evidencia | 🟡 Mejorar proceso |
| Create | Publicar | ✅ Mantener |
| Collaborations | Gestionar propuestas | 🟡 Mejorar narrativa |
| Opportunities | Ver oportunidades | 🟡 Mejorar |
| Chat | Conversar | ✅ Mantener |
| Notifications | Señales | 🟡 Mejorar (+ error fix) |
| Library | Guardados | ✅ Mantener |
| Premium / Stats | Monetización | 🔵 Posponer UI |
| Settings | Preferencias | 🟡 Limpiar stubs |

---

## 2. Diagnóstico priorizado

**Crítico (hecho o inmediato):** estados error orientados; un haptic; toasts consistentes.  
**Importante (backlog UX):** copy swipe left; labels like persona vs obra; progressive patterns en Feed.  
**Mejora futura:** Offline dedicado; consolidar SettingsEmptyState; First-visit Connect.

---

## 3. Nueva arquitectura de información

Documentada en [`A2_experience_map.md`](./A2_experience_map.md).

**Decisiones:**

1. Tabs inmutables.  
2. Oportunidades / Colaboraciones / Library / Search = stack.  
3. Notificaciones: una sola UI en `/(tabs)/notifications`; redirect compat.  
4. Create via placeholder tab → modal `/create`.

---

## 4. Experience Map completo

Ver A2 (diagrama mermaid + tabla de nodos). Refuerza el ciclo Descubrir → Colaborar → Reputación → Oportunidades.

---

## 5. User journeys

Ver A2 § User journeys (principal + 3 secundarios).

---

## 6. Flujos críticos

| Flujo | Pasos UX | Riesgo residual |
|-------|----------|-----------------|
| Auth → Discover | Welcome → register → onboarding → tabs | Auth dual (tech) |
| Discover → Match → Chat | Swipe → modal → conversation | WS auth Supabase |
| Discover → Profile → Collab | Tap → profile → request | Inbox fino |
| Feed → Save → Library | Like/save → library | — |
| Connect empty → Discover | CTA `NAV.goDiscover` | — |

---

## 7. Arquitectura de interacción

Ver A2 § Arquitectura de interacción.  
Regla: gestos de Discover no compiten con scroll vertical (failOffsetY en pan).

---

## 8. Sistema de microinteracciones

- Motion: `motion-system.ts` (fast / balanced / calm + reduceMotion).  
- Rules: `interactionRules.ts`.  
- Errores de acción Discover → `showInteractionFeedback(..., 'neutral')`.  
- Éxitos collab/save/share → toast success existente.

---

## 9. Sistema de navegación

- Global: tab bar (`BottomTabBar` + `TAB_BAR_MODULE_ORDER`).  
- Secundaria: stack Expo Router.  
- Deep links: `auth/callback`, `auth/reset-password`.  
- Eliminar rutas redundantes: notifs redirect se documenta como compat, no segunda home.

---

## 10. Optimización de pantallas críticas

| Pantalla | Cambio esta entrega |
|----------|---------------------|
| Discover | `AsyncScreenBody` + copy canónico + toast error + sin doble haptic |
| Connect | Progressive load + `AsyncScreenBody` + copy canónico |
| Notifications | Rama error + `AsyncScreenBody` + copy canónico |
| Resto | Sin rediseño visual (identificación intacta) |

---

## 11. Sistema de componentes UX

| Componente | Rol |
|------------|-----|
| `EmptyState` | Empty + error (`variant`) |
| `LoadingSkeleton` | card / list / profile |
| `AsyncScreenBody` | Orden de estados |
| `InteractionFeedbackOverlay` | Toasts |
| `screenStates.ts` | Copy canónico |
| Button / Chip / Icon / Header | Existentes — Entrega 03 consolida |

No se duplicaron componentes nuevos visuales.

---

## 12. Contrato UX → Frontend → Backend

Ver A2 § Contratos. Resumen: hooks TanStack por dominio; Discover emite swipes + impressions; Connect progressive; Chat REST+Socket; flags Scelu no activan superficies ASI.

---

## 13. Cambios implementados

1. `AsyncScreenBody` helper.  
2. `content/screenStates.ts` copy.  
3. `EmptyState.variant` + a11y alert en error.  
4. Discover / Connect / Notifications unificados.  
5. Discover: toast en fallo swipe/match; un solo haptic.  
6. Connect: no espera conversations para mostrar matches.  
7. Docs A2 + ENTREGA_02 + A10.

---

## 14. Evidencias técnicas

### Creados

- `docs/architecture/ENTREGA_02.md`
- `apps/mobile/src/components/ui/AsyncScreenBody.tsx`
- `apps/mobile/src/content/screenStates.ts`

### Modificados

- `docs/architecture/A2_experience_map.md`
- `docs/architecture/A10_delivery_plan.md`
- `docs/architecture/README.md`
- `apps/mobile/src/components/ui/EmptyState.tsx`
- `apps/mobile/app/(tabs)/discover.tsx`
- `apps/mobile/app/(tabs)/connect.tsx`
- `apps/mobile/app/(tabs)/notifications.tsx`

### Validaciones

```text
pnpm --filter @creaap/mobile exec tsc --noEmit
```

Identidad visual y tabs: sin cambios estructurales.

---

## 15. Riesgos

| Riesgo | Mitigación |
|--------|------------|
| Confundir toast con fallo silencioso | Mensajes explícitos en `screenStates` |
| Ambigüedad like persona/obra | Documentado; copy UI → Entrega 03/07 |
| Auth WS | Sigue pendiente (Entrega 06/11) |
| Over-documentar vs shipped UX | A2 anclado a rutas reales |

---

## 16. Recomendaciones

1. Entrega **03**: consolidar Design System (tokens deprecated → layout).  
2. Unificar empties de Search/Settings a `EmptyState`.  
3. Clarificar labels Discover (swipe persona vs ❤️ obra).  
4. Offline banner dedicado cuando NetInfo esté cableado.  
5. No abrir ASI badge ni tab Oportunidades.

---

## 17. Handoff → Entrega 03 (Design System)

### Pedidos

1. Inventario de tokens vivos vs deprecated (`spacing`/`radius`/`colors` legacy).  
2. Contrato A3: tipografía, color, space, motion, iconografía Iconoir.  
3. Matriz de componentes UI con variantes y estados (incl. `EmptyState`/`LoadingSkeleton`/`Button`).  
4. Reglas a11y: contraste, hit target ≥44, reduceMotion.  
5. **No** rediseñar marca Amethyst/Coral; normalizar consumo.

### Lectura obligatoria

- `docs/prompts/00.md`, `03.md`  
- `ENTREGA_02.md`, `A2_experience_map.md`  
- `docs/DESIGN_SYSTEM.md`, `TYPOGRAPHY.md`, `MOTION_SYSTEM.md`  
- `apps/mobile/src/theme/*`, `components/ui/*`

### DoD Entrega 03

Design contract actualizado + migraciones tipadas de tokens sin romper pantallas; zero cambio de identidad de producto.

---

## Informe Constitución

1. Diagnóstico: UX sólida; fricciones en estados/feedback.  
2. Objetivos: sistema de experiencia + unificar estados críticos.  
3. Cambios: helper estados, copy, Discover/Connect/Notifs, docs.  
4. Preservado: tabs, marca, gestos Discover, flujos collab.  
5. Riesgos: §15.  
6. Validación: tsc mobile.  
7. Evidencia: §14.  
8. Pendientes: like labels, offline, token cleanup.  
9. Siguiente: Entrega 03 Design System.
