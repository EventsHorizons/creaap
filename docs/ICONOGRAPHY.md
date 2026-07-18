# Creaap — Sistema de Iconografía v1.0

> **Actualización Entrega 04:** la fuente de verdad es  
> [`docs/architecture/SCELU_ICON_LANGUAGE.md`](./architecture/SCELU_ICON_LANGUAGE.md)  
> y el código `apps/mobile/src/components/icons/` (`<Icon />` + `iconMap.ts`).  
> Librería: **Iconoir** (no Lucide). Este documento queda histórico de principios.

Guía de iconografía para plataforma creativa premium. Referencia: precisión visual de [cursor.com](https://cursor.com) — fino, ordenado, silencioso.

**Implementación:** Iconoir · `@/components/icons` · tokens en `src/theme/`

---

## 1. Por qué encaja con artistas y creativos

Creaap no es una red social ruidosa ni una app de productividad genérica. Es un **espacio de descubrimiento editorial** donde el contenido artístico domina y la UI enmarca.

Este sistema de iconos encaja porque:

1. **No compite con el arte** — trazo fino y formas simples desaparecen en reposo; la obra sigue siendo protagonista.
2. **Comunica precisión, no diversión** — sin rellenos infantiles, sin emojis, sin iconos “cute”. Transmite seriedad profesional y respeto al talento.
3. **Escala sin perder legibilidad** — un creativo usa la app en móvil, en movimiento, con una mano; los iconos deben leerse a 16px.
4. **Refuerza la identidad Amethyst/Coral** — el color solo aparece en estados activos; los iconos en reposo son neutros (Graphite / Mist White), alineados con “sobrio en reposo, expresivo en interacción”.
5. **Es atemporal** — geometría clara y stroke uniforme envejecen bien; no sigue modas de iconografía 3D, glass o neón.

En conjunto: la iconografía se siente como **herramienta de estudio premium**, no como gamificación.

---

## 2. Estilo general

| Atributo | Regla |
|----------|-------|
| Familia | Lucide (outline stroke) |
| Filosofía | Outline puro — **sin relleno** salvo estados confirmados puntuales |
| Geometría | Simétrica, centrada, proporciones equilibradas |
| Detalle | Mínimo — si un trazo no aporta significado, se elimina |
| Personalidad | Silenciosa, técnica, editorial |
| Prohibido | Iconos filled decorativos, gradientes en iconos, sombras, trazo variable, iconos emoji-style |

### Referencia visual

```
Cursor / Linear / Figma UI kits finos
NO: Material filled · iOS SF Symbols bold · iconos redondeados “friendly”
SÍ: Lucide 1.5px · geometría cuadrada/circular limpia · terminaciones suaves
```

---

## 3. Especificaciones técnicas

### Grosor de línea (stroke)

| Contexto | Stroke | Notas |
|----------|--------|-------|
| **Default** | **1.5px** | Todo el sistema — `ICON_STROKE` / `icon.stroke` |
| Nunca | 1px | Demasiado frágil en OLED/claro |
| Nunca | 2px+ | Rompe la elegancia; parece “bold UI” |

El grosor es **constante** en todo el icono. No se afina en detalles internos.

### Proporciones

- **Optical square:** el glifo ocupa ~20/24 del viewBox (83%) — margen de respiro uniforme
- **Stroke alignment:** centrado
- **Cap height:** iconos con texto alineados comparten baseline visual a 18px en tab bar

### Radio de esquina (corner radius)

Lucide usa terminaciones **round** en trazos (`strokeLinecap: round`, `strokeLinejoin: round`).

| Elemento | Radius efectivo |
|----------|-----------------|
| Esquinas de paths | 2px equivalente (join round) |
| Contenedores de icono | `layout.radius.sm` (6px) — solo en IconButton, no en el glifo |
| Círculos | Perfect circle — avatar, play, badge dot |

**Regla:** nunca mezclar iconos con esquinas sharp (0px) y round en la misma vista.

### Terminaciones

- **Linecap:** round
- **Linejoin:** round
- **Puntos finales:** nunca cuadrados ni extendidos

### Grid de construcción

```
┌──────────────────────────────┐
│  2px margin (optical)        │
│  ┌────────────────────────┐  │
│  │                        │  │
│  │    20 × 20 live area   │  │
│  │    (en canvas 24×24)   │  │
│  │                        │  │
│  └────────────────────────┘  │
│                              │
└──────────────────────────────┘
Base unit: 4px
Alineación: pixel grid en export; en RN Lucide escala vectorial
```

- Iconos construidos sobre **grid 24×24** (estándar Lucide)
- Elementos horizontales/verticales alineados a pares cuando sea posible
- Simetría bilateral en iconos de navegación y acciones

### Tamaños

| Token | px | Uso |
|-------|-----|-----|
| `icon.sm` | 16 | Chips, badges inline, hints swipe |
| `icon.md` | 18 | **Tab bar**, headers, IconButton default |
| `icon.lg` | 20 | FAB interior, CTAs con label |
| — | 14 | Metadata, tags (excepción mínima) |
| — | 22 | FAB plus central |

**Touch target mínimo:** 44×44px contenedor — el icono puede ser 18px centrado.

**Tamaño mínimo absoluto del glifo:** 14px — solo en labels mono; preferir 16px+.

---

## 4. Color y modos

### Modo claro (Ivory Editorial)

| Estado | Color | Token |
|--------|-------|-------|
| Default | `#1E1F25` | `primaryText` |
| Secondary | `#6C6F7A` | `secondaryText` / `monoMetadata` |
| Active (nav) | `#1E1F25` opacity 1 | — |
| Inactive (nav) | `#1E1F25` opacity **0.42** | — |
| Brand / focus | `#7B61FF` | `amethyst` |
| Action / save / like | `#FF6B5B` | `coral` |
| Destructive | `#FF2A55` | `destructive` |
| On gradient | `#FFFFFF` | `onAccent` |

### Modo oscuro (Ink)

| Estado | Color | Token |
|--------|-------|-------|
| Default | `#F6F2EC` | `primaryText` |
| Secondary | `#B3B7C3` | `secondaryText` |
| Brand | `#8B74FF` | `amethyst` |
| Action | `#FF7160` | `coral` |

### Reglas de color

- **Reposo:** un solo tono neutro por contexto — no mezclar colores en la misma fila de iconos
- **Activo:** coral (acción humana) · amethyst (identidad/afinidad) · nunca amber en iconos principales
- **Sin gradiente** en iconos — el gradiente es exclusivo de botones en press

---

## 5. Estados activo e inactivo

### Navegación (tab bar)

```
Inactivo:  icon 18px · primaryText · opacity 0.42
Activo:    icon 18px · primaryText · opacity 1.0
           (sin cambio de color — solo opacity)
```

### Acciones creativas (save, like)

```
Default:   outline · primaryText
Pressed:   tint contenedor coral 8% — icono sin cambio
Active:    icon coral · opcional bookmark-check / heart fill sutil
```

### Acciones de identidad (collaborate, follow)

```
Default:   outline · primaryText
Pressed:   wave en botón contenedor — icon onAccent white
Active:    amethyst en chip “Siguiendo” / confirmación
```

### Disabled

```
opacity: 0.45 · sin feedback háptico
```

### Focus (web / teclado)

```
Ring 2px amethyst 40% en contenedor IconButton — no en el glifo
```

---

## 6. Catálogo de iconos

Mapeo Lucide → Creaap. Todos con **stroke 1.5px**.

### Navegación

| Función | Icono Lucide | Nombre `CursorIcon` | Notas |
|---------|--------------|---------------------|-------|
| Descubrir | `Compass` | `compass` | Tab principal — exploración, no “home” genérico |
| Feed | `Layers` | `layers` | Grid editorial de piezas |
| Conectar / Mensajes | `MessageCircle` | `message-circle` | Conversaciones, no burbuja rellena |
| Biblioteca | `Archive` | `archive` | Colecciones guardadas — archivo, no carpeta |
| Crear | `Plus` | `plus` | FAB — trazo simple, sin círculo decorativo extra |
| Atrás | `ArrowLeft` | `arrow-left` | Navegación stack |
| Cerrar | `X` | `x` | Modales, sheets |

### Perfil e identidad

| Función | Icono Lucide | Nombre | Notas |
|---------|--------------|--------|-------|
| Perfil | `User` | `user` | Header, menú |
| Verificado | `BadgeCheck` | `badge-check` | Reputación verificada |
| Ubicación | `MapPin` | `map-pin` | Metadata perfil |
| Seguir | `UserPlus` | `user-plus` | Conexión |

### Descubrimiento y búsqueda

| Función | Icono Lucide | Nombre | Notas |
|---------|--------------|--------|-------|
| Inspira / Afinidad | `Sparkles` | `sparkles` | Swipe izquierda, descubrimiento de estilo |
| Me gusta | `Heart` | `heart` | Swipe derecha — outline; coral cuando activo |
| Búsqueda | `Search` | `search` | Barra superior |
| Filtros | `SlidersHorizontal` | `sliders-horizontal` | Chips y panel filtros |
| Personas | `Users` | `users` | Connect, comunidad |

### Guardar y colecciones

| Función | Icono Lucide | Nombre | Notas |
|---------|--------------|--------|-------|
| Guardar | `Bookmark` | `bookmark` | Outline default |
| Guardado | `BookmarkCheck` | `bookmark-check` | Estado confirmado — coral |
| Colección | `FolderOpen` | `folder-open` | Biblioteca secundaria |

### Colaboración y publicar

| Función | Icono Lucide | Nombre | Notas |
|---------|--------------|--------|-------|
| Colaborar | `Handshake` | `handshake` | Propuesta creativa |
| Publicar | `Plus` / `PenLine` | `plus` / `pen-line` | Crear contenido |
| Enviar | `Send` | `send` | Chat |
| Proyecto | `Briefcase` | `briefcase` | Tipo post |
| Oportunidad | `Megaphone` | `megaphone` | Convocatorias |

### Mensajes y notificaciones

| Función | Icono Lucide | Nombre | Notas |
|---------|--------------|--------|-------|
| Chat | `MessageCircle` | `message-circle` | Tab Conectar |
| Notificaciones | `Bell` | `bell` | Badge dot opcional — coral, 6px |
| Sin leer | `BellDot` | `bell-dot` | Variante con punto amethyst |

### Reputación y confianza

| Función | Icono Lucide | Nombre | Notas |
|---------|--------------|--------|-------|
| Reputación | `Award` | `award` | Badges logro — borde amber, icon amber |
| Verificado | `BadgeCheck` | `badge-check` | Perfil verificado |
| Logro | `Star` | `star` | Solo microgamificación — amber secundario |

### Ajustes y sistema

| Función | Icono Lucide | Nombre | Notas |
|---------|--------------|--------|-------|
| Ajustes | `Settings` | `settings` | Engranaje Lucide estándar — 18px max |
| Reportar | `Flag` | `flag` | Moderación — tone destructive |
| Ayuda | `CircleHelp` | `circle-help` | Secundario |
| Tema | `Sun` / `Moon` | `sun` / `moon` | Selector apariencia |

### Categorías creativas (disciplinas)

Iconos **secundarios** — 16px, tone `secondary`, en chips y filtros.

| Disciplina | Icono Lucide | Nombre |
|------------|--------------|--------|
| Fotografía | `Camera` | `camera` |
| Música | `Music` | `music` |
| Diseño | `PenTool` | `pen-tool` |
| Animación | `Clapperboard` | `clapperboard` |
| Ilustración | `Palette` | `palette` |
| Video | `Video` | `video` |
| Escritura | `FileText` | `file-text` |
| Cine | `Film` | `film` |
| Performance | `Mic` | `mic` |
| Arte digital | `Monitor` | `monitor` |

**Regla categorías:** un icono por disciplina; nunca ilustraciones custom por categoría en v1 — consistencia > decoración.

### Media y contenido

| Función | Icono Lucide | Nombre |
|---------|--------------|--------|
| Imagen | `Image` | `image` |
| Video | `Video` | `video` |
| Reproducir | `Play` | `play` |
| Texto | `FileText` | `file-text` |
| Chevron navegación | `ChevronDown` / `ChevronRight` | `chevron-down` / `chevron-right` |
| Confirmado | `CircleCheck` | `circle-check` |

---

## 7. Uso por contexto

### Tab bar

```
Descubrir   Feed   [+]   Conectar   Biblioteca
 compass   layers  plus  msg-circle  archive
 18px      18px   22px    18px       18px
 opacity   opacity      opacity    opacity
 0.42/1    0.42/1       0.42/1     0.42/1
```

- Sin labels de color — solo opacity
- Create: FAB circular 52px, plus 22px

### Headers

- Back / Settings: `IconButton` 36px · icon 18px · ghost
- Máximo 2 iconos a la derecha

### Cards (Discover, Feed)

- Overlay acciones: row horizontal, gap 8px, iconos 18px en contenedor 40px
- Like / Save / Quick: `CreativeActionButton`

### Modales

- Close `x` top-right · 18px
- Acciones en footer: botones con icono leading 18px + label

### Formularios

- Tipo de post: icon 18px + label en `PressableSurface`
- Send: `SendButton` 36px container, send 18px

### Empty states

- Icon 32px centrado en círculo 64px · `surfaceSecondary` + hairline
- tone `secondary`

---

## 8. Anti-patrones

| Evitar | Por qué |
|--------|---------|
| Ionicons / Material mixed | Rompe consistencia stroke |
| Fill sólido en reposo | Parece app consumer / infantil |
| Iconos multicolor | Compite con contenido artístico |
| Stroke 2px | Demasiado pesado para UI Cursor-like |
| Iconos sin label en acciones destructivas | Accesibilidad |
| Emoji como iconografía | No profesional |
| Badges numéricos grandes | Usar dot 6px coral máximo |

---

## 9. Implementación

```tsx
import { CursorIcon, TabIcons, ICON_STROKE } from '@/components/ui/CursorIcon';
import { icon } from '@/theme';

// Tab bar
<CursorIcon name={TabIcons.discover} size={icon.md} strokeWidth={ICON_STROKE} />

// Acción con color semántico
<CursorIcon name="heart" size={18} color={theme.coral} />

// Secundario
<CursorIcon name="search" size={icon.sm} tone="secondary" />
```

**Archivos:**
- `apps/mobile/src/components/ui/CursorIcon.tsx` — mapa y componente
- `apps/mobile/src/components/ui/Icon.tsx` — aliases legacy (`AppIcon`)
- `apps/mobile/src/theme/index.ts` — `icon.sm | md | lg | stroke`

---

## 10. Roadmap iconográfico

- [x] Núcleo navegación + acciones creativas base
- [ ] Añadir: `search`, `bell`, `sliders-horizontal`, `flag`, `award`, `user`, categorías
- [ ] Badge dot notificaciones (6px coral)
- [ ] Export SVG custom solo si Lucide no cubre necesidad real

---

*Creaap Iconography v1.0 — Junio 2026*
