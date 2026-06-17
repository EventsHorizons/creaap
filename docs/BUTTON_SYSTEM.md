# Creaap — Sistema de Botones v1.0

Sistema de interacción para plataforma premium de artistas. Referencia: precisión visual de software premium, sobriedad editorial, expresividad solo al actuar.

**Principio rector:** sobrio en reposo, expresivo en interacción.

---

## 1. Fundamentos

| Atributo | Regla |
|----------|-------|
| Grid | 4pt — alturas 36 / 44 / 48 |
| Radius | `md` 8px (texto) · `sm` 6px (icon-only) · pill solo en follow chip |
| Bordes | `hairlineWidth` — nunca stroke grueso |
| Sombras | Prohibidas — jerarquía por contraste y hairline |
| Tipografía | Outfit Medium 15px (md) · 13px (sm) |
| Iconos | Lucide 1.5px — 16/18/20px según tamaño |
| Gradiente | **Invisible en reposo** — wave al press/confirm |
| Touch target | Mínimo 44×44 (md); sm 36 solo en densidad alta |

### Gradiente interactivo (wave)

```
Amethyst #7B61FF → Violet Bloom #9A7BFF → Coral #FF6B5B  (light)
Amethyst #8B74FF → Violet Bloom #9A7BFF → Coral #FF7160  (dark)
```

- **In:** 220ms — opacity 0→1, translateX −48→0
- **Out:** 320ms — reversa suave
- **Solo en:** primary press, collaborate, follow CTA, match confirmado

---

## 2. Jerarquía de variantes

```
┌─────────────────────────────────────────────────────────┐
│  PRIMARY      │  CTA principal — quiet → wave on press  │
│  SECONDARY    │  Outline hairline — sin gradiente       │
│  GHOST        │  Transparente — tint al press           │
│  ICON         │  36–44px — acciones compactas           │
│  CREATIVE     │  Like / Save / Collaborate / Follow     │
│  FAB          │  Crear — centro tab bar                 │
└─────────────────────────────────────────────────────────┘
```

---

## 3. Botón primario

**Uso:** CTAs principales — publicar, conectar, continuar, enviar formulario.

| Propiedad | sm | md (default) |
|-----------|-----|--------------|
| Altura | 36px | 44px |
| Padding H | 12px | 16px |
| Radius | 8px | 8px |
| Font | 13px Medium | 15px Medium |
| Ancho | full-width en forms/modals | full-width default |

### Estados — modo claro

| Estado | Fondo | Borde | Texto |
|--------|-------|-------|-------|
| Default | `#F0EBE4` Warm Mist | `#E4DDD4` | `#1E1F25` Graphite |
| Pressed | wave gradient | hairline | `#FFFFFF` |
| Loading | Warm Mist | hairline | spinner Graphite |
| Disabled | Warm Mist | hairline | opacity 0.45 |
| Focus | + ring 2px `#7B61FF` 40% | — | — |

### Estados — modo oscuro

| Estado | Fondo | Borde | Texto |
|--------|-------|-------|-------|
| Default | `#1F232D` Carbon | `#2A2F3A` | `#F6F2EC` |
| Pressed | wave gradient | hairline | `#FFFFFF` |
| Disabled | Carbon | hairline | opacity 0.45 |

**Implementación:** `Button variant="primary"` · `ActiveGradientButton`

---

## 4. Botón secundario

**Uso:** acciones alternativas — cancelar par, elegir galería, ver más, acciones en cards.

| Propiedad | Valor |
|-----------|-------|
| Altura | 44px (36px en toolbars) |
| Fondo | transparent |
| Borde | 1px hairline Soft Sand / Subtle Line |
| Texto | primaryText |

### Estados

| Estado | Comportamiento |
|--------|----------------|
| Default | transparent + hairline |
| Pressed | opacity 0.92 — **sin gradiente** |
| Disabled | opacity 0.45 |
| Focus | ring amethyst 40% |

**Implementación:** `Button variant="outline"` · alias legacy `secondary`

---

## 5. Botón terciario / ghost

**Uso:** navegación secundaria — "Ya tengo cuenta", links de acción, toolbar items.

| Propiedad | Valor |
|-----------|-------|
| Altura | 44px |
| Fondo | transparent |
| Borde | none |
| Texto | primaryText o secondaryText |

### Estados

