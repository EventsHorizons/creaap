# Entrega 07 — Frontend Mobile Experience 2.0

**Fecha:** 2026-07-15  
**Prompt:** `docs/prompts/07.md`  
**Precondiciones:** Entregas 00–06  
**Principio:** evolucionar, no reconstruir; consumir A5; tabs inmutables.

---

## 1. Auditoría móvil (alcance)

| Superficie | Veredicto | Notas |
|------------|-----------|--------|
| Discover | Mejorar | Swipe sólido; faltaban tips `matchReasons` |
| Feed | Mejorar | Reasons ok; async no unificado |
| Connect / Notifications | Mantener | `AsyncScreenBody` + `screenStates` |
| Onboarding intent | Mantener | Flag `extendedOnboardingIntent` |
| Profile | Gap → cerrado | GET DNA no montado → panel under flag |
| ASI badge | Mantener off | `discoverAsiBadge=false`; no UI |
| Navegación tabs | Mantener | Sin cambios de arquitectura |

---

## 2. Diagnóstico UX

Gaps de mayor impacto vs coste:

1. CreativeDNA invisible post-onboarding (flag panel muerto).  
2. Tips `dna-seed` del backend no llegaban a Discover; en Feed se ocultaban ante primary.  
3. Feed era el outlier de estados loading/error/empty.

---

## 3. Cambios implementados

### A. Tips CreativeDNA (`dna-seed`)

- `MatchReasonHint` prioriza `key === 'dna-seed'`.  
- Discover: hint en `ArtistSwipeCardBody` (inverted).  
- Feed/Retention heredan la misma preferencia.

### B. Panel DNA under flag

- `ProfileCreativeDnaPanel` — GET `/creative-identity/me` si `creativeIntentPanel`.  
- CTA recalibrar → `/(onboarding)/intent` solo con `extendedOnboardingIntent`.  
- Defaults off → sin regresión visual.

### C. Feed estados de sistema

- `FEED_STATES` en `screenStates.ts`.  
- `feed.tsx` usa `AsyncScreenBody` (mismo patrón Discover/Connect).  
- Spacing de lista → `layout.space`.

### D. ASI

- **No** se llama `asi/me` ni se muestra badge. Contrato listo en A5; activar solo con `discoverAsiBadge` + producto.

---

## 4. Archivos

| Path | Cambio |
|------|--------|
| `components/discover/MatchReasonHint.tsx` | Prefer dna-seed |
| `components/discover/ArtistSwipeCardBody.tsx` | Hint en card |
| `content/screenStates.ts` | `FEED_STATES` + copy Discover |
| `app/(tabs)/feed.tsx` | AsyncScreenBody |
| `components/profile/ProfileCreativeDnaPanel.tsx` | Nuevo |
| `components/profile/ProfileView.tsx` | Mount panel own profile |

---

## 5. Contratos A5 consumidos

| Endpoint | Uso móvil |
|----------|-----------|
| GET `/discovery` (queue) | Discover + tips |
| GET `/feed` | Feed + tips |
| GET `/creative-identity/me` | Panel DNA (flag) |
| PATCH `/creative-identity/me` | IntentCalibrateFlow |
| GET `/creative-identity/asi/me` | **No** (badge off) |

---

## 6. Flags

```
EXPO_PUBLIC_SCELU_CREATIVE_INTENT_PANEL=true   # panel perfil
EXPO_PUBLIC_SCELU_EXTENDED_ONBOARDING_INTENT=true  # calibrar / recalibrar
EXPO_PUBLIC_SCELU_DISCOVER_ASI_BADGE=false     # mantener
```

---

## 7. Validación

- Tipado / lint de archivos tocados.  
- Navegación tabs sin cambios.  
- Flags default off: UI previa intacta excepto tips de match (mejora no destructiva).

---

## 8. Preservado

Tabs (5), swipe Discover, Connect, Notifications shell, RegisterFlow default, theme/icons E03–E04, contratos affinity.

---

## 9. Riesgos / backlog

| Item | Prioridad |
|------|-----------|
| Auth WS Supabase | Alta (chat) |
| Migración remote `creativeIntent` si falta | Alta |
| Superficies Opportunities/Collab OS polish | Media → E08+ |
| Virtualización feed avanzada / image tuning | Media |
| ASI badge UI | Solo con flag + diseño aprobado |
| a11y audit profunda VoiceOver | Media |

---

## 10. Evidencia técnica

```bash
# Dev flags (opcional)
EXPO_PUBLIC_SCELU_CREATIVE_INTENT_PANEL=true
EXPO_PUBLIC_SCELU_EXTENDED_ONBOARDING_INTENT=true

# Tipcheck mobile (desde monorepo)
pnpm --filter @creaap/mobile exec tsc --noEmit
```

---

## 21. Handoff → Entrega 08 (Roadmap, QA, Escalabilidad)

### Pedidos

1. Planificar QA de ciclo Discover → Match → Chat → Collab.  
2. Checklist flags staging.  
3. Priorizar auth unificada HTTP+WS.  
4. No activar ASI badge sin métricas.  
5. Lectura: ENTREGA_07, A5, A10.

### DoD 08

Roadmap priorizado, riesgos técnicos cerrables, criterios QA medibles.

---

## Informe Constitución

1. Diagnóstico: app estable; DNA/tips/async Feed incompletos.  
2. Objetivos: tips dna-seed + panel DNA under flag + Feed AsyncScreenBody.  
3. Cambios: ver §3–4.  
4. Preservado: tabs, swipe, Connect, flags off.  
5. Riesgos: WS auth; SQL creativeIntent.  
6. Validación: tsc mobile.  
7. Evidencia: §10.  
8. Pendientes: ASI UI, Opportunities polish, a11y profunda.  
9. Siguiente: Entrega 08.
