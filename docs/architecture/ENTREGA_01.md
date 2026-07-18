# Entrega 01 — Auditoría Estratégica y Consolidación del Producto

**Fecha:** 2026-07-15  
**Constitución:** `docs/prompts/00.md` (autoridad máxima)  
**Prompt:** `docs/prompts/01.md`  
**Principio:** evolucionar, no reconstruir.

---

## 1. Resumen ejecutivo

Scelu 2.0 (marca UI: **Creaap**) ya es un monorepo funcional con Discover → afinidad → match → chat → colaboración. La Fase 0 (scaffold + flags + tipos Scelu) está cumplida. El gap principal hacia la visión 2.0 no es la falta de app, sino la profundidad del diferencial: **Perfil Vivo + Feed Curado por Intención**, ASI real, Collaboration OS y trust verificable.

**Veredicto:** base sólida para evolución incremental. No hay justificación para rebuild. Prioridad: cerrar brechas de cohesión (auth/WS, media, intent persistido) antes de activar superficies PLUS en UI.

---

## 2. Diagnóstico completo del producto actual

### Fortalezas

- Ciclo Discover → gesto → perfil → match → chat operativo.
- Tab bar estable (5 slots) y design system editorial (tokens, light/dark).
- NestJS modular + Prisma + señales de recomendación con `affinityScore` explicable.
- Feature flags Scelu y contratos en `@creaap/types` permiten evolución reversible.
- Trust básico (blocks, reports, verification requests) y admin/moderation.

### Debilidades

- Auth dual (JWT legacy + Supabase) con WS de chat alineado solo a JWT app.
- Media dual (API local/S3 vs buckets Supabase) sin autoridad única.
- Opportunities y Collaborations son inbox/listas finas vs Collaboration OS.
- Creative Intent DNA tipado pero no persistido ni usado en scoring.
- ASI anunciado en PLUS pero **no implementado** (hoy = affinity heuristics).

### Oportunidades

- Persistir Intent DNA y alimentar taste/scoring (máximo ROI / menor riesgo UI).
- Acreditación al cerrar colaboraciones → North Star medible.
- Portafolio proceso/resultado bajo flag (Perfil Vivo).
- Unificar auth/WS y media para reducir fricción de producto y ops.

### Riesgos

- Activar flags UI sin backend → UX vacía o engañosa.
- Llamar “ASI” al affinity actual → pérdida de confianza.
- Artefactos de export test en mobile → ruido de repo.
- Reconstruir navegación/tabs → contradice Constitución y `PRODUCT_PRINCIPLES`.

---

## 3. Auditoría de arquitectura

### Frontend (mobile)

| Área | Estado | Clasificación |
|------|--------|---------------|
| Tab bar / módulos | Estable, no tocar estructura | ✅ Mantener |
| Design system | Tokens + theme; aliases deprecated | 🟡 Mejorar (limpiar APIs) |
| Discover / Feed / Create / Library | Maduros | ✅ Mantener |
| Profile | Rico; falta proceso/Intent panel | 🟡 Mejorar |
| Connect / Chat | Funcional | ✅ Mantener / 🟠 WS auth |
| Collaborations / Opportunities | MVP fino | 🟡 Mejorar |
| Auth dual + hydrate | Complejo | 🟠 Refactorizar (incremental) |
| PLUS flags sin consumers UI | Prep correcta | 🔵 Posponer activación |
| `.expo-*-export*` | Ruido | 🔴 Eliminar (cuando se limpie repo) |

### Backend (API)

| Módulo | Clasificación |
|--------|---------------|
| profiles, discovery, swipes, matches, feed | ✅ Mantener |
| recommendations (taste/score/events) | 🟡 Mejorar (no renombrar a ASI) |
| collaborations, opportunities | 🟡 Mejorar |
| auth dual + chat gateway | 🟠 Refactorizar |
| trust, moderation, admin, retention, search | ✅ Mantener |
| ASI / Intent DNA / StoryGraph backends | 🔵 Posponer tras contratos |

