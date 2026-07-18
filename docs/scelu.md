# Scelu 2.0 — Plan de Reestructuración Evolutiva

> **Documento maestro de actualización** derivado del análisis de [`CREAAP_2_PROMPTS.md`](./CREAAP_2_PROMPTS.md).  
> **Regla absoluta:** no reemplazar ni romper la interfaz actual de Creaap. Solo **mejorar**, **extender** y **añadir** capacidades de forma incremental y reversible.

---

## 1. Resumen ejecutivo

Scelu 2.0 (evolución de Creaap) transforma la app de una red social creativa hacia una **plataforma profesional para la industria creativa en LATAM**, centrada en:

- **Perfil Vivo** — identidad artística con portafolio, créditos y reputación verificable.
- **Feed Curado por Intención** — consumo y descubrimiento guiados por la carrera que el usuario quiere construir, no solo por likes.

El documento fuente define **17 prompts especializados**, **10 artefactos de coherencia (A1–A10)**, **12 PLUS diferenciales** y una secuencia **backend → frontend → validación**. Este plan adapta esa visión al **estado real del repositorio**, priorizando continuidad visual y funcional.

| Dimensión | Hoy (Creaap) | Objetivo (Scelu 2.0) |
|-----------|--------------|----------------------|
| Posicionamiento | Descubrimiento + match creativo | Empleabilidad + colaboración + oportunidades |
| Navegación | 5 tabs fijos (Inicio, Publicaciones, Crear, Conexiones, Perfil) | Misma base; enriquecer contenido y accesos secundarios |
| Algoritmo | Swipe + feed + recomendaciones | Intención creativa (Creative Intent DNA) |
| Colaboraciones | Inbox de solicitudes | Historias narrativas + acreditaciones |
| Oportunidades | Pantalla secundaria desde Conexiones | Módulo completo con matching por ADN artístico |
| Marca en código | "Creaap" en copy y comentarios | Migración gradual a "Scelu" (copy, no layout) |

---

## 2. Análisis detallado de CREAAP_2_PROMPTS.md

### 2.1 Qué es el documento

`CREAAP_2_PROMPTS.md` (~3.200 líneas) es un **sistema operativo de construcción de producto**: 17 prompts encadenados que cubren estrategia, diseño, backend, frontend, QA, growth, monetización, jobs, trust layer y plantilla operativa.

**Regla de oro del documento:**

```
Arquitectura (A#) → Backend (NestJS) → Frontend (Expo) → Validación (lint/test/build/e2e)
```

Prohibido implementar pantallas sin contrato API publicado y probado.

### 2.2 Contexto estratégico común

| Pilar | Descripción |
|-------|-------------|
| Mercado inicial | LATAM, expansión global |
| Inspiración funcional | TikTok (feed), Tinder (swipe), Spotify (curación), Instagram (perfil/tab bar), LinkedIn (profesional), Vampr/BandLab (colaboración) |
| Estética | Editorial, premium, sobria — obra creativa como protagonista |
| Diferencial | Perfil Vivo + Feed Curado por Intención |
| Eje narrativo | Colaboraciones con acreditación obligatoria por participante |
| Negocio | Ads nativos, patrocinios editoriales, premium, métricas avanzadas, jobs |

### 2.3 Los 17 prompts y su propósito

