# A4 — Data & Domain Contract

## Entidades núcleo (existentes)

- `User`, `Profile`, `Post`, `Swipe`, `Match`, `Conversation`, `Message`
- `Collaboration`, `Collection`, `Notification`

## Entidades Scelu 2.0 / 3.0

> Autoridad de dominio: [`SCELU_3_PRODUCT_BLUEPRINT.md`](./SCELU_3_PRODUCT_BLUEPRINT.md) §5–§9.  
> Eventos canónicos: PascalCase en Blueprint; aliases legacy abajo.

### CreativeIntent / CreativeDNA — **implementado** (E05)

Huella creativa — `CreativeIntentProfile` en `packages/types/src/scelu.ts`.  
Persistencia: `Profile.creativeIntent` JSONB · API: `/creative-identity/*`.

Campos: disciplina, rol, experiencia, territorio, objetivos, formatos, disponibilidad, señales negativas, `schemaVersion`, seeds, `asiSeedScore?` (≠ ASI).

### CollaborationStory (StoryGraph)

- `Collaboration` → fases, hitos, participantes, evidencias
- Cierre requiere `Accreditation` por participante (grace: 14 días — `SCELU_API_CONFIG`)

### OpportunityTwin

- Brief estructurado → competencias esperadas → match score con portafolio

## Eventos de dominio

| Evento | Fuente |
|--------|--------|
| `intent.calibrated` | Onboarding / edición perfil |
| `swipe.recorded` | Discover |
| `collaboration.closed` | Colaboraciones |
| `accreditation.verified` | Trust layer |
| `opportunity.applied` | Oportunidades |

## Señales de recomendación

Pesos iniciales: `apps/mobile/src/config/creativeIntent.ts` → `INTENT_SIGNAL_WEIGHTS`

## Referencia

Prompts 5, 6, 16