### Base de datos

- Canónico: `apps/api/prisma/schema.prisma` (User, Profile, Post, Swipe, Match, CollaborationRequest, ReputationScore, RecommendationEvent, Chat, Trust…).
- Supabase: RLS, storage, realtime overlays en `supabase/migrations/`.
- Ausente en schema: Intent DNA, StoryGraph, accreditations, ASI embeddings, opportunity applications.

### Supabase

- Auth + `User.authId` link; RLS helpers; storage buckets; publicación realtime.
- Advisors security (consulta 2026-07-15): sin hallazgos vía MCP en ese momento.
- Riesgo: cliente y API no siempre usan el mismo canal (IO vs Realtime, media).

### UX

- Flujo principal alineado a Constitución (descubrir → obra → perfil → conectar → colaborar).
- Fricción: onboarding ≠ Intent DNA completo; oportunidades/colabs poco narrativos; settings con “próximamente”.

### UI

- Identidad Amethyst/Coral, Outfit + JetBrains Mono, zero elevation — coherente con docs de design.
- No cambiar identidad visual en esta entrega.

### Rendimiento

- Cache taste in-process (TTL); candidate pools pequeños; QueryClient conservador en mobile.
- Suficiente para MVP; candidato generation y cache compartido necesarios a escala.

### Escalabilidad

- Monolito Nest modular = correcto ahora.
- Extraer recommendation/media/chat solo con métricas de carga.
- In-memory Maps y scoring O(n) limitan horizontal scaling.

---

## 4. Brechas entre Scelu actual y Scelu 2.0

| Pilar 2.0 | Hoy | Brecha |
|-----------|-----|--------|
| Perfil Vivo | Portfolio + perfil rico | Modo proceso, créditos verificables |
| Feed por intención | Affinity tags + eventos | Intent schema en ranking |
| Colaboración real | Request/accept + chat | OS, timeline, cierre acreditado |
| ASI | Contrato + flag off | Modelo distinto de affinity |
| Trust Layer | Blocks/reports/requests | Acreditaciones + disputas |
| Opportunities | Lista PROJECT/CALL | Twin + apply con evidencia |
| Marca | Display Creaap | Migración copy gradual (no layout) |

---

## 5. Estrategia refinada

### Propuesta de valor

Conectar creativos por **estilo + intención profesional**, mostrar obra como prueba viva y convertir afinidad en **colaboraciones con crédito verificable**.

### Visión

Infraestructura profesional de la creatividad (LATAM → global): descubrir → mostrar → reputar → conectar → colaborar → oportunidades.

### Posicionamiento

**No es** Instagram/TikTok/Behance/LinkedIn/Tinder.  
**Sí es** el lugar donde la afinidad creativa se vuelve proyecto y reputación.

### Segmentos y JTBD

| Segmento | Job To Be Done |
|----------|----------------|
| Artista emergente | Que me descubran personas afines y se anime una collab |
| Creador en crecimiento | Mostrar proceso/obra y construir reputación real |
| Profesional / hiring | Contratar o sumar talento con evidencia, no solo likes |
| Manager / productor | Armar equipos confiables rápido |
| Curador / marca | Encontrar talento excepcional local/regional |

### Prioridades de producto (post-01)

1. Intent DNA persistido → scoring (backend first).  
2. Profundizar colaboración + acreditación (North Star).  
3. Perfil Vivo (proceso) bajo flag.  
4. Unificar auth/WS y media.  
5. ASI v1 solo cuando haya variables propias (no alias de affinity).

---

## 6. North Star Metric

**`verified_collaborations_per_mau`**

> Colaboraciones aceptadas y cerradas con acreditación individual completada / MAU.

Fuente de verdad en código: `apps/mobile/src/config/product.ts` → `NORTH_STAR`.

Métricas de apoyo (no reemplazan NSM):

- Collab request → accept rate  
- Match → first message rate  
- Profile visit → collab/save rate  
- Intent calibration completion  
- % perfiles con portfolio process items (cuando exista)

