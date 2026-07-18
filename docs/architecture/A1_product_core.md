# A1 — Product Core

**Actualizado:** Entrega 01 (2026-07-15) · alineado Blueprint 3.0 (2026-07-18)  
**Constitución:** `docs/prompts/00.md`  
**Blueprint normativo:** [`SCELU_3_PRODUCT_BLUEPRINT.md`](./SCELU_3_PRODUCT_BLUEPRINT.md) **v3.1.0**  
**Informe:** [`ENTREGA_01.md`](./ENTREGA_01.md)

> Categoría canónica (3.0): **Creative Professional Operating System**.  
> Un solo Core Loop: Intent → Discover → Evidence → Trust → Connect → Collaborate → Publish → Reputation → Opportunity.

## Visión

Infraestructura profesional de la creatividad (LATAM → global) donde cualquier persona creativa pueda descubrir talento, mostrar obra, construir reputación, conectar, colaborar y acceder a oportunidades.

Scelu no aspira a ser solo una red social: aspira a ser el ecosistema profesional de la creatividad.

## Experiencia núcleo

**Perfil Vivo + Feed Curado por Intención**

- **Perfil Vivo:** identidad artística con obra, proceso, créditos y reputación verificable.
- **Feed Curado por Intención:** descubrimiento y consumo guiados por la carrera que el usuario quiere construir, no por vanity metrics.

## Propuesta de valor

- Descubrir talento por estilo, disciplina e **intención profesional**
- Portafolio vivo con evidencia de proceso
- Colaboraciones con crédito verificable
- Oportunidades laborales con ADN artístico

## Posicionamiento

| Scelu es | Scelu no es |
|----------|-------------|
| Plataforma profesional creativa | Copia de Instagram / TikTok |
| Afinidad → colaboración real | Portfolio estático (Behance-only) |
| Reputación por trabajo | CV frío (LinkedIn-only) |
| Match con craft | Swipe sin contexto (Tinder-only) |

Puede inspirarse en patrones de cada uno; nunca debe copiar su identidad.

## Segmentos y JTBD

| Segmento | JTBD principal |
|----------|----------------|
| Artista emergente | Ser descubierto por afines y lograr una colaboración |
| Creador en crecimiento | Mostrar obra/proceso y construir reputación real |
| Profesional / hiring | Contratar talento con evidencia, no solo likes |
| Manager / productor | Armar equipos confiables |
| Marca / curador | Encontrar talento excepcional local/regional |

## North Star

**`verified_collaborations_per_mau`** — colaboraciones aceptadas y cerradas con acreditación individual completada / MAU.

Fuente en código: `apps/mobile/src/config/product.ts` → `NORTH_STAR`.

La métrica de éxito **no** es tiempo de uso.

## Affinity vs ASI

| Concepto | Qué mide | Estado |
|----------|----------|--------|
| **Affinity** (`affinityScore`) | Compatibilidad viewer ↔ creator | Implementado (heurístico) |
| **ASI** (Artist Signature Index) | Solidez profesional del creador | Contrato solo; flag `discoverAsiBadge` off |

No exponer ASI en UI hasta que el modelo exista. Detalle: `ENTREGA_01.md` §11 y `packages/types/src/scelu.ts`.

## Principios (no negociables)

Ver `PRODUCT_PRINCIPLES` en `apps/mobile/src/config/product.ts`:

1. No romper la tab bar ni los flujos aprendidos
2. Obra creativa como protagonista visual
3. Backend antes que UI para cada módulo nuevo
4. Feature flags para superficies experimentales
5. Reputación por trabajo real, no vanity metrics

## Marca

- **Display:** Creaap (UI actual)
- **Interno / docs:** Scelu 2.0
- Migración de copy gradual; no cambio de layout por rebranding

## Referencia

Prompt 1 — Producto 2.0 / Entrega 01
