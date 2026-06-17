# Creaap — Sistema Tipográfico v1.0

Tipografía para plataforma creativa premium. **Outfit** como voz principal · **JetBrains Mono** para metadata y labels.

Referencia: producto de software refinado (Cursor, Linear) — no red social genérica.

---

## 1. Por qué Outfit

Outfit es una sans geométrica contemporánea: redondeada pero **controlada**, amigable sin ser infantil. Transmite:

| Cualidad | Cómo la expresa Outfit |
|----------|------------------------|
| **Creatividad** | Formas suaves, personalidad sutil en curvas |
| **Claridad** | Alta legibilidad en pantalla, x-height generoso |
| **Modernidad** | Proporciones actuales, tracking negativo en títulos |
| **Confianza** | Pesos medios y semibold — nunca ultra-bold |
| **Sofisticación** | Silenciosa; no compite con contenido artístico |
| **Orden** | Grid tipográfico predecible, pocos pesos |

**JetBrains Mono** complementa para metadata, hints y labels — sensación técnica/editorial sin parecer código crudo.

---

## 2. Familias y pesos

### Outfit (primaria)

| Token | Peso | Uso |
|-------|------|-----|
| `sansRegular` | 400 | Body, captions, bios |
| `sansMedium` | 500 | H3, H4, buttons, énfasis inline |
| `sansSemiBold` | 600 | Display, H1, H2 — títulos |
| `sansBold` | 700 | Reservado — casi nunca en UI v1 |

**Regla:** máximo **2 pesos** visibles en un mismo bloque (ej. SemiBold título + Regular body).

### JetBrains Mono (secundaria)

| Token | Peso | Uso |
|-------|------|-----|
| `mono` | 400 | Metadata, timestamps, stats |
| `monoMedium` | 500 | Label uppercase, hints swipe |

---

## 3. Escala tipográfica

Base mobile: **15px body**. Escala modular ~1.2 entre niveles.

| Rol | Token | Size | Weight | Line height | Letter-spacing | Familia |
|-----|-------|------|--------|-------------|----------------|---------|
| **Display** | `display` | 36 | SemiBold 600 | 42 (1.17) | **−1.2** | Outfit |
| **H1** | `h1` | 28 | SemiBold 600 | 34 (1.21) | **−0.8** | Outfit |
| **H2** | `h2` | 20 | SemiBold 600 | 26 (1.30) | **−0.4** | Outfit |
| **H3** | `h3` | 17 | Medium 500 | 24 (1.41) | **−0.2** | Outfit |
| **H4** | `h4` | 15 | Medium 500 | 22 (1.47) | **−0.1** | Outfit |
| **Body Large** | `bodyLarge` | 17 | Regular 400 | 26 (1.53) | 0 | Outfit |
| **Body** | `body` | 15 | Regular 400 | 22 (1.47) | 0 | Outfit |
| **Body Small** | `bodySmall` | 14 | Regular 400 | 20 (1.43) | 0 | Outfit |
| **Caption** | `caption` | 13 | Regular 400 | 18 (1.38) | 0 | Outfit |
| **Label** | `label` | 11 | Mono Medium 500 | 14 (1.27) | **+0.6** UPPERCASE | JetBrains Mono |
| **Button** | `button` | 15 | Medium 500 | 20 (1.33) | **−0.1** | Outfit |
| **Metadata** | `metadata` | 12 | Mono Regular 400 | 16 (1.33) | **+0.2** | JetBrains Mono |

### Token legacy

| Token | Equivale a | Notas |
|-------|------------|-------|
| `title` | H2 ampliado (22/28) | Títulos de sección entre H1 y H2 |
| `bodyMedium` | Body + Medium 500 | Énfasis en listas |
| `mono` | Metadata | Alias |

---

## 4. Tracking / letter-spacing

```
Títulos grandes  → negativo (Display −1.2 → H4 −0.1)
Body             → 0 (neutral, máxima legibilidad)
Caption          → 0
Label / Metadata → positivo (+0.2 a +0.6) — aire técnico
Button           → −0.1 — compacto pero legible
```

**Nunca** letter-spacing positivo en títulos Outfit — rompe la elegancia geométrica.

---

## 5. Modo claro y oscuro

El **mismo scale** en ambos modos. Solo cambian colores — nunca tamaños ni pesos.

### Modo claro (Ivory Editorial)

| Rol tipográfico | Color | Token | Contraste vs `#F7F4EE` |
|-----------------|-------|-------|------------------------|
| Títulos + body | `#1E1F25` | `primaryText` | AAA body |
| Body secundario | `#6C6F7A` | `secondaryText` | AA large / AA body ≥14px |
| Metadata, labels | `#6C6F7A` | `monoMetadata` | AA ≥12px mono |
| Links / brand | `#7B61FF` | `amethyst` | AA |
| Error | `#FF2A55` | `destructive` | AA |

### Modo oscuro (Ink)

| Rol | Color | Token |
|-----|-------|-------|
| Títulos + body | `#F6F2EC` | `primaryText` |
| Secundario | `#B3B7C3` | `secondaryText` |
| Metadata | `#B3B7C3` | `monoMetadata` |
| Brand | `#8B74FF` | `amethyst` |

**Regla:** secondaryText nunca en Display/H1 — solo en caption, metadata y body de apoyo.

