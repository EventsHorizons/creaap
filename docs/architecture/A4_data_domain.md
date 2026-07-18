# A4 — Data & Domain Contract

## Entidades núcleo (existentes)

- `User`, `Profile`, `Post`, `Swipe`, `Match`, `Conversation`, `Message`
- `Collaboration`, `Collection`, `Notification`

## Entidades Scelu 2.0 (por implementar)

### CreativeIntent

Huella creativa — ver `CreativeIntentProfile` en `packages/types/src/scelu.ts`.

Campos: disciplina, rol, experiencia, territorio, objetivos, formatos, disponibilidad, señales negativas, `schemaVersion`.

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
