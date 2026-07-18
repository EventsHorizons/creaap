# Scelu Icon Language

**Sistema oficial de iconografía Scelu 2.0** — Entrega 04  
**Contrato código:** `apps/mobile/src/components/icons/iconMap.ts`  
**Componente:** `<Icon />` desde `@/components/icons`

---

## Filosofía

Los iconos reducen carga cognitiva; la obra del artista domina.  
Outline minimalista Iconoir · stroke **1.5** (óptica alineada a ~1.75 del brief) · sin decoración.

## ADN

Principios (no copias): claridad Apple HIG · precisión Linear/Cursor · geometría simple.

## Significados universales

| Acción | Glifo | Prohibido usar para |
|--------|-------|---------------------|
| Me gusta (obra) | `heart` | Persona / seguir / collab |
| Me interesa (persona) | swipe → / mismo heart solo en hint | Rail de obra |
| Guardar | `bookmark` | Like |
| Compartir | `share` | Mensaje interno |
| Comentar | `message-circle` | Chat 1:1 (contexto distinto) |
| Seguir | `user-plus` | Like |
| Colaborar | `handshake` | Mensaje casual |
| Verificado | `circle-check` | Toast de éxito |
| Éxito (toast) | `sparkles` | Badge verificado |
| Seguridad | `shield` | — |
| Reportar | `shield` (hasta glifo flag dedicado) | Bloquear |
| Bloquear | `x` contextual | Cerrar modal genérico |

## Tamaños

`iconSizes`: xs14 · sm16 · md18 · lg20 · tab18 · action18 · empty32

## Estados

Default · Pressed · Selected/Active (filled heart/bookmark) · Disabled · Loading (spinner en botón) · Success (`sparkles`) · Error (tono destructive).

Hover/Focus: web/admin futuros.

## Accesibilidad

Labels/hints en `ICON_MAP`. Touch target ≥ 44 en botones (`CreativeActionButton`, `IconButton`). Contraste AA. No color solo.

## Consumo

```tsx
import { Icon } from '@/components/icons';

<Icon action="like" />
<Icon action="verified" size={14} color="#fff" />
<Icon name="chevron-right" /> // solo si no hay action
```

**Prohibido:** `import … from 'iconoir-react-native'` fuera de `CursorIcon.tsx`.

## Migración

Imports de producto → `@/components/icons`.  
`@/components/ui/Icon` re-exporta por compat y está deprecated.