| Estado | Comportamiento |
|--------|----------------|
| Pressed | tint `surface.pressed` 4% Graphite / 5% White |
| Disabled | opacity 0.45 |

**Implementación:** `Button variant="ghost"`

---

## 6. Botón con icono

**Uso:** back, settings, send, acciones en header.

### IconButton (ghost / outline)

| Tamaño | Dimensión | Icon | Radius |
|--------|-----------|------|--------|
| sm | 32px | 16px | 6px |
| md | 36px | 18px | 6px |
| lg | 40px | 20px | 6px |
| xl | 44px | 20px | 6px |

| Variante | Reposo | Pressed |
|----------|--------|---------|
| ghost | transparent | tint pressed |
| outline | transparent + hairline | tint pressed |

### Button + icono (texto)

```
[  icon 18px  ] 8px gap  Label
```

- Icono a la izquierda en CTAs de acción (publicar, subir)
- Icono a la derecha en navegación forward (opcional)
- Alineación: center vertical, center horizontal en contenedor

**Implementación:** `IconButton` · `BackButton` · `SendButton`

---

## 7. FAB — botón flotante de acción

**Uso:** crear contenido desde tab bar central.

| Propiedad | Valor |
|-----------|-------|
| Tamaño | 52×52px |
| Radius | 26px (círculo) |
| Icon | plus 22px |
| Posición | centrado tab bar, offset −10px vertical |

### Estados

| Estado | Light | Dark |
|--------|-------|------|
| Default | `#FFFFFF` + hairline | `#171A22` + hairline |
| Pressed | wave gradient + icon white | wave gradient + icon white |
| Focus | ring amethyst | ring amethyst |

**Regla:** único elemento elevado visualmente en navegación; sin sombra drop.

**Implementación:** `FabButton`

---

## 8. Botones de acción creativa

### Guardar (save)

| Propiedad | Valor |
|-----------|-------|
| Tamaño | 40×40 |
| Icon | bookmark → bookmark-check |
| Reposo | surfaceSecondary + hairline |
| Press | tint coral 8% |
| Active | icon coral + border coral |

**Uso:** cards de perfil, piezas en feed, long-press discover.

### Like

| Propiedad | Valor |
|-----------|-------|
| Tamaño | 40×40 |
| Icon | heart |
| Reposo | surfaceSecondary |
| Press | scale 0.94 + tint coral |
| Active | fill coral (icon) — sin fondo sólido |

**Uso:** overlay en cards; swipe right en discover (gesto primario).

### Colaborar

| Propiedad | Valor |
|-----------|-------|
| Tamaño | 40×40 icon · 44px full CTA |
| Icon | handshake |
| Reposo | surfaceSecondary |
| Press | **wave gradient** |
| CTA texto | `ActiveGradientButton` "Conectar" / "Proponer colaboración" |

**Uso:** perfil artista, match modal, chat contextual.

### Seguir (follow)

| Propiedad | Valor |
|-----------|-------|
| Formato | pill compacto o sm button |
| Altura | 36px |
| Padding | 12px 16px |
| Reposo | outline hairline |
| Press | wave gradient (confirm follow) |
| Following | ghost + "Siguiendo" secondaryText |

**Uso:** header de perfil, lista de descubrimiento.

### Acción rápida (quick)

| Propiedad | Valor |
|-----------|-------|
| Tamaño | 40×40 |
| Icon | sparkles / more-horizontal |
| Reposo | ghost icon en toolbar card |
| Press | tint amethyst 8% |

**Uso:** menú contextual en cards — compartir, reportar, guardar en colección.

**Implementación:** `CreativeActionButton action="save|like|collaborate|follow|quick"`

---

## 9. Matriz de estados (todos los tipos)

| Estado | Visual | Motion |
|--------|--------|--------|
| **Default** | Neutro, hairline, sin gradiente | — |
| **Hover** (web) | opacity 0.96 o tint 2% | 150ms |
| **Pressed** | wave / tint / scale 0.98 | 220ms in |
| **Focus** | ring 2px amethyst 40% offset 2px | instant |
| **Loading** | spinner centrado, disabled press | — |
| **Disabled** | opacity 0.45, no press feedback | — |
| **Active/Selected** | icon coral/amethyst, border accent | — |

---

## 10. Modo claro vs oscuro

