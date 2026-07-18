# A9 — Market & Differentiation Contract (PLUS)

**Actualizado:** Entrega 13 (2026-07-15)  
**Informe:** [`ENTREGA_13.md`](./ENTREGA_13.md)  
**Contrato máquina:** [`../../plus/scelu-plus-v2.json`](../../plus/scelu-plus-v2.json)  
**Código:** `packages/types/src/scelu.ts` · `apps/mobile/src/config/plus.ts` · `apps/api/src/modules/plus/`

> Scelu no compite como otra red social. Compite como el sistema donde **intención creativa + contribución verificable** se convierten en colaboración y reputación justa.

---

## 1. Tesis de diferenciación

### Una frase
**Scelu convierte intención creativa y trabajo real en reputación verificable y colaboración profesional — no en popularidad.**

### Párrafo
Las plataformas actuales optimizan feeds, followers o gigs aislados. Los creadores pierden crédito, no pueden probar proceso ni encontrar colaboradores por *intención de carrera* (no por vibes). Scelu une Creative Intent DNA, StoryGraph de colaboración y Trust Layer para que el talento emergente sea visible por evidencia, no por alcance comprado. El moat es el grafo de acreditaciones + intención + escenas — datos que mejoran con cada collab cerrada.

### Pitch inversionista
Scelu es el Creative Professional OS para LATAM→global: DNA de intención, colaboraciones con crédito on-chain-of-trust (StoryGraph), y reputación anti-popularity (Fair Credit / ASI). Monetiza herramientas Pro y patrocinios éticos sin pay-to-win. Network effects: cada collab verificada aumenta matching y confianza del mercado. Diferenciación Gen Z/Alpha: carrera medible, no vanity metrics.

---

## 2. Tensiones del mercado (por qué existe el PLUS)

| Tensión | Hoy | Gap |
|---------|-----|-----|
| Talento invisible | Feeds por engagement | Señal de calidad ≠ likes |
| Crédito robado | Portfolios estáticos / DMs | Sin grafo de contribución |
| Match superficial | Swipe / follows | Sin intención de carrera |
| Reputación comprable | Followers / boosts | Sin anti-farm |
| Collabs que mueren | Chat suelto | Sin OS de cierre |
| Escena local invisible | Algoritmos globales | Sin radar territorial |
| Apply vacío | CV genérico | Sin evidencia de obra |
| Ads tóxicos | Interrupción | Sin curaduría ética |

---

## 3. Top 8 PLUS (evaluación rigurosa)

Los 12 PLUS viven en código; aquí el **Top 8** priorizado por mecanismo + moat. Detalle máquina en `scelu-plus-v2.json`.

### PLUS-01 — StoryGraph de Colaboración Verificable
- **Problema:** el crédito se pierde; no hay narrativa de quién hizo qué.
- **Mecanismo:** timeline de etapas (brief→producción→cierre) con créditos firmados por participantes.
- **Usuario:** prueba de contribución exportable.
- **Negocio:** retención collab + trust B2B.
- **Difícil de copiar:** requiere grafo social + disputas + hábitos de cierre (no solo UI timeline).
- **IP:** alto — método de acreditación multi-parte con estado de proyecto.
- **Riesgo:** fricción al cerrar; mitigar grace period.
- **Validación:** % collabs con StoryGraph completo; repetición de equipos.

### PLUS-02 — Creative Intent DNA
- **Problema:** discovery no entiende *qué busca* el creador ahora.
- **Mecanismo:** perfil de intención (goals, availability, escena) → seeds feed/discover/collab.
- **Usuario:** “me entiende” en 3 swipes.
- **Negocio:** activación + relevancia.
- **Copia:** LinkedIn tiene skills; Scelu amarra intención→matching en tiempo real.
- **IP:** medio — sistema de seeds derivados de intención profesional creativa.
- **Riesgo:** over-fit; permitir recalibración.
- **Validación:** tip `dna-seed` CTR; tiempo a primer collab request.

### PLUS-03 — Creative Trust Layer
- **Problema:** “trabajé con X” no es auditable.
- **Mecanismo:** acreditaciones + disputas al cerrar collab.
- **Usuario:** badge de crédito verificado.
- **Negocio:** moat de confianza; reduce fraude.
- **Copia:** necesita red de contrapartes (network effects).
- **IP:** alto — protocolo de disputa/acreditación.
- **Riesgo:** abuso de disputas; rate limits + evidencia.
- **Validación:** % collabs con acreditación; tasa disputa resuelta.

### PLUS-04 — Fair Credit Score
- **Problema:** reputación = popularidad.
- **Mecanismo:** score por trabajo real (collabs, crédito justo, cumplimiento) con caps anti-farm.
- **Usuario:** ranking creíble para hire.
- **Negocio:** diferenciación B2B + ASI input.
- **Copia:** Instagram no puede sin grafo de collabs.
- **IP:** **más alto** — fórmula + anti-gaming de crédito creativo.
- **Riesgo:** opacidad; siempre explicable.
- **Validación:** correlación score↔repetición de equipos; abuso report rate.

### PLUS-05 — Portafolio Vivo (Proceso + Resultado)
- **Problema:** solo se ve el resultado final.
- **Mecanismo:** dual mode proceso/resultado por pieza.
- **Usuario:** prueba de craft para clientes.
- **Negocio:** conversión perfil→invitación.
- **Copia:** Behance tiene process; Scelu lo liga a collabs/crédito.
- **IP:** bajo-medio.
- **Riesgo:** ruido; UI editorial.
- **Validación:** invite rate desde piezas con proceso.