| # | Prompt | Entrega | Foco principal |
|---|--------|---------|----------------|
| 1 | Producto 2.0 | 01 | Visión, métricas, scaffold monorepo |
| 2 | UX/UI 2.0 | 02 | Arquitectura de información, flujos, wireframes (A2) |
| 3 | Design System 2.0 | 03 | Tokens, componentes, accesibilidad (A3) |
| 4 | Iconografía 2.0 | 04 | Iconoir estandarizado |
| 5 | Onboarding Inteligente 2.0 | 05 | Huella creativa / Creative Intent DNA |
| 6 | Backend/API 2.0 | 06 | NestJS, Prisma, módulos core |
| 7 | Frontend Mobile 2.0 | 07 | Expo Router, hooks, pantallas |
| 8 | Roadmap 2.0 | 08 | Dependencias, hitos, owners (A10) |
| 9 | QA / Release 2.0 | 09 | Gates, e2e, observabilidad (A8) |
| 10 | Growth / Retención 2.0 | 10 | Activación, loops, eventos (A7) |
| 11 | Full-Stack 2.0 | 11 | Integración módulo a módulo |
| 12 | Monetización / Premium 2.0 | 12 | Suscripción, ads éticos |
| 13 | Diferenciación / PLUS | 13 | Moat defendible (A9) |
| 14 | Blueprint 360 | 14 | Ops, SLO, endurecimiento |
| 15 | Oportunidades (Jobs) 2.0 | 15 | Brief-to-talent matching |
| 16 | Trust Layer 2.0 | 16 | Acreditaciones + disputas (A6) |
| 17 | Plantilla operativa | 17 | Iteraciones futuras |

**Secuencia canónica:** `1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → 11 → 12 → 13 → 14 → 15 → 16 → 17`

### 2.4 Macro-fases del documento fuente

| Fase | Prompts | Salida |
|------|---------|--------|
| 0 — Fundación | 1 | A1, A7, A10 + monorepo |
| 1 — Diseño | 2, 3, 4 | A2, A3 + tokens |
| 2 — Dominio e intención | 5 | A4, A5 (intención) |
| 3 — Backend core | 6 | API estable |
| 4 — Frontend core | 7 | App consumiendo API |
| 5 — Orquestación | 8, 9, 10 | Roadmap, QA, growth |
| 6 — Integración | 11 | Full-stack por módulo |
| 7 — Negocio | 12, 13, 14 | Monetización, PLUS, ops |
| 8 — Módulos avanzados | 15, 16 | Jobs, Trust |
| 9 — Operación | 17 | Plantilla iterativa |

### 2.5 Artefactos de coherencia (A1–A10)

Fuente única de verdad entre prompts. Cada entrega debe declarar qué consume y qué actualiza.

| ID | Artefacto | Contenido |
|----|-----------|-----------|
| A1 | Product Core | Visión, JTBD, segmentos, NSM |
| A2 | Experience Map | IA, navegación, flujos críticos |
| A3 | Design Contract | Tokens, componentes, a11y |
| A4 | Data & Domain | Entidades, eventos, nomenclatura |
| A5 | Service Contract | Endpoints, permisos, DTOs |
| A6 | Trust Contract | Acreditaciones, disputas, antifraude |
| A7 | Growth & Monetization | Loops, pricing, ads éticos |
| A8 | Quality Contract | QA, release gates, observabilidad |
| A9 | Market & Differentiation | Benchmark, PLUS, moat |
| A10 | Delivery Plan | Roadmap, riesgos, hitos |

**Acción en esta reestructuración:** crear carpeta `docs/architecture/` con stubs A1–A10, poblados progresivamente (no bloquear desarrollo).

### 2.6 Los 12 PLUS (diferencial defendible)

| PLUS | Nombre | Estado estimado en repo |
|------|--------|-------------------------|
| 1 | StoryGraph de Colaboración Verificable | Parcial — `collaborations/` sin grafo narrativo |
| 2 | Creative Intent DNA | Parcial — `recommendations/`, `taste-profile` |
| 3 | Fair Credit Score | Parcial — `trust/` básico |
| 4 | Scene Radar LATAM | No implementado |
| 5 | Collaboration OS | Parcial — inbox + chat, sin tablero de producción |
| 6 | Portafolio Vivo con Evidencia de Proceso | En curso — `portfolio.dto.ts`, `ProfileView` |
| 7 | Sponsored Opportunities éticas | No implementado |
| 8 | Revenue Path para Creadores | No implementado |
| 9 | Artist Signature Index (ASI) | Stub — `scoring.service.ts` |
| 10 | Creative Trust Layer | Parcial — `trust/` API + `ProfileTrustMenu` |
| 11 | Team Chemistry Predictor | No implementado |
| 12 | Opportunity Twin (Brief-to-Talent) | Parcial — `opportunities/` sin twin matching |

