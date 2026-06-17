# Creaap — Glow System v1.0

Iluminación ambiental inspirada en **Cursor.com**. El usuario percibe profundidad y calidad sin identificar claramente el efecto.

**Principio:** difuso, sutil, profesional — nunca neón ni gamer.

---

## 1. Física del glow

| Atributo | Valor |
|----------|-------|
| Duración | **280ms** |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Blur layers | **20px – 40px** spread |
| Opacidad ink | 4% – 9% |
| Opacidad amethyst | 6% – 12% max |
| Transición | `box-shadow` progresivo |

### Capas típicas (hover)

```css
/* Estructura + profundidad + acento difuso */
0 2px 4px rgba(30,31,37,0.05),    /* contact shadow */
0 8px 24px rgba(30,31,37,0.07),   /* depth ~24px */
0 20px 40px rgba(123,97,255,0.06) /* ambient ~40px */
```

---

## 2. Variantes

| Variante | Clase CSS | Uso |
|----------|-----------|-----|
| **Button** | `.glow-btn` | CTAs, acciones primarias |
| **Card** | `.glow-card` | Portfolio, perfiles, tiles |
| **Input** | `.glow-input` | Forms, búsqueda, filters |
| **Nav** | `.glow-nav` | Links, tabs, sidebar items |
| **Highlight** | `.glow-highlight` | Badges, pricing, featured |

---

## 3. React Components

```tsx
import {
  GlowButton,
  GlowCard,
  GlowInput,
  GlowNavLink,
  GlowHighlight,
  GlowSurface,
} from '@/components/glow';

<GlowButton>Continuar</GlowButton>
<GlowCard className="p-6">…</GlowCard>
<GlowInput label="Email" />
<GlowNavLink href="/explore" label="Explorar" />
<GlowHighlight persistent>Pro</GlowHighlight>
```

Primitivo genérico:

```tsx
<GlowSurface as="section" variant="card" className="p-8">…</GlowSurface>
```

---

## 4. Tailwind

```html
<div class="glow-card rounded-2xl border p-6">…</div>
<button class="glow-btn h-12 px-6 rounded-2xl">CTA</button>
<input class="glow-input rounded-xl border px-4 h-12" />
```

Shadow utilities:

```
shadow-glow-card-hover
shadow-glow-input-focus
shadow-glow-highlight-hover
transition-duration-glow ease-glow
```

---

## 5. Variables CSS

Archivo: `apps/web/styles/glow-tokens.css`

```css
--glow-btn-hover:
  0 2px 4px var(--glow-ink-soft),
  0 8px 24px var(--glow-ink-mid),
  0 20px 40px var(--glow-accent-soft);
```

---

## 6. Estados

| Estado | Comportamiento |
|--------|----------------|
| **Rest** | Sombra ink mínima (1–2 capas) |
| **Hover** | Progresión ink + amethyst difuso |
| **Focus** (inputs) | Ring 1px + glow 16–36px blur |
| **Active** (nav) | Glow persistente vía `data-active` |
| **Persistent** (highlight) | Rest glow siempre visible |

---

## 7. Anti-patrones

- Opacidad amethyst > 15%
- Blur < 12px (se ve duro)
- Colores saturados / neón
- `text-shadow` glow
- Múltiples colores de glow en una vista
- Animación pulsante infinita

---

## 8. Showcase

```bash
cd apps/web && pnpm dev
# → http://localhost:3000/design/glow
```

---

*Glow System v1.0 — Creaap · Junio 2026*