---

## 6. Mobile vs desktop

### Mobile (default — React Native)

- Escala tal cual definida
- Ancho de lectura: pantalla − 32px padding (`layout.space.lg` × 2)
- Display/H1 solo en onboarding y auth — no en feed

### Desktop / Web (≥768px)

| Ajuste | Mobile | Desktop |
|--------|--------|---------|
| Display | 36 | **40** |
| H1 | 28 | **32** |
| H2 | 20 | **22** |
| Body max-width | 100% | **680px** centrado en prose blocks |
| Line height body | 22 | **24** (opcional +2px) |

**Regla desktop:** no escalar todo +2px — solo hero y títulos de página; body permanece 15px para densidad editorial.

---

## 7. Reglas de contraste (WCAG 2.1)

| Combinación | Mínimo | Objetivo Creaap |
|-------------|--------|-----------------|
| Body 15px primary on background | AA 4.5:1 | **AAA 7:1** ✓ |
| Caption 13px secondary on background | AA 4.5:1 | AA ✓ |
| Label 11px uppercase mono | AA large 3:1 | Usar secondaryText, no muted |
| Button text on quiet surface | AA 4.5:1 | primaryText ✓ |
| Button on gradient press | AA 4.5:1 | onAccent white ✓ |

**Prohibido:** texto muted (`opacity < 0.6`) en body principal · gris claro sobre Ivory · texto sobre media sin scrim.

---

## 8. Jerarquía por pantalla

### Discover (hero content)

```
[ media — sin texto superpuesto pesado ]

H2 SemiBold 20    → Nombre artista
Metadata 12 mono  → disciplina · ubicación
Caption 13        → bio truncada (2 líneas max)
Label 11          → hints ME GUSTA / INSPIRA
Button 15         → Conectar
```

**Un solo título fuerte por card** — el nombre en H2; todo lo demás baja de nivel.

### Perfil artista

```
H1 28 (opcional)  → solo en header expandido
H2 20             → displayName
Metadata 12       → @username · tier · stats
Body Large 17     → bio completa
H3 17             → "Portfolio" / "Obra"
H4 15             → título pieza individual
Caption 13        → descripción pieza
```

### Feed / Biblioteca

```
H4 15 Medium      → título post en grid
Caption 13        → autor, fecha
Metadata 12       → tags, tipo contenido
```

### Auth / Onboarding

```
Display 36        → "Creaap" / hero
Body Large 17     → subtítulo value prop
Body 15           → form labels via Input component
Button 15         → CTA
Caption 13        → errores, hints demo
```

### Chat

```
H3 17             → header @username
Body 15           → burbujas
Metadata 12       → timestamps agrupados
Caption 13        → empty state
```

### Modales / Sheets

```
H2 20 o H3 17     → título sheet
Body 15           → descripción
Button 15         → acciones footer
Ghost Caption     → cancelar
```

### Settings / utilidad

```
H1 28             → "Ajustes" (ScreenHeader)
Label 11          → sección "APARIENCIA"
Body 15           → filas
Caption 13        → meta secundaria
```

---

## 9. Composición y ritmo vertical

```
Display
  ↓ 24px (xl)
Body Large / subtitle
  ↓ 16px (lg)
Body
  ↓ 12px (md)
Caption / Metadata
  ↓ 8px (sm)
Label
```

- **Entre secciones:** 32px (`2xl`)
- **Entre card y card:** 16px
- **Dentro de card:** 8–12px entre niveles adyacentes

**Máximo 4 niveles** tipográficos visibles simultáneamente en un viewport.

---

## 10. Reglas de uso

### Hacer

- Outfit para toda UI legible
- SemiBold solo en títulos — nunca en párrafos largos
- Mono solo en metadata, stats, hints, labels
- Truncar bios con `numberOfLines` + caption "ver más"
- Alinear números/stats en tabular nums cuando disponible

### No hacer

- Bold 700 en UI corriente
- Más de 2 familias en una pantalla (Outfit + Mono basta)
- ALL CAPS en Outfit — reservado a Label mono
- Subrayado excepto links explícitos
- Títulos centrados excepto auth hero
- Reducir opacity de texto en lugar de usar secondaryText

---

## 11. Implementación

```tsx
import { typography, fonts } from '@/theme';

// Título de artista en card
<Text style={typography.h2}>Elena Reyes</Text>

// Metadata bajo nombre
<Text style={typography.metadata}>Fotografía · Barcelona</Text>

// Bio
<Text style={typography.bodyLarge}>...</Text>

// Hint swipe
<Text style={typography.label}>ME GUSTA</Text>
```

**Archivos:**
- `apps/mobile/src/theme/index.ts` — tokens `typography.*`, `fonts.*`
- `apps/mobile/app/_layout.tsx` — carga `@expo-google-fonts/outfit` + JetBrains Mono

---

## 12. Checklist QA

- [ ] Display solo en onboarding/auth
- [ ] Nombre artista siempre H2, nunca Display en feed
- [ ] Body 15px mínimo para texto interactivo
- [ ] Label mono no usado para párrafos
- [ ] Contraste AA+ en light y dark
- [ ] Máx 2 pesos Outfit por bloque visual

---

*Creaap Typography v1.0 — Junio 2026*
