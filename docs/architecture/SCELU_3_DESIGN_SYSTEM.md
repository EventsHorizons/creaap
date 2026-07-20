# SCELU 3.0 — VISUAL LANGUAGE & DESIGN SYSTEM

# Premium Product Experience · Constitución Visual

| Campo | Valor |
|-------|--------|
| **Versión** | **1.10.0** |
| **Fecha** | 2026-07-20 |
| **Estado** | Normativo · **Phase 1–10 completadas** |
| **App** | `apps/mobile` (Expo 52) |
| **Dominio** | [Product Blueprint](./SCELU_3_PRODUCT_BLUEPRINT.md) v3.1 |
| **Frontend** | [Frontend Architecture](./SCELU_3_FRONTEND_ARCHITECTURE.md) v1.2 |
| **Iconos** | [Icon Language](./SCELU_ICON_LANGUAGE.md) |

---

## Jerarquía

1. Product Blueprint (Scelu = OS de carrera creativa)
2. Este Design System
3. Frontend Architecture (`@design-system/*`)
4. Código en `apps/mobile/src/design-system/`

**Regla:** Ningún color, espaciado, radio, tipografía o motion fuera de tokens. El contenido creativo es el protagonista; el chrome es silencioso.

---

# ENTREGABLE 1 — AUDITORÍA COMPLETA

## 1.1 Inventario actual

### Design System canónico (`src/design-system/` — 48 archivos)

```
design-system/
├── index.ts
├── theme/           (11) tokens, palettes, layout, motion, tab-bar, ThemeContext
├── components/      (30) primitivos UI
├── icons/           (3)  AppIcon, iconMap, TabIcons
└── navigation/      (3)  TabBarItem, TabBarCreateButton
```

### Feature UI (`src/features/*/presentation/components/` — ~90 archivos)

Componentes de dominio que **componen** primitivos DS: `FeedCard`, `ArtistSwipeCardBody`, `ProfileHero`, `SearchField`, `NotificationRow`, etc. No son duplicados del DS; son **patrones de producto**.

### Estado post-migración FE v1.2 + DS Phase 10

- Legacy tree **eliminado**; consumo canónico vía `@design-system/*`, `@features/*`, `@shared/*`
- **Token hygiene:** `surface-overlay.ts` centraliza overlays DS; 0 hex en componentes DS (salvo token files)
- **Mega-componentes modularizados:** Retention (P8), Discover, Profile, Register (P9)
- **Web desktop (≥768px):** sidebar navigation + tab bar oculta; `DesktopProseFrame` para columnas 680px
- **Storybook:** 11 archivos CSF (~25 variantes)
- **CI:** `deprecated-imports.test.ts` + hex guard en `features/`

---

## 1.2 Inconsistencias visuales (por categoría)

### A. Tokens y paleta

| Problema | Evidencia | Impacto |
|----------|-----------|---------|
| Colores hardcodeados fuera de tokens | `#F6F2EC`, `#1E1F25` en `PremiumButton.tsx` (16 refs) | Alto — rompe theming light/dark |
| Coral off-brand | `#E8A598` en `DiscoverScreen.tsx` | Medio — identidad inconsistente |
| Paleta auth aislada | `welcomeMeshPalette.ts` (17 hex fuera de brand) | Medio — welcome no reconocible como Scelu |
| Overlays de modal divergentes | `rgba(0,0,0,0.45)` vs token `theme.overlay` (0.52 / 0.88) | Medio — profundidad inconsistente |
| `colorTokens` deprecated activo | `tokens.ts` mezcla light+dark en un objeto | Bajo — riesgo de uso incorrecto |
| High Contrast **no implementado** | Solo light/dark en `themeStore` | Alto — accesibilidad incompleta |

### B. Tipografía

| Problema | Evidencia | Impacto |
|----------|-----------|---------|
| Aliases deprecated en uso | `fonts.medium`, `fonts.semiBold` (~60 archivos features) | Medio |
| Overrides ad-hoc | `SearchResultsPanel`: `fontSize: 10` fuera de escala | Medio |
| Escala duplicada | `title` (24px) vs `section` (18px) vs `h2` (22px) — roles solapados | Medio |
| Mono solo en metadata | JetBrains Mono infrautilizado para microcopy de carrera | Bajo — oportunidad de identidad |

### C. Espaciado y layout

| Problema | Evidencia | Impacto |
|----------|-----------|---------|
| Dual API spacing | `spacing.*` deprecated (~130 archivos) vs `layout.space.*` (parcial) | Alto |
| Dual API radius | `radius.lg/xl/2xl` = 8 vs `layout.radius.card=10`, `media=14` | Alto |
| Márgenes arbitrarios | `RetentionHomePanel` (32 refs spacing), `SearchResultsPanel` (12) | Medio |
| Padding inline ocasional | `SettingsDetailViews`, `CreateFlow` minHeight overrides | Bajo |

### D. Elevación y superficies

| Problema | Evidencia | Impacto |
|----------|-----------|---------|
| Zero elevation declarado | `shadow = { none, elevated: {} }` ✓ coherente | — |
| Simulación de elevación ad-hoc | `rgba` overlays en `SkillTags`, `AffinityMeter` | Medio |
| `premiumShadow` en `usePremiumPress` | Contradice política zero-elevation | Medio |

### E. Botones e interacción