| Token | Light | Dark |
|-------|-------|------|
| Button rest bg | `#F0EBE4` | `#1F232D` |
| Button rest border | `#E4DDD4` | `#2A2F3A` |
| Label | `#1E1F25` | `#F6F2EC` |
| Press tint | `rgba(30,31,37,0.04)` | `rgba(255,255,255,0.05)` |
| Coral action | `#FF6B5B` | `#FF7160` |
| Amethyst focus | `#7B61FF` | `#8B74FF` |
| On gradient text | `#FFFFFF` | `#FFFFFF` |

---

## 11. Guías de uso por contexto

### Botones en tarjetas (Discover, Feed, Perfil)

```
┌──────────────────────────┐
│      [ media full ]      │
│  ♡  🔖  ···   (overlay)  │  ← icon 40px, ghost/surface
├──────────────────────────┤
│  Nombre · disciplina     │
│  [ Conectar — primary ]  │  ← full-width, único CTA fuerte
└──────────────────────────┘
```

- Máximo **1 CTA primario** por card
- Acciones secundarias como icon-only a la derecha del media
- No apilar más de 2 botones full-width

### Botones en navegación

- Tab bar: solo iconos 18px — **no botones con texto**
- Header: `IconButton` ghost 36px — back, settings
- FAB central: crear — único con forma circular

### Botones en modales

```
[ Cancelar — ghost ]  [ Enviar — primary full ]
```

- Stack vertical en mobile estrecho; horizontal en tablet
- Primary abajo (zona pulgar) en sheets bottom
- Ghost "Cancelar" nunca compite visualmente con primary

### Botones en formularios

- Primary full-width al final del scroll
- Secondary para pasos intermedios ("Atrás", "Elegir galería")
- Disabled hasta validación — no shake ni error agresivo
- Loading en primary durante submit — no duplicar spinners

### Botones de acciones creativas

| Acción | Componente | Contexto |
|--------|------------|----------|
| Like | `CreativeActionButton like` | Discover swipe / overlay |
| Guardar | `CreativeActionButton save` | Perfil, feed, long-press |
| Colaborar | `ActiveGradientButton` | Perfil, match modal |
| Seguir | `Button sm outline` → wave on press | Perfil header |
| Quick menu | `CreativeActionButton quick` | Card overflow |

---

## 12. Composición y simetría

- Padding horizontal simétrico siempre
- Icon + label: gap 8px, icon leading
- Grupos de 2 botones: gap 8px, equal width con `flex: 1`
- Grupos icon row: gap 8px, alineados center-right sobre media
- Nunca mezclar radius 8 y pill en la misma fila de acciones

---

## 13. Anti-patrones

- Gradiente visible en reposo
- Sombras drop en botones
- Bordes 2px+ o radius pill en CTAs principales
- Más de 3 colores de acción en una misma vista
- Bounce / spring exagerado
- Labels ALL CAPS excepto hints mono de discover
- Botones rojos/verdes tipo Tinder

---

## 14. Implementación en código

```
src/theme/buttons.ts          → buttonSizes, iconButtonSizes, fabSize
src/components/ui/
  Button.tsx                  → primary | outline | ghost
  ActiveGradientButton.tsx    → CTA con wave dedicado
  IconButton.tsx              → ghost | outline
  BackButton.tsx              → navegación segura
  CreativeActionButton.tsx    → save | like | collaborate | follow | quick
  FabButton.tsx               → tab bar crear
  SendButton.tsx              → chat
  useWavePress.ts             → animación wave compartida
```

```tsx
import { Button } from '@/components/ui/Button';
import { ActiveGradientButton } from '@/components/ui/ActiveGradientButton';
import { CreativeActionButton } from '@/components/ui/CreativeActionButton';

// CTA principal
<ActiveGradientButton title="Conectar" onPress={onConnect} />

// Secundario en form
<Button title="Elegir galería" variant="outline" onPress={pick} />

// Acción en card
<CreativeActionButton action="save" active={saved} onPress={toggleSave} />
```

---

## 15. Checklist QA visual

- [ ] Reposo: cero gradiente visible en toda la app
- [ ] Press: wave fluido 220ms, no flash abrupto
- [ ] Disabled: 45% opacity, no haptic
- [ ] Focus web: ring amethyst visible con teclado
- [ ] Light/dark: mismo peso visual, no invertir jerarquía
- [ ] Touch: 44px mínimo en CTAs principales
- [ ] Cards: máximo 1 primary por superficie

---

*Creaap Button System v1.0 — Junio 2026*
