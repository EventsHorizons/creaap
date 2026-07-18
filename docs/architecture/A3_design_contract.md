# A3 — Design Contract

**Actualizado:** Entrega 03 (2026-07-15)  
**Informe:** [`ENTREGA_03.md`](./ENTREGA_03.md)  
**Docs legacy ampliados:** [`DESIGN_SYSTEM.md`](../DESIGN_SYSTEM.md), [`TYPOGRAPHY.md`](../TYPOGRAPHY.md), [`ICONOGRAPHY.md`](../ICONOGRAPHY.md), [`MOTION_SYSTEM.md`](../MOTION_SYSTEM.md)

## Filosofía

La interfaz es un marco editorial. La **obra del usuario** domina (≥70% viewport en Discover).  
Sobrio en reposo · expresivo solo en interacción (gradiente Amethyst→Coral).  
Zero elevation: jerarquía por hairline, tipografía y superficie — no sombras.

## Identidad (no negociable)

| Rol | Token | Light | Dark |
|-----|-------|-------|------|
| Amethyst (primary) | `theme.amethyst` | `#7B61FF` | `#8B74FF` |
| Coral (accent/action) | `theme.coral` | `#FF6B5B` | `#FF7160` |
| Mint (success) | `theme.mint` | `#5CBF9A` | `#6BD0AB` |
| Amber (warning/badge) | `theme.rewardAmber` | `#E2B65A` | `#E2B65A` |
| Canvas | `colors.bg.primary` | Ivory `#F5F2EB` | Ink `#0A0B0F` |

**Prohibido como identidad:** azul corporativo, neón, glassmorphism pesado, purple-on-white genérico distinto a Amethyst documentado.

## Consumo canónico (código)

```ts
import { layout, typography, fonts, hairlineWidth, A11Y } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';

const { colors, theme } = useTheme();
// space: layout.space.*
// radius: layout.radius.*
// color: colors.text|bg|border|semantic + theme.amethyst|coral
```

Mapa semántico prompt→código: `apps/mobile/src/theme/design-tokens.ts` → `DESIGN_TOKEN_MAP`.

### Deprecated (compat, no usar en código nuevo)

| Legacy | Canónico |
|--------|----------|
| `spacing.*` | `layout.space.*` |
| `radius.sm\|md` | `layout.radius.sm\|md` |
| `radius.lg\|xl\|2xl` | `layout.radius.md` |
| `radius.full` | `layout.radius.pill` |
| `colors` (static light) | `useTheme().colors` |
| `fonts.regular\|medium\|…` | `fonts.sansRegular\|sansMedium\|…` |
| `colorTokens` | `brand.light` / `brand.dark` |

## Tipografía

Outfit (UI) + JetBrains Mono (metadata/labels).

| Rol prompt | Token | Uso |
|------------|-------|-----|
| Display | `typography.display` | Hero onboarding |
| Heading | `typography.h1`–`h4`, `title`, `section` | Pantallas / secciones |
| Subtitle | `typography.bodyLarge` | Bios, auth lead |
| Body | `typography.body` / `bodyMedium` / `bodySmall` | Texto corrido |
| Caption | `typography.caption` | Secundario |
| Metadata | `typography.metadata` / `mono` | Stats, @user |
| Labels | `typography.label` | UPPERCASE mono hints |
| Button | `typography.button` | CTAs |

## Espaciado y radio

Base **4pt**. Escala: `xs4 sm8 md12 lg16 xl24 2xl32 3xl40 4xl48`.  
Radii: `sm6 md8 card10 media14 pill9999`.

## Elevación / sombra

`shadow.*` vacío a propósito. No reintroducir elevation en UI core.

## Motion

`motion-system.ts`: presets `fast | balanced | calm` + `reduceMotion`.  
Gradiente wave solo en press / match / success (`ActiveGradientButton`, swipe confirm).

## Iconografía

Solo Iconoir vía `AppIcon` / `CursorIcon`. Stroke 1.5. Tamaños `icon` + `iconSizes` en `icon-system.ts`.  
**Entrega 04** profundiza auditoría de nombres.

## Componentes (catálogo mínimo vivo)

| Componente | Variantes | Estados | A11y |
|------------|-----------|---------|------|
| `Button` / `PremiumButton` / `ActiveGradientButton` | primary, secondary, ghost… | default, pressed, disabled, loading | role=button, min 44 |
| `IconButton` | sizes | pressed, disabled | label obligatorio |
| `Input` | text | focus, error, disabled | label + error |
| `Chip` | default, selected | pressed, selected | selected state |
| `EmptyState` | empty, error | — | alert en error |
| `LoadingSkeleton` | card, list, profile | — | reduceMotion |
| `AsyncScreenBody` | — | loading→error→empty→ready | — |
| `InteractionFeedbackOverlay` | success, neutral | — | liveRegion |
| `Card` | surface | — | — |
| `BottomTabBar` | 5 slots | active | labels |
| `AppModal` | — | open/close | — |

Componentes de dominio (Profile, Discover cards, Opportunity) **extienden** UI kit; no reinventan tokens.

## Accesibilidad

- Contraste: WCAG AA sobre Ivory/Ink + Amethyst/Coral.  
- Hit target ≥ `A11Y.minTouchTarget` (44).  
- Respetar `calm` / system reduce motion.  
- No depender solo del color para like/error (icono + texto).

## Light / Dark

Un solo sistema: `ThemeProvider` + `ColorPalette` / `SemanticTheme`. No duplicar layouts por modo.

## Referencia

Prompt 3 — Design System 2.0 / Entrega 03