### PLUS-06 — Opportunity Twin
- **Problema:** apply sin evidencia.
- **Mecanismo:** brief↔portfolio evidence matching.
- **Usuario:** apply más fuerte.
- **Negocio:** jobs/quality marketplace bridge.
- **Copia:** requiere DNA + portfolio structured.
- **IP:** medio.
- **Riesgo:** sesgo; transparencia de score.
- **Validación:** apply-with-evidence / apply total; hire rate.

### PLUS-07 — Collaboration OS
- **Problema:** collabs mueren en chat.
- **Mecanismo:** brief, roles, hitos, cierre (sobre StoryGraph).
- **Usuario:** proyecto terminable.
- **Negocio:** NSM (collabs accepted→closed).
- **Copia:** BandLab/GitHub parcial; Scelu es creativo+crédito.
- **IP:** medio (bundle con StoryGraph).
- **Riesgo:** complejidad; empezar mínimo viable.
- **Validación:** completion rate collab.

### PLUS-08 — Artist Signature Index (ASI)
- **Problema:** no hay índice de solidez profesional ≠ affinity.
- **Mecanismo:** score explicable (portfolio, collabs, credit, intent…).
- **Usuario:** “por qué aparezco aquí”.
- **Negocio:** premium analytics + trust hire.
- **Copia:** pesos públicos + datos propietarios del grafo.
- **IP:** medio-alto (conjunto ASI + Fair Credit).
- **Riesgo:** gamificación; **flag off** hasta modelo real.
- **Validación:** precisión percibida top talent (survey).

### También en catálogo (9–12)
Scene Radar LATAM, Team Chemistry, Sponsored Opportunities éticas, Revenue Path — ver JSON; post-MVP / flags.

---

## 4. Mapa competitivo

| Plataforma | Tomo | Mejora Scelu | Crea Scelu (único) | No copiar |
|------------|------|--------------|--------------------|-----------|
| TikTok | Descubrimiento fluido | Intención > adicción | DNA seeds + collab graph | Vanity loop infinito |
| Instagram | Portfolio visual | Evidencia de proceso | Crédito verificable | Pay-to-boost unfair |
| LinkedIn | Identidad pro | Creativo + obra | StoryGraph collab | Feed corporativo rígido |
| Vampr | Match creativo | Intención carrera | Trust + Fair Credit | Solo swipe vacío |
| SoundBetter | Gigs | Evidencia + DNA | Opportunity Twin | Marketplace aislado |
| BandLab | Collab musical | Multi-disciplina + crédito | StoryGraph general | Silo de audio |
| SoundCloud | Escena audio | Escena multi + radar | Scene Radar LATAM | Algoritmo opaco |
| Spotify for Artists | Analytics carrera | Pro ético (E12) | ASI ≠ popularity | Payola / charts vanity |

---

## 5. Modelo ganar-ganar

| Actor | Valor |
|-------|-------|
| Emergentes | Visibilidad por evidencia, no followers |
| Consolidados | Crédito justo + hiring trust |
| Estudios / managers | Matching por intención + chemistry |
| Marcas / curadores | Talent con reputación anti-fraude |
| Audiencia | Menos ruido, más obra contextual |
| Scelu | Retención NSM + Pro tools + ads éticos |

---

## 6. Priorización

| Fase | PLUS |
|------|------|
| **MVP bandera** | StoryGraph, Creative Intent DNA, Trust Layer |
| **MVP soporte** | Portafolio Proceso, Opportunity Twin, Collaboration OS (mínimo) |
| **Validación previa** | Fair Credit Score, ASI (flag off) |
| **Post-MVP** | Scene Radar, Team Chemistry, Sponsored, Revenue Path |

**3 bandera de marca:** StoryGraph · Creative Intent DNA · Trust Layer  
**Mayor IP:** Fair Credit Score (+ ASI)  
**Mayor red:** StoryGraph / Trust Layer  
**Mayor Gen Z/Alpha:** Creative Intent DNA (carrera como identidad dinámica)

---

## 7. Plan de validación (resumen)

| PLUS | Hipótesis | Experimento | Éxito | Descarte | Tiempo |
|------|-----------|-------------|-------|----------|--------|
| DNA | Seeds ↑ relevancia | A/B tip dna-seed | +15% save útil | Sin lift 2 sem | 2–3 sem |
| StoryGraph | Crédito ↑ cierre | Require stages en beta | +20% completion | Abandono >40% | 4 sem |
| Trust | Acreditación ↑ trust hire | Survey B2B | NPS trust +10 | Disputas >5% | 4–6 sem |
| Fair Credit | Score predice re-collab | Cohorte | AUC/proxy lift | Gaming detectado | 6–8 sem |

Detalle eventos/métricas en `scelu-plus-v2.json`.

---

## 8. Arquitectura

| Artefacto | Rol |
|-----------|-----|
| `plus/scelu-plus-v2.json` | Contrato canónico v2 |
| `GET /plus` · `GET /plus/:id` | Catálogo API (stub) |
| `apps/mobile/src/config/plus.ts` | UI metadata |
| Flags Scelu | Default off salvo DNA ya parcial |

Dominios: `creative-identity` (DNA), `collaborations`+future storygraph, `trust`, `recommendations` (ASI), `ads`/`monetization` (E12).

---

## Referencia

Prompt 13 · Constitución 00 · PLUS en CREAAP_2_PROMPTS · E12 monetization ética
