# Creaap — Design System v1.0

Identidad visual para plataforma premium de descubrimiento creativo, reputación artística y conexión entre talentos. Inspirada en la precisión de [cursor.com](https://cursor.com), con personalidad editorial y artística propia.

**No es:** Tinder, TikTok, LinkedIn, Spotify, SaaS genérico, red social común.

**Es:** galería contemporánea + software premium + revista cultural + red de descubrimiento creativo.

---

## 1. Principios de diseño

| Principio | Regla |
|-----------|-------|
| Contenido primero | El arte ocupa ≥70% del viewport en Discover; UI como marco |
| Sobrio en reposo | Neutros Ivory/Ink; sin gradientes decorativos |
| Expresivo en interacción | Gradiente wave solo en press, swipe confirmado, match |
| Dual mode impecable | Misma jerarquía en claro y oscuro; tokens semánticos |
| Cero ruido | Sin glassmorphism, sombras pesadas, neón ni gamificación infantil |
| Editorial | Espaciado generoso, tipografía Outfit, metadata en mono |

---

## 2. Psicología del color

| Rol | Color | Comunica |
|-----|-------|----------|
| **Amethyst** | Identidad | Imaginación, descubrimiento, afinidad, reconocimiento |
| **Coral** | Acción | Like, guardado, conexión, colaboración, calidez |
| **Mint** | Éxito | Confirmación, match, estados positivos |
| **Amber** | Recompensa | Badges, logros — **nunca color principal** |
| **Ivory / Ink** | Estructura | Legibilidad, calma, base atemporal |

### Prohibidos como identidad principal
Azul corporativo · verde productividad · rojo agresivo · cian saturado · neón · paletas infantiles.

---

## 3. Paleta de tokens

### Modo claro — Ivory Editorial

| Token | Hex | Uso |
|-------|-----|-----|
| `background` | `#F7F4EE` | Canvas principal |
| `cardSurface` | `#FFFFFF` | Cards, modales, sheets |
| `surfaceSecondary` | `#F0EBE4` | Warm Mist — reposo de botones, inputs |
| `primaryText` | `#1E1F25` | Graphite — títulos, body |
| `secondaryText` | `#6C6F7A` | Slate — metadata, captions |
| `hairlineBorder` | `#E4DDD4` | Soft Sand — separadores |
| `amethyst` | `#7B61FF` | Identidad, inspira, afinidad |
| `coral` | `#FF6B5B` | Like, CTA emocional |
| `mint` | `#5CBF9A` | Éxito |
| `rewardAmber` | `#E2B65A` | Badges secundarios |

### Modo oscuro — Ink

| Token | Hex | Uso |
|-------|-----|-----|
| `background` | `#0F1116` | Canvas Ink |
| `cardSurface` | `#171A22` | Deep Graphite |
| `surfaceSecondary` | `#1F232D` | Carbon |
| `primaryText` | `#F6F2EC` | Mist White |
| `secondaryText` | `#B3B7C3` | Cool Gray |
| `hairlineBorder` | `#2A2F3A` | Subtle Line |
| `amethyst` | `#8B74FF` | Identidad |
| `coral` | `#FF7160` | Acción |
| `mint` | `#6BD0AB` | Éxito |
| `rewardAmber` | `#E2B65A` | Badges |

---

## 4. Gradiente interactivo

```
Amethyst → Violet Bloom → Coral
Light:  #7B61FF → #9A7BFF → #FF6B5B
Dark:   #8B74FF → #9A7BFF → #FF7160
```

### Cuándo aparece
- Press en `ActiveGradientButton` / `Button primary`
- Swipe right confirmado (like)
- Match modal, colaboración aceptada
- Badges de logro al desbloquear

### Cuándo NO aparece
- Fondos, headers, tab bar en reposo
- Cards estáticas, listas, perfiles idle
- Decoración ambiental

### Animación wave
- **In:** 220ms (`motion.normal`) — opacity 0→1, translateX −48→0
- **Out:** 320ms (`motion.slow`) — reversa suave
- **Easing:** timing lineal suave; sensación orgánica, no bounce

---

## 5. Tipografía

Documentación completa: [`docs/TYPOGRAPHY.md`](TYPOGRAPHY.md)

**Familia principal:** Outfit (400 / 500 / 600 / 700)  
**Familia metadata:** JetBrains Mono (400 / 500) — labels, hints, tags

| Rol | Token | Size / Weight | Uso |
|-----|-------|---------------|-----|
| Display | `typography.display` | 36 SemiBold | Onboarding hero |
| H1 | `typography.h1` | 28 SemiBold | Títulos de pantalla |
| H2 | `typography.h2` | 20 SemiBold | Nombre artista, cards |
| H3 | `typography.h3` | 17 Medium | Subtítulos de sección |
| H4 | `typography.h4` | 15 Medium | Títulos en listas/grid |
| Body Large | `typography.bodyLarge` | 17 Regular | Bios, subtítulos auth |
| Body | `typography.body` | 15 Regular | Texto corrido |
| Body Small | `typography.bodySmall` | 14 Regular | Texto secundario denso |
| Caption | `typography.caption` | 13 Regular | Secundario, timestamps |
| Label | `typography.label` | 11 Mono UPPERCASE | Hints swipe, filtros |
| Button | `typography.button` | 15 Medium | CTAs |
| Metadata | `typography.metadata` | 12 Mono | Stats, @username, tags |

**Reglas:** letter-spacing negativo en títulos (−0.4 a −1.2); nunca más de 2 pesos por bloque visual.

---

## 6. Layout y espaciado

- **Grid:** 4pt base — `layout.space`: xs 4 · sm 8 · md 12 · lg 16 · xl 24 · 2xl 32
- **Radius:** sm 6 · md 8 · card 12 · pill 9999
- **Bordes:** `hairlineWidth` únicamente
- **Sombras:** prohibidas en v1 — jerarquía por capas y hairlines
- **Safe areas:** respetar insets en tab bar, modales, discover full-bleed

---

## 7. Iconografía

Documentación completa: [`docs/ICONOGRAPHY.md`](ICONOGRAPHY.md)

**Sistema:** Lucide React Native vía `CursorIcon`  
**Stroke:** 1.5px uniforme (`icon.stroke`)  
**Tamaños:** sm 16 · md 18 · lg 20

| Contexto | Iconos |
|----------|--------|
| Discover | `compass`, `heart`, `sparkles` |
| Feed | `layout-grid` |
| Create | `plus` |
| Connect | `users` |
| Library | `bookmark` |
| Save | `bookmark-plus` |
| Collaborate | `handshake` / `message-circle` |
| Profile | `user`, `badge-check` |

**Reglas:** geometría simple, sin relleno decorativo, color `primaryText` en reposo, `coral`/`amethyst` solo en estado activo.

---

## 8. Sistema de botones

Documentación completa: [`docs/BUTTON_SYSTEM.md`](BUTTON_SYSTEM.md)

### ActiveGradientButton (CTA principal)
```
Reposo:  surfaceSecondary + hairline + label primaryText
Press:  wave gradient Amethyst→Coral + label onAccent (white)
Size:   md 44px · sm 40px · radius md (8)
```

### Button variants
| Variant | Reposo | Press |
|---------|--------|-------|
| `primary` | Quiet surface (igual ActiveGradient) | Wave gradient |
| `outline` | Transparent + hairline | opacity 0.92 |
| `ghost` | Transparent | surface pressed tint |

### Minimal Action Buttons (Discover overlay)
- 40×40 circle, `surfaceSecondary` + hairline
- Icon 18px, stroke 1.5
- Press: tint coral (like) o amethyst (inspira) al 12% opacity
- Sin gradiente hasta confirmación de swipe

---

## 9. Componentes principales

### Creative Profile Card (`ArtistSwipeCard`)
```
┌─────────────────────────────┐
│                             │
│     VIDEO / MEDIA (full)    │  ← 16:9 o cover, sin overlay pesado
│                             │
├─────────────────────────────┤
│ Name · Discipline    [chip] │  ← H2 + mono label
│ Bio excerpt (2 lines)       │  ← caption secondaryText
│ ○ ○ ○ skill tags            │
└─────────────────────────────┘
Border idle: hairlineBorder
Swipe →: border coral glow + hint "ME GUSTA"
Swipe ←: border amethyst glow + hint "INSPIRA"
```

### Short Video Preview Card
- Misma shell que profile card, ratio 9:16 opcional
- Play icon centrado, 48px circle semi-transparente
- Duración en mono label bottom-right

### Affinity Meter
```
[ ████████░░ ] 82%  ·  AFINIDAD
```
- Track: `surfaceSecondary`
- Fill idle: `amethyst` al 60% opacity
- Fill high (>75%): gradiente interactivo en reveal animado
- Label: `typography.label`, color `secondaryText`

### Collection Save Button
- Icon `bookmark` → `bookmark-check` on save
- Press: scale 0.94 + coral tint 150ms
- Saved state: coral icon, sin fondo sólido

### Collaboration CTA
- `ActiveGradientButton` full-width
- Copy: "Proponer colaboración" / "Conectar"
- Abre modal contextual (ver §13)

### Reputation Badges
- Pill compacto, `rewardAmber` border + texto amber
- Icon 14px, label mono 10px
- **Nunca** fondo amber sólido — solo borde + texto
- Ejemplos: "Top Creator", "Verified Portfolio", "Collab Pro"

### Creator Header (perfil público)
```
[ Cover 3:1 — media o surfaceSecondary fallback ]
     ┌──┐
     │av│  Display name (H1)
     └──┘  @username · discipline (caption mono)
            [ Follow ] [ Message ] [ ··· ]
Stats row: Works · Followers · Collabs (mono labels)
```

### Filter Chips
```
Reposo:   surfaceSecondary + hairline + caption
Selected: amethyst border 1.5px + amethyst text (sin fill)
Press:    opacity 0.88
Scroll:   horizontal, gap sm
```

### Elegant Bottom Navigation
```
┌──────────────────────────────────────┐
│  ○      ○      +      ○      ○      │  hairline top
│Descubrir Feed    Crear  Conectar Bib│  mono label 10px
└──────────────────────────────────────┘
```
- Background: `cardSurface`
- Icon focused: opacity 1 · unfocused: 0.42
- Create tab: push modal, sin label
- Sin indicador de color — solo opacity

### Empty States
```
┌─────────────────┐
│    [ icon 32 ]  │  surface bordered circle
│   Título H3     │
│  Descripción    │  caption centered
│  [ CTA ghost ]  │
└─────────────────┘
```
- Icon en `surfaceSecondary` + hairline, 64px container
- Copy empático, no gamificado

### Skeleton Loading
- Base: `surfaceSecondary`
- Shimmer: pulse opacity 0.4↔0.7, 1200ms loop
- Shapes: mismos radius que componente destino (card 12)
- **Sin** gradiente en skeleton

### Project Cards
- Thumbnail 4:3 + título H3 + meta mono (fecha, rol)
- Hairline card, padding lg
- Press: scale 0.98 + pressed tint

### Opportunity Cards
- Badge mono "OPORTUNIDAD" en amethyst text
- Título H3 + org + deadline caption
- CTA outline "Ver detalle"

---

## 10. Navegación y flujos

### Arquitectura de tabs
| Tab | Rol | Prioridad visual |
|-----|-----|------------------|
| Descubrir | Swipe + scroll vertical | Pantalla hero |
| Feed | Grid editorial de piezas | Consumo pasivo |
| Crear | Modal upload | Acción |
| Conectar | Matches + notificaciones | Conexión |
| Biblioteca | Colecciones guardadas | Archivo personal |

### Discover — mapa de gestos
| Gesto | Acción | Feedback |
|-------|--------|----------|
| Scroll ↓ | Siguiente perfil | Transición vertical suave |
| Swipe → | Like creador | Borde coral + hint |
| Swipe ← | Interés estilo | Borde amethyst + hint |
| Tap | Perfil completo | Push navigation |
| Long press | Quick save | Haptic + bookmark flash |
| Botón conectar | Match request | Gradient button |

### Jerarquía de pantallas secundarias
Perfil → Chat · Oportunidades · Settings — siempre push con `slide_from_right`, header minimal.

---

## 11. Chat

```
┌─────────────────────────────┐
│ ←  @username · discipline   │  header hairline bottom
├─────────────────────────────┤
│                             │
│  [context card — proyecto]  │  opcional, surfaceSecondary
│                             │
│  ─── their bubble ───       │  cardSurface + hairline
│       ─── my bubble ───     │  amethyst 8% tint bg
│                             │
├─────────────────────────────┤
│ [ input surfaceSecondary ]  │  send: coral icon on press
└─────────────────────────────┘
```

- Burbujas: radius md, max-width 78%
- Timestamps: mono caption, agrupados
- Sin read receipts visuales agresivos

---

## 12. Modal de colaboración

```
┌─────────────────────────────┐
│         ───                 │  drag handle
│  Proponer colaboración      │  H2
│  @artist · discipline       │  caption
│                             │
│  [ textarea proyecto ]      │
│  [ chips: tipo colab ]      │
│                             │
│  [ Cancelar ] [ Enviar ▶ ]  │  ghost + ActiveGradient
└─────────────────────────────┘
```
- Sheet desde bottom, `cardSurface`, radius card top
- Overlay: `theme.overlay`
- Enviar exitoso: flash gradient ring 400ms

---

## 13. Onboarding y auth

### Welcome
- Display typography, copy editorial
- Ilustración mínima o tipográfica — sin stock art
- CTA: ActiveGradientButton
- Background: Ivory/Ink puro

### Login / Register
- Inputs: `surfaceSecondary` + hairline, focus border amethyst
- Sin ilustraciones decorativas
- Error: destructive text, sin shake exagerado

### Onboarding steps
- Progress: hairline track + amethyst fill (no dots gamificados)
- Chips multi-select para disciplinas/intereses
- Final: gradient reveal en "Comenzar"

---

## 14. Micro-interacciones y motion

| Evento | Duración | Comportamiento |
|--------|----------|----------------|
| Button press | 220ms | Wave gradient in |
| Button release | 320ms | Wave out |
| Swipe threshold | spring | Card rotate ±8°, translate |
| Match modal | 400ms | Scale 0.9→1 + gradient ring |
| Tab switch | 150ms | Fade content |
| Save toggle | 150ms | Scale pulse |
| Skeleton | 1200ms | Opacity loop |

**Haptics:** light en swipe confirm, medium en match, selection en chip toggle.

---

## 15. Accesibilidad

- Contraste texto: ≥4.5:1 en body, ≥3:1 en large text
- Touch targets: mínimo 44×44
- `accessibilityLabel` en todos los botones de acción
- Modo claro/oscuro respeta preferencia del sistema
- No depender solo de color — hints swipe incluyen texto

---

## 16. Implementación en código

```
apps/mobile/src/theme/
  tokens.ts      → brand.light / brand.dark / interactiveGradient
  palettes.ts    → SemanticTheme + ColorPalette legacy bridge
  index.ts       → layout, typography, motion, icon
  ThemeContext.tsx → useTheme()

apps/mobile/src/components/ui/
  ActiveGradientButton.tsx
  Button.tsx
  BottomTabBar.tsx
  CursorIcon.tsx
  GlassSurface.tsx (Surface)
  EmptyState.tsx
  Chip.tsx
  Input.tsx

apps/mobile/src/components/discover/
  ArtistSwipeCard.tsx
  MatchModal.tsx
```

```tsx
import { useTheme } from '@/theme/ThemeContext';
import { ActiveGradientButton } from '@/components/ui/ActiveGradientButton';

function Example() {
  const { theme, colors, isDark } = useTheme();
  return (
    <View style={{ backgroundColor: theme.background }}>
      <ActiveGradientButton title="Conectar" onPress={() => {}} />
    </View>
  );
}
```

### Bridge legacy
`colors.bg.primary` → `theme.background`  
`colors.bg.elevated` → `theme.cardSurface`  
`colors.bg.secondary` → `theme.surfaceSecondary`  
`colors.accent.*` → `theme.interactiveGradient`

---

## 17. Diferenciación competitiva

| Plataforma | Evitar | Creaap |
|------------|--------|--------|
| Tinder | Cards stack rojo/verde, UI gamificada | Scroll editorial + coral/amethyst semántico |
| TikTok | Negro puro, UI invasiva, iconos bold | Ink suave, contenido enmarca do, iconos finos |
| LinkedIn | Azul corporativo, densidad | Amethyst creativo, aire editorial |
| Spotify | Verde neón, cards oscuras genéricas | Mint solo éxito, Ivory cálido en light |

---

## 18. Roadmap de implementación

- [x] Tokens brand light/dark
- [x] Gradiente interactivo wave
- [x] Discover card + swipe feedback
- [x] Bottom tab bar
- [x] ActiveGradientButton + Button primary
- [x] Match modal
- [x] DESIGN_SYSTEM.md
- [ ] Affinity Meter component
- [ ] Reputation Badges component
- [ ] Filter Chips selected state (amethyst border)
- [ ] Skeleton shimmer
- [ ] Collaboration modal polish
- [ ] Chat bubble tint amethyst
- [ ] Auth/onboarding gradient final step

---

*Creaap Design System v1.0 — Junio 2026*
