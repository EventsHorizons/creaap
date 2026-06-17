# Creaap — Premium Button System v2.0

Sistema de botones reutilizable para **web** (Tailwind + Framer Motion) y **mobile** (React Native + Reanimated). Sensación visual alineada con Cursor, Linear, Vercel y Stripe.

**Principio:** minimal en reposo, vivo en interacción — sin gamificación, sin corporativo genérico.

---

## 1. Fundamentos visuales

| Atributo | Valor |
|----------|-------|
| Border radius | **16px** (texto) · 12px (icon) · pill (FAB) |
| Altura default | **48px** |
| Padding horizontal | 24px (md) · 16px (sm) · 28px (lg) |
| Font | **Outfit 600** |
| Letter-spacing | −0.01em |
| Motion duration | **280ms** |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)` |

### Hover (Framer Motion)

```ts
whileHover: { scale: 1.02, y: -2 }
whileTap:   { scale: 0.98, y: 0 }
transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
```

### Sombras — progresivas, nunca duras

| Token | Uso |
|-------|-----|
| `--btn-shadow-rest` | Reposo — capas suaves 4–12px |
| `--btn-shadow-hover` | Elevación al hover |
| `--btn-shadow-primary-hover` | Primary — profundidad extra |
| `--btn-shadow-hero-*` | CTA hero — glow amethyst sutil |
| `--btn-shadow-fab-*` | FAB flotante |

---

## 2. Variantes

```
┌──────────────────────────────────────────────────────────────┐
│  PRIMARY     │  Ink/Ivory invert · sombra · CTA principal   │
│  SECONDARY   │  Surface + border · acción alternativa       │
│  OUTLINE     │  Transparente + hairline                     │
│  GHOST       │  Sin borde · navegación secundaria           │
│  ICON        │  48×48 · acciones compactas                  │
│  FAB         │  56×56 circular · acción flotante            │
│  HERO CTA    │  52px · landing · sombra hero                │
└──────────────────────────────────────────────────────────────┘
```

### Primary

- **Light:** fondo `#1E1F25`, texto `#F6F2EC`
- **Dark:** fondo `#F6F2EC`, texto `#1E1F25` (inversión Cursor-style)
- Sombra en reposo → profundiza en hover

### Secondary

- Surface blanco / Carbon + borde Soft Sand / Subtle Line
- Ideal para acciones paralelas al primary

### Outline

- Transparente + hairline
- Hover: tint 4–6% + sombra suave

### Ghost

- Sin borde, texto secondary
- Hover: tint + texto primary

### Icon Button

- 48×48, radius 12px
- Variantes: `surface` · `ghost` · `outline`
- Siempre con `aria-label`

### FAB

- 56px circular
- Sombra flotante progresiva
- Único elemento elevado en navegación

### Hero CTA

- 52px, padding 32px
- Sombra con glow amethyst en hover
- Flecha → opcional (`showArrow`)

---

## 3. Estados

| Estado | Visual | Motion | A11y |
|--------|--------|--------|------|
| **Normal** | Tokens de variante | — | — |
| **Hover** | Sombra ↑, bg hover | scale 1.02, y −2 | — |
| **Focus** | Ring amethyst 4px | instant | `:focus-visible` |
| **Pressed** | Sombra activa | scale 0.98 | — |
| **Loading** | Spinner centrado | sin hover/tap | `aria-busy` |
| **Disabled** | opacity 0.45 | sin motion | `disabled`, `aria-disabled` |

---

## 4. Variables CSS

Archivo: `apps/web/styles/button-tokens.css`

```css
:root {
  --btn-radius: 16px;
  --btn-height-md: 48px;
  --btn-duration: 280ms;
  --btn-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --btn-shadow-rest: 0 1px 2px rgba(30,31,37,.04), 0 2px 8px rgba(30,31,37,.06);
  --btn-shadow-hover: 0 2px 4px rgba(30,31,37,.06), 0 8px 24px rgba(30,31,37,.12);
  /* … ver archivo completo */
}
```

Importar en `globals.css`:

```css
@import '../styles/button-tokens.css';
```

---

## 5. Tailwind CSS

### Config extendida

```js
// tailwind.config.js
boxShadow: {
  'btn-rest': 'var(--btn-shadow-rest)',
  'btn-hover': 'var(--btn-shadow-hover)',
  'btn-hero-hover': 'var(--btn-shadow-hero-hover)',
},
transitionDuration: { btn: 'var(--btn-duration)' },
transitionTimingFunction: { btn: 'var(--btn-ease)' },
borderRadius: { btn: 'var(--btn-radius)' },
```