---

## 7. Funnel del producto

```
Adquisición → Registro → Onboarding/Intent
    → Discover (persona + obra)
    → Interés (like / save / dwell)
    → Visita perfil
    → Confianza (obra + señales)
    → Conectar (match / follow / DM)
    → Colaborar (request → accept → trabajo)
    → Publicar resultado + acreditar
    → Reputación → nuevas oportunidades
```

Optimizar cada etapa hacia la siguiente del ciclo Constitucional, no hacia dwell vanity.

---

## 8. Loops principales

1. **Discover loop:** swipe/señal → taste update → mejores cards → más señales.  
2. **Trust loop:** obra → visita → match → chat → collab → crédito → mejor ranking reputacional.  
3. **Intent loop:** calibración → feed/discover más relevantes → menos ruido → más colaboración.  
4. **Opportunity loop (futuro):** brief → twin match → apply con evidencia → hire → StoryGraph.

---

## 9. Diferencial competitivo

### Oficial

**Perfil Vivo + Feed Curado por Intención**

| Pregunta | Respuesta |
|----------|-----------|
| ¿Cómo funciona? | El perfil muestra obra + proceso + créditos; el feed/discover se ordenan por intención de carrera y señales de afinidad, no solo popularidad. |
| ¿Por qué es diferente? | Instagram/TikTok maximizan atención; Behance es portfolio estático; LinkedIn es CV; Tinder es match sin craft. Scelu une craft + intención + collab verificable. |
| ¿Qué problema resuelve? | Creativos no encuentran colaboraciones serias; hiring no confía solo en likes. |
| ¿Cómo genera valor? | Reduce fricción Discover→Collab y construye reputación por trabajo real. |
| ¿Cómo fortalece colaboración? | Intent + evidencia + (futuro) acreditación hacen que el match sea actionable. |

### Principios extraídos (sin copiar)

| Referencia | Principio útil |
|------------|----------------|
| Instagram | Claridad de perfil y tab bar |
| TikTok | Consumo gestual / vertical |
| Spotify | Curación y “por qué te lo mostramos” |
| Behance / Dribbble | Obra como héroe visual |
| LinkedIn | Señal profesional / oportunidades |
| Tinder | Decisión rápida persona |
| Vampr / BandLab | Collab creativa como núcleo |
| SoundCloud / SoundBetter | Escena + trabajo profesional |

Moat (A9): acreditaciones verificables + Intent DNA + grafo colaborativo — aún en construcción.

---

## 10. Modelo de negocio

**Estado actual:** sin monetización activa en producto; flags `premiumAnalytics`, `feedNativeSponsored`, `revenuePathPanel` apagados.

### Líneas propuestas (éticas, post-core)

| Línea | Encaje constitucional | Fase |
|-------|----------------------|------|
| Premium creador | Analítica, insights de perfil, boosts transparentes no pay-to-win ASI | Beta+ |
| Promoción de talento | Destacados editoriales curados | Beta pública |
| Oportunidades / jobs | Comisión o listing freemium; Twin matching | Prompt 15 |
| Analítica avanzada | Premium B2C/B2B light | Post-MVP |
| Publicidad nativa | Etiquetada, ratio bajo (`sponsoredFeedRatio`), no invasiva | Post-beta |
| Contenido patrocinado | Misma regla: curaduría + etiqueta | Post-beta |

**Anti-patrones:** comprar posición ASI, dark patterns de tiempo de pantalla, ads que rompan editorial.

---

## 11. Artist Signature Index (ASI)

### Estado honesto

Hoy el sistema expone **`affinityScore`** (0–99): overlap de tags + comportamiento + reputación + jitter de exploración.  
**Eso no es ASI.** El flag `discoverAsiBadge` permanece **off** hasta que exista el modelo abajo.

### Definición consolidada (contrato de producto)

ASI mide la **solidez profesional del creador** de forma explicable; affinity mide **compatibilidad viewer↔creator**.