### 2.7 Estándares técnicos exigidos por el documento

- Cobertura funcional, arquitectura, calidad, seguridad, rendimiento, UX productiva, QA/release.
- Código limpio y comentado donde la lógica de negocio no sea obvia.
- Comandos canónicos: `npm run dev`, `lint`, `test`, `build`, `typecheck`, `validate:*`, `e2e`.
- Formato de entrega: objetivo → precondiciones → plan 8–15 pasos (fases A/B/C/D) → DoD → handoff.

---

## 3. Diagnóstico: estado actual del repositorio

### 3.1 Monorepo existente

```
apps/
├── mobile/     Expo Router, Zustand, TanStack Query, Reanimated, theme system
├── api/        NestJS, Prisma, PostgreSQL, Supabase Auth, Socket.io
├── web/        Landing / web pública
└── admin/      Panel administración
```

**Conclusión:** la Fase 0 (scaffold) del documento **ya está cumplida**. No recrear estructura; evolucionar sobre ella.

### 3.2 Mobile — navegación actual (NO TOCAR estructura base)

Tab bar custom (`BottomTabBar`) con **5 slots fijos**:

| Ruta | Label UX | Rol actual |
|------|----------|------------|
| `(tabs)/discover` | Inicio | Swipe / descubrimiento de artistas |
| `(tabs)/feed` | Publicaciones | Feed vertical de contenido |
| `create-placeholder` | Crear (centro) | Abre flujo de publicación |
| `(tabs)/connect` | Conexiones | Matches, chat, accesos a colaboraciones/oportunidades |
| `(tabs)/profile` | Perfil | Perfil propio |

Pantallas **fuera de tabs** (stack/modal): `search`, `library`, `collaborations`, `opportunities`, `chat/[id]`, `post/[id]`, `profile/[username]`, `settings/*`, `(auth)/*`, `(onboarding)/*`.

**Decisión de diseño Scelu:** mantener exactamente esta barra. Las novedades de Scelu 2.0 entran por:
- enriquecimiento in-place de cada tab,
- pantallas stack existentes,
- nuevas secciones dentro de pantallas actuales,
- feature flags para superficies experimentales.

> El documento fuente propone tab **Oportunidades** en barra inferior. **No adoptar en MVP evolutivo** — rompería el patrón de 5 tabs y la UX aprendida. Oportunidades permanece accesible desde Conexiones, Feed (cards) y Perfil (bloque futuro), como indica el mapa secundario del propio documento.

### 3.3 API — módulos existentes

| Módulo | Ruta API | Madurez |
|--------|----------|---------|
| auth / supabase | `auth/`, `supabase/` | Producción |
| profiles | `profiles/` | Activo — portfolio en evolución |
| discovery | `discovery/` | Activo |
| feed | `feed/` | Activo — cambios recientes en DTO/service |
| interactions / swipes / matches | varios | Activo |
| chat | `chat/` + gateway | Activo |
| collaborations | `collaborations/` | MVP — inbox, no narrativa |
| opportunities | `opportunities/` | MVP |
| trust | `trust/` | MVP |
| recommendations | `recommendations/` | Activo |
| retention | `retention/` | Activo |
| search, collections, social, media, moderation, admin | varios | Soporte |

### 3.4 Brechas principales vs Scelu 2.0

| Área | Brecha | Severidad |
|------|--------|-----------|
| Onboarding | Captura básica; falta huella creativa completa (12+ dimensiones) | Alta |
| Feed | Curación por intención limitada; sin mezcla jobs/ads nativos | Media |
| Perfil | Falta modo profesional LinkedIn-like, créditos verificables visibles | Media |
| Colaboraciones | Lista plana; sin timeline, StoryGraph ni acreditación obligatoria | Alta |
| Oportunidades | Sin apply con evidencia, sin Opportunity Twin | Alta |
| Trust | API existe; UX de validación/disputas incompleta | Media |
| Monetización | No hay premium ni ads nativos | Baja (post-MVP) |
| Marca | Copy "Creaap" vs "Scelu" en documentación | Baja (gradual) |
| Artefactos A# | No existen como archivos | Media (documentación) |