### Clases utilitarias (via `buttonStyles()`)

```html
<button class="
  h-[var(--btn-height-md)] px-[var(--btn-padding-x-md)]
  rounded-[var(--btn-radius)] font-semibold
  bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]
  shadow-[var(--btn-shadow-rest)]
  hover:shadow-[var(--btn-shadow-primary-hover)]
  transition-[box-shadow,background-color] duration-[var(--btn-duration)]
  focus-visible:shadow-[var(--btn-focus-ring)]
">
  Continuar
</button>
```

---

## 6. Framer Motion — implementación

```tsx
import { Button, HeroCtaButton, IconButton, FabButton } from '@/components/ui/button';

// Primary CTA
<Button variant="primary" onClick={submit}>Publicar obra</Button>

// Con icono + loading
<Button variant="primary" loading={isPending} leftIcon={<Heart size={18} />}>
  Seguir
</Button>

// Link semántico
<Button href="/explore" variant="outline">Explorar</Button>

// Hero landing
<HeroCtaButton href="/explore">Explorar creativos</HeroCtaButton>

// Icon + FAB
<IconButton icon={<Settings size={18} />} label="Ajustes" />
<FabButton icon={<Plus size={24} />} label="Crear" onClick={openCreate} />
```

### Motion config compartido

```ts
export const BUTTON_MOTION = {
  rest: { scale: 1, y: 0 },
  hover: { scale: 1.02, y: -2 },
  tap: { scale: 0.98, y: 0 },
  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
};
```

---

## 7. Accesibilidad

| Requisito | Implementación |
|-----------|----------------|
| Contraste WCAG AA | Ink/Ivory ≥ 7:1 en primary |
| Focus visible | Ring amethyst, solo `:focus-visible` |
| Touch target | Mínimo 48×48 en CTAs |
| Icon-only | `aria-label` obligatorio |
| Loading | `aria-busy="true"` + texto sr-only |
| Disabled | `disabled` + `pointer-events-none` |
| Reduced motion | Respetar `prefers-reduced-motion` *(ver §9)* |

---

## 8. Responsive

| Breakpoint | Comportamiento |
|------------|----------------|
| `< sm` | CTAs `fullWidth` en forms/modals |
| `≥ sm` | Ancho intrínseco, grupos horizontales |
| Hero | `min-w-[220px]`, stack vertical en mobile |

```tsx
<Button fullWidth className="sm:w-auto">Continuar</Button>

<div className="flex flex-col sm:flex-row gap-3">
  <Button variant="ghost" fullWidth className="sm:flex-1">Cancelar</Button>
  <Button variant="primary" fullWidth className="sm:flex-1">Confirmar</Button>
</div>
```

---

## 9. Reduced motion

Añadir en CSS global:

```css
@media (prefers-reduced-motion: reduce) {
  .btn-motion {
    transition: none !important;
  }
}
```

En Framer Motion:

```tsx
const prefersReduced = typeof window !== 'undefined'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

whileHover={prefersReduced ? undefined : BUTTON_MOTION.hover}
```

---

## 10. Mobile (React Native)

Paridad con `apps/mobile` — Reanimated en lugar de Framer Motion:

| Web | Mobile |
|-----|--------|
| `Button variant="primary"` | `Button` + `ActiveGradientButton` |
| `IconButton` | `IconButton` |
| `FabButton` | `FabButton` |
| scale 1.02 / 0.98 | `withTiming` + `useAnimatedStyle` |

Tokens mobile: `apps/mobile/src/theme/buttons.ts`  
Showcase web: `/design/buttons`

---

## 11. Anti-patrones

- Gradientes permanentes en reposo
- Sombras duras tipo Material 2014
- Radius pill en CTAs principales (except FAB)
- Bounce / spring exagerado
- Labels ALL CAPS
- Botones rojos/verdes tipo Tinder
- Más de 1 primary por superficie

---

## 12. Estructura de archivos

```
apps/web/
  styles/button-tokens.css       ← CSS variables
  components/ui/button/
    Button.tsx                   ← primary | secondary | outline | ghost
    IconButton.tsx
    FabButton.tsx
    HeroCtaButton.tsx
    button-variants.ts           ← Tailwind class maps + BUTTON_MOTION
    index.ts
  app/design/buttons/page.tsx    ← showcase interactivo
```

---

## 13. Showcase

```bash
cd apps/web && pnpm dev
# → http://localhost:3000/design/buttons
```

---

*Premium Button System v2.0 — Creaap · Junio 2026*