| Variable | Peso guía v1 | Notas |
|----------|--------------|-------|
| Calidad / completitud de obra (portfolio) | 0.22 | Diversidad + evidencia de proceso |
| Colaboraciones verificadas cerradas | 0.25 | Alineado a North Star |
| Fair credit / acreditaciones | 0.15 | Sin vanity likes |
| Consistencia de Intent DNA | 0.10 | Perfil calibrado y estable |
| Engagement cualificado (save, collab, hire) | 0.12 | No dwell puro |
| Reputación comunitaria filtrada | 0.08 | Caps; anti-farm |
| Freshness / actividad reciente | 0.05 | Sin castigar ritmos project-based |
| Exploración / diversity boost | 0.03 | Anti monocultivo |

### Uso previsto

| Superficie | Uso |
|------------|-----|
| Discover | Badge/explicación opcional (flag); nunca único orden |
| Colaboración | Señal de confianza secundaria |
| Oportunidades | Ranking twin + filtro mínimo de calidad |
| Algoritmo | Capas: candidate gen → affinity → ASI gate/boost leve |

### Anti-fraude / anti pay-to-win / sesgo

- No vender puntos ASI; premium no puede comprar score.  
- Rate limits + detección de collab rings / self-deal.  
- Caps de engagement vanity; ponderar saves/collabs > likes.  
- Revisar sesgo por disciplina, ciudad, idioma (LATAM).  
- Explicabilidad: top reasons visibles al usuario.  
- Auditoría humana en disputas (Trust Layer).

Implementación de código: 🔵 Posponer (tipos/contrato listos en `@creaap/types`).

---

## 12. Roadmap estratégico

### MVP (evolución actual)

- Loop Discover–Match–Chat–Collab request estable.  
- Intent DNA API + scoring parcial.  
- Flags off para PLUS experimentales.

### Beta privada

- Acreditación al cierre; medición NSM.  
- Portfolio proceso bajo flag.  
- Auth/WS unificados.  
- ASI v1 interno (sin badge público hasta validar).

### Beta pública

- Opportunity Twin básico.  
- StoryGraph liviano.  
- Scene Radar piloto 1–2 ciudades.  
- Premium analytics opt-in.

### Producción

- Monetización nativa ética.  
- Escala candidate gen / cache.  
- Trust disputes + Fair Credit maduro.

Secuencia de prompts canónica: `01 → 02 → …` (ver A10).

---

## 13. Auditoría técnica

| Ítem | Hallazgo |
|------|----------|
| Estructura | `apps/{api,mobile,web,admin}` + `packages/{types,supabase}` |
| Dominios API | auth, profiles, discovery, feed, collaborations, … (ver §3) |
| Scripts | turbo `dev/build/lint/test`; rich `db:*` Supabase |
| Dependencias | pnpm 9, Node ≥20, Expo 52, Nest 10, Next 15 |
| Build / types | `pnpm --filter @creaap/api exec tsc --noEmit` OK (2026-07-15) |
| Types package | `tsc --noEmit` OK |
| Tests | Suite API existente; no corrida full e2e en esta entrega (sin cambios de runtime) |
| Config Scelu | `scelu.config.ts` + mobile `config/` + `.env.example` flags |

---

## 14. Cambios implementados (esta entrega)

1. Documento de entrega `docs/architecture/ENTREGA_01.md` (este archivo).  
2. Actualización de `A1_product_core.md` y `A10_delivery_plan.md`.  
3. Claridad contrato ASI vs affinity en tipos y scoring/config (sin activar UI ni cambiar algoritmos de ranking).

**No** se reconstruyó la app, ni se cambió identidad visual, ni se eliminaron features estables.

---

## 15. Evidencias técnicas

### Archivos creados

- `docs/architecture/ENTREGA_01.md`

### Archivos modificados