| Problema | Evidencia | Impacto |
|----------|-----------|---------|
| 6 sistemas de botón superpuestos | PremiumButton, Button, IconButton, PremiumIconButton, ActiveGradientButton, SendButton | **Crítico** |
| `variant="dark"` deprecated | ~25 usos en auth/settings/notifications | Medio |
| `Button` vs `PremiumButton` | `fullWidth` default difiere (true vs false) | Alto — layout bugs |
| Dos size systems | `buttonSizes` (36/44/48) vs `premiumButtonSizes` (40/48/56) | Alto |
| `ActiveGradientButton` | Exportado, 0 usos en features | Bajo — dead code |

### F. Iconografía

| Problema | Evidencia | Impacto |
|----------|-----------|---------|
| Familia única ✓ | Iconoir vía `CursorIcon` only | — |
| Aliases legacy ionicons | `icons/Icon.tsx` mapea nombres antiguos | Bajo |
| Stroke/tamaño duplicado | `icon-system.ts` + `theme/icon` + hardcoded en componentes | Medio |
| Tab icons vs semantic icons | Dos convenciones de naming | Bajo |

### G. Motion

| Problema | Evidencia | Impacto |
|----------|-----------|---------|
| Dual motion API | `motion.*` deprecated + `motion-system.ts` | Medio |
| Speed presets ✓ | fast/balanced/calm en settings | — |
| Animaciones decorativas | `WelcomeWaveBackground`, gradient waves en auth | Medio — contradice “silencio” |
| Reduce motion parcial | `isReducedMotion()` existe; no auditado en todos los Animated | Medio |

### H. Componentes y arquitectura

| Problema | Evidencia | Impacto |
|----------|-----------|---------|
| Barrel incompleto | 14/30 componentes en `components/index.ts` | Medio — imports inconsistentes |
| `Icon.tsx` deprecated re-export | Confusión `@design-system/components/Icon` vs `@design-system/icons` | Bajo |
| Feature cards sin token contract | FeedCard, Discover cards estilos propios | Medio |
| Componentes gigantes | `RetentionHomePanel`, `ProfileView`, `CreateFlowShell` (>300 LOC styles) | Medio — mantenibilidad |
| Storybook | **No existe** | Alto — sin catálogo visual |

### I. Accesibilidad

| Problema | Evidencia | Impacto |
|----------|-----------|---------|
| Touch target 44pt | Documentado en `A11Y`; `SendButton` 36px, algunos `IconButton` 32px | Alto |
| Contraste no validado sistemáticamente | Coral sobre ivory no auditado WCAG | Alto |
| Focus web | `webA11y.ts`, `pointer-events.ts` parciales | Medio |
| High contrast theme | Ausente | Alto |

### J. Performance

| Problema | Evidencia | Impacto |
|----------|-----------|---------|
| Fuentes | 6 variantes Outfit + 2 JetBrains — aceptable | Bajo |
| Reanimated en botones | Cada PremiumButton = Animated.View | Bajo |
| SVG icons | Iconoir tree-shaken vía CursorIcon | Bajo |

---

## 1.3 Métricas de deuda

| Métrica | Valor |
|---------|-------|
| Primitivos DS | 30 |
| Componentes feature UI | ~90 |
| Archivos con hex hardcoded | ~25 |
| Usos `spacing.*` deprecated | ~130 archivos |
| Usos `fonts.medium` deprecated | ~60 archivos |
| Usos `variant="dark"` | ~25 |
| Componentes no exportados en barrel | 16 |

---

# ENTREGABLE 2 — PROBLEMAS PRIORIZADOS

| P | ID | Problema | Impacto | Esfuerzo |
|---|-----|----------|---------|----------|
| **P0** | DS-001 | Unificar sistema de botones (1 API, 1 size scale) | Crítico | L |
| **P0** | DS-002 | Eliminar hex hardcoded → tokens semánticos | Crítico | M |
| **P0** | DS-003 | Migrar `spacing`/`radius` deprecated → `layout.*` | Alto | L |
| **P0** | DS-004 | Implementar tema High Contrast | Alto | M |
| **P1** | DS-005 | Completar barrel + eliminar re-exports deprecated | Medio | S |
| **P1** | DS-006 | Unificar overlays/scrim en token `overlay.*` | Medio | S |
| **P1** | DS-007 | Consolidar motion en `motion-system` único | Medio | M |
| **P1** | DS-008 | Touch targets mínimos 44pt en todos los controles | Alto | M |
| **P1** | DS-009 | Tokenizar feature cards (Feed, Discover, Profile) | Alto | L |
| **P2** | DS-010 | Integrar welcomeMeshPalette en brand tokens | Medio | S |
| **P2** | DS-011 | Eliminar ActiveGradientButton o documentar uso | Bajo | S |
| **P2** | DS-012 | Auditar reduce-motion en todas las animaciones | Medio | M |
| **P2** | DS-013 | Storybook + visual regression | Alto | L |

---

# ENTREGABLE 3 — NUEVA IDENTIDAD VISUAL SCELU

## 3.1 Nombre del lenguaje: **Studio Silence**

Identidad original para Scelu. No copia Cursor, Linear, Spotify ni Notion — aplica sus **principios** (silencio, jerarquía, precisión) a un producto de **carrera creativa**.

### ADN visual (reconocible sin logo)

