# A2 — Experience Map

**Actualizado:** Entrega 02 (2026-07-15)  
**Informe:** [`ENTREGA_02.md`](./ENTREGA_02.md)  
**Config canónica:** `apps/mobile/src/config/modules.ts`

## Principio

Una pantalla → un objetivo principal.  
Tab bar de 5 slots: **inmutable** en MVP evolutivo.  
Oportunidades **no** entran como tab; viven en stack desde Conexiones / Feed / Perfil / Búsqueda.

---

## Tab bar (global)

| Tab | Ruta | Objetivo único | Clasificación |
|-----|------|----------------|---------------|
| Inicio | `/(tabs)/discover` | Descubrir talento afín | ✅ Mantener |
| Publicaciones | `/(tabs)/feed` | Consumir obra curada | ✅ Mantener |
| Crear | `/create` (via placeholder) | Publicar obra | ✅ Mantener |
| Conexiones | `/(tabs)/connect` | Conversar con matches | ✅ Mantener / estados 🟡 |
| Perfil | `/(tabs)/profile` | Mostrar identidad viva | 🟡 Mejorar (proceso) |

---

## Navegación secundaria (stack)

| Módulo | Ruta | Entrada | Objetivo |
|--------|------|---------|----------|
| Colaboraciones | `/collaborations` | Conexiones | Inbox de propuestas |
| Oportunidades | `/opportunities` | Conexiones (+ flags) | Ver calls/projects |
| Chat | `/chat/[id]` | Conexiones / Match | Conversar |
| Biblioteca | `/library` | Perfil / Settings | Guardados |
| Búsqueda | `/search` | Header Discover/Feed | Encontrar personas/obra |
| Notificaciones | `/(tabs)/notifications` | Overlay / banner | Señales sociales |
| Perfil público | `/profile/[username]` | Discover, Feed, Search | Confiar / conectar |
| Post | `/post/[id]` | Feed, notifs | Consumir pieza |
| Settings | `/settings/*` | Perfil | Preferencias |
| Onboarding | `/(onboarding)` | Post-registro | Calibrar intención |

**Compat:** `app/notifications.tsx` → redirect a tabs (no UI duplicada).

---

## Experience Map (ciclo constitucional)

```mermaid
flowchart TD
  A[Welcome / Auth] --> B[Onboarding Intent]
  B --> C[Discover talento]
  C --> D[Consumir obra en card / Feed]
  D --> E[Interés: like save swipe]
  E --> F[Visitar Perfil Vivo]
  F --> G[Confianza]
  G --> H[Guardar / Match / Follow]
  H --> I[Chat]
  I --> J[Colaborar]
  J --> K[Publicar resultado]
  K --> L[Reputación]
  L --> M[Oportunidades]
  M --> C
```

Cada nodo tiene **un** objetivo. Las tabs cubren C, D, Create(K), I-path(Connect), F(self).

---

## User journeys

### Principal — Descubrir → Colaborar

1. Abre Inicio → ve card full-bleed  
2. Swipe → / ← o acciones (like obra / save / share)  
3. Tap → perfil → obra / portfolio  
4. Match → mensaje o propuesta collab  
5. Chat → colaboración inbox → (futuro) acreditación  

### Secundario — Feed → Perfil

Publicaciones → disciplina/filter → post → autor → save/collab  

### Secundario — Conexiones → Chat

Matches horizontales → primer mensaje → hilo  

### Activación — Auth → Onboarding

Welcome → registro → disciplina/estilo/metas → Discover  

---

## Arquitectura de interacción (contrato)

| Gesto | Superficie | Acción |
|-------|------------|--------|
| Swipe → | Discover card | Like persona (`RIGHT_PROFILE_LIKE`) |
| Swipe ← | Discover card | Interés contenido (`LEFT_CONTENT_INTEREST`) |
| Tap card | Discover | Abrir perfil |
| Long press | Discover | Abrir perfil |
| Tap ❤️ | Rail Discover / Feed | Like **obra** (post) |
| Tap bookmark | Rail / Feed | Guardar |
| Pull refresh | Notifs, listas | Refetch |
| Scroll vertical | Discover pages / Feed | Siguiente card / posts |

Haptic: una sola vez por commit de swipe (card). Errores de acción → toast (`InteractionFeedbackOverlay`), no `Alert` bloqueante.

---

## Microinteracciones (referencia)

Fuente: `interactionRules.ts` + `motion-system.ts` + `InteractionFeedbackOverlay`.

| Acción | Feedback | Duración guía |
|--------|----------|---------------|
| Like / Save / Share | Haptic + toast ok | motion preset balanced ~280ms |
| Swipe commit | Haptic en card | spring swipe |
| Match | Modal MatchModal | spring modal |
| Collab accept/decline | Toast | short |
| Error red | Toast neutral + EmptyState error | — |

---

## Estados del sistema (canónico)

Copy: `apps/mobile/src/content/screenStates.ts`  
Helper: `AsyncScreenBody` → orden `loading → error → empty → ready`.

| Estado | Componente |
|--------|------------|
| Loading | `LoadingSkeleton` (`card` \| `list` \| `profile`) |
| Error | `EmptyState variant="error"` + Reintentar |
| Empty | `EmptyState variant="empty"` + CTA al siguiente paso del funnel |
| Offline | Por ahora mismo copy de error (mejora futura dedicada) |
| Partial (Connect mensajes) | Texto inline, no full-screen empty |

---

## Contratos UX → API (pantallas críticas)

| Pantalla | Datos | Endpoints / hooks | Eventos clave | Cache |
|----------|-------|-------------------|---------------|-------|
| Discover | Queue cards | `useDiscoverQueue`, `useSwipe`, impressions | PROFILE_LIKE, CONTENT_INTEREST, dwell | TanStack; session index |
| Feed | Posts ranked | `useFeed`, like/save | POST_LIKE, SAVE | TanStack |
| Connect | Matches + convs | `useMatches`, `useConversations` | start conversation | Progressive load |
| Profile | Profile + portfolio | profile hooks | follow, collab | TanStack |
| Chat | Messages | REST + Socket `/realtime` | send message | Local + socket |
| Collaborations | Requests | `useCollaborations` | accept/decline | TanStack |
| Opportunities | PROJECT/CALL posts | `useOpportunities` | — | TanStack |
| Notifications | Notifs + activity | `useNotifications`, `useSocialActivity` | mark read | TanStack |

Offline: degradación vía error + retry; sin cola offline de writes en MVP.

---

## No-hacer (Entrega 02 / 03)

- Nueva tab Oportunidades  
- Rediseño de marca / tokens Amethyst  
- Badge ASI visible  
- Pantallas aisladas fuera del ciclo colaboración  

## Referencia

Prompt 2 — UX/UI 2.0 / Entrega 02