---

## 4. Principios de reestructuración (guardrails UI)

Estos principios **modifican** la lectura literal del documento fuente cuando entrarían en conflicto con la app en producción/desarrollo activo.

### 4.1 Reglas inviolables

1. **No eliminar tabs** ni reordenar la barra inferior sin A/B test explícito.
2. **No rediseñar desde cero** pantallas que ya funcionan (Discover, Feed, Connect, Profile).
3. **Extender componentes existentes** (`FeedCard`, `ProfileView`, `ArtistSwipeCard`, `BottomTabBar`, etc.) antes de crear duplicados.
4. **Feature flags** para todo cambio visible mayor (`src/config/features.ts`).
5. **Backend primero:** ningún cambio de UI consume endpoints no documentados en A5.
6. **Migraciones incrementales** en Prisma; nunca breaking changes sin compatibilidad temporal.
7. **Copys y marca:** migrar "Creaap" → "Scelu" en strings centralizados (`navigationCopy.ts`, `valueProposition.ts`), no en layout.
8. **Estados vacíos elegantes:** toda superficie nueva debe tener loading/error/empty como ya hace la app.

### 4.2 Patrón de cambio permitido

```
┌─────────────────────────────────────────────────────────┐
│  Pantalla existente (layout intacto)                    │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Header / Tab bar — SIN CAMBIOS ESTRUCTURALES     │  │
│  ├───────────────────────────────────────────────────┤  │
│  │  Contenido actual                                 │  │
│  ├───────────────────────────────────────────────────┤  │
│  │  + Bloque nuevo (colapsable / scroll / sección)   │  │  ← AÑADIR
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### 4.3 Qué SÍ puede evolucionar visualmente (sin romper)

- Tokens de color/tipo en `src/theme/` (manteniendo contraste y jerarquía).
- Iconografía hacia Iconoir (Prompt 4) — mismo slot, mismo tamaño.
- Micro-interacciones y motion (`motion-system.ts`).
- Contenido dentro de scroll views (nuevas secciones en perfil, connect, feed).
- Modales y rutas stack nuevas.
- Empty states y skeletons.

---

## 5. Estructura de la actualización — fases ejecutables

### Fase 0 — Alineación documental (1 semana)

**Objetivo:** base de coherencia sin tocar UI.

| Tarea | Entregable | Archivos |
|-------|------------|----------|
| Crear artefactos A1–A10 (stubs) | `docs/architecture/A1_*.md` … `A10_*.md` | docs |
| Inventario estado actual vs brechas | Sección 3 de este doc (actualizar) | `scelu.md` |
| Feature flags scaffold | `apps/mobile/src/config/features.ts` | mobile |
| Renombrar copy de producto (no rutas) | Scelu en `valueProposition.ts`, `navigationCopy.ts` | mobile/src/content |
| NSM + métricas funnel | A1 | docs |

**DoD:** A1/A10 con visión y roadmap; cero regresión visual en app.

---

### Fase 1 — Design System evolutivo (Prompts 2, 3, 4)

**Objetivo:** refinar tokens y componentes sin cambiar layouts.

| Módulo | Acción | UI impact |
|--------|--------|-----------|
| Tokens | Auditar `tokens.ts`, `palettes`, `typography` vs A3 | Solo refinamiento |
| Componentes UI | Unificar `Button`, `Chip`, `EmptyState`, skeletons | Props adicionales, no breaking |
| Iconografía | Migrar gradualmente a Iconoir en `CursorIcon` / `Icon` | Mismo box 22px |
| A2 Experience Map | Documentar flujos actuales + extensiones planeadas | Solo docs |

**Inspiración (del documento):** Spotify + Apple HIG para limpieza; revistas editoriales para jerarquía.

**DoD:** lint + typecheck verdes; capturas antes/después de 3 pantallas clave sin cambio de layout.

---

### Fase 2 — Onboarding Inteligente + Creative Intent DNA (Prompt 5)

**Objetivo:** capturar huella creativa sin bloquear acceso a la app.

| Capa | Trabajo |
|------|---------|
| Backend | Entidad `CreativeIntent`, endpoints en `recommendations/` o módulo `onboarding/` |
| Mobile | Extender `(onboarding)/index.tsx` con pasos visuales adicionales |
| Integración | Señales → feed, discover, opportunities scoring |
| Bypass | Usuario existente: `onboardingCompleted: true` (ya contemplado en Prompt 7) |

**Campos de huella (documento fuente):** disciplina, rol, experiencia, territorio, objetivo, intención comercial, colaboraciones buscadas, audiencia, estilo, formatos produce/consume, disponibilidad, aprendizaje, oportunidades deseadas.

**UI:** inspiración Spotify (gustos) + Pinterest (selección visual). **No** formulario largo en una sola pantalla — wizard de 4–6 pasos max.

**DoD:** POST intención persiste; discover/feed muestran mejora medible en relevancia (A/B interno).

---

### Fase 3 — Backend core reforzado (Prompt 6 — incremental)

**Objetivo:** cerrar contratos A4/A5 para módulos con brecha, sin reescribir lo que funciona.

Prioridad de módulos API:

| Orden | Módulo | Extensión |
|-------|--------|-----------|
| 1 | `profiles/` | Portfolio vivo, secciones profesionales, visitas |
| 2 | `feed/` | Tipos mixtos (obra, oportunidad, patrocinado), cursor, intención |
| 3 | `collaborations/` | Hitos, participantes, estados narrativos |
| 4 | `trust/` | Acreditaciones, validación, disputas |
| 5 | `opportunities/` | Match score, apply con evidencia |
| 6 | `recommendations/` | ASI v1, Creative Intent en scoring |

**DoD por módulo:** DTO validado + test + curl/e2e + entrada en A5.

---

### Fase 4 — Frontend evolutivo por tab (Prompt 7 + 11)

Implementar **tab por tab**, validando e2e antes de pasar al siguiente.

#### 4.1 Tab Inicio (`discover`)

| Mantener | Mejorar | Añadir |
|----------|---------|--------|
| Swipe cards, gestos Reanimated | Match reasons más explicables | Indicador ASI / compatibilidad (chip) |
| Action rail | Performance batch API | Señales de intención al swipe |

#### 4.2 Tab Publicaciones (`feed`)

| Mantener | Mejorar | Añadir |
|----------|---------|--------|
| Scroll vertical, `FeedCard` | Filtros por intención (`FeedFilterRail`) | Cards de oportunidad inline (flag) |
| Top bar | Caché TanStack Query | Slot patrocinado nativo (flag, post-beta) |

#### 4.3 Tab Conexiones (`connect`)

| Mantener | Mejorar | Añadir |
|----------|---------|--------|
| Matches + conversaciones | Accesos rápidos existentes | Sección "Colaboraciones activas" resumida |
| Header | Unread badges | Entry point Oportunidades (ya existe) |

#### 4.4 Tab Perfil (`profile`)

| Mantener | Mejorar | Añadir |
|----------|---------|--------|
| Hero, tabs contenido, action bar | `ProfileContentTabs` | Bloque créditos verificables |
| Métricas sociales | Portfolio grid | Modo Proceso/Resultado (PLUS 6) |
| | | "Oportunidades para ti" (flag) |
| | | Panel "Tu dirección creativa" (PLUS 2) |

#### 4.5 Flujos stack (sin tab nueva)

| Ruta | Evolución Scelu |
|------|-----------------|
| `collaborations.tsx` | Timeline narrativa + StoryGraph (PLUS 1) |
| `opportunities.tsx` | Apply 2–3 pasos con evidencia (Prompt 15) |
| `chat/[id]` | Contexto de proyecto / colaboración |
| `profile/[username]` | Paridad con perfil propio (público) |
| `library/` | Guardados + referencias creativas |
| `search.tsx` | Filtros laborales + escena local |

**DoD Fase 4:** cada tab pasa checklist de no-regresión visual + flujo API conectado.

---

### Fase 5 — Trust Layer (Prompt 16)

**Objetivo:** acreditación verificable al cerrar colaboraciones.

| Componente | Ubicación |
|------------|-----------|
| API acreditaciones | `api/src/modules/trust/` (extender) |
| Inbox validación | Nueva sección en `collaborations` o `connect` |
| Badges en perfil | `ProfileReputationChip`, créditos en hero |
| Disputas | Flujo modal + historial en settings |

**Regla producto:** colaboración no "cerrada" sin acreditación individual (implementar gradualmente con grace period).

---

### Fase 6 — Oportunidades con ADN artístico (Prompt 15)

**Objetivo:** Opportunity Twin + postulación con evidencia.

| Entregable | Detalle |
|------------|---------|
| Brief → gemelo de oportunidad | Backend scoring |
| JobCard en Oportunidades | Compatibilidad visible (% + razones) |
| Apply flow | Portafolio + proceso, no solo 1 clic |
| Entradas secundarias | Cards en Feed, sugerencias Discover, bloque Perfil |

**Regla UX (documento):** todas las entradas redirigen al detalle en módulo Oportunidades — **ya cumplido** con ruta `/opportunities`.

---

### Fase 7 — Growth, QA y Release (Prompts 9, 10)

| Área | Acción |
|------|--------|
| Retención | Extender `RetentionCheckIn`, `RetentionHomePanel` con loops Scelu |
| Eventos | Taxonomía unificada intención + colaboración + apply |
| QA | `validate:roadmap`, e2e flujos críticos |
| Release gates | A8 con criterios por fase |

---

### Fase 8 — Monetización y PLUS avanzados (Prompts 12, 13, 14)

**Posponer hasta MVP 2.0 estable.** Implementar con flags apagados por defecto.

| PLUS | Cuándo |
|------|--------|
| 7 — Sponsored Opportunities | Post-beta |
| 8 — Revenue Path | Post-beta |
| 4 — Scene Radar LATAM | Beta pública |
| 11 — Team Chemistry | Beta pública |
| Premium / analytics | Fase 8 |
| Ads nativos en feed | Fase 8, frecuencia limitada |

---

## 6. Mapa módulo → archivos (referencia rápida)

### Mobile

```
apps/mobile/
├── app/
│   ├── (tabs)/          ← NO reestructurar
│   ├── (auth)/          ← mejorar copy, mantener flujos
│   ├── (onboarding)/    ← extender pasos intención
│   ├── collaborations.tsx
│   ├── opportunities.tsx
│   └── profile/[username].tsx
├── src/
│   ├── components/      ← extender por dominio
│   ├── hooks/           ← useFeed, useDiscovery, etc.
│   ├── theme/           ← A3 tokens
│   ├── content/         ← copy Scelu centralizado
│   └── config/features.ts  ← NUEVO: flags
```

### API

```
apps/api/src/modules/
├── profiles/            ← portfolio vivo, secciones pro
├── feed/                ← tipos mixtos, intención
├── collaborations/      ← narrativa, hitos
├── trust/               ← acreditaciones
├── opportunities/       ← twin matching
├── recommendations/     ← ASI + intent
└── retention/           ← loops growth
```

---

## 7. Roadmap temporal sugerido

| Sprint | Foco | Prompts ref. |
|--------|------|--------------|
| S1 | A# docs + feature flags + copy Scelu | 1, 8 |
| S2 | Design system + iconografía sin layout change | 2, 3, 4 |
| S3 | Onboarding intención + API CreativeIntent | 5, 6 |
| S4 | Perfil Vivo + portfolio proceso | 6, 7, 11 |
| S5 | Feed por intención + cards oportunidad | 6, 7, 11 |
| S6 | Colaboraciones narrativas | 6, 7, 11 |
| S7 | Trust layer + acreditaciones | 16 |
| S8 | Oportunidades ADN artístico | 15 |
| S9 | QA, e2e, growth | 9, 10 |
| S10+ | Premium, PLUS avanzados, Scene Radar | 12–14 |

---

## 8. Criterios de aceptación globales (Definition of Done)

Cada entrega incremental debe cumplir:

- [ ] **Cero regresión** en tab bar, navegación y flujos auth/onboarding existentes
- [ ] Estados **loading / error / empty** en superficies tocadas
- [ ] Contrato API en **A5** antes de merge de UI
- [ ] `npm run lint` + `typecheck` + `test` verdes en apps afectadas
- [ ] Feature flag para cambios visibles no triviales
- [ ] Entrada en changelog de entrega (`docs/delivery/ENTREGA_XX.md`)
- [ ] Actualización de artefactos A# correspondientes
- [ ] Inspiração UI documentada (tabla módulo → referencia → adaptación Scelu)

---

## 9. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
|--------|---------|------------|
| Rediseño agresivo rompe UX aprendida | Alto | Guardrails sección 4; PRs pequeños |
| Tab Oportunidades en barra (doc fuente) | Alto | Mantener acceso secundario; revisar solo con data |
| Scope 12 PLUS simultáneo | Alto | Priorización por fase; flags |
| Backend/frontend desincronizados | Medio | Regla backend-first; A5 obligatorio |
| Renombre marca confunde usuarios | Medio | Copy gradual; mismo icono/colores |
| Colaboración sin acreditación | Medio | Grace period + banners educativos |

---

## 10. Métricas North Star y salud

**North Star (documento fuente):** colaboraciones reales iniciadas con evidencia verificable.

| Métrica | Fórmula orientativa |
|---------|---------------------|
| NSM | Colaboraciones aceptadas con acreditación completada / MAU |
| Activación | % usuarios con huella creativa completa en D7 |
| Relevancia feed | Swipes positivos / impresiones en discover |
| Trust | % colaboraciones cerradas con acreditación |
| Oportunidades | Apply con evidencia / apply total |
| Retención | D1, D7, D30 por cohorte de intención |

---

## 11. Próximo paso inmediato

1. ~~**Crear** `docs/architecture/` con A1 (Product Core) y A10 (Delivery Plan)~~ ✅
2. ~~**Añadir** `apps/mobile/src/config/features.ts` con flags Scelu 2.0~~ ✅
3. **Ejecutar Prompt 5** (Onboarding Inteligente) como primera entrega de código: backend `CreativeIntent` + extensión wizard onboarding — **sin modificar tab bar ni pantallas principales post-login** (activar con `EXPO_PUBLIC_SCELU_EXTENDED_ONBOARDING_INTENT=true`).

### Configuración añadida (Fase 0)

| Ubicación | Contenido |
|-----------|-----------|
| `packages/types/src/scelu.ts` | Tipos CreativeIntent, FeatureFlags, PLUS |
| `apps/mobile/src/config/*` | features, product, creativeIntent, modules, plus |
| `apps/mobile/src/hooks/useSceluFeatures.ts` | Hook para flags en UI |
| `apps/api/src/config/scelu.config.ts` | Flags API + constantes dominio |
| `.env.example` | Variables `EXPO_PUBLIC_SCELU_*` y `SCELU_*` |
| `docs/architecture/` | Artefactos A1, A2, A4, A5, A9, A10 |

---

## 12. Trazabilidad

| Documento | Rol |
|-----------|-----|
| [`CREAAP_2_PROMPTS.md`](./CREAAP_2_PROMPTS.md) | Prompts operativos 1–17, estándares, PLUS |
| **`scelu.md` (este archivo)** | Plan maestro de reestructuración evolutiva |
| `docs/architecture/A*.md` | Artefactos de coherencia (por crear) |
| `docs/delivery/ENTREGA_*.md` | Evidencia por entrega (por crear) |

---

*Scelu 2.0 — Plan de reestructuración evolutiva · Derivado de CREAAP_2_PROMPTS.md · Junio 2026*