1. **Papel + Tinta** — fondos cálidos neutros (light) / void profundo (dark), nunca gris genérico
2. **Un acento, un momento** — Amethyst = identidad; Coral = acción confirmada; gradiente solo en interacción
3. **Tipografía dual** — Outfit para voz humana; JetBrains Mono para datos de carrera (stats, labels, metadata)
4. **Bordes hairline, cero sombra** — elevación por contraste de superficie, no drop shadow
5. **Radios clínicos** — 6/8/10/14px; nunca pill excepto chips y FAB
6. **Aire generoso** — mínimo 16px padding de pantalla; contenido respira

### Lo que Scelu **no** es visualmente

- No feed adictivo saturado
- No glassmorphism decorativo
- No neumorphism
- No gradientes de fondo permanentes
- No badges shouty

### Mantra de diseño

> *Silencio en reposo. Precisión en acción. El creativo es el héroe.*

---

# ENTREGABLE 4 — DESIGN TOKENS (v3 propuesta)

## 4.1 Estructura de archivos target

```
design-system/
  theme/
    tokens/
      color.primitive.ts      # Valores raw (no consumir directo)
      color.semantic.ts       # bg, text, border, interactive, semantic
      color.theme.ts          # light | dark | highContrast mappers
      typography.ts
      space.ts
      radius.ts
      elevation.ts            # surface levels, no shadow
      motion.ts
      opacity.ts
      z-index.ts
    index.ts                  # useTheme() contract
```

## 4.2 Paleta primitiva (desaturada, premium)

### Light — "Editorial Paper"

| Token | Valor | Uso |
|-------|-------|-----|
| `ink.900` | `#121318` | Text primary |
| `ink.600` | `#5C6070` | Text secondary |
| `ink.400` | `#8E93A3` | Text tertiary |
| `paper.50` | `#F7F5F0` | Background |
| `paper.100` | `#FFFFFF` | Surface |
| `paper.200` | `#EDE9E2` | Surface secondary |
| `paper.300` | `#E3DDD4` | Border subtle |
| `studio.violet` | `#6E5CE6` | Primary (Amethyst refinado) |
| `studio.violet-soft` | `#9285F0` | Secondary |
| `studio.coral` | `#E05A4C` | Accent / action |
| `studio.sage` | `#4FA882` | Success |
| `studio.amber` | `#D4A843` | Warning |
| `studio.rose` | `#E84865` | Error |

### Dark — "Studio Void"

| Token | Valor | Uso |
|-------|-------|-----|
| `void.950` | `#08090C` | Background |
| `void.900` | `#101218` | Surface |
| `void.800` | `#181C26` | Elevated |
| `void.700` | `#222836` | Border |
| `chalk.100` | `#F4F1EB` | Text primary |
| `chalk.300` | `#A8ADBD` | Text secondary |
| *(studio.* dark variants)* | +8% luminance | Primary/accent |

### High Contrast

| Token | Light HC | Dark HC |
|-------|----------|---------|
| Background | `#FFFFFF` | `#000000` |
| Text | `#000000` | `#FFFFFF` |
| Primary | `#4A3BBF` | `#B8AEFF` |
| Border | `#000000` | `#FFFFFF` |
| Focus ring | 3px solid primary | 3px solid primary |

## 4.3 Tokens semánticos (consumo en componentes)

```typescript
interface SceluTheme {
  bg: { primary; secondary; elevated; overlay; inverse }
  text: { primary; secondary; tertiary; disabled; inverse; link }
  border: { subtle; default; strong; focus; divider }
  interactive: { primary; primaryHover; primaryPressed; secondary; accent; accentMuted }
  semantic: { success; successMuted; warning; warningMuted; error; errorMuted; info }
  surface: { hover; pressed; selected; skeleton; skeletonHighlight }
  focus: { ring; ringOffset }
  selection: { bg; text }
  overlay: { scrim; scrimStrong }
  brand: { gradientInteractive: [string, string, string] } // solo interacción
}
```

## 4.4 Tipografía (escala oficial)

| Rol | Font | Size | LH | Weight | Tracking |
|-----|------|------|-----|--------|----------|
| Display | Outfit | 40 | 44 | 600 | -1.4 |
| Headline | Outfit | 32 | 38 | 600 | -1.0 |
| Title | Outfit | 24 | 30 | 600 | -0.6 |
| Subtitle | Outfit | 18 | 24 | 600 | -0.35 |
| Body Large | Outfit | 17 | 26 | 400 | 0 |
| Body | Outfit | 15 | 22 | 400 | 0 |
| Body Small | Outfit | 14 | 20 | 400 | 0 |
| Caption | Outfit | 13 | 18 | 400 | 0 |
| Label | JetBrains Mono | 11 | 14 | 500 | +0.8 (uppercase) |
| Button | Outfit | 15 | 20 | 500 | -0.1 |
| Navigation | Outfit | 11 | 14 | 500 | +0.2 |
| Microcopy | JetBrains Mono | 12 | 16 | 400 | +0.2 |

**Responsive:** Display/Headline −4px en viewports < 360pt.

## 4.5 Espaciado (4pt grid)

`4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80`

| Token | px | Uso |
|-------|-----|-----|
| `space.1` | 4 | Icon gap |
| `space.2` | 8 | Inline |
| `space.3` | 12 | Compact padding |
| `space.4` | 16 | Screen horizontal |
| `space.6` | 24 | Section gap |
| `space.8` | 32 | Block gap |
| `space.10` | 40 | Hero padding |
| `space.12` | 48 | Page section |
| `space.16` | 64 | Large break |

