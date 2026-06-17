# Creaap — Motion System v1.0

Sistema de animaciones reutilizable inspirado en **Cursor.com**. Suave, orgánico, premium — nunca rápido, agresivo ni caricaturesco.

---

## 1. Física y timing

### Spring (transform, layout, modals)

```ts
stiffness: 400
damping:  25
mass:     0.8
```

### Tween (opacity, cross-fades)

```ts
duration: 280ms
ease:     cubic-bezier(0.22, 1, 0.36, 1)
```

### Micro-interacciones

| Token | Valor | Uso |
|-------|-------|-----|
| `hoverScale` | 1.02 | Botones, cards interactivas |
| `hoverY` | −2px | Elevación mínima |
| `pressScale` | 0.98 | Feedback táctil |
| `cardEnterY` | 8px | Entrada de cards |
| `modalEnterY` | 6px | Paneles modales |
| `tooltipEnterY` | 4px | Tooltips |
| `floatAmplitude` | 3px | Elementos flotantes |

---

## 2. Catálogo de animaciones

| # | Tipo | Componente | Comportamiento |
|---|------|------------|----------------|
| 1 | **Hover** | `HoverLift` | scale 1.02 + y −2 + glow ↑ |
| 2 | **Press** | `PressScale` | scale 0.98 spring |
| 3 | **Card** | `MotionCard` | fade-up enter + hover lift |
| 4 | **Modal** | `MotionModal` | backdrop fade + panel spring |
| 5 | **Navigation** | `MotionNavItem` | slide x 4px + underline grow |
| 6 | **Page** | `PageTransition` | fade + y 6px enter/exit |
| 7 | **Tooltip** | `MotionTooltip` | fade + y 4px spring |
| 8 | **Floating** | `FloatingElement` | oscillación 3px / 4s |

---

## 3. Implementación

### Framer Motion

```tsx
import {
  HoverLift,
  MotionCard,
  MotionModal,
  PageTransition,
  MotionProvider,
} from '@/components/motion';

import { MOTION_SPRING, hoverLiftVariants } from '@/lib/motion';

// App shell
<MotionProvider>{children}</MotionProvider>

// Presets
<motion.div variants={hoverLiftVariants} initial="rest" whileHover="hover" whileTap="tap" />
```

### Motion One (imperativo)

```tsx
import { animateHoverLift, animateFadeUp, motionOneSpring } from '@/lib/motion';

const el = document.querySelector('.card');
animateFadeUp(el);
animateHoverLift(el, { easing: motionOneSpring });
```

### Tailwind CSS

```html
<div class="motion-hover-lift motion-transition shadow-motion-rest hover:shadow-motion-hover">
<button class="transition-duration-motion ease-motion">
```

### CSS puro

```css
@import '../styles/motion-tokens.css';

.card { animation: motion-fade-up var(--motion-duration) var(--motion-ease) both; }
```

---

## 4. Variables CSS

Archivo: `apps/web/styles/motion-tokens.css`

```css
:root {
  --motion-duration: 280ms;
  --motion-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --motion-glow-rest: 0 1px 2px rgba(30,31,37,.04), 0 2px 8px rgba(30,31,37,.05);
  --motion-glow-hover: 0 2px 4px rgba(30,31,37,.06), 0 8px 24px rgba(30,31,37,.1);
}
```

---

## 5. Accesibilidad

- `MotionProvider` + `MotionConfig reducedMotion="always"` cuando `prefers-reduced-motion`
- CSS: animaciones desactivadas en `@media (prefers-reduced-motion: reduce)`
- Hooks: `useReducedMotion()`, `useMotionProps()`, `useInteractiveMotion()`

---

## 6. Estructura de archivos

```
apps/web/
  lib/motion/
    config.ts       ← spring, easing, deltas
    presets.ts      ← Framer variants
    motion-one.ts   ← animate() imperativo
    index.ts
  styles/motion-tokens.css
  components/motion/
    MotionProvider.tsx
    HoverLift.tsx
    PressScale.tsx
    MotionCard.tsx
    MotionModal.tsx
    MotionNavItem.tsx
    PageTransition.tsx
    MotionTooltip.tsx
    FloatingElement.tsx
  hooks/useMotionProps.ts
  app/design/motion/page.tsx   ← showcase

apps/mobile/
  src/theme/motion-system.ts  ← paridad Reanimated
  src/components/ui/usePremiumPress.ts
```

---

## 9. Magnetic Hover (Cursor.com)

Atracción magnética hacia el puntero — máx. **10px**, spring **350/22/0.8**.

```tsx
import { MagneticHover, MagneticButton } from '@/components/motion';

// Wrapper genérico
<MagneticHover className="px-6 py-3 rounded-2xl bg-ink text-ivory">
  Custom CTA
</MagneticHover>

// Botón pre-estilado
<MagneticButton variant="primary">Empezar gratis</MagneticButton>
```

| Prop | Default | Descripción |
|------|---------|-------------|
| `maxX` / `maxY` | 10px | Desplazamiento máximo |
| `factor` | 0.22 | Intensidad de atracción |
| `range` | 72px | Radio de activación extra |

Efectos progresivos con proximidad: **brightness +4%**, **scale 1.02**, **glow amethyst**, spring return al salir.

Hook: `useMagneticHover()` · Config: `lib/motion/magnetic.ts`

---

## 10. Anti-patrones

- Bounce / spring exagerado (damping < 15)
- Duraciones < 150ms en UI principal
- translateY > 8px en micro-interacciones
- scale > 1.05 en hover
- Rotaciones decorativas
- Parallax agresivo
- Animaciones en loop salvo `FloatingElement`

---

## 11. Showcase

```bash
cd apps/web && pnpm dev
# → http://localhost:3000/design/motion
```

---

*Motion System v1.0 — Creaap · Junio 2026*