- `docs/architecture/A1_product_core.md`
- `docs/architecture/A10_delivery_plan.md`
- `packages/types/src/scelu.ts` (contrato ASI)
- `apps/api/src/modules/recommendations/scoring.service.ts` (comentario claridad)
- `apps/api/src/modules/recommendations/recommendation.types.ts` (comentario affinity ≠ ASI)
- `apps/api/src/config/scelu.config.ts` (guardrail flag ASI)

### Comandos ejecutados

```text
pnpm --filter @creaap/api exec tsc --noEmit
pnpm --filter @creaap/types exec tsc --noEmit
# MCP Supabase get_advisors type=security
```

### Validaciones

- Typecheck API + types: exit 0.  
- Sin cambios de navegación ni tokens visuales.  
- Flags ASI siguen en `false` por defecto.

---

## 16. Riesgos detectados

| Riesgo | Severidad | Mitigación |
|--------|-----------|------------|
| Confundir affinity con ASI | Alta | Contrato + flag off + comentarios (hecho) |
| Auth WS vs Supabase | Alta | Prioridad Entrega 06/11; no silent fail en chat |
| Media dual | Media | Elegir autoridad en roadmap técnico |
| Flags UI sin backend | Alta | Regla: backend → flag → UI |
| Export-test folders | Baja | Limpieza repo |
| MCP DB timeout en auditoría | Baja | Reintentar en ops; Prisma local como fuente schema |

---

## 17. Recomendaciones

1. Entrega **02**: auditar UX/UI sin rediseñar marca; mapear fricciones del funnel.  
2. No activar `SCELU_DISCOVER_ASI_BADGE` hasta ASI v1 medible.  
3. Siguiente valor backend: `POST/PATCH profiles/intent` + score boost.  
4. Medir proxy NSM: collabs accept + closing rate (hasta existir acreditación).  
5. Clasificar eliminación de `prepare-login` demo solo tras gate de entorno.

---

## 18. Handoff completo → Entrega 02 (UX/UI)

### Contexto para Prompt 02

- Constitución + este informe son ley.  
- Navegación 5 tabs: **mantener**.  
- Identidad visual: **mantener**; mejorar consistencia de tokens deprecated.  
- Diferencial a expresar en UX: Perfil Vivo + Intent — sin inventar pantallas aisladas.  
- North Star: colaboraciones verificadas, no tiempo de sesión.

### Pedidos explícitos a Entrega 02

1. Experience map (A2) actualizado con fricciones reales del código.  
2. Matriz Mantener/Mejorar por pantalla (Discover, Feed, Profile, Connect, Create, Collab, Opportunities).  
3. Propuesta de IA de Perfil Vivo y señales de intención **sin** romper layout.  
4. Criterios de carga cognitiva y vacíos (empty states) alineados a colaboración.  
5. Lista de no-hacer: no nueva tab Oportunidades; no rediseño Amethyst; no ASI badge visible.

### Archivos de lectura obligatoria

- `docs/prompts/00.md`, `01.md`, `02.md`  
- `docs/architecture/ENTREGA_01.md` (este)  
- `docs/architecture/A1_product_core.md`, `A2_experience_map.md`, `A9_differentiation.md`  
- `apps/mobile/src/config/product.ts`, `plus.ts`, `modules.ts`  
- `docs/DESIGN_SYSTEM.md`

### DoD sugerido Entrega 02

Wireflows + classification + backlog UX priorizado + cero cambios destructivos de marca/navegación.

---

## Informe de entrega (Constitución §)

1. **Diagnóstico inicial:** producto MVP funcional; Scelu 2.0 en config/types.  
2. **Objetivos:** auditar, consolidar estrategia, no reconstruir.  
3. **Cambios realizados:** docs + contrato ASI + comentarios de claridad.  
4. **Preservado:** tabs, design, loops Discover–Collab, ranking affinity.  
5. **Riesgos:** ver §16.  
6. **Validaciones:** typecheck API/types; flags ASI off.  
7. **Evidencia:** §15.  
8. **Pendientes:** Intent API, collab deepen, auth unify, ASI v1.  
9. **Próximos pasos:** Entrega 02 UX/UI.