## 4.6 Radios

| Token | px | Uso |
|-------|-----|-----|
| `radius.sm` | 6 | Input, chip |
| `radius.md` | 8 | Button, small card |
| `radius.lg` | 10 | Card |
| `radius.xl` | 14 | Media, discover |
| `radius.full` | 9999 | Pill, avatar |

## 4.7 Elevación (sin sombras)

| Level | Mecanismo |
|-------|-----------|
| 0 | `bg.primary` |
| 1 | `bg.secondary` + `border.subtle` |
| 2 | `bg.elevated` + `border.default` |
| 3 | `bg.elevated` + overlay scrim |
| Modal | `bg.elevated` + `overlay.scrim` |

---

# ENTREGABLE 5 — ARQUITECTURA DEL DESIGN SYSTEM

```
┌─────────────────────────────────────────────────────────┐
│  features/*/presentation/components  (Product Patterns) │
│  FeedCard · DiscoverCard · ProfileHero · SearchField    │
└───────────────────────────┬─────────────────────────────┘
                            │ compose
┌───────────────────────────▼─────────────────────────────┐
│  design-system/patterns  (NEW — Phase 3)                │
│  ProfileCard · PortfolioTile · OpportunityCard · AIChip │
└───────────────────────────┬─────────────────────────────┘
                            │ compose
┌───────────────────────────▼─────────────────────────────┐
│  design-system/components  (Primitives)                 │
│  Button · Input · Card · Modal · Avatar · Badge · …   │
└───────────────────────────┬─────────────────────────────┘
                            │ consume
┌───────────────────────────▼─────────────────────────────┐
│  design-system/theme  (Tokens)                          │
│  color · typography · space · radius · motion · a11y    │
└─────────────────────────────────────────────────────────┘
```

### Reglas de capas

1. **Tokens** — sin imports de React
2. **Primitives** — solo tokens + hooks DS (`usePremiumPress` → `useInteractivePress`)
3. **Patterns** — composición de primitivos; sin lógica de negocio
4. **Feature UI** — dominio + data; consume patterns/primitives

### API pública

```typescript
import { Button, Card, Input } from '@design-system/components';
import { AppIcon } from '@design-system/icons';
import { useTheme, layout, typography } from '@design-system/theme';
```

---

# ENTREGABLE 6 — BIBLIOTECA DE COMPONENTES

## 6.1 Primitivos (existentes → target)

| Componente | Estado | Acción Phase 2 |
|------------|--------|----------------|
| Button / PremiumButton | Duplicado | → `Button` único |
| Input | OK | Tokenizar estados error/success |
| Card | OK | Añadir variants elevated/ghost |
| Chip | OK | — |
| Avatar | **Falta** | Crear |
| Badge | **Falta** | Crear |
| Toast / Snackbar | **Falta** | Crear |
| Dialog / AppModal | Parcial | Unificar scrim + motion |
| BottomTabBar | OK | Simplificar chrome |
| LoadingSkeleton | OK | — |
| EmptyState | OK | — |
| ScreenHeader | OK | Merge con Header |
| IconButton | Duplicado | → merge PremiumIconButton |
| SendButton | Aislado | → size variant de IconButton |
| ActiveGradientButton | Dead | Eliminar o deprecate |
| CreativeActionButton | OK | Tokenizar overlay colors |
| AffinityMeter | OK | — |
| ThemeSelector | OK | — |
| VerifiedBadge | OK | — |
| InteractionFeedbackOverlay | OK | — |
| PressableSurface / PressAccent | OK | Evaluar merge |

## 6.2 Patterns (Phase 3 — implementados)

| Pattern | Archivo | Feature wrapper |
|---------|---------|-----------------|
| `FeedCardPattern` | `patterns/feed-card.pattern.tsx` | `features/feed/.../FeedCard.tsx` |
| `DiscoverCardShell` + `DiscoverIdentityBlock` | `patterns/discover-card-shell.tsx`, `discover-identity-block.tsx` | `ArtistSwipeCardBody` |
| `ProfileHeroFrame` | `patterns/profile-hero-frame.tsx` | `ProfileHero` |
| `AuthorRow` | `patterns/author-row.tsx` | compuesto en FeedCard |
| `MediaCardFrame` | `patterns/media-card-frame.tsx` | compuesto en FeedCard |
| `MatchReasonHint` | `patterns/match-reason-hint.tsx` | shim en discover feature |

**Overlay tokens:** `patterns/overlay-tokens.ts` — `mediaOverlay`, `mediaFadeGradient`, `swipeEdgeColor()`.

### Composition API (Phase 3)

```
FeedCard (feature)
  └─ FeedCardPattern
       ├─ MediaCardFrame
       ├─ AuthorRow
       ├─ MatchReasonHint
       └─ actions slot → ContentActionBar

ArtistSwipeCardBody (feature)
  └─ DiscoverCardShell
       ├─ media slot (Image/Video)
       ├─ DiscoverIdentityBlock
       │    ├─ MatchReasonHint inverted
       │    └─ SkillTags inverted
       └─ DiscoverCardActionRail (feature)

ProfileHero (feature)
  └─ ProfileHeroFrame
       └─ toolbar slot → IconButtons
```

| Pattern (futuro) | Feature origen |
|---------|----------------|
| `PortfolioTile` | portfolio grid |
| `OpportunityCard` | opportunities |
| `CollaborationCard` | collaborations |
| `AIRecommendationCard` | discover hints |
| `ChatBubble` | chat |
| `TimelineItem` | career timeline |
| `SearchBar` | `SearchField` |

## 6.3 Estados requeridos (todos los primitivos)

`default · hover · pressed · focused · selected · loading · disabled · error · success · offline · skeleton`

---

# ENTREGABLE 7 — GUÍA DE USO

## Cuándo usar qué

| Necesidad | Componente |
|-----------|------------|
| CTA principal | `Button variant="primary"` |
| CTA secundario | `Button variant="secondary"` |
| Acción destructiva | `Button variant="outline"` + `semantic.error` |
| Acción en toolbar | `IconButton` |
| Contenedor de contenido | `Card variant="elevated"` |
| Lista de items | `Card` + `PressableSurface` |
| Feedback temporal | `Toast` (Phase 4) |
| Confirmación | `Dialog` |
| Filtros | `Chip` |
| Match score | `AffinityMeter` |
| Empty data | `EmptyState` |

## Reglas

1. **Nunca** `backgroundColor: '#...'` en features — usar `theme.*` o `colors.*`
2. **Nunca** `fontSize: N` suelto — usar `typography.*`
3. **Nunca** importar Iconoir directamente — usar `AppIcon`
4. Gradientes **solo** en: primary CTA press, match success, creative action active
5. Mínimo **16px** padding horizontal de pantalla (`layout.space.4`)

---

# ENTREGABLE 8 — GUÍA DE ACCESIBILIDAD

| Criterio | WCAG 2.2 AA | Implementación |
|----------|-------------|----------------|
| Contraste texto | ≥ 4.5:1 normal, 3:1 large | Validar palette HC en CI |
| Touch target | ≥ 44×44 pt | `A11Y.minTouchTarget` enforced en Button/IconButton |
| Focus visible | 3:1 contrast ring | `focus.ring` token + web outline |
| Screen reader | accessibilityLabel en controles | Audit en Phase 5 |
| Reduce motion | Respetar OS + calm preset | `isReducedMotion()` en todos Animated |
| Text scaling | Hasta 200% sin truncar crítico | `maxFontSizeMultiplier` en body |
| Color alone | No solo color para estado | Icon + label en error/success |

---

# ENTREGABLE 9 — GUÍA DE MOTION

## Principios

- Motion comunica **estado**, no decora
- Duración base: **220ms** (balanced)
- Spring: damping 25, stiffness 400
- Reduce motion → **0ms** + opacity only

## Catálogo

| Token | Tipo | Uso |
|-------|------|-----|
| `motion.fade.in` | opacity 0→1 | Content appear |
| `motion.fade.out` | opacity 1→0 | Dismiss |
| `motion.slide.up` | translateY 8→0 | Sheet enter |
| `motion.slide.down` | translateY 0→8 | Sheet exit |
| `motion.scale.press` | 0.98 | Button press |
| `motion.scale.hover` | 1.02 | Web hover (card) |
| `motion.shared` | layout animation | Tab switch |
| `motion.page` | translateY 6 + fade | Screen push |
| `motion.skeleton` | shimmer | Loading |
| `motion.feedback.like` | scale pulse | Interaction overlay |

## Prohibido

- Bounce elástico exagerado
- Parallax decorativo
- Auto-play loops en chrome
- Animación en scroll de listas densas

---

# ENTREGABLE 10 — GUÍA DE ICONOGRAFÍA

**Familia única:** Iconoir 7.x vía `CursorIcon` / `AppIcon`

| Propiedad | Valor |
|-----------|-------|
| Stroke | 1.5px |
| Sizes | 16 · 18 · 20 · 24 · 32 |
| Color | `colors.text.secondary` default; `interactive.primary` active |
| Touch | 44pt hit area mínimo |

**Semantic map:** `iconMap.ts` — única fuente de nombres lógicos → glyph.

Ver también: [SCELU_ICON_LANGUAGE.md](./SCELU_ICON_LANGUAGE.md)

---

# ENTREGABLE 11 — GUÍA TIPOGRÁFICA

- **Voz UI:** Outfit — humano, geométrico suave, profesional
- **Voz datos:** JetBrains Mono — stats, timestamps, labels técnicos, career metadata
- **No mezclar** pesos arbitrarios — solo 400/500/600/700
- **Títulos:** semiBold (600), nunca bold en display grande
- **Labels de navegación:** 11px medium, tracking positivo
- **Máximo 2 familias** en una pantalla visible

---

# ENTREGABLE 12 — ROADMAP DE MIGRACIÓN

| Phase | Nombre | Entregable | Verificación |
|-------|--------|------------|--------------|
| **0** | Auditoría | Este documento | Review design + eng |
| **1** | Token Foundation | `tokens/color.*`, `space`, `radius`, HC theme | `tsc` + snapshot tests |
| **2** | Primitive Unification | Button único, IconButton merge, barrel completo | `tsc` + visual QA |
| **3** | Pattern Extraction | `design-system/patterns/*` desde features | Feature imports updated |
| **4** | Feature Migration | Feed, Discover, Profile, Auth screens | `export:web` + manual QA |
| **5** | Motion + A11y | reduce-motion audit, touch targets, contrast CI | a11y checklist |
| **6** | Storybook | `@storybook/react-native` catalog | All primitives storied |
| **7** | Cleanup | Remove deprecated APIs, dead components | Zero deprecated imports |

**Regla:** cada phase compila (`npm run build`) y exporta web (`npm run export:web`).

---

# ENTREGABLE 13 — CHECKLIST DE IMPLEMENTACIÓN

## Phase 1 — Tokens
- [x] Crear `color.primitive.ts` con Studio Silence palette
- [x] Crear `color.semantic.ts` con mappers light/dark/HC
- [x] Migrar `PremiumButton` hex → `theme.buttonPrimaryBg/Fg`
- [x] Deprecar `spacing`/`radius` con codemod → `layout.*` (93 archivos)
- [x] Añadir `themeStore` option `highContrast`
- [x] Tests: token completeness (`color.tokens.test.ts`)

## Phase 2 — Primitives
- [x] Unificar `Button` + `PremiumButton` (Button canónico, PremiumButton shim)
- [x] Unificar `IconButton` + `PremiumIconButton` + `SendButton`
- [x] Exportar barrel completo (`components/index.ts`)
- [x] `ActiveGradientButton` → shim deprecated → `Button`
- [x] Crear `Avatar`, `Badge`, `Toast` + `ToastHost` en root layout
- [x] Eliminar `variant="dark"` → `variant="primary"` (features + app/auth)

## Phase 3 — Patterns
- [x] Extraer `FeedCardPattern`, `DiscoverCardShell`, `ProfileHeroFrame`
- [x] Tokenizar overlays en cards (`overlay-tokens.ts`)
- [x] Documentar composition API (§6.2)
- [x] Mover `MatchReasonHint` a `@design-system/patterns`
- [x] Features → wrappers finos (Feed, Discover, Profile)

## Phase 4 — Features
- [x] Auth welcome mesh → `@design-system/theme/tokens/welcome-mesh.ts`
- [x] Discover overlay controls → `mediaOverlay` + `profileHeroControlStyle`
- [x] Profile media badges/scrims → `overlay-tokens` + `colors.bg.overlay`
- [x] Sheets/modals backdrop → `colors.bg.overlay` (theme-aware)
- [x] Feed, Settings, Notifications, Connect, Create — ya consumían tokens semánticos

## Phase 5 — Quality
- [x] WCAG contrast audit — `a11y/contrast.ts` + tests CI (`a11y.contrast.test.ts`)
- [x] Touch target audit — `Button sm` → 44pt, `hitSlopForSize` en IconButton + notifications
- [x] Reduce motion audit — `entering-motion.ts` hooks; welcome mesh + sheets + profile tabs
- [x] Performance lists — `list-performance.ts`; Feed + Notifications FlatList tuning

## Phase 6 — Storybook
- [x] Setup Storybook Expo (`.rnstorybook/`, Metro generate, deps en `package.json`)
- [x] Stories CSF — Button, Input, IconButton, Avatar, Badge, Chip
- [x] Theme switcher — `ThemeModeToolbar` (Light / Dark / HC)
- [x] Catálogo on-device — `/storybook` (`DesignSystemCatalogScreen`, dev only)
- [x] Native Storybook UI — `EXPO_PUBLIC_STORYBOOK_NATIVE=true` tras `pnpm install`

## Phase 7 — Cleanup
- [x] Eliminar shims DS: `PremiumButton`, `ActiveGradientButton`, `Icon` (barrel + archivos)
- [x] Eliminar shims feature: `welcomeMeshPalette.ts`, `MatchReasonHint.tsx`
- [x] Migrar imports: `RetentionHomePanel`, `ArtistSwipeCard` (+ web), `LoginScreen` → `ButtonHero`, `ProfileView` → `entering-motion`
- [x] Codemod `fonts.medium`/`semiBold`/`regular`/`bold` → `sans*` en `features/`
- [x] Test CI — `deprecated-imports.test.ts` (cero imports deprecated en árbol canónico)
- [x] Eliminar legacy FE — `src/components/`, `src/theme/`, `src/hooks/`, `src/stores/`, `src/utils/`, `src/services/`, `src/config/`, `src/navigation/`, `src/interactions/`

## Phase 8 — Token hygiene + mega-component extraction
- [x] `theme/tokens/surface-overlay.ts` — overlays DS (chalk, white alpha, tab capsule)
- [x] Migrar DS: `VerifiedBadge`, `AffinityMeter`, `SkillTags`, `CreativeActionButton`, `icon-system`, `tab-bar`, `usePremiumPress`
- [x] `useWavePress` → `motion-system` presets (elimina `theme.motion`)
- [x] Modularizar `RetentionHomePanel` → 8 componentes + `retentionPanelStyles.ts`
- [x] `SearchResultsPanel` AffinityBadge → `typography.label` + `layout.*`

## Phase 9 — Mega-component extraction + Storybook expansion
- [x] `DiscoverScreen` → `DiscoverTopOverlay`, `DiscoverEmptyFeedContent`, `discoverScreenStyles.ts`
- [x] `ProfileView` → `ProfileViewBody`, `profileViewStyles.ts` (formato + separación body)
- [x] `RegisterFlow` → `RegisterStepContent`, `registerFlowUtils.ts`, `registerFlowStyles.ts`
- [x] Storybook — EmptyState, Card, LoadingSkeleton, CreativeActionButton, MatchReasonHint (+ 6 Phase 6)
- [x] `theme/index.ts` — `motion` re-export deprecated → `motion-system`
- [x] CI hex guard en `features/` (`deprecated-imports.test.ts`)

## Phase 10 — Web desktop layout (sidebar)
- [x] `layout.breakpoint.desktop` (768) + `layout.shell` (sidebar 240px, prose 680px)
- [x] `useDesktopLayout` — web-only breakpoint hook
- [x] `DesktopSidebar`, `SidebarNavItem`, `DesktopShell`, `DesktopTabsChrome`
- [x] `(tabs)/_layout` — sidebar + contenido; tab bar inferior oculta en desktop
- [x] `useSafeTabBarHeight` → 0 en desktop web
- [x] `DesktopProseFrame` — columnas legibles (opt-in por pantalla)
- [ ] Aplicar `DesktopProseFrame` en settings/feed copy blocks (Phase 11)

---

# ENTREGABLE 14 — STORYBOOK

```bash
# Instalar deps (monorepo root)
pnpm install --filter @creaap/mobile

# Catálogo on-device (funciona sin Storybook UI nativo)
pnpm --filter @creaap/mobile dev
# Navegar a http://localhost:8081/storybook

# Storybook UI nativo (on-device controls)
# Windows PowerShell:
$env:EXPO_PUBLIC_STORYBOOK_NATIVE="true"; pnpm --filter @creaap/mobile dev

# Regenerar story index
pnpm --filter @creaap/mobile storybook:generate
```

```
apps/mobile/
  .rnstorybook/
    main.ts
    preview.tsx              # ThemeProvider + ThemeModeToolbar
    index.ts
    storybook.requires.ts
  app/storybook.tsx            # /storybook route (dev only)
  src/design-system/
    storybook/
      DesignSystemCatalogScreen.tsx
      ThemeModeToolbar.tsx
      StorybookProviders.tsx
    components/
      Button.stories.tsx
      Input.stories.tsx
      EmptyState.stories.tsx
      Card.stories.tsx
      LoadingSkeleton.stories.tsx
      CreativeActionButton.stories.tsx
      ...
    patterns/
      MatchReasonHint.stories.tsx
```

**Preview decorators:** `StorybookProviders`, `ThemeModeToolbar`, font loading (Outfit + JetBrains Mono).

---

# ENTREGABLE 15 — ARCHIVOS A MODIFICAR (por phase)

## Phase 1
- `design-system/theme/tokens.ts` → split
- `design-system/theme/palettes.ts` → semantic mappers
- `design-system/theme/layout.ts` → rename to space/radius
- `design-system/theme/index.ts` → re-exports
- `design-system/components/PremiumButton.tsx`
- `features/discover/presentation/screens/DiscoverScreen.tsx`
- `features/authentication/presentation/components/welcomeMeshPalette.ts`

## Phase 2
- `design-system/components/Button.tsx` (merge)
- `design-system/components/IconButton.tsx` (merge)
- `design-system/components/index.ts`
- All files with `variant="dark"` (~25)

## Phase 3
- `design-system/patterns/` (NEW)
- `features/feed/presentation/components/FeedCard.tsx` → wrapper
- `features/discover/presentation/components/ArtistSwipeCardBody.tsx` → wrapper
- `features/profile/presentation/components/ProfileHero.tsx` → wrapper
- `features/discover/presentation/components/MatchReasonHint.tsx` → shim

## Phase 4
- `design-system/theme/tokens/welcome-mesh.ts` (NEW)
- `features/authentication/.../welcomeMeshPalette.ts` → shim
- `features/discover/.../DiscoverScreen.tsx` → overlay tokens
- `features/profile/.../ProfileContentTabs.tsx`, `ProfileIntroVideo.tsx`, `ProfilePostViewer.tsx`, `ProfileSocialListModal.tsx`
- Sheets: `PostCommentsSheet`, `CollaborateRequestSheet`, `SearchFilterSheet`, `PremiumPaywallSheet`, `ProfileTrustMenu`, `ReportSheet`

## Phase 5
- `design-system/a11y/` (NEW — contrast, touch-target, entering-motion, list-performance)
- `design-system/a11y/a11y.contrast.test.ts`, `a11y.touch-target.test.ts`
- `design-system/theme/buttons.ts` — `sm` height 44pt
- Welcome + 8 sheets/modals → `useModalEntering*` hooks
- `NotificationsScreen` — memoized rows + list perf props

## Phase 6
- `.rnstorybook/` (NEW)
- `src/design-system/storybook/` (NEW)
- `app/storybook.tsx` (NEW)
- `src/design-system/components/*.stories.tsx` (6 primitivos)
- `metro.config.js` — Storybook generate hook
- `package.json` — storybook devDependencies

## Phase 7
- `design-system/components/PremiumButton.tsx` — **eliminado**
- `design-system/components/ActiveGradientButton.tsx` — **eliminado**
- `design-system/components/Icon.tsx` — **eliminado**
- `design-system/components/index.ts` — sin re-exports deprecated
- `features/authentication/.../welcomeMeshPalette.ts` — **eliminado**
- `features/discover/.../MatchReasonHint.tsx` — **eliminado**
- `shared/hooks/useEnteringAnimation.ts` — **eliminado**
- `design-system/deprecated-imports.test.ts` (NEW)
- Codemod fonts en `features/` (~32 archivos)
- **Legacy tree eliminado:** `src/components/`, `src/theme/`, …

## Phase 8
- `design-system/theme/tokens/surface-overlay.ts` (NEW)
- `design-system/components/useWavePress.ts` — motion-system presets
- `features/retention/.../retentionPanelStyles.ts` (NEW)
- `features/retention/.../RetentionWelcomeBanner.tsx` (+ 6 subcomponentes)
- `features/search/.../SearchResultsPanel.tsx` — AffinityBadge tokens

## Phase 9
- `features/discover/.../DiscoverTopOverlay.tsx`, `DiscoverEmptyFeedContent.tsx`, `discoverScreenStyles.ts`
- `features/profile/.../ProfileViewBody.tsx`, `profileViewStyles.ts`
- `features/authentication/.../RegisterStepContent.tsx`, `registerFlowUtils.ts`, `registerFlowStyles.ts`
- `design-system/components/*.stories.tsx` (+5), `patterns/MatchReasonHint.stories.tsx`
- `design-system/theme/index.ts` — motion deprecated re-export
- `design-system/deprecated-imports.test.ts` — hex guard features/

## Phase 10
- `design-system/theme/layout.ts` — breakpoint + shell tokens
- `design-system/theme/sidebar-nav.ts` (NEW)
- `shared/hooks/useDesktopLayout.ts` (NEW)
- `design-system/navigation/DesktopSidebar.tsx`, `SidebarNavItem.tsx`, `DesktopShell.tsx`, `DesktopTabsChrome.tsx`, `DesktopProseFrame.tsx`
- `app/(tabs)/_layout.tsx` — AdaptiveTabBar + DesktopTabsChrome
- `BottomTabBar.tsx`, `useSafeTabBarHeight.ts` — desktop bypass

## Codemod scripts (new)
- `scripts/ds-migrate-spacing.mjs`
- `scripts/ds-migrate-buttons.mjs`

---

# ENTREGABLE 16 — COMPONENTES A ELIMINAR

| Componente | Cuándo | Condición |
|------------|--------|-----------|
| `Button.tsx` (wrapper) | Phase 2 | Tras merge en PremiumButton → Button |
| `ActiveGradientButton` | Phase 2 | 0 referencias |
| `components/Icon.tsx` (deprecated re-export) | Phase 2 | Tras migrar imports a `@design-system/icons` |
| `theme/buttons.buttonSizes` | Phase 2 | Tras migrar ActiveGradientButton |
| `spacing`, `radius` exports | Phase 1 | Tras codemod |
| `fonts.regular/medium/semiBold/bold` | Phase 1 | Tras codemod |
| `colorTokens` | Phase 1 | Tras eliminar referencias |

---

# ENTREGABLE 17 — COMPONENTES NUEVOS

| Componente | Phase | Prioridad |
|------------|-------|-----------|
| `Avatar` | 2 | P0 |
| `Badge` | 2 | P0 |
| `Toast` | 2 | P1 |
| `Snackbar` | 2 | P1 |
| `Dialog` (unified) | 2 | P1 |
| `Progress` | 2 | P2 |
| `Timeline` | 3 | P2 |
| `ListItem` | 2 | P1 |
| `SearchBar` (pattern) | 3 | P1 |
| `DiscoverCard` (pattern) | 3 | P0 |
| `FeedCard` (pattern) | 3 | P0 |
| `ProfileCard` (pattern) | 3 | P0 |
| `OpportunityCard` (pattern) | 3 | P2 |
| `AIRecommendationCard` (pattern) | 3 | P2 |
| `ChatBubble` (pattern) | 3 | P2 |

---

# ENTREGABLE 18 — RECOMENDACIONES FUTURAS

1. **Career Timeline visual** — componente Timeline con JetBrains Mono para hitos profesionales
2. **AI Insight chips** — `AIRecommendationCard` con label mono + body sans, sin gradiente permanente
3. **Portfolio grid system** — layout 2-col / 3-col con `radius.xl` solo en media
4. **Density modes** — compact/comfortable para power users (Linear-style)
5. **Brand motion signature** — micro-slide 6px en page transitions como firma Scelu
6. **Design token CI** — script que falla build si detecta hex en `features/`
7. **Figma ↔ code sync** — export tokens JSON para diseño colaborativo
8. **Web desktop layout** — sidebar navigation pattern ✓ Phase 10
9. **Localization typography** — probar escala con DE/FR (strings largos)
10. **Print/export profile** — stylesheet mínimo para PDF portfolio

---

## ADRs propuestos

### DS-ADR-001 — Studio Silence como identidad v3
**Decisión:** Adoptar paleta desaturada, zero elevation, dual typography.  
**Anula:** gradientes decorativos permanentes en auth.

### DS-ADR-002 — Un solo Button primitive
**Decisión:** `PremiumButton` → `Button`; eliminar wrapper y variant `dark`.

### DS-ADR-003 — Patterns layer entre primitives y features
**Decisión:** Extraer cards compartidas a `design-system/patterns/`.

### DS-ADR-004 — Dark First + High Contrast obligatorio
**Decisión:** Diseñar dark primero; light y HC derivados de semantic tokens.

---

## Siguiente paso

**No iniciar rediseño en código hasta aprobación de este documento.**

Tras aprobación → ejecutar **Phase 1 (Token Foundation)** con PR acotado y verificable.
