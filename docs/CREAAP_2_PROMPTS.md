# Scelu 2.0 — Prompts Especializados

Este documento reúne **17 prompts especializados** para construir Scelu 2.0 de forma incremental, verificable y coherente.

**Regla de oro de construcción:** en cada entrega que implique código, ejecutar siempre en este orden:
1. **Arquitectura** (decisiones + contratos A#)
2. **Backend** (NestJS, dominio, API, tests)
3. **Frontend** (Expo, pantallas, hooks, integración)
4. **Validación** (lint, test, build, e2e, evidencia)

No implementar pantallas sin contrato API publicado y probado.

Regla de naming de marca:
- usar siempre **Scelu** como nombre oficial del producto,
- evitar referencias al nombre anterior,
- mantener consistencia en prompts, copys, UX writing y documentación técnica.

## Contexto Estratégico Común

Usa este contexto como base para todos los prompts especializados.

Scelu 2.0 debe evolucionar hacia una plataforma social y profesional para la industria creativa, con foco inicial en LATAM y visión de expansión global. La app debe ayudar a artistas, creadores de contenido y profesionales del arte a descubrir talento, mostrar habilidades, crear portafolios vivos, encontrar oportunidades, construir reputación y convertir afinidad creativa en colaboraciones reales.

La app puede inspirarse en las mejores cualidades de otras plataformas, sin copiarlas literalmente:

- **TikTok:** feed vertical, consumo rápido y descubrimiento continuo.
- **Tinder:** interacción por deslizamiento para entrenar el algoritmo y revelar intención real.
- **Spotify:** interfaz limpia, visual, moderna y altamente curada.
- **Instagram:** perfil simple, atractivo y navegación inferior familiar.
- **LinkedIn:** perfil profesional estructurado, útil para experiencia, formación, logros y portafolio.
- **Vampr, SoundBetter, BandLab, SoundCloud y Spotify for Artists:** colaboración, networking creativo, métricas, promoción y crecimiento profesional.


### Marco de inspiración visual (referencia obligatoria)

Scelu **no copia** interfaces literales. Toma patrones probados y los fusiona en una identidad **editorial, premium y creativa**.

Reglas de uso:
- citar en cada entrega **de qué app/patrón te inspiras** y **qué adaptas** para Scelu,
- documentar en A2/A3 la tabla módulo → inspiración → decisión Scelu,
- priorizar legibilidad, obra creativa como protagonista y CTAs sin ambigüedad,
- evitar estética genérica de red social o feed saturado de ruido.

| Módulo / superficie | Inspiración principal | Qué tomar | Qué NO copiar |
|---------------------|----------------------|-----------|---------------|
| Navegación / tab bar | Instagram, Spotify | barra inferior familiar, iconografía clara, 4-5 tabs máximo | feed infinito sin intención |
| Discover / swipe | Tinder, Pinterest | gesto swipe, revelar intención, cards visuales | gamificación superficial |
| Feed vertical | TikTok, Spotify Home | scroll vertical fluido, mezcla curada, ritmo de consumo | viralidad vacía, ads invasivos |
| Perfil / portfolio | Instagram, Behance, LinkedIn | jerarquía visual, obra destacada, credenciales | muro de vanity metrics |
| Perfil profesional | LinkedIn, Spotify for Artists | secciones estructuradas, logros, métricas útiles | CV textual frío |
| Colaboraciones | Vampr, BandLab, GitHub | historias de proyecto, créditos, timeline | lista de contactos plana |
| Chat | iMessage, WhatsApp, Spotify messaging | burbujas limpias, estados de entrega | UI recargada |
| Oportunidades / jobs | LinkedIn Jobs, Wellfound, Indeed | cards de oferta claras, filtros, apply rápido | muro corporativo gris |
| Onboarding | Spotify (gustos), Netflix (perfiles), Pinterest | selección visual, calibración rápida, memorable | formularios largos |
| Premium / analytics | Spotify for Artists, LinkedIn Premium | dashboards sobrios, insights accionables | paywalls agresivos |
| Trust / acreditaciones | IMDb credits, LinkedIn endorsements, GitHub | badges verificables, evidencia visible | reputación opaca |
| Design system | Spotify, Apple HIG, revistas editoriales | limpieza, contraste, motion suave | gradientes recargados, UI infantil |
| Iconografía | Iconoir, Linear, SF Symbols | trazo 1.5, geometría simple | mezclar librerías |

En cada respuesta de prompt, el bloque **Inspiración de interfaz gráfica** debe ser explícito y accionable.

La visión central es construir un sistema inteligente de descubrimiento artístico, no solo otra red social. Scelu debe entender qué quiere ver, crear, aprender, vender o construir cada usuario.

### Diferencial Principal

El diferencial recomendado para Scelu 2.0 es:

**Perfil Vivo + Feed Curado por Intención**

Esto combina:

- un perfil profesional vivo,
- un historial narrativo de colaboraciones,
- un feed que aprende no solo de gustos, sino de intención creativa real.

La app no debe limitarse a mostrar "lo que le gusta" al usuario. Debe entender:

- qué quiere aprender,
- qué quiere crear,
- con quién quiere colaborar,
- qué quiere vender,
- qué oportunidades busca,
- qué territorio o escena creativa le interesa,
- qué tipo de carrera quiere construir.

### Descubrimiento De Artistas Integrales Y Únicos

Scelu debe identificar y visibilizar artistas completos de cualquier disciplina: perfiles con visión, versatilidad, ejecución, impacto escénico/editorial y consistencia profesional.

Esto significa que el algoritmo no debe premiar solo alcance o viralidad, sino también:

- calidad sostenida del trabajo,
- multidisciplina real (cuando aplique),
- capacidad de colaboración,
- originalidad artística,
- impacto comprobable en proyectos y audiencias,
- reputación validada por créditos verificables.

Regla de producto:

- Scelu debe facilitar que la industria encuentre "talento excepcional" con evidencia, no solo perfiles populares.

### Registro Inteligente Por Intención

Scelu 2.0 debe tener un onboarding memorable que sectorice contenido desde el primer momento. No basta con seleccionar categorías generales. El registro debe capturar una **huella creativa inicial** compuesta por:

- disciplina artística,
- rol dentro de la industria,
- nivel de experiencia,
- ciudad, país o territorio creativo,
- objetivo principal,
- intención profesional o comercial,
- tipo de colaboraciones que busca,
- tipo de público que quiere atraer,
- género, estilo o enfoque creativo,
- formatos que produce,
- formatos que consume,
- disponibilidad para colaborar,
- intereses de aprendizaje,
- oportunidades deseadas.

El resultado debe alimentar el feed, discover, recomendaciones, colaboraciones y oportunidades desde la primera sesión.

### Colaboraciones Como Eje Narrativo

La sección más importante de Scelu 2.0 debe ser **Colaboraciones**. No debe ser solo una lista de contactos o solicitudes. Cada colaboración debe poder convertirse en una historia viva:

- origen del proyecto,
- quién participó,
- qué aportó cada persona,
- cómo evolucionó,
- hitos creativos,
- archivos o publicaciones asociadas,
- resultado final,
- impacto o métricas,
- crédito verificable para cada colaborador.

Una canción, una sesión fotográfica, una pieza visual o un proyecto audiovisual no debe ser solo una publicación: debe ser una pieza narrativa de identidad artística.

### Acreditación Obligatoria Por Colaboración

En Scelu, cada colaboración debe emitir una acreditación individual verificable para cada persona que participó.

Reglas obligatorias:

- sin acreditación individual no se considera colaboración cerrada,
- cada acreditación debe indicar rol, aporte, etapa, fecha y evidencia asociada,
- la acreditación debe validarse por el owner/productor y por pares cuando aplique,
- la acreditación debe publicarse automáticamente en el Perfil Vivo del colaborador,
- la acreditación debe ser exportable/compartible como prueba profesional.

### Modelo De Negocio

Scelu 2.0 debe contemplar:

- publicidad nativa intercalada en el feed,
- contenido patrocinado de pantalla completa o formato editorial,
- suscripción premium para artistas avanzados,
- métricas premium,
- visualización de visitas al perfil,
- análisis de crecimiento,
- promoción de talento,
- oportunidades laborales o colaborativas destacadas,
- herramientas para profesionales de la industria que buscan talento.

### Ofertas Laborales Creativas (Inspiración LinkedIn + Valor Scelu)

Scelu debe tener una experiencia moderna y simple de ofertas laborales para artistas y perfiles creativos, integrada al flujo natural de descubrimiento.

Ubicación recomendada en la app:

- **Tab principal: "Oportunidades"** en la navegación inferior.
- **Entrada secundaria en Feed/Discover:** cards laborales contextuales según intención creativa.
- **Entrada en Perfil Vivo:** bloque "Empleos recomendados para tu perfil".

La referencia funcional puede inspirarse en LinkedIn Jobs, pero el diferencial de Scelu debe ser:

- matching por intención creativa real, no solo por CV textual,
- portafolio vivo y créditos verificables como señal de talento,
- oportunidades por escena local (ciudad, venue, colectivo, festival),
- postulaciones con evidencia de proceso (no solo "aplicar en 1 clic"),
- compatibilidad por estilo, disciplina y tipo de colaboración.

Mapa de navegación oficial (Oportunidades):

- principal: Tab `Oportunidades` en barra inferior,
- secundario: cards en `Feed` (alta compatibilidad),
- secundario: sugerencias en `Discover`,
- secundario: bloque en `Perfil Vivo` ("Oportunidades para ti"),
- secundario: acceso desde `Búsqueda` con filtros laborales.

Regla UX de consistencia:

- todas las entradas secundarias deben redirigir al detalle dentro del módulo `Oportunidades`,
- el flujo completo de explorar, filtrar, guardar y postular vive en `Oportunidades`,
- no duplicar lógica de postulación fuera del módulo principal.

### Tesis De Transformación De Industria

Scelu 2.0 no se diseña para competir por atención vacía. Se diseña para cambiar la forma en la que el arte se descubre, se produce, se acredita, se distribuye y se monetiza en LATAM y luego a nivel global.

Scelu debe funcionar como infraestructura creativa:

- convierte afinidad en colaboraciones reales,
- convierte colaboraciones en reputación verificable,
- convierte reputación en oportunidades concretas,
- convierte oportunidades en crecimiento profesional sostenible.

Principios no negociables:

- valor real para creadores por encima de vanity metrics,
- créditos claros y trazables por contribución,
- descubrimiento meritocrático y no pay-to-win,
- monetización ética que no degrade la experiencia,
- beneficios distribuidos para artistas, industria y audiencia.

## Marco Maestro Para Ejecutar Estos Prompts

Estas reglas son obligatorias para cualquier IA que use este documento. Aplican a los 12 prompts especializados.

### 1) Modo de trabajo obligatorio

La IA debe responder en cinco capas, en este orden:

1. Diagnóstico actual (problemas y causas raíz).
2. Propuesta de solución (decisiones concretas, no genéricas).
3. Plan de implementación faseado (MVP, Beta, Escala).
4. Riesgos y mitigaciones.
5. Métricas de éxito y criterios de aceptación.

### 1.1) Ejecución real en código (obligatorio)

Cada prompt debe ejecutarse sobre el repositorio con cambios reales de implementación.

Reglas obligatorias:
- no entregar solo análisis o documentación teórica,
- crear/modificar archivos de código cuando el objetivo sea de desarrollo,
- ejecutar comandos de verificación (build, test, lint o equivalentes),
- reportar evidencia técnica verificable al final de la entrega.

Evidencia mínima obligatoria por prompt:
- archivos creados/modificados,
- comandos ejecutados,
- resultado de pruebas o validaciones,
- estado final: completado / parcial / bloqueado + causa.

### 2) Nivel de detalle mínimo

En cada respuesta, la IA debe incluir como mínimo:

- decisiones de producto/UX/tech explícitas,
- trade-offs (por qué sí / por qué no),
- priorización (alto, medio, bajo),
- dependencias entre áreas,
- qué entra en MVP y qué se posterga,
- supuestos críticos a validar.

### 3) Formato de salida obligatorio

Cada prompt debe pedir una salida estructurada con:

- Resumen ejecutivo (5-8 puntos).
- Diagnóstico.
- Propuesta detallada.
- Plan por fases (30/60/90 días o equivalente).
- Riesgos + mitigaciones.
- KPIs de impacto.
- Checklist de implementación.
- Evidencia de ejecución técnica (archivos, comandos y validaciones).

### 4) Reglas para evitar respuestas débiles

La IA no debe:

- responder con recomendaciones vagas,
- responder solo con planes o markdown sin ejecutar código cuando se pidió desarrollo,
- repetir tendencias sin contexto de Scelu,
- proponer features sin impacto medible,
- copiar lógicas de otras redes sin diferenciación.

La IA sí debe:

- justificar cada decisión con impacto esperado,
- conectar cada decisión con "Perfil Vivo + Feed Curado por Intención",
- contemplar artistas emergentes y profesionales de industria,
- priorizar colaboración real por encima de engagement superficial.

### 5) Definición de “calidad alta” en cualquier entrega

Una respuesta se considera de calidad alta si:

- es accionable por equipos reales (producto, diseño, ingeniería, growth, QA),
- permite iniciar implementación sin ambigüedad,
- define métricas, owners y criterios de aceptación,
- protege la identidad diferencial de Scelu.

## PLUS Únicos De Scelu (Diferencial Defendible)

Estos PLUS son obligatorios para diferenciar a Scelu de cualquier red social creativa tradicional. No son features sueltas: son capacidades de plataforma con lógica de datos, UX dedicada y moat técnico.

### Marco de diseño de PLUS (obligatorio)

Cada PLUS debe definirse con:

- problema estructural que resuelve,
- mecanismo central (cómo funciona realmente),
- ventaja defendible (difícil de copiar),
- experiencia UX visible para usuario final,
- datos/eventos necesarios,
- KPI principal y KPI de salud,
- riesgo ético y control anti-abuso.

### PLUS 1 — StoryGraph De Colaboración Verificable

Problema: las colaboraciones creativas no dejan historial confiable.

Mecanismo: cada proyecto se modela como grafo narrativo de fases, aportes, validaciones y resultados.

Ventaja defendible: red de contribuciones verificadas + trazabilidad histórica por artista.

UX clave: timeline viva del proyecto con créditos por etapa y evidencia adjunta.

KPI: `% de proyectos con StoryGraph completo`.

### PLUS 2 — Creative Intent DNA

Problema: los algoritmos actuales confunden consumo con intención profesional.

Mecanismo: perfil dinámico de intención (crear, colaborar, monetizar, aprender, escalar) recalibrado por comportamiento real.

Ventaja defendible: recomendación híbrida intención + contexto de carrera + evidencia de ejecución.

UX clave: panel "Tu dirección creativa" editable y explicable.

KPI: `relevancia percibida del feed y discover`.

### PLUS 3 — Fair Credit Score (No Popularity Score)

Problema: followers/likes no representan confiabilidad profesional.

Mecanismo: score basado en cumplimiento, calidad validada, puntualidad, colaboración y resolución de conflictos.

Ventaja defendible: reputación ligada a trabajo real y no a vanity metrics.

UX clave: tarjeta de reputación con desglose de factores y cómo mejorar.

KPI: `tasa de repetición de equipos de alto score`.

### PLUS 4 — Scene Radar LATAM

Problema: talento y oportunidades locales están fragmentados y poco visibles.

Mecanismo: mapa activo por ciudad/escena con señales de actividad, demanda y proyectos en curso.

Ventaja defendible: grafo regional creativo con contexto cultural local.

UX clave: vista de mapa + agenda de escenas + alertas por territorio.

KPI: `matches interciudad y contratación local efectiva`.

### PLUS 5 — Collaboration OS

Problema: chat sin estructura rompe ejecución de proyectos.

Mecanismo: sistema operativo de colaboración con brief, roles, tareas, revisiones, aprobaciones y cierre con acreditación.

Ventaja defendible: flujo end-to-end de producción creativa dentro de una sola app.

UX clave: tablero de producción por fases con estado operativo.

KPI: `tasa de finalización de colaboraciones iniciadas`.

### PLUS 6 — Portafolio Vivo Con Evidencia De Proceso

Problema: portfolios estáticos no explican nivel real de ejecución.

Mecanismo: portafolio que incluye antes/durante/después, decisiones creativas, rol y resultados.

Ventaja defendible: perfil profesional con evidencia contextual y verificable.

UX clave: modo "Proceso" y modo "Resultado" por pieza/proyecto.

KPI: `conversión perfil -> invitación laboral/colaborativa`.

### PLUS 7 — Sponsored Opportunities Con Curaduría Ética

Problema: los anuncios suelen degradar calidad y confianza.

Mecanismo: mercado patrocinado con límites de frecuencia, filtros de relevancia y revisión editorial.

Ventaja defendible: monetización sin destruir meritocracia.

UX clave: etiqueta clara de patrocinado + razón de relevancia.

KPI: `CTR cualificado sin caída de confianza`.

### PLUS 8 — Revenue Path Para Creadores

Problema: muchos artistas tienen visibilidad pero no ingresos sostenibles.

Mecanismo: rutas de monetización por servicios, proyectos, shows, comisiones y colaboraciones verificadas.

Ventaja defendible: puente directo entre reputación comprobada e ingresos.

UX clave: panel "Ruta de ingresos" con recomendaciones accionables.

KPI: `ingreso promedio generado por creador activo`.

### PLUS 9 — Artist Signature Index (ASI)

Problema: descubrir artistas realmente excepcionales es ruidoso y subjetivo.

Mecanismo: índice compuesto por calidad, consistencia, versatilidad, confiabilidad, impacto y originalidad validada.

Ventaja defendible: ranking explicable de talento integral, no de popularidad.

UX clave: módulo "Artistas Destacados 360" con razones de ranking transparentes.

KPI: `precisión percibida del top talent recomendado`.

### PLUS 10 — Creative Trust Layer (Acreditaciones + Disputas)

Problema: la autoría en proyectos colaborativos se disputa y se pierde.

Mecanismo: acreditaciones verificables, disputas auditables y versionado de créditos.

Ventaja defendible: capa de confianza profesional reutilizable en todo el ecosistema.

UX clave: inbox de validación, historial de disputas y badge de crédito verificado.

KPI: `% de colaboraciones cerradas con acreditación verificada`.

### PLUS 11 — Team Chemistry Predictor

Problema: buenos perfiles individuales no garantizan buen equipo.

Mecanismo: predicción de compatibilidad de equipo usando historial de colaboración, tiempos de respuesta, estilos de trabajo y resultados.

Ventaja defendible: matching de equipos, no solo de individuos.

UX clave: indicador de "química probable" antes de iniciar proyecto.

KPI: `reducción de abandono en colaboraciones nuevas`.

### PLUS 12 — Opportunity Twin (Brief-to-Talent Matching)

Problema: reclutadores creativos publican briefs vagos y reciben postulaciones poco relevantes.

Mecanismo: Scelu transforma el brief en un "gemelo de oportunidad" con competencias, estilo y contexto esperados para rankear candidatos con evidencia real.

Ventaja defendible: matching semántico entre necesidad real y trayectoria comprobada.

UX clave: "Por qué este artista encaja" en cada candidatura sugerida.

KPI: `tiempo medio de cobertura de vacante creativa`.

### Regla de priorización de innovación

Orden recomendado de implementación:

1. StoryGraph + Trust Layer.
2. Creative Intent DNA + Fair Credit Score.
3. ASI + Team Chemistry Predictor.
4. Opportunity Twin + Scene Radar.

Ningún PLUS pasa a producción sin:

- test de utilidad con usuarios reales,
- validación de sesgo y anti-manipulación,
- impacto medible en colaboración, empleabilidad o ingresos.

## Modelo Ganar-Ganar (Todos Ganan)

Scelu debe diseñarse para que cada actor gane valor tangible:

- **Artistas emergentes:** visibilidad justa, aprendizaje, colaboraciones y primeras oportunidades.
- **Profesionales consolidados:** pipeline de talento confiable, reputación verificable y mejores socios creativos.
- **Industria (marcas, managers, curadores, productores):** discovery eficiente y menor riesgo de contratación.
- **Audiencia/comunidad:** contenido con contexto, calidad y narrativa real.
- **Scelu:** crecimiento sostenible por valor generado, no por ruido.

Regla final de producto:

Si una función mejora métricas pero empeora confianza, calidad colaborativa o equidad de descubrimiento, no se implementa.

## Estándar Técnico Obligatorio (Cero Agujeros)

Estas reglas aplican a cualquier propuesta o implementación para Scelu 2.0.

### 1) Cobertura funcional completa

Cada entrega debe contemplar de forma explícita:

- autenticación y autorización,
- onboarding y perfil vivo,
- discover/feed/search,
- colaboraciones narrativas y chat,
- notificaciones,
- monetización y premium,
- moderación y seguridad,
- panel admin y operación interna.
- acreditaciones verificables por colaboración.

No se considera "completo" ningún diseño que omita módulos críticos o integraciones entre módulos.

### 2) Cobertura de arquitectura de software

Toda propuesta técnica debe incluir:

- arquitectura frontend (capas, navegación, estado, diseño de componentes),
- arquitectura backend (módulos, servicios, dominio, contratos API),
- modelo de datos (entidades, relaciones, índices, integridad),
- arquitectura de infraestructura (entornos, despliegue, storage, colas, CDN),
- arquitectura de observabilidad (logs, métricas, trazas, alertas).

### 3) Cobertura de calidad y resiliencia

Toda solución debe definir:

- manejo de errores por capa (UI, API, dominio, infraestructura),
- estrategias de retry, timeout, circuit breaker y fallback,
- idempotencia en operaciones críticas,
- consistencia de datos y manejo de concurrencia,
- política de backups, recuperación y continuidad operativa.

### 4) Cobertura de seguridad y cumplimiento

Toda propuesta debe incluir:

- RBAC/ABAC por rol y contexto,
- validación estricta de inputs,
- protección de endpoints (rate limits, anti-spam, anti-abuse),
- cifrado en tránsito y en reposo para datos sensibles,
- auditoría de acciones críticas y trazabilidad de cambios.

### 5) Cobertura de rendimiento y escalabilidad

Debe definirse:

- presupuesto de performance por pantalla y endpoint,
- estrategia de caché (cliente y servidor),
- paginación/streaming para feeds y listados,
- optimización de media (compresión, formatos, carga progresiva),
- plan de escalado para picos de tráfico/eventos en vivo.

### 6) Cobertura de UX/UI de calidad productiva

Toda especificación UX/UI debe incluir:

- estados completos (loading, vacío, error, éxito, offline),
- accesibilidad (contraste, tamaño touch, legibilidad, navegación),
- consistencia de interacción entre flujos,
- diseño mobile-first sin sacrificar web/admin,
- criterios de aceptación visual y funcional por pantalla.

### 7) Cobertura de QA y release engineering

Debe incluirse:

- estrategia de pruebas unitarias, integración y e2e,
- pruebas de regresión de flujos críticos,
- pruebas de rendimiento y seguridad básicas por release,
- pipeline CI/CD con quality gates,
- checklist de salida a producción y plan de rollback.

## Estándar De Código Limpio Y Comentado

Scelu debe mantener código legible, mantenible y explicable para escalar sin deuda técnica tóxica.

Reglas obligatorias:

- comentar decisiones complejas (el "por qué"), no obviedades,
- documentar contratos de funciones críticas (inputs, outputs, errores),
- separar claramente dominio, infraestructura y presentación,
- evitar lógica de negocio escondida en componentes UI,
- mantener nomenclatura consistente y semántica,
- incluir ejemplos de uso en módulos sensibles.

Formato recomendado de comentarios:

- **Resumen de intención:** qué problema resuelve el bloque.
- **Decisión técnica:** por qué se eligió este enfoque.
- **Riesgo controlado:** qué edge case se está cubriendo.
- **Impacto esperado:** qué mejora funcional/técnica aporta.

Checklist de revisión de código:

- claridad de lectura,
- complejidad ciclomática razonable,
- cobertura de tests relevante,
- manejo de errores explícito,
- observabilidad mínima instrumentada.


## Ruta Maestra De Construcción De La App (Backend → Frontend)

Esta sección define **cómo construir Scelu 2.0 completa** usando los 17 prompts en orden lógico de desarrollo. Los números de Prompt (1-17) se mantienen por trazabilidad; la **secuencia de ejecución recomendada** prioriza arquitectura y backend antes que frontend.

### Macro-fases de construcción

| Fase | Objetivo | Prompts | Salida principal |
|------|----------|---------|------------------|
| **0 — Fundación** | Visión, scaffold monorepo, contratos base | 1 | A1, A7, A10 + `mobile/` + `api/` ejecutables |
| **1 — Diseño** | UX, design system, iconografía | 2, 3, 4 | A2, A3 + tokens en `mobile/src/theme/` |
| **2 — Dominio e intención** | Onboarding inteligente + señales creativas | 5 | A4, A5 (contrato intención) |
| **3 — Backend core** | API, auth, módulos, persistencia | **6** | A4, A5 + `api/src/*` |
| **4 — Frontend core** | Navegación, pantallas, consumo API | **7** | A2, A5 + `mobile/app/*` |
| **5 — Orquestación** | Roadmap, QA, growth | 8, 9, 10 | A8, A10 |
| **6 — Integración** | Full-stack por módulos | 11 | código integrado + e2e |
| **7 — Negocio** | Monetización, PLUS, blueprint | 12, 13, 14 | A7, A9 + `architecture/` |
| **8 — Módulos avanzados** | Jobs, Trust Layer | 15, 16 | A6 + dominios jobs/trust |
| **9 — Operación** | Plantilla para iteraciones | 17 | `templates/SCELU_PROMPT_OPERATIVO_V1.md` |

### Mapa módulo → orden de implementación

Para cada módulo de la app, seguir siempre: **Arquitectura → Backend → Frontend → Validación**.

| Módulo | Arquitectura (A#) | Backend (`api/src/`) | Frontend (`mobile/`) | Prompt principal |
|--------|-------------------|------------------------|-------------------------|----------------|
| Scaffold monorepo | A10 | `api/main.ts`, módulos vacíos | `mobile/app/_layout.tsx`, tabs | 1 |
| Auth / sesión | A4, A5 | `auth/` | `app/(auth)/`, `sessionStore` | 6, 7 |
| Onboarding / intención | A4, A5 | `onboarding/`, `recommendations/` | `app/(onboarding)/` | 5, 6, 7 |
| Discover | A2, A5 | `discovery/` | `app/(tabs)/discover.tsx` | 6, 7 |
| Feed por intención | A5, A7 | `feed/` | `app/(tabs)/feed.tsx` | 6, 7, 11 |
| Perfil Vivo | A4, A5 | `profiles/` | `app/(tabs)/profile.tsx` | 6, 7 |
| Colaboraciones | A4, A6 | `collaborations/` | features colaboración | 6, 7, 16 |
| Chat / realtime | A5 | `chat/`, Socket.io | chat screens | 6, 7 |
| Oportunidades (Jobs) | A5, A6 | `jobs/` | `app/(tabs)/opportunities.tsx` | 15 |
| Trust / acreditaciones | A6 | `accreditations/` | `features/trust/` | 16 |
| Monetización / Premium | A7 | `monetization/`, `plus/` | premium surfaces | 12, 11 |
| Ops / observabilidad | A8 | `ops/` | — | 14 |
| Admin / Web | A10 | `admin/` (futuro) | `web/` (futuro) | 8, 11 |

### Esquema de fases obligatorio por entrega con código

Cada prompt de implementación debe ejecutar estas fases en orden. **No saltar fases.**

#### Fase A — Arquitectura y contratos (30-40% de la entrega)
- Leer artefactos A# de precondición.
- Documentar decisiones en A4/A5 (entidades, endpoints, permisos).
- Definir DTOs, eventos de dominio y criterios de aceptación API.
- **Salida verificable:** contrato escrito + rutas/endpoints listados (aunque algunos sean stub).

#### Fase B — Backend (40-50% de la entrega)
- Implementar módulo NestJS: `*.module.ts`, `*.controller.ts`, `*.service.ts`, DTOs.
- Persistencia: Prisma schema o store documentado con plan de migración.
- Tests unitarios/integración del servicio crítico.
- **Salida verificable:** `curl` o e2e contra `http://localhost:3000/api/...` con respuesta válida.

#### Fase C — Frontend (20-30% de la entrega)
- Cliente API: `mobile/src/services/api/*.client.ts`.
- Hooks: `mobile/src/hooks/use*.ts` (TanStack Query).
- Pantallas/rutas Expo Router con estados loading/error/empty.
- **Salida verificable:** flujo navegable en `npm run dev` (web o simulador).

#### Fase D — Integración y validación (10% de la entrega)
- Ejecutar: `npm run lint`, `npm run test`, `npm run build`, scripts `validate:*` aplicables.
- Actualizar A# y doc `ENTREGA_N_*.md`.
- Handoff explícito al siguiente prompt.

### Comandos canónicos de validación por entrega

```bash
# Arranque local
npm install
npm run dev          # API :3000 + Expo :8081

# Calidad
npm run lint
npm run test
npm run build
npm run typecheck

# Validaciones de dominio (según entrega)
npm run validate:roadmap
npm run validate:qa
npm run validate:jobs
npm run validate:trust
npm run validate:blueprint
npm run e2e
```

### Secuencia de ejecución recomendada (orden real de desarrollo)

Ejecutar los prompts en este orden para construir la app completa sin bloqueos:

`1 → 2 → 3 → 4 → 5 → 6 (Backend) → 7 (Frontend) → 8 → 9 → 10 → 11 → 12 → 13 → 14 → 15 → 16 → 17`

> **Nota:** Los Prompt 6 y 7 están numerados así por historial del proyecto, pero su **contenido** sigue la regla backend-first: Prompt 6 = Backend/API, Prompt 7 = Frontend Mobile.

## Protocolo De Coherencia Inter-Prompts (Obligatorio)

Todos los prompts de este documento deben funcionar como un solo sistema. Ningún prompt puede contradecir otro ni redefinir conceptos base.

### Fuente única de verdad (artefactos compartidos)

Cada respuesta debe consumir y actualizar estos artefactos:

- **A1. Product Core:** visión, propuesta de valor, JTBD, segmentos.
- **A2. Experience Map:** arquitectura de información, navegación, flujos críticos.
- **A3. Design Contract:** tokens, componentes, reglas de interacción y accesibilidad.
- **A4. Data & Domain Contract:** entidades, relaciones, eventos y nomenclatura canónica.
- **A5. Service Contract:** módulos backend, endpoints, permisos, validaciones.
- **A6. Trust Contract:** acreditaciones, reputación, disputas, antifraude.
- **A7. Growth & Monetization Contract:** loops, pricing, ads éticos, conversiones.
- **A8. Quality Contract:** criterios QA, test plan, release gates, observabilidad.
- **A9. Market & Differentiation Contract:** benchmark, PLUS, moat defendible.
- **A10. Delivery Plan:** roadmap, dependencias, riesgos, owners, hitos.

### Reglas de coherencia lógica

- cada prompt debe declarar qué artefactos consume y cuáles actualiza,
- si detecta conflicto entre secciones, debe resolverlo explícitamente y justificar,
- no puede introducir terminología nueva si existe término canónico previo,
- toda decisión UX debe mapear a implicaciones técnicas y de negocio,
- toda decisión técnica debe mapear a impacto UX y métrica de producto,
- toda salida debe indicar dependencias con al menos 2 prompts relacionados.

### Formato de salida obligatorio por prompt

Al final de cada respuesta, incluir:

- **Inputs usados:** artefactos A# consumidos.
- **Outputs actualizados:** artefactos A# modificados/propuestos.
- **Dependencias cruzadas:** prompts impactados por la decisión.
- **Riesgo de inconsistencia:** bajo/medio/alto + mitigación.
- **Decisiones bloqueadas:** qué requiere validación de otra área.
- **Archivos ejecutados/cambiados:** rutas exactas.
- **Comandos ejecutados:** lista exacta.
- **Validación técnica:** test/lint/build (resultado).

### Contrato de entrega paso a paso (obligatorio en todos los prompts)

Cada prompt se ejecuta como **entrega incremental de producto** con desarrollo real en el repositorio.

**Orden obligatorio cuando hay código:** Fase A (Arquitectura) → Fase B (Backend) → Fase C (Frontend) → Fase D (Validación).

Formato obligatorio en toda respuesta:

1. **Objetivo de la entrega (Entrega N):** qué módulo o capacidad de Scelu se construye.
2. **Precondiciones:** artefactos A# y entregas previas requeridas.
3. **Plan paso a paso por fases** (mínimo 8 pasos, máximo 15):
   - cada paso indica fase (A/B/C/D),
   - objetivo,
   - tareas concretas con rutas de archivo,
   - comando de verificación,
   - salida verificable.
4. **Definition of Done:** criterios medibles (incluir al menos 1 prueba API y 1 flujo UI si aplica).
5. **Handoff:** siguiente prompt, artefactos producidos, dependencias desbloqueadas.

Reglas:
- si falta precondición → entrega **bloqueada** + plan de desbloqueo,
- no cerrar sin evidencia técnica (archivos + comandos + resultado),
- cada paso actualiza al menos un artefacto A#,
- **prohibido** implementar frontend (Fase C) sin backend (Fase B) probado para el mismo módulo,
- queda prohibido simular implementación sin evidencia verificable.

### Estructura visual estándar (obligatoria en todos los prompts)

Cada prompt debe usar exactamente este orden de bloques:

1. **Modo de entrega obligatorio** (entrega N, precondiciones, habilita siguiente)
2. **Inspiración de interfaz gráfica** (referencias visuales obligatorias + adaptación Scelu)
3. **Orden de ejecución en esta entrega** (Fases A → B → C → D según aplique)
4. **Entregables** (lista de outputs concretos)
5. **Plan paso a paso obligatorio** (pasos numerados con fase, rutas, comandos)
6. **Definition of Done**
7. **Bloque final obligatorio** (inputs, outputs, evidencia, handoff)

Reglas de estilo:
- títulos de bloque idénticos en todos los prompts,
- bullets accionables con rutas (`api/src/`, `mobile/`),
- cada paso de Fase B incluye endpoint o test; cada paso de Fase C incluye ruta Expo,
- no omitir estado de entrega ni siguiente prompt recomendado.
- en toda entrega con UI, declarar inspiración visual y qué se adapta (no copiar literal).

### Secuencia de entregas por prompt (obligatoria)

Orden de ejecución para construir la app completa (**backend antes que frontend**):

- **Entrega 01 (Prompt 1):** estrategia de producto + scaffold monorepo ejecutable.
- **Entrega 02 (Prompt 2):** arquitectura UX/UI y flujos críticos (mapa para implementación).
- **Entrega 03 (Prompt 3):** design system y tokens en código.
- **Entrega 04 (Prompt 4):** iconografía Iconoir estandarizada en componentes.
- **Entrega 05 (Prompt 5):** onboarding inteligente — contrato de intención + API de señales.
- **Entrega 06 (Prompt 6):** **BACKEND** — API NestJS, dominio, auth, módulos core.
- **Entrega 07 (Prompt 7):** **FRONTEND** — app mobile Expo consumiendo API de Entrega 06.
- **Entrega 08 (Prompt 8):** roadmap operativo con dependencias backend→frontend.
- **Entrega 09 (Prompt 9):** QA, release gates, e2e y validaciones automatizadas.
- **Entrega 10 (Prompt 10):** growth, activación y retención (eventos + superficies).
- **Entrega 11 (Prompt 11):** integración full-stack módulo por módulo.
- **Entrega 12 (Prompt 12):** monetización premium y reglas éticas de ingresos.
- **Entrega 13 (Prompt 13):** diferenciales PLUS y moat defendible.
- **Entrega 14 (Prompt 14):** blueprint 360, ops, SLO y endurecimiento.
- **Entrega 15 (Prompt 15):** módulo Oportunidades (jobs con ADN artístico).
- **Entrega 16 (Prompt 16):** trust layer — acreditaciones verificables y disputas.
- **Entrega 17 (Prompt 17):** plantilla operativa para nuevas iteraciones.

## 1. Producto 2.0

```markdown
Actúa como Head of Product y Product Strategist senior.

Tu tarea es ejecutar la **Entrega 01** de Scelu 2.0:
definir la base estratégica de producto que habilita diseño, tecnología, growth, monetización y trust en las siguientes entregas.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- No redefinas decisiones canónicas sin indicar conflicto, impacto y resolución.

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 01 (Prompt 1)**.
- Objetivo de construcción: dejar cerrada la estrategia de producto y el sistema de métricas canónicas.
- Precondiciones mínimas: contexto estratégico del documento + A9 inicial + hipótesis de mercado LATAM.
- Habilita siguiente entrega: **Entrega 02 (Prompt 2 UX/UI)** con insumos claros en A1 y A10.

### Inspiración de interfaz gráfica (obligatorio)

Define el **ADN visual estratégico** que guiará todas las entregas de diseño:

| Área | Inspiración | Adaptación Scelu |
|------|-------------|------------------|
| Posicionamiento visual | Spotify + Behance + revistas editoriales (Kinfolk, It's Nice That) | premium, sobrio, obra como protagonista |
| Navegación futura | Instagram (tab bar) + Spotify (home curado) | familiar pero orientado a carrera creativa |
| Descubrimiento | Tinder + Pinterest | intención por gestos, no solo likes |
| Perfil / empleabilidad | LinkedIn + Spotify for Artists | profesional sin perder identidad artística |
| Oportunidades | LinkedIn Jobs | laboral moderno con ADN creativo |

Entregable obligatorio: tabla en A1/A10 "módulo → inspiración → principio Scelu" para handoff a Prompt 2.

Ejecución técnica mínima obligatoria en esta entrega:
- si no existe base de app, crear scaffold ejecutable (`mobile` con Expo + `api` con NestJS + workspace),
- crear estructura inicial de carpetas por dominios (auth, onboarding, discover, feed, opportunities, profile),
- crear contrato inicial de configuración (`.env.example`, scripts de `dev`, `build`, `lint`, `test`),
- dejar un `README` de arranque con comandos reales para ejecutar localmente.

Scelu es una plataforma premium para artistas y creadores que combina descubrimiento visual, portfolio, comunidad, matches, colaboraciones, chat, feed y reputación creativa.

No debe sentirse como una red social genérica. Debe sentirse como una plataforma editorial, visual y profesional para descubrir talento creativo y convertir afinidad en colaboración real.

La visión 2.0 debe estar orientada a LATAM como mercado inicial, con capacidad de expansión global. Considera artistas emergentes, creadores Gen Z y Alpha, profesionales de la industria, managers, productores, marcas, curadores, estudios y personas que buscan talento creativo.

El diferencial central a desarrollar es "Perfil Vivo + Feed Curado por Intención": una experiencia donde el usuario no solo consume contenido, sino que construye carrera, descubre oportunidades y convierte su intención creativa en conexiones y colaboraciones.

Resuelve y entrega en este orden:

1) Resumen ejecutivo (5-8 bullets accionables).
2) Diagnóstico de producto actual:
   - fricciones principales,
   - causas raíz,
   - brechas frente a propuesta Scelu 2.0.
3) Propuesta estratégica:
   - propuesta de valor refinada,
   - público objetivo principal y secundarios,
   - Jobs To Be Done,
   - segmentos estratégicos LATAM y expansión.
4) Posicionamiento competitivo:
   - comparación crítica frente a Instagram, TikTok, Tinder, Behance, LinkedIn, Dribbble, Vampr, SoundBetter, BandLab, SoundCloud y Spotify for Artists,
   - diferencial defendible de Scelu.
5) Definición canónica del núcleo:
   - "Perfil Vivo + Feed Curado por Intención",
   - North Star Metric,
   - métricas clave por etapa del funnel.
6) Modelo de interacción central:
   - loop principal (descubrir -> interesarse -> visitar perfil -> guardar -> colaborar -> conversar -> publicar obra),
   - loop narrativo de colaboraciones.
7) Decisiones de alcance:
   - problemas prioritarios de Scelu 2.0,
   - principios de producto,
   - funcionalidades a mantener, simplificar, eliminar o posponer.
8) Modelo de negocio:
   - publicidad nativa,
   - contenido patrocinado,
   - premium para artistas,
   - métricas avanzadas,
   - promoción de talento,
   - oportunidades laborales y colaborativas.
9) Diseño de propuesta premium.
10) Diseño del Artist Signature Index (ASI):
    - variables,
    - ponderación,
    - casos de uso en discover/oportunidades,
    - controles anti-sesgo y anti-pay-to-win.
11) Plan por fases:
    - MVP 2.0,
    - Beta privada,
    - Beta pública,
    - Producción.
12) Criterios de aceptación para declarar completada la Entrega 01.
13) Evidencia de bootstrap técnico:
    - estructura de proyecto creada,
    - comandos de instalación/arranque ejecutados,
    - validación inicial (`build/lint/test` o equivalente).

### Orden de ejecución en esta entrega

Fase A (estrategia y contratos) → Fase A (scaffold monorepo) → Fase D (validación arranque). Sin módulos de dominio backend/frontend aún.

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Consolidar diagnóstico base**
- Objetivo: acordar la realidad actual del producto.
- Tareas: sintetizar dolores, oportunidades y contradicciones.
- Verificación: tabla en A1 con severidad e impacto.
- Salida: resumen ejecutivo 5-8 bullets.

**Paso 2 [Fase A] — Definir estrategia canónica**
- Objetivo: establecer foco de negocio y usuario.
- Tareas: propuesta de valor, segmentos, JTBD, NSM.
- Verificación: statement único en A1.
- Salida: North Star con fórmula y frecuencia.

**Paso 3 [Fase A] — Cerrar diferencial defendible**
- Objetivo: evitar commodity de red social.
- Tareas: matriz competitiva; Perfil Vivo + Feed por Intención.
- Verificación: moat documentado (A9 stub).
- Salida: comparativa vs 5+ competidores.

**Paso 4 [Fase A] — Métricas, loops y alcance**
- Objetivo: conectar descubrimiento con colaboración real.
- Tareas: funnel métricas; loops principal y narrativo; mantener/simplificar/eliminar/posponer.
- Verificación: A10 con fases MVP→Producción.
- Salida: backlog estratégico clasificado.

**Paso 5 [Fase A] — Monetización ética y ASI**
- Objetivo: capturar valor sin pay-to-win.
- Tareas: mapa ingresos; variables ASI; guardrails.
- Verificación: A7 con hipótesis monetización.
- Salida: principios éticos documentados.

**Paso 6 [Fase A] — Scaffold monorepo ejecutable**
- Objetivo: base técnica para Entregas 02-07.
- Tareas: crear `mobile/` (Expo), `api/` (NestJS), workspace root, `.env.example`, scripts `dev`/`build`/`lint`/`test`, `README` arranque.
- Verificación: `npm install && npm run build` sin error fatal.
- Salida: proyecto arrancable localmente.

**Paso 7 [Fase A] — Estructura de dominios vacía**
- Objetivo: preparar carpetas para desarrollo backend-first.
- Tareas: `api/src/{auth,profiles,discovery,feed,collaborations,jobs,ops}`, `mobile/app/(tabs)/`, `mobile/src/{theme,components,services,hooks}`.
- Verificación: árbol de carpetas existe y está documentado.
- Salida: A4 nomenclatura inicial.

**Paso 8 [Fase D] — Validación bootstrap y handoff**
- Objetivo: cerrar Entrega 01 con evidencia.
- Tareas: ejecutar lint/test/build; documentar `ENTREGA_01_EVIDENCIA_TECNICA.md`; actualizar A1/A7/A10.
- Verificación: al menos 1 comando verde reportado.
- Salida: handoff explícito a Prompt 2 (UX/UI).

Definition of Done (obligatorio):
- A1 actualizado con visión, propuesta de valor, segmentos y JTBD canónicos.
- A7 actualizado con hipótesis de monetización y principios éticos.
- A10 actualizado con roadmap, riesgos y prioridades por fase.
- NSM y métricas de funnel definidas con fórmula y frecuencia.
- Handoff explícito a Entrega 02 sin ambigüedades.
- Scaffold técnico real creado y ejecutable localmente.
- Al menos una validación técnica ejecutada y reportada (lint/test/build).

Restricciones:
- No conviertas Scelu en una copia de otra red social.
- Mantén la idea central: obra creativa + afinidad + colaboración.
- Prioriza claridad, retención sana y valor real para creadores.
- No diseñes solo una app de contenido: diseña una plataforma de empleabilidad, identidad y colaboración creativa.
- No cerrar la entrega como completada sin evidencia de código ejecutado.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 2 (Entrega 02 UX/UI)
```

## 2. UX/UI 2.0

```
Actúa como Senior Product Designer y UX/UI Designer especializado en apps móviles premium.

Tu tarea es rediseñar la experiencia UX/UI de Scelu 2.0.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- Toda decisión UX debe mapear a impacto técnico (A4-A5) y de negocio (A7).

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 02 (Prompt 2)**.
- Objetivo de construcción: definir la arquitectura UX/UI integral y los flujos críticos de Scelu 2.0.
- Precondiciones: Entrega 01 validada + A1/A10 disponibles.
- Habilita siguiente entrega: **Entrega 03 (Prompt 3 Design System)**.

### Inspiración de interfaz gráfica (obligatorio)

Diseña cada superficie citando referencia explícita:

| Pantalla / flujo | Inspiración primaria | Inspiración secundaria | Regla Scelu |
|------------------|---------------------|------------------------|-------------|
| Tab bar + IA | Instagram | Spotify | máx. 5 tabs; obra y oportunidades visibles |
| Discover / swipe | Tinder | Pinterest, TikTok | swipe entrena intención; card full-bleed |
| Feed vertical | TikTok | Spotify Home | mezcla obra + oportunidad + patrocinio nativo |
| Perfil propio/público | Instagram | Behance, LinkedIn | portfolio vivo + créditos verificables |
| Portfolio | Behance | Dribbble | grid editorial, no galería genérica |
| Colaboraciones | Vampr | BandLab, GitHub Projects | narrativa por proyecto, no lista plana |
| Chat | iMessage | Spotify | minimal, contenido y obra en contexto |
| Oportunidades | LinkedIn Jobs | Wellfound | apply en 2-3 pasos; compatibilidad visible |
| Onboarding | Spotify (gustos) | Netflix, Pinterest | selección visual, no formulario largo |
| Premium / stats | Spotify for Artists | LinkedIn Premium | dashboards sobrios, insights accionables |
| Empty / loading | Apple HIG | Spotify | estados elegantes, nunca pantalla muerta |

Entregable: wireframes descriptivos con nota "inspirado en X, adaptado en Y" por pantalla. Actualizar A2.

Scelu es una app para artistas y creadores donde el usuario descubre talento, muestra su obra, guarda referencias, hace match, colabora y conversa.

La UX 2.0 debe diseñarse alrededor del concepto "Perfil Vivo + Feed Curado por Intención". Desde el registro, la app debe entender qué tipo de carrera creativa quiere construir el usuario y usar esa intención para personalizar discover, feed, oportunidades y colaboraciones.

La experiencia debe sentirse:
- premium,
- editorial,
- visual,
- moderna,
- clara,
- sobria,
- fluida,
- profesional.

Rediseña:

1. Arquitectura de información.
2. Navegación principal.
3. Tab bar.
4. Pantalla de bienvenida.
5. Login / registro.
6. Onboarding inteligente por intención creativa.
7. Discover con swipe.
8. Feed vertical infinito con contenido, oportunidades y publicidad nativa no invasiva.
9. Perfil propio.
10. Perfil público.
11. Perfil profesional tipo hoja de vida creativa.
12. Portfolio.
13. Crear contenido.
14. Biblioteca / guardados.
15. Búsqueda.
16. Notificaciones.
17. Chat.
18. Comunidad o espacio colectivo.
19. Colaboraciones como eje narrativo.
20. Estadísticas premium.
21. Visitas al perfil.
22. Monetización y contenido patrocinado.
23. Settings.
24. Empty states.
25. Loading states.
26. Error states.
27. Feedback visual de acciones.
28. Módulo de Oportunidades laborales (inspiración LinkedIn + diferencial Scelu).
29. Superficie "Artistas Destacados 360" para descubrir talento integral por señales de calidad y colaboración.

Principios obligatorios:
- La obra creativa debe ser protagonista.
- Cada acción debe ser evidente.
- No duplicar acciones con significados distintos.
- El usuario debe entender dónde está y qué puede hacer.
- Reducir fricción en discover -> perfil -> colaborar.
- La sección de colaboraciones debe contar historias, no solo mostrar solicitudes.
- El feed debe mezclar relevancia, intención, talento, oportunidad y descubrimiento.
- La publicidad debe sentirse nativa, curada y compatible con una experiencia premium.
- Mantener una estética minimalista y premium.
- Diseñar modo claro y oscuro.
- Considerar accesibilidad, touch targets y legibilidad.
- El módulo de Oportunidades debe permitir encontrar y aplicar a una oferta en máximo 2-3 pasos.
- La jerarquía visual de ofertas debe priorizar: compatibilidad, rol, ubicación, modalidad y rango.
- Toda pantalla crítica de empleo debe tener CTA principal único y sin ambigüedad.
- Diseñar patrones de interacción consistentes entre mobile, web y admin.

Entrega:
- Diagnóstico UX actual.
- Nuevo mapa de navegación.
- Flujos principales.
- Flujo completo de registro inteligente por intención.
- Flujo narrativo de colaboración desde idea hasta resultado final.
- Wireframes descriptivos por pantalla.
- Ubicación exacta del módulo laboral en navegación (tab, entry points y cruces con feed/discover/perfil).
- Reglas de interacción.
- Jerarquía visual.
- Mejoras de accesibilidad.
- Sistema de diseño UX/UI para ofertas laborales: cards, detalle, apply, estado de candidatura, guardados y alertas.
- Propuesta de microcopys para CTAs y estados del módulo laboral.
- Flujo UX para descubrir artistas integrales (filtros, ranking explicable, comparativa de perfiles y razones de recomendación).
- Criterios UX de aceptación.

### Orden de ejecución en esta entrega
Fase A (arquitectura UX) → Fase A (contratos para backend/frontend) → Fase C (wireframes en código solo si aplica shell). **No implementar lógica de negocio.**

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Arquitectura de información**
- Tareas: mapa navegación, tab bar, entry points Oportunidades; actualizar A2.
- Verificación: diagrama IA sin pantallas huérfanas.
- Salida: árbol de navegación canónico.

**Paso 2 [Fase A] — Flujos críticos**
- Tareas: registro→onboarding→discover→perfil→colaborar; flujo jobs 2-3 pasos.
- Verificación: cada flujo con inicio, fin y estados alternos.
- Salida: A2 Experience Map.

**Paso 3 [Fase A] — Pantallas y estados de sistema**
- Tareas: wireframes descriptivos; loading/error/empty/offline por pantalla crítica.
- Verificación: checklist 29 superficies del prompt cubiertas.
- Salida: tabla pantalla→estados.

**Paso 4 [Fase A] — Contrato UX→API**
- Tareas: por pantalla, listar datos necesarios y acciones (insumo para A5).
- Verificación: matriz pantalla↔endpoint propuesto.
- Salida: sección en A5 "requerido por UX".

**Paso 5 [Fase C] — Shell de rutas (opcional mínimo)**
- Tareas: `mobile/app/(tabs)/_layout.tsx` con tabs vacías según A2.
- Verificación: navegación entre tabs sin crash.
- Salida: rutas placeholder alineadas a A2.

**Paso 6 [Fase D] — Criterios aceptación UX**
- Tareas: DoD medible por flujo; handoff Prompt 3.
- Verificación: A2 completo y sin contradicción con A1.
- Salida: siguiente entrega Design System.

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 3 (Entrega 03 Design System)
```

## 3. Design System 2.0

```markdown
Actúa como Design System Lead senior.

Tu tarea es definir el Design System 2.0 de Scelu.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- Toda regla visual debe ser compatible con UX (A2) y desarrollo frontend/backend (A4-A5).

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 03 (Prompt 3)**.
- Objetivo de construcción: consolidar el Design Contract canónico de Scelu 2.0.
- Precondiciones: Entrega 02 validada + A2 disponible.
- Habilita siguiente entrega: **Entrega 04 (Prompt 4 Iconografía)**.

### Inspiración de interfaz gráfica (obligatorio)

| Elemento | Inspiración | Implementación Scelu |
|----------|-------------|----------------------|
| Paleta y contraste | Spotify (dark/light), editorial Ivory/Ink | Amethyst identidad + Coral acción |
| Tipografía | Spotify, Linear, revistas culturales | Outfit UI + JetBrains Mono metadata |
| Cards de contenido | TikTok (ratio), Behance (obra) | borde suave, imagen dominante |
| Cards de perfil | Instagram, LinkedIn | avatar + rol + señal de compatibilidad |
| Cards colaboración | Vampr, Notion timeline | narrativa visual por hitos |
| Cards jobs | LinkedIn Jobs | compatibilidad, rol, modalidad primero |
| Ads nativos | Spotify playlists patrocinadas, Instagram branded | formato editorial full-width |
| Motion | Apple HIG, Reanimated docs | transiciones 200-300ms, sin exceso |
| Modo oscuro | Spotify, Apple Music | contraste AA mínimo |

Entregable: tokens en `mobile/src/theme/tokens.ts` con comentario de inspiración por token semántico.

Scelu debe tener una identidad visual premium para creadores: editorial, limpia, sobria, visual, elegante y moderna.

El sistema debe funcionar para una plataforma creativa LATAM con ambición global: culturalmente cercana, profesional, aspiracional y suficientemente flexible para música, arte visual, audiovisual, diseño, performance, contenido digital y disciplinas híbridas.

Base actual:
- Amethyst como color de identidad.
- Coral como color de acción emocional.
- Ivory / Ink como base editorial.
- Outfit como tipografía UI.
- JetBrains Mono para metadata.
- Iconoir como sistema de iconografía lineal.
- Motion suave con Reanimated.
- Modo claro y oscuro.

Define:

1. Principios visuales.
2. Paleta de color.
3. Tokens semánticos.
4. Tipografía.
5. Espaciado.
6. Radius.
7. Elevación / sombras.
8. Bordes.
9. Iconografía.
10. Botones.
11. Inputs.
12. Cards de contenido.
13. Cards de perfiles.
14. Cards de colaboración narrativa.
15. Cards de anuncios nativos.
16. Modales.
17. Sheets.
18. Tabs.
19. Badges.
20. Chips.
21. Toasts.
22. Empty states.
23. Loading states.
24. Data visualization para métricas premium.
25. Estados activos, hover, pressed, disabled, selected.
26. Motion system.
27. Reglas modo claro / oscuro.
28. Reglas de accesibilidad.

Restricciones:
- No usar estilos recargados.
- No abusar de gradientes.
- No mezclar iconos de diferentes librerías.
- No usar estética infantil.
- El sistema debe escalar a mobile, web y admin.
- El contenido patrocinado debe sentirse nativo y premium, no invasivo.
- Las colaboraciones deben tener un lenguaje visual propio, narrativo y verificable.

Entrega:
- Tokens propuestos.
- Reglas de uso.
- Componentes base.
- Estados.
- Ejemplos de aplicación en Discover, Feed, Perfil Vivo, Crear, Chat, Colaboraciones y Premium Analytics.
- Criterios de consistencia visual.

### Orden de ejecución en esta entrega
Fase A (tokens y reglas) → Fase C (implementación `mobile/src/theme` y componentes base) → Fase D (validación visual).

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Principios y paleta canónica**
- Tareas: Amethyst, Coral, Ivory/Ink; reglas modo claro/oscuro; actualizar A3.
- Salida: documento tokens semánticos.

**Paso 2 [Fase A] — Tipografía y espaciado**
- Tareas: Outfit, JetBrains Mono; escala spacing/radius/elevation.
- Salida: JSON tokens en `mobile/src/theme/tokens.ts`.

**Paso 3 [Fase C] — Componentes base en código**
- Tareas: Button, Input, Card, Chip, Badge, Toast, Modal/Sheet según A3.
- Verificación: componentes renderizan en claro y oscuro.
- Salida: `mobile/src/components/ui/*`.

**Paso 4 [Fase C] — Componentes de dominio visual**
- Tareas: ContentCard, ProfileCard, CollaborationCard, NativeAdCard.
- Verificación: ejemplos en pantalla demo o Storybook.
- Salida: A3 Design Contract actualizado.

**Paso 5 [Fase C] — Motion y accesibilidad**
- Tareas: presets Reanimated; contraste WCAG; touch targets ≥44pt.
- Verificación: lint a11y básico.
- Salida: reglas motion en A3.

**Paso 6 [Fase D] — Validación**
- Tareas: `npm run lint`, capturas o evidencia de tokens aplicados.
- Salida: handoff Prompt 4.

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 4 (Entrega 04 Iconografía)
```

## 4. Iconografía 2.0

```markdown
Actúa como Senior Icon System Designer y Frontend Engineer.

Tu tarea es definir y auditar el sistema de iconografía de Scelu 2.0.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- El sistema de iconos debe alinearse con Design Contract (A3) y Experience Map (A2).

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 04 (Prompt 4)**.
- Objetivo de construcción: definir y estandarizar el sistema iconográfico productivo.
- Precondiciones: Entrega 03 validada + A3 disponible.
- Habilita siguiente entrega: **Entrega 05 (Prompt 5 Onboarding Inteligente)**.

### Inspiración de interfaz gráfica (obligatorio)

| Aspecto | Inspiración | Regla Scelu |
|---------|-------------|-------------|
| Librería base | Iconoir | única fuente; stroke 1.5 |
| Densidad y tamaño | SF Symbols (Apple), Spotify app | 24px navegación; 20px inline |
| Tab bar icons | Instagram, Spotify | activo/inactivo con color token Coral/Amethyst |
| Acciones swipe | Tinder | like/pass/superlike con iconos inequívocos |
| Estados | Linear app | disabled, loading, error consistentes |
| Accesibilidad | Apple HIG | label por icono; no solo color para estado |

Entregable: `iconMap.ts` con columna "inspirado en" por acción.

La app debe usar una única lógica visual basada en Iconoir:
- iconos lineales,
- stroke 1.5,
- geometría simple,
- buena legibilidad móvil,
- coherencia visual,
- modo claro y oscuro.

Analiza y define:

1. Biblioteca base.
2. Reglas de grosor.
3. Reglas de tamaño.
4. Reglas de alineación óptica.
5. Iconos por navegación.
6. Iconos por acción.
7. Iconos por estado.
8. Iconos por tipo de contenido.
9. Iconos para notificaciones.
10. Iconos para settings.
11. Estados activos/inactivos.
12. Cuándo usar variantes solid.
13. Contraste en modo claro y oscuro.
14. Iconos faltantes o custom.

Acciones clave:
- Discover.
- Feed.
- Crear.
- Conexiones.
- Perfil.
- Like.
- Guardar.
- Compartir.
- Seguir.
- Mensaje.
- Colaborar.
- Buscar.
- Filtrar.
- Notificaciones.
- Ajustes.
- Reportar.
- Bloquear.

Entrega:
- Diagnóstico del sistema actual.
- Mapeo completo de iconos.
- Reglas de implementación.
- Reglas UX por icono.
- Casos donde un icono podría confundir al usuario.
- Criterios para aprobar el sistema.

### Orden de ejecución en esta entrega
Fase A (mapeo) → Fase C (componente Icon + mapa Iconoir) → Fase D (auditoría).

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Auditoría iconos actuales**
- Tareas: inventario usos en `mobile/`; detectar mezcla de librerías.
- Salida: diagnóstico en A3.

**Paso 2 [Fase A] — Mapeo canónico**
- Tareas: tabla acción→icono Iconoir; reglas stroke 1.5, tamaños, estados.
- Salida: `mobile/src/components/icons/iconMap.ts`.

**Paso 3 [Fase C] — Componente Icon unificado**
- Tareas: wrapper con tamaño, color token, accesibilidad label.
- Verificación: tab bar y acciones clave usan solo Iconoir.
- Salida: código en `mobile/src/components/icons/`.

**Paso 4 [Fase C] — Reemplazo en navegación y acciones**
- Tareas: actualizar tabs, discover, feed, profile, settings.
- Verificación: grep sin imports de otras librerías de iconos.
- Salida: PR de consistencia iconográfica.

**Paso 5 [Fase D] — Reglas y handoff**
- Tareas: documentar cuándo usar solid vs line; handoff Prompt 5.
- Salida: sección iconografía en A3.

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 5 (Entrega 05 Onboarding)
```

## 5. Onboarding Inteligente 2.0

```markdown
Actúa como Product Strategist, UX Researcher y Recommendation Systems Designer.

Tu tarea es diseñar la función exclusiva de registro de Scelu 2.0: un onboarding inteligente capaz de sectorizar contenido, entender intención creativa y alimentar recomendaciones desde la primera sesión.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- Cada dato capturado en onboarding debe mapear a entidades/eventos canónicos (A4) y uso en recomendaciones (A5-A7).

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 05 (Prompt 5)**.
- Objetivo de construcción: diseñar onboarding inteligente y modelo de señales de intención.
- Precondiciones: Entrega 02 y Entrega 03 validadas + A2/A3 disponibles.
- Habilita siguiente entrega: **Entrega 06 (Prompt 6 Backend/API)**.

### Inspiración de interfaz gráfica (obligatorio)

| Paso onboarding | Inspiración | Patrón UI |
|-----------------|-------------|-----------|
| Bienvenida / valor | Spotify first-run | pantalla hero minimal + CTA único |
| Disciplina / rol | LinkedIn role picker | chips seleccionables, no dropdown largo |
| Referencias visuales | Pinterest, Tinder swipe | moodboard o swipe de referencias |
| Intención / objetivo | Netflix perfiles, Duolingo goals | cards grandes con icono + copy corto |
| Territorio / escena | Spotify regional, Songkick | mapa o chips de ciudad/escena LATAM |
| Calibración feed | Spotify taste reset | preview de feed al final |
| Progreso | Duolingo, Headspace | barra de progreso discreta |

Entregable: flujo con nota de inspiración por paso; UI en `mobile/app/(onboarding)/` alineada a A3.

No diseñes un formulario común de categorías. Diseña una experiencia memorable que haga que el usuario sienta: "esta app entiende mi perfil creativo".

El onboarding debe capturar:

1. Tipo de arte o disciplina principal.
2. Disciplinas secundarias.
3. Rol dentro de la industria.
4. Nivel de experiencia.
5. Ciudad, país, escena o territorio creativo.
6. Objetivo principal.
7. Intención profesional o comercial.
8. Tipo de colaboraciones que busca.
9. Tipo de talento que quiere descubrir.
10. Tipo de público que quiere atraer.
11. Género, estilo o enfoque creativo.
12. Formatos que crea.
13. Formatos que consume.
14. Disponibilidad para colaborar.
15. Intereses de aprendizaje.
16. Oportunidades deseadas.
17. Referencias creativas.
18. Ritmo de actividad.
19. Ambición de carrera.
20. Señales negativas: qué no quiere ver.

Propón una función más innovadora que un formulario tradicional. Puede combinar:
- selección visual,
- swipe de referencias,
- mini moodboard,
- ranking de intenciones,
- mapas de escena local,
- preguntas adaptativas,
- test de afinidad creativa,
- perfil de carrera,
- "creative fingerprint",
- calibración inicial del feed.

Entrega:
- Concepto de la función.
- Nombre memorable.
- Flujo paso a paso.
- Datos capturados.
- Cómo se traduce cada respuesta en señales para el algoritmo.
- Cómo personaliza discover, feed, colaboraciones y oportunidades.
- Estados de omisión o edición posterior.
- Cómo evitar fricción excesiva.
- Cómo hacerlo útil para Gen Z, Alpha, artistas emergentes y profesionales.
- Criterios de éxito.

### Orden de ejecución en esta entrega
Fase A (diseño señales) → **Fase B (API intención)** → Fase C (UI onboarding) → Fase D (validación). **Backend antes que frontend.**

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Modelo de intención creativa**
- Tareas: definir CreativeIntent, señales, pesos; actualizar A4.
- Salida: entidades y eventos canónicos.

**Paso 2 [Fase A] — Flujo UX onboarding**
- Tareas: pasos, omisiones, edición posterior; actualizar A2.
- Salida: flujo 5-8 pantallas máximo.

**Paso 3 [Fase B] — API captura y persistencia intención**
- Tareas: `api/src/onboarding/*` o `profiles/intent`; DTOs; guardar señales.
- Verificación: `POST /api/onboarding/intent` persiste y retorna perfil calibrado.
- Salida: endpoints en A5.

**Paso 4 [Fase B] — Motor recomendación inicial**
- Tareas: `api/src/recommendations/*`; usar señales en discover/feed.
- Verificación: feed personalizado tras onboarding simulado.
- Salida: integración recommendations↔feed.

**Paso 5 [Fase C] — UI Creative Fingerprint**
- Tareas: `mobile/app/(onboarding)/`, hooks, envío a API; **no bloquear app** (bypass a discover).
- Verificación: completar onboarding actualiza recomendaciones.
- Salida: pantallas conectadas a API.

**Paso 6 [Fase D] — Métricas y handoff**
- Tareas: eventos activación; criterios éxito; habilitar Prompt 6 Backend.
- Salida: handoff Prompt 6 (Backend core).

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 6 (Entrega 06 Backend/API)
```

## 6. Backend/API 2.0

```markdown
Actúa como Backend Architect senior especializado en NestJS, Prisma, PostgreSQL y Supabase.

Tu tarea es **construir el backend de Scelu 2.0** (Entrega 06). Esta entrega va **antes** que el frontend mobile.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- El backend debe respetar nomenclatura A4 y servir contratos que A5 documente para el frontend.

Modo de entrega obligatorio:
- Regla de ejecución técnica: implementa código real en `api/` y reporta evidencia verificable.
- Entrega actual: **Entrega 06 (Prompt 6) — BACKEND**.
- Objetivo: cerrar arquitectura API, dominio, seguridad y módulos core para que el frontend consuma contratos estables.
- Precondiciones: Entregas 01-05 validadas + A4/A5 base.
- Habilita: **Entrega 07 (Prompt 7 Frontend Mobile)**.

### Inspiración de interfaz gráfica (obligatorio)

Esta entrega es backend-first. No diseñar UI final, pero **los contratos API deben habilitar** superficies inspiradas en:

| Endpoint / dato | Inspiración de consumo UI | Implicación API |
|-----------------|---------------------------|-----------------|
| Feed paginado | TikTok, Spotify | cursor, ratio media, mezcla tipos |
| Discover deck | Tinder | batch de cards, metadata swipe |
| Perfil | Instagram + LinkedIn | secciones ordenadas, métricas premium |
| Colaboración | Vampr timeline | hitos narrativos, participantes |
| Jobs | LinkedIn Jobs | match score, filtros, apply states |
| Trust | IMDb credits | badges, evidencias, estados verificación |

Entregable: en A5, columna "superficie UI inspirada en" por endpoint.

Stack: NestJS, Prisma, PostgreSQL, JWT/Supabase Auth, Socket.io, módulos por dominio.

### Orden de ejecución en esta entrega

| Fase | Alcance |
|------|---------|
| A | Arquitectura: bounded contexts, A4 entidades, A5 endpoints |
| B | Implementación NestJS + persistencia + tests |
| C | Stubs mínimos solo si el frontend necesita mock documentado |
| D | e2e API, lint, build, actualizar A4/A5/A8 |

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Auditar y diagramar arquitectura backend**
- Objetivo: mapa de módulos y dependencias.
- Tareas: revisar `api/src/`, `prisma/schema.prisma`, listar bounded contexts (auth, profiles, discovery, feed, collaborations, jobs, accreditations, ops).
- Verificación: diagrama en A4/A5 + lista de módulos con owner.
- Salida: `A4_DATA_DOMAIN_CONTRACT.md` y `A5_SERVICE_CONTRACT.md` actualizados.

**Paso 2 [Fase A] — Definir modelo de datos canónico**
- Objetivo: entidades Perfil Vivo, intención creativa, feed, colaboración.
- Tareas: User, Profile, CreativeIntent, Post, Collaboration, Match, Notification; relaciones e índices.
- Verificación: schema Prisma válido (`npx prisma validate`).
- Salida: migración o plan de migración documentado.

**Paso 3 [Fase B] — Módulo auth y RBAC**
- Objetivo: autenticación y autorización base.
- Tareas: `api/src/auth/*`, guards, roles, JWT strategy, DTOs login/register.
- Verificación: `POST /api/auth/login` retorna token; test unitario pasa.
- Salida: endpoints auth en A5.

**Paso 4 [Fase B] — Módulos core: profiles + discovery + feed**
- Objetivo: Perfil Vivo y Feed Curado por Intención en API.
- Tareas: `api/src/profiles/*`, `discovery/*`, `feed/*`; scoring por intención; paginación.
- Verificación: `GET /api/feed`, `GET /api/discovery` con datos de prueba.
- Salida: contratos OpenAPI o tabla en A5.

**Paso 5 [Fase B] — Interacciones, matches, chat base**
- Objetivo: swipe, like, guardado, match, chat REST.
- Tareas: `interactions/`, `chat/` (REST primero; Socket.io en paso posterior).
- Verificación: flujo discover→match→mensaje en e2e.
- Salida: eventos de dominio documentados en A4.

**Paso 6 [Fase B] — Colaboraciones narrativas + recomendaciones**
- Objetivo: historias de colaboración y motor de recomendación por intención.
- Tareas: `collaborations/*`, `recommendations/*`; ASI pipeline stub o v1.
- Verificación: `GET /api/collaborations/:id` con narrativa; ranking explicable.
- Salida: A5 endpoints colaboración + ASI.

**Paso 7 [Fase B] — Observabilidad, validación, rate limits**
- Objetivo: producción-ready mínimo.
- Tareas: `api/src/ops/*`, health checks, logging, ValidationPipe global, throttler.
- Verificación: `GET /api/ops/health`; lint + test verdes.
- Salida: A8 criterios ops.

**Paso 8 [Fase D] — Validación integral backend**
- Objetivo: backend listo para consumo frontend.
- Tareas: `npm run test`, `npm run build`, `npm run e2e` (API); documentar `ENTREGA_06_EVIDENCIA_TECNICA.md`.
- Verificación: todos los tests API críticos en verde.
- Salida: handoff a Prompt 7 con lista de endpoints estables.

Definition of Done:
- A4 y A5 actualizados con entidades y endpoints implementados.
- Auth + 4 módulos core (profiles, discovery, feed, collaborations) con tests.
- `npm run build` y `npm run e2e` pasan en API.
- Documento de evidencia con comandos y rutas modificadas.
- Frontend puede consumir API sin mocks no documentados.

Restricciones:
- No dejar lógica de negocio solo en memoria sin plan Prisma.
- No exponer endpoints sin validación DTO y manejo de errores.
- No cerrar sin e2e de al menos 3 flujos críticos (auth, feed, discover).

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A4, A5, A8...]
- Dependencias cruzadas: [prompts 5, 7, 11, 15, 16]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 7 (Entrega 07 Frontend Mobile)
```

## 7. Frontend Mobile 2.0

```markdown
Actúa como Senior React Native / Expo Engineer.

Tu tarea es **construir el frontend mobile de Scelu 2.0** (Entrega 07). Ejecutar **después** de Entrega 06 (Backend).

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- Consumir exclusivamente contratos A5; no inventar endpoints.

Modo de entrega obligatorio:
- Regla de ejecución técnica: implementa código real en `mobile/` y reporta evidencia verificable.
- Entrega actual: **Entrega 07 (Prompt 7) — FRONTEND**.
- Objetivo: app mobile funcional consumiendo API de Entrega 06.
- Precondiciones: **Entrega 06 (Backend) validada** + A2/A3/A5 disponibles.
- Habilita: **Entrega 08 (Prompt 8 Roadmap)**.

### Inspiración de interfaz gráfica (obligatorio)

Implementar UI **siguiendo A2/A3** con referencias explícitas por pantalla:

| Ruta Expo | Inspiración | Componentes clave |
|-----------|-------------|-------------------|
| `(tabs)/discover` | Tinder + Pinterest | card stack, gestos Reanimated |
| `(tabs)/feed` | TikTok + Spotify Home | FlatList vertical, snap opcional |
| `(tabs)/profile` | Instagram + Behance | header, grid obra, bloque créditos |
| `(tabs)/opportunities` | LinkedIn Jobs | JobCard, filtros chips, CTA apply |
| `(auth)/` | Spotify login | form minimal, social proof |
| `(onboarding)/` | Spotify + Pinterest | pasos visuales Prompt 5 |
| Chat | iMessage | burbujas, timestamps mono |
| Colaboraciones | Vampr + GitHub | timeline, avatares, estados |

Regla: en cada PR de pantalla, comentario `// UI ref: [App] — [adaptación Scelu]`.
Entregable: capturas o descripción por pantalla con referencia citada.

Stack: Expo SDK 52, Expo Router, Zustand, TanStack Query, Reanimated, Iconoir, API NestJS.

### Orden de ejecución en esta entrega

| Fase | Alcance |
|------|---------|
| A | Arquitectura navegación, mapa de rutas, capa de datos |
| B | Solo si falta endpoint: solicitar/fix en API (no UI primero) |
| C | Pantallas, hooks, stores, design system aplicado |
| D | Flujos e2e navegables, lint, build, evidencia |

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Arquitectura de navegación y capa de datos**
- Objetivo: estructura de rutas alineada a A2.
- Tareas: `mobile/app/_layout.tsx`, `(tabs)/`, `src/services/api/client.ts`, tipos desde A5.
- Verificación: app arranca con `npm run dev` sin error de bundle.
- Salida: mapa rutas ↔ endpoints en comentario o A2.

**Paso 2 [Fase C] — Design system y componentes base**
- Objetivo: UI consistente con A3.
- Tareas: `mobile/src/theme/tokens.ts`, `components/ui/*` (Button, Card, Input, EmptyState).
- Verificación: Storybook o pantalla demo con tokens claro/oscuro.
- Salida: A3 reflejado en código.

**Paso 3 [Fase C] — Auth y sesión**
- Objetivo: login/registro conectado a API.
- Tareas: `app/(auth)/`, `sessionStore.ts`, `useAuth.ts`, cliente `auth.client.ts`.
- Verificación: login real contra `POST /api/auth/login`; token en store.
- Salida: flujo auth navegable.

**Paso 4 [Fase C] — Tab Discover + swipe**
- Objetivo: descubrimiento con intención.
- Tareas: `app/(tabs)/discover.tsx`, `useDiscovery.ts`, gestos swipe, tracking eventos.
- Verificación: cards cargan desde API; swipe dispara interacción.
- Salida: loop descubrir→interés operativo.

**Paso 5 [Fase C] — Tab Feed vertical**
- Objetivo: feed curado por intención.
- Tareas: `app/(tabs)/feed.tsx`, `useFeed.ts`, infinite scroll, estados loading/error/empty.
- Verificación: feed paginado desde `GET /api/feed`.
- Salida: consumo fluido con caché TanStack Query.

**Paso 6 [Fase C] — Perfil Vivo (propio y público)**
- Objetivo: perfil profesional vivo.
- Tareas: `profile.tsx`, `profile/[id].tsx`, portfolio, visitas, métricas stub.
- Verificación: datos desde `GET /api/profiles/:id`.
- Salida: Perfil Vivo renderizado con secciones A2.

**Paso 7 [Fase C] — Colaboraciones, chat, oportunidades (superficies)**
- Objetivo: módulos secundarios conectados.
- Tareas: rutas colaboración, chat list, `opportunities.tsx` si API disponible.
- Verificación: cada pantalla consume endpoint documentado en A5.
- Salida: navegación entre tabs sin crashes.

**Paso 8 [Fase C] — Onboarding (opcional, no bloqueante)**
- Objetivo: captura de intención sin bloquear entrada a app.
- Tareas: `app/(onboarding)/`; default `onboardingCompleted: true` en store; redirect a discover.
- Verificación: usuario nuevo puede ir a onboarding; usuario existente entra directo a discover.
- Salida: señales enviadas a API onboarding.

**Paso 9 [Fase D] — Performance, accesibilidad, validación**
- Objetivo: calidad productiva mobile.
- Tareas: touch targets, contraste, error boundaries, `npm run lint`, `npm run typecheck`.
- Verificación: bundle web 200 OK; typecheck sin errores.
- Salida: `ENTREGA_07_EVIDENCIA_TECNICA.md`.

Definition of Done:
- Tabs principales (Discover, Feed, Profile, Oportunidades) consumen API real.
- Estados loading/error/empty en pantallas críticas.
- `npm run dev` muestra app Scelu (no pantalla placeholder ajena al producto).
- A2 actualizado con rutas implementadas.
- Handoff a Prompt 8 con backlog de deuda visible.

Restricciones:
- No crear pantallas sin endpoint en A5 (bloquear y pedir Entrega 06).
- No duplicar lógica de negocio en UI; delegar a API.
- No usar onboarding como única pantalla de entrada sin flag de bypass.

Bloque final obligatorio:
- Inputs usados: [A2, A3, A5...]
- Outputs actualizados: [A2, A5...]
- Dependencias cruzadas: [prompts 6, 8, 11, 15]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 8 (Entrega 08 Roadmap)
```

## 8. Roadmap De Implementación 2.0

```markdown
Actúa como Technical Product Manager y Engineering Lead.

Tu tarea es convertir la visión de Scelu 2.0 en un roadmap ejecutable.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- El roadmap debe reflejar dependencias reales entre producto, UX, ingeniería, QA y monetización.

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 08 (Prompt 8)**.
- Objetivo de construcción: convertir estrategia y arquitectura en plan ejecutable realista.
- Precondiciones: Entrega 01-07 validadas (Backend Prompt 6 + Frontend Prompt 7) + A10 base.
- Habilita siguiente entrega: **Entrega 09 (Prompt 9 QA/Release)**.

### Inspiración de interfaz gráfica (obligatorio)

El roadmap debe asignar **referencia visual por fase** al equipo:

| Fase roadmap | Entregable UI | Inspiración guía |
|--------------|---------------|------------------|
| UX/UI redesign | A2 completo | Instagram + Spotify + Behance |
| Design system | A3 + tokens | Spotify + editorial |
| Mobile refactor | Pantallas P0 | TikTok feed, Tinder discover |
| Jobs module | Oportunidades | LinkedIn Jobs |
| Trust layer | Badges créditos | IMDb + LinkedIn |
| Premium | Analytics | Spotify for Artists |

Entregable: en A10, columna "referencia UI" por hito de fase.

Divide el trabajo en fases realistas:

1. Foundation.
2. Product clarity.
3. Intelligent onboarding / creative fingerprint.
4. UX/UI redesign.
5. Design system.
6. Mobile refactor.
7. Backend hardening.
8. Intent-based recommendation loop.
9. Narrative collaboration loop.
10. Premium analytics and monetization.
11. Community and opportunities.
12. Notifications/push.
13. Performance.
14. Beta QA.
15. Production launch.

Para cada fase entrega:

- objetivo,
- alcance,
- tareas,
- archivos o módulos afectados,
- dependencias,
- riesgos,
- entregables,
- criterios de aceptación,
- estimación relativa,
- prioridad.

Considera:
- Expo mobile.
- NestJS API.
- PostgreSQL/Prisma.
- Supabase.
- Web pública.
- Admin.
- Perfil Vivo.
- Feed Curado por Intención.
- Colaboraciones narrativas.
- Publicidad nativa.
- Suscripción premium.
- Estadísticas y visitas de perfil.
- Seguridad.
- QA.
- Performance.
- Release Android.

Entrega:
- roadmap por fases,
- backlog priorizado,
- milestones,
- orden recomendado de implementación,
- riesgos bloqueantes,
- checklist de lanzamiento.

### Orden de ejecución en esta entrega
Fase A (planificación) → Fase B (scripts/artefactos roadmap) → Fase D (validación).

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Auditoría estado repo**
- Tareas: qué módulos backend/frontend existen vs plan; gap analysis.
- Salida: tabla módulo→estado→owner.

**Paso 2 [Fase A] — Fases Foundation→Launch**
- Tareas: 15 fases del prompt con dependencias backend→frontend explícitas.
- Salida: `roadmap/scelu-roadmap-v2.json` o equivalente.

**Paso 3 [Fase A] — Priorización y riesgos**
- Tareas: milestones, estimación relativa, riesgos bloqueantes.
- Salida: A10 Delivery Plan.

**Paso 4 [Fase B] — Script validación roadmap**
- Tareas: `scripts/validate-roadmap.mjs`, npm script `validate:roadmap`.
- Verificación: `npm run validate:roadmap` verde.
- Salida: gate automatizado.

**Paso 5 [Fase D] — Handoff QA**
- Tareas: checklist lanzamiento; siguiente Prompt 9.
- Salida: A10 publicado.

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 9 (Entrega 09 QA/Release)
```

## 9. QA / Release 2.0

```markdown
Actúa como QA Lead y Release Manager.

Tu tarea es crear el plan de QA y lanzamiento para Scelu 2.0.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- Los casos de prueba deben cubrir decisiones canónicas de UX (A2), backend (A5) y trust (A6).

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 09 (Prompt 9)**.
- Objetivo de construcción: preparar calidad, validación y release gates end-to-end.
- Precondiciones: Entrega 06 (Backend) + 07 (Frontend) + 08 validadas + A8/A10 disponibles.
- Habilita siguiente entrega: **Entrega 10 (Prompt 10 Growth/Retención)**.

### Inspiración de interfaz gráfica (obligatorio)

QA visual debe validar **paridad de calidad** con referentes premium:

| Criterio | Benchmark | Test |
|----------|-----------|------|
| Legibilidad | Apple HIG, WCAG AA | contraste tokens claro/oscuro |
| Touch targets | Apple HIG (44pt) | audit componentes |
| Feed performance | TikTok scroll | FPS, jank en dispositivo medio |
| Estados vacíos | Spotify, Linear | copy + ilustración por pantalla |
| Consistencia iconos | Iconoir only | grep otras librerías |
| Jobs UX | LinkedIn (≤3 taps apply) | e2e flujo oportunidades |

Entregable: matriz de pruebas visuales en A8 con benchmark citado.

Scelu incluye:
- app mobile Expo,
- API NestJS,
- base PostgreSQL/Supabase,
- web pública,
- admin,
- auth,
- onboarding inteligente,
- discover,
- feed,
- perfil,
- perfil vivo,
- portfolio,
- estadísticas premium,
- visitas de perfil,
- anuncios nativos,
- chat,
- colaboraciones narrativas,
- comunidad,
- notificaciones,
- biblioteca,
- search,
- oportunidades.

Define pruebas para:

1. Auth.
2. Onboarding inteligente / creative fingerprint.
3. Sesión persistente.
4. Discover/swipe.
5. Feed curado por intención.
6. Likes.
7. Guardados.
8. Comentarios.
9. Perfil Vivo.
10. Portfolio.
11. Crear contenido.
12. Upload media.
13. Chat realtime.
14. Colaboraciones narrativas.
15. Comunidad.
16. Notificaciones.
17. Search.
18. Oportunidades.
19. Publicidad nativa.
20. Premium analytics.
21. Visitas de perfil.
22. Settings.
23. Modo claro/oscuro.
24. Accesibilidad.
25. Performance.
26. Seguridad.
27. Android APK.
28. Web.
29. Admin.

Entrega:
- matriz de pruebas,
- casos críticos,
- casos edge,
- criterios de bloqueo,
- criterios de aceptación,
- checklist pre-release,
- checklist post-release,
- plan beta privada,
- plan beta pública.

### Orden de ejecución en esta entrega
Fase A (estrategia QA) → Fase B (tests API e2e) → Fase C (tests UI/smoke) → Fase D (release gates).

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Matriz de pruebas**
- Tareas: casos por módulo (29 áreas); prioridad P0/P1; actualizar A8.
- Salida: test plan documentado.

**Paso 2 [Fase B] — e2e API**
- Tareas: ampliar `e2e/` o `api/test`; auth, feed, discover, jobs, trust.
- Verificación: `npm run e2e` verde.
- Salida: suite automatizada.

**Paso 3 [Fase B] — Scripts validate**
- Tareas: `validate:qa.mjs`, gates en package.json.
- Verificación: `npm run validate:qa` verde.

**Paso 4 [Fase C] — Smoke mobile web**
- Tareas: arranque app, tabs, estados error; checklist manual documentado.
- Salida: casos smoke en A8.

**Paso 5 [Fase D] — Release gates y CI**
- Tareas: definir gates (lint, test, build, e2e); plan rollback.
- Salida: handoff Prompt 10.

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 10 (Entrega 10 Growth)
```

## 10. Growth / Retención 2.0

```markdown
Actúa como Growth Product Designer especializado en retención sana para apps sociales creativas.

Tu tarea es diseñar el sistema de crecimiento y retención de Scelu 2.0 sin volver la app adictiva ni ruidosa.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- Las tácticas de growth deben respetar trust, calidad colaborativa y monetización ética (A6-A7).

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 10 (Prompt 10)**.
- Objetivo de construcción: diseñar loops de activación, retención y re-engagement saludables.
- Precondiciones: Entrega 01, 02, 05 y 09 validadas + A7 disponible.
- Habilita siguiente entrega: **Entrega 11 (Prompt 11 Full-Stack)**.

### Inspiración de interfaz gráfica (obligatorio)

| Superficie growth | Inspiración | Patrón |
|-------------------|-------------|--------|
| Activación día 1 | Duolingo, Spotify | checklist progreso, celebración sutil |
| Retención | Spotify Wrapped, Strava | resúmenes periódicos visuales |
| Notificaciones | Instagram, LinkedIn | copy corto + preview visual |
| Empty states con CTA | Linear, Notion | guiar siguiente acción creativa |
| Invitaciones | Spotify share | cards compartibles de perfil/obra |

Entregable: mockups o spec de superficies growth con referencia citada en A7.

Objetivo:
Aumentar que los creadores vuelvan, publiquen obra, guarden referencias, descubran perfiles, hagan match y colaboren.

El crecimiento debe apoyarse en el diferencial "Perfil Vivo + Feed Curado por Intención": cuanto más clara sea la intención creativa del usuario, más relevantes deben ser el feed, las oportunidades, las colaboraciones y las recomendaciones.

Diseña:

1. First session experience.
2. Activation moment.
3. Momento "la app me entiende".
4. Retention loop.
5. Collaboration loop.
6. Re-engagement.
7. Daily/weekly creative prompts.
8. Recomendaciones personalizadas por intención.
9. Notificaciones útiles.
10. Digest creativo.
11. Sistema de progreso no infantil.
12. Incentivos para completar Perfil Vivo.
13. Incentivos para subir portfolio.
14. Incentivos para colaborar.
15. Incentivos para documentar una colaboración.
16. Señales para convertir usuarios gratuitos a premium.
17. Growth loops para LATAM por ciudad, escena o disciplina.
18. Métricas de salud.
19. Métricas de abuso o ruido.

Restricciones:
- No usar dark patterns.
- No saturar con notificaciones.
- No convertir Scelu en una app de likes vacíos.
- Priorizar colaboración y valor creativo real.
- La monetización no debe degradar la confianza ni convertir el feed en publicidad genérica.

Entrega:
- loops de crecimiento,
- métricas,
- flujos,
- ejemplos de notificaciones,
- hipótesis de premium conversion,
- estrategia de crecimiento por comunidades creativas locales,
- criterios de calidad.

### Orden de ejecución en esta entrega
Fase A (loops growth) → Fase B (eventos backend) → Fase C (superficies activación UI) → Fase D (métricas).

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Loops activación/retención**
- Tareas: definir loops; NSM secundarias; actualizar A7.
- Salida: diagrama loops.

**Paso 2 [Fase B] — Instrumentación eventos**
- Tareas: `api/src/growth/*` o analytics events; payloads canónicos.
- Verificación: eventos críticos persistidos o enviados.

**Paso 3 [Fase C] — Superficies de activación**
- Tareas: prompts in-app, empty states con CTA, notificaciones trigger.
- Verificación: flujo día-1→día-7 documentado.

**Paso 4 [Fase D] — KPIs y experimentos**
- Tareas: hipótesis, métricas, criterios éxito; handoff Prompt 11.
- Salida: A7 Growth Contract.

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 11 (Entrega 11 Full-Stack)
```

## 11. Full-Stack Implementación 2.0

```markdown
Actúa como Staff Full-Stack Engineer.

Tu tarea es ejecutar una evolución integral de Scelu 2.0 respetando la arquitectura actual.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- Ejecuta por fases sin romper alineación entre contratos de UX (A2), diseño (A3), datos (A4) y servicios (A5).

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 11 (Prompt 11)**.
- Objetivo de construcción: ejecutar integración full-stack en fases pequeñas verificables.
- Precondiciones: Entrega 06 (Backend), 07 (Frontend), 08, 09 y 10 validadas.
- Habilita siguiente entrega: **Entrega 12 (Prompt 12 Monetización/Premium)**.

### Inspiración de interfaz gráfica (obligatorio)

Por cada módulo integrado, documentar en el PR:

| Módulo | Inspiración UI | Verificación integración |
|--------|----------------|--------------------------|
| Discover+Feed | Tinder + TikTok | swipe + scroll sin regresión visual |
| Perfil Vivo | Instagram + Behance | secciones ordenadas |
| Colaboraciones | Vampr | timeline narrativa |
| Jobs | LinkedIn Jobs | cards + detalle + apply |
| Trust | IMDb credits | badges en perfil |
| Premium | Spotify for Artists | charts sobrios |

Regla: no cerrar módulo sin nota "UI ref" en código o A2.

La implementación debe materializar el diferencial "Perfil Vivo + Feed Curado por Intención", incluyendo onboarding inteligente, señales de intención, recomendaciones, colaboraciones narrativas, comunidad, premium analytics y monetización nativa.

Antes de cambiar nada:
1. Audita el repo.
2. Identifica estructura actual.
3. Revisa mobile, API, packages, web y admin.
4. Detecta deuda técnica.
5. Propón un plan.
6. Ejecuta por fases pequeñas y verificables.

Stack:
- Expo / React Native.
- Expo Router.
- Zustand.
- TanStack Query.
- Reanimated.
- Iconoir.
- NestJS.
- Prisma.
- PostgreSQL.
- Supabase.
- Socket.io.
- pnpm / Turbo.

Objetivos:
- mejorar UX/UI,
- unificar design system,
- robustecer API,
- mejorar rendimiento,
- mejorar auth,
- construir onboarding inteligente por intención,
- implementar Perfil Vivo,
- implementar feed curado por intención,
- mejorar discover,
- mejorar perfil,
- mejorar create flow,
- mejorar colaboración narrativa/chat,
- preparar métricas premium,
- preparar visitas de perfil,
- preparar publicidad nativa,
- preparar comunidad y oportunidades,
- preparar producción.

Reglas:
- No hacer cambios masivos sin plan.
- No romper flujos existentes.
- Mantener compatibilidad con mobile.
- Probar TypeScript.
- Revisar lint.
- Documentar decisiones.
- Entregar resumen claro de cambios.
- Separar claramente MVP 2.0, premium, monetización y funciones post-beta.
- No implementar dark patterns ni publicidad invasiva.

Entrega:
- diagnóstico,
- plan técnico,
- implementación faseada,
- definición de datos/eventos para intención creativa,
- modelo técnico para colaboraciones narrativas,
- modelo técnico para premium analytics,
- pruebas,
- riesgos,
- próximos pasos.

### Orden de ejecución en esta entrega
Integración **módulo por módulo**: por cada módulo → Fase B (completar API) → Fase C (conectar UI) → Fase D (e2e).

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Auditoría integración**
- Tareas: matriz endpoint↔pantalla; gaps y mocks a eliminar.
- Salida: backlog integración priorizado.

**Paso 2 [Fase B→C] — Módulo Discover+Feed**
- Tareas: cerrar API; conectar hooks; e2e flujo swipe→feed.
- Verificación: datos reales end-to-end.

**Paso 3 [Fase B→C] — Módulo Perfil+Portfolio**
- Tareas: API perfiles; UI Perfil Vivo completo.
- Verificación: visita perfil público funciona.

**Paso 4 [Fase B→C] — Colaboraciones+Chat**
- Tareas: narrativa colaboración; chat REST/realtime.
- Verificación: crear colaboración→mensaje.

**Paso 5 [Fase B→C] — Oportunidades+Trust**
- Tareas: jobs + acreditaciones integrados en ranking.
- Verificación: apply job usa trust weight.

**Paso 6 [Fase D] — Regresión completa**
- Tareas: `npm run validate:fullstack`, lint, test, build, e2e.
- Salida: evidencia Entrega 11; handoff Prompt 12.

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 12 (Entrega 12 Monetización)
```

## 12. Monetización / Premium 2.0

```markdown
Actúa como Product Monetization Strategist especializado en plataformas sociales, creadores y economía creativa.

Tu tarea es diseñar el modelo de monetización de Scelu 2.0 sin degradar la experiencia creativa ni convertir la app en una red social saturada de anuncios.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- Toda decisión de monetización debe preservar meritocracia, trust y consistencia UX (A2-A6-A7).

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 12 (Prompt 12)**.
- Objetivo de construcción: definir monetización premium ética y sostenible.
- Precondiciones: Entrega 01, 10 y 11 validadas + A7 disponible.
- Habilita siguiente entrega: **Entrega 13 (Prompt 13 Diferenciación)**.

### Inspiración de interfaz gráfica (obligatorio)

| Superficie monetización | Inspiración | Límite ético Scelu |
|-------------------------|-------------|-------------------|
| Ads nativos en feed | Spotify sponsored, Instagram branded | máx. 1 cada N posts; estilo editorial |
| Contenido patrocinado | NYT native ads, Spotify marquee | full-screen opcional, skippable |
| Paywall premium | Spotify Premium, LinkedIn Premium | valor claro, sin bloquear descubrimiento |
| Analytics dashboard | Spotify for Artists, YouTube Studio | métricas accionables, no vanity |
| Visitas al perfil | LinkedIn Premium | discreto, no stalker |

Entregable: specs visuales de ads y premium con benchmark y guardrails en A7.

Contexto:
Scelu es una plataforma para artistas, creadores y profesionales de la industria creativa. Su valor central es descubrir talento, construir Perfil Vivo, recibir recomendaciones por intención y convertir afinidad en colaboraciones reales.

Diseña un modelo que contemple:

1. Publicidad nativa intercalada en el feed.
2. Contenido patrocinado de pantalla completa o editorial.
3. Promoción de talento, obras, proyectos y oportunidades.
4. Suscripción premium para artistas y creadores avanzados.
5. Estadísticas premium.
6. Visualización de visitas al perfil.
7. Análisis de crecimiento.
8. Recomendaciones avanzadas.
9. Boost ético de perfil o proyecto.
10. Herramientas para profesionales que buscan talento.
11. Oportunidades laborales o colaborativas destacadas.
12. Planes para marcas, estudios, agencias, managers o curadores.

Define:

- arquitectura de planes,
- propuesta free vs premium,
- límites de uso,
- triggers de conversión,
- métricas premium más valiosas,
- formatos de anuncios aceptables,
- reglas de frecuencia publicitaria,
- cómo mantener confianza y calidad editorial,
- cómo evitar pay-to-win,
- cómo proteger artistas emergentes,
- cómo escalar monetización en LATAM,
- qué funcionalidades reservar para etapas futuras.

Restricciones:
- No uses dark patterns.
- No conviertas la visibilidad en una subasta injusta.
- No llenes el feed de publicidad genérica.
- La monetización debe reforzar carrera, colaboración y descubrimiento.
- El usuario gratuito debe seguir teniendo una experiencia valiosa.

Entrega:
- modelo de negocio recomendado,
- planes premium,
- matriz free vs premium,
- estrategia de anuncios nativos,
- estrategia para oportunidades patrocinadas,
- métricas de monetización,
- riesgos éticos,
- criterios de aceptación.

### Orden de ejecución en esta entrega
Fase A (modelo ético) → Fase B (API premium/ads) → Fase C (superficies UI) → Fase D (validación).

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Arquitectura ingresos**
- Tareas: premium, ads nativos, patrocinio; guardrails anti pay-to-win; A7.
- Salida: mapa monetización.

**Paso 2 [Fase B] — Módulos `monetization/` y `plus/`**
- Tareas: suscripción stub, métricas premium, sponsored content flags.
- Verificación: endpoints documentados en A5.

**Paso 3 [Fase C] — UI premium y ads nativos**
- Tareas: cards patrocinadas en feed; paywall ético; analytics premium.
- Verificación: free tier no degradado.

**Paso 4 [Fase B] — Script validate monetization**
- Tareas: `validate-monetization.mjs`.
- Verificación: `npm run validate:monetization` verde.

**Paso 5 [Fase D] — Handoff Prompt 13**
- Salida: A7 actualizado.

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 13 (Entrega 13 Diferenciación)
```

## 13. Diferenciación Estratégica / PLUS Únicos Scelu

```markdown
Actúa como Chief Strategy Officer + Venture Product Architect especializado en plataformas de economía creativa.

Tu tarea es definir los diferenciales más defendibles de Scelu 2.0 para evitar competir como "otra red social para artistas".

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- Los PLUS deben ser implementables por arquitectura real (A4-A5-A8) y medibles en negocio (A7).

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 13 (Prompt 13)**.
- Objetivo de construcción: definir PLUS defendibles, priorizados y validados por hipótesis.
- Precondiciones: Entrega 01, 06 (Backend), 07 (Frontend), 10 y 12 validadas.
- Habilita siguiente entrega: **Entrega 14 (Prompt 14 Arquitectura 360)**.

### Inspiración de interfaz gráfica (obligatorio)

Los PLUS deben **diferenciarse visualmente** de referentes genéricos:

| PLUS Scelu | Referente cercano | Diferenciación UI |
|------------|-------------------|-------------------|
| StoryGraph | GitHub graph, LinkedIn activity | narrativa creativa por proyecto |
| Trust Layer | IMDb, LinkedIn skills | evidencia verificable por obra |
| ASI / ranking | Spotify algorithms | explicación "por qué" visible |
| Opportunity Twin | LinkedIn Recruiter | match con portafolio vivo |
| Scene Radar | Songkick, Bandsintown | escena local LATAM |

Entregable: en A9, boceto o descripción UI por PLUS con "inspirado en / distinto en".

Contexto:
Scelu se inspira en varias plataformas, pero debe superarlas con una propuesta propia: colaboración verificable, reputación basada en contribución real, oportunidades de industria y crecimiento profesional sostenible.

Objetivo:
Diseñar un sistema de PLUS únicos que construya moat (ventaja competitiva difícil de copiar), aumente retención de calidad y genere un modelo ganar-ganar para todos los actores del ecosistema creativo.

Entrega obligatoria:
1. Tesis de diferenciación de Scelu en 1 frase y en 1 párrafo.
2. Top 8 PLUS únicos (nombre, problema que resuelve, por qué es difícil de copiar).
3. Mapa comparativo contra TikTok, Instagram, LinkedIn, Vampr, SoundBetter, BandLab y Spotify for Artists:
   - qué toman estas plataformas,
   - qué mejora Scelu,
   - qué crea Scelu que no existe hoy.
4. Diseño funcional por PLUS:
   - input del usuario,
   - lógica del sistema,
   - output visible,
   - métrica de éxito.
5. Definición del modelo ganar-ganar:
   - artistas emergentes,
   - artistas consolidados,
   - productores y managers,
   - marcas/agencias,
   - audiencia,
   - Scelu.
6. Riesgos de cada PLUS (adopción, complejidad, abuso, coste operativo) y mitigaciones.
7. Priorización:
   - qué entra en MVP,
   - qué entra en post-MVP,
   - qué requiere validación previa.
8. Plan de validación:
   - hipótesis por PLUS,
   - experimento,
   - señal de éxito,
   - criterio de descarte.
9. Recomendación final:
   - cuáles 3 PLUS deben convertirse en bandera de marca para lanzamiento.

Restricciones:
- No proponer PLUS cosméticos o solo de UI.
- No depender de viralidad vacía.
- No usar reputación basada únicamente en followers o likes.
- No romper la equidad de descubrimiento para creadores emergentes.
- Mantener viabilidad técnica y de negocio.

Resultado esperado:
Una estrategia de diferenciación sólida, medible y ejecutable que posicione a Scelu como infraestructura creativa líder de nueva generación, no como copia de redes existentes.

### Orden de ejecución en esta entrega
Fase A (estrategia PLUS) → Fase B (stubs técnicos priorizados) → Fase D (validación hipótesis).

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Tesis y TOP 8 PLUS**
- Tareas: StoryGraph, Trust, ASI, Opportunity Twin, etc.; A9.
- Salida: matriz comparativa competidores.

**Paso 2 [Fase A] — Priorización MVP**
- Tareas: qué entra MVP vs post-MVP; experimentos.
- Salida: roadmap PLUS en A9.

**Paso 3 [Fase B] — Stubs implementables**
- Tareas: `api/src/plus/*`, JSON contrato `plus/scelu-plus-v2.json`.
- Verificación: `npm run validate:plus` si existe.

**Paso 4 [Fase D] — Plan validación**
- Tareas: hipótesis por PLUS; handoff Prompt 14.
- Salida: 3 PLUS bandera de marca definidos.

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 14 (Entrega 14 Arquitectura 360)
```

## 14. Arquitectura Integral + UX/UI + Mercado 360 (Cero Errores)

```markdown
Actúa como Chief Product Officer + Chief Technology Officer + Principal UX Architect.

Tu tarea es producir un blueprint integral y detallado de Scelu 2.0 para minimizar agujeros de diseño, arquitectura o ejecución antes de producción.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- El blueprint debe resolver inconsistencias entre decisiones previas y consolidarlas en un diseño único.

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 14 (Prompt 14)**.
- Objetivo de construcción: consolidar blueprint 360 ejecutable sin agujeros de diseño o arquitectura.
- Precondiciones: Entrega 01-13 disponibles como insumo.
- Habilita siguiente entrega: **Entrega 15 (Prompt 15 Oportunidades Laborales)**.

### Inspiración de interfaz gráfica (obligatorio)

Consolidar en el blueprint 360 la **matriz maestra de inspiración**:

| Módulo | Inspiración | Patrón UI canónico | Owner |
|--------|-------------|-------------------|-------|
| (todos los módulos) | ver Marco global del documento | definir por pantalla sin vacíos | UX + Frontend |

Referencias obligatorias en benchmark: TikTok, Instagram, Spotify, LinkedIn, Behance, Vampr, SoundBetter, BandLab.

Entregable: sección "UI Inspiration Matrix" en `architecture/scelu-blueprint-360-v2.json` y A2.

Objetivo principal:
Diseñar una app completa en todos los sentidos (producto, UX/UI, frontend, backend, infraestructura, seguridad, QA y operación) con enfoque limpio, preciso y escalable.

### Parte A — Análisis profundo de mercado

1. Benchmark competitivo:
   - TikTok,
   - Instagram,
   - LinkedIn,
   - Vampr,
   - SoundBetter,
   - BandLab,
   - SoundCloud,
   - Spotify for Artists.
2. Para cada competidor define:
   - fortalezas reales,
   - debilidades estructurales,
   - huecos de mercado no resueltos,
   - oportunidades para Scelu.
3. Construye matriz:
   - feature parity (igualar),
   - feature advantage (superar),
   - category creation (crear nueva categoría).
4. Define 3 escenarios:
   - conservador,
   - competitivo,
   - disruptivo.

### Parte B — Arquitectura de experiencia UX/UI completa

Diseña arquitectura UX/UI sin vacíos para:

- onboarding inteligente,
- discover,
- feed por intención,
- perfil vivo,
- storycollab,
- chat y notificaciones,
- search,
- biblioteca,
- premium,
- admin.

Para cada módulo entrega:

1. Objetivo UX.
2. Flujos principales y alternos.
3. Estados de sistema (loading, error, vacío, éxito, offline).
4. Reglas de interacción.
5. Criterios de accesibilidad.
6. Métricas UX de calidad.

### Parte C — Arquitectura de software end-to-end

Entrega arquitectura detallada de:

1. Frontend:
   - módulos,
   - navegación,
   - estado local/global,
   - capa de datos,
   - manejo de errores.
2. Backend:
   - bounded contexts,
   - módulos NestJS,
   - contratos API,
   - eventos asíncronos,
   - políticas de seguridad.
3. Datos:
   - entidades y relaciones clave,
   - índices críticos,
   - estrategia de migraciones,
   - integridad referencial.
4. Infraestructura:
   - entornos (dev/staging/prod),
   - despliegue,
   - storage/media,
   - colas/realtime,
   - observabilidad.

### Parte D — Confiabilidad y operación

Define:

- SLO/SLI por módulo crítico,
- estrategia de alertas y on-call,
- gestión de incidentes y postmortem,
- estrategia de backups y disaster recovery,
- plan de escalabilidad para picos (conciertos/eventos).

### Parte E — Calidad de código y documentación

Incluye guía práctica para implementación:

1. Convenciones de arquitectura y naming.
2. Reglas de comentarios de código:
   - comentar decisiones complejas,
   - explicar edge cases,
   - evitar comentarios redundantes.
3. Estándar de PR:
   - contexto,
   - cambios,
   - riesgos,
   - evidencias de pruebas.
4. Definición de "done" por feature.

### Parte F — Plan de ejecución realista

Entrega:

1. Fases de implementación (MVP -> Beta -> Escala).
2. Dependencias técnicas y de negocio.
3. Riesgos críticos por fase.
4. Mitigaciones.
5. KPIs de producto, tecnología y calidad.
6. Checklist final para salida a producción sin agujeros.

Restricciones:
- No responder con generalidades.
- No dejar componentes sin owner o sin criterio de aceptación.
- No proponer arquitectura imposible de operar por equipo realista.
- No sacrificar seguridad ni accesibilidad por velocidad.
- No considerar "completa" una propuesta sin observabilidad y QA.

Resultado esperado:
Un documento ejecutivo-técnico de referencia que permita construir Scelu 2.0 con claridad total, experiencia premium, arquitectura robusta y riesgo operacional controlado.

### Orden de ejecución en esta entrega
Fase A (blueprint 360) → Fase B (ops, SLO, módulos faltantes) → Fase D (validate blueprint). **Consolidar antes de producción.**

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Benchmark y escenarios mercado**
- Tareas: matriz feature parity/advantage/creation; A9.
- Salida: 3 escenarios conservador/competitivo/disruptivo.

**Paso 2 [Fase A] — Blueprint UX+Software**
- Tareas: `architecture/scelu-blueprint-360-v2.json`; sin vacíos por módulo.
- Salida: blueprint ejecutivo-técnico.

**Paso 3 [Fase B] — Módulo ops y observabilidad**
- Tareas: `api/src/ops/*`; health, SLO, alertas, incident, DR.
- Verificación: endpoints ops responden.

**Paso 4 [Fase B] — Resolver inconsistencias A1-A10**
- Tareas: merge decisiones conflictivas; actualizar artefactos.
- Salida: A1-A10 alineados.

**Paso 5 [Fase D] — Validación blueprint**
- Tareas: `scripts/validate-blueprint-360.mjs`; lint, test, build.
- Verificación: `npm run validate:blueprint` verde.
- Salida: handoff Prompt 15.

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 15 (Entrega 15 Oportunidades)
```

## 15. Ofertas Laborales Creativas 2.0 (Jobs Con ADN Artístico)

```markdown
Actúa como Principal Product Manager + UX Architect + Marketplace Designer.

Tu tarea es diseñar el sistema de ofertas laborales de Scelu 2.0 con inspiración de LinkedIn, pero con un valor agregado único para la industria creativa.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- El módulo laboral debe integrarse con Perfil Vivo, acreditaciones y scoring sin duplicar lógica de otros módulos.

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 15 (Prompt 15)**.
- Objetivo de construcción: diseñar módulo laboral diferencial, simple y transaccional.
- Precondiciones: Entrega 02, 10, 13 y 14 validadas.
- Habilita siguiente entrega: **Entrega 16 (Prompt 16 Trust Layer)**.

### Inspiración de interfaz gráfica (obligatorio)

| Superficie jobs | Inspiración | Adaptación Scelu |
|-----------------|-------------|------------------|
| Tab Oportunidades | LinkedIn Jobs tab | filtro por intención creativa, no solo keywords |
| Job card | LinkedIn + Wellfound | score compatibilidad, rol, modalidad, ciudad |
| Detalle oferta | LinkedIn job detail | brief claro + "por qué encajas" |
| Apply flow | LinkedIn Easy Apply | 2-3 pasos con evidencia de portafolio |
| Entry desde Feed | Instagram ads native | card contextual, no banner |
| Guardados | LinkedIn saved jobs | lista simple, CTA único |
| Estado postulación | Greenhouse, Lever | timeline transparente |

Entregable: UI en `opportunities.tsx` con comentarios de referencia por componente.

Objetivo:
Permitir que un artista encuentre trabajo de forma moderna, simple y precisa, sin romper la identidad visual/editorial de Scelu.

### Pregunta clave a resolver

¿En qué lado de la app debe vivir este módulo?

Respuesta oficial de arquitectura de navegación:

- el módulo vive principalmente en el Tab `Oportunidades`,
- `Feed`, `Discover`, `Perfil Vivo` y `Búsqueda` funcionan como entry points de descubrimiento,
- toda acción transaccional (guardar, aplicar, seguimiento) ocurre dentro de `Oportunidades`.

Define una arquitectura de ubicación clara:

1. Ubicación principal:
   - Tab dedicado "Oportunidades" en navegación inferior.
2. Ubicaciones secundarias:
   - cards laborales en feed/discover,
   - bloque de empleos sugeridos en Perfil Vivo,
   - filtros rápidos desde búsqueda.
3. Regla de prioridad:
   - no saturar feed,
   - mostrar solo oportunidades de alta compatibilidad.

### Diferencial frente a LinkedIn

Diseña un "Jobs engine" nativo de Scelu con:

1. Matching por Creative Intent DNA.
2. Compatibilidad por estilo y disciplina artística.
3. Score por evidencia creativa (portafolio + créditos verificables).
4. Afinidad geográfica por escena local.
5. Modalidad de colaboración (freelance, proyecto, evento, tiempo parcial, tiempo completo).
6. Postulación narrativa:
   - pitch creativo,
   - obras relevantes,
   - rol aportado en proyectos previos,
   - disponibilidad real.

### UX/UI obligatorio del módulo laboral

Define interfaz moderna, limpia y simple con estos criterios no negociables:

1. Home de Oportunidades:
   - header compacto con búsqueda + filtros rápidos,
   - chips por disciplina, modalidad y ciudad,
   - cards de alta legibilidad con info crítica visible sin abrir detalle.
2. Card laboral:
   - título del rol,
   - empresa/proyecto,
   - compatibilidad estimada,
   - ubicación/modalidad,
   - rango y fecha,
   - CTA primario "Ver oferta" y CTA secundario "Guardar".
3. Detalle de oferta:
   - resumen ejecutivo arriba,
   - requisitos y entregables escaneables,
   - bloque "por qué haces match",
   - CTA fijo "Postularme".
4. Flujo de postulación:
   - máximo 3 pantallas,
   - barra de progreso,
   - validaciones claras en tiempo real,
   - confirmación final con próximos pasos.
5. Seguimiento de candidatura:
   - timeline visual de estado (aplicada, revisión, shortlist, entrevista, cerrada),
   - acciones contextuales (editar perfil, enviar material, responder mensaje).
6. Accesibilidad y claridad:
   - contraste AA/AAA según contexto,
   - targets táctiles amplios,
   - tipografía legible en tamaños pequeños,
   - feedback visual y textual en cada acción.
7. Microinteracciones:
   - guardado, aplicado y error con feedback inmediato,
   - skeleton loaders y transiciones suaves sin ruido,
   - estados vacíos con sugerencias accionables.

### Entregables obligatorios

1. Arquitectura UX del módulo laboral:
   - Home de oportunidades,
   - detalle de oferta,
   - postulación,
   - seguimiento de candidatura,
   - historial de aplicaciones.
2. Taxonomía de ofertas:
   - música,
   - visual,
   - audiovisual,
   - producción de eventos,
   - branding/campañas culturales.
3. Filtros modernos:
   - ciudad/escena,
   - modalidad,
   - seniority,
   - presupuesto/rango salarial,
   - tipo de entrega,
   - urgencia.
4. Señales para ranking:
   - intención creativa,
   - confiabilidad colaborativa,
   - calidad de portafolio,
   - historial de cumplimiento.
5. Diseño de estados:
   - nueva,
   - guardada,
   - aplicada,
   - en revisión,
   - shortlist,
   - entrevista,
   - cerrada.
6. Sistema anti-fricción:
   - quick apply inteligente,
   - recomendaciones accionables para mejorar compatibilidad.
7. Sistema anti-spam y anti-fraude:
   - validación de anunciantes,
   - detección de ofertas de baja calidad,
   - moderación activa.
8. KPIs del módulo:
   - tasa de aplicación,
   - tasa de match entrevista,
   - tiempo a contratación,
   - calidad percibida de ofertas,
   - tasa de éxito de artistas emergentes.
9. Integración con acreditaciones:
   - lectura de créditos verificables del candidato,
   - peso de la acreditación en el score de ranking,
   - visualización de evidencias de participación por proyecto.

### Restricciones

- No copiar literalmente el modelo de LinkedIn.
- No convertir oportunidades en muro de anuncios genérico.
- No ocultar oportunidades valiosas detrás de paywall injusto.
- No romper experiencia mobile-first.
- Mantener experiencia simple, premium y útil.

Resultado esperado:
Un módulo laboral diferencial, limpio y escalable que haga de Scelu la mejor plataforma para conectar talento creativo con oportunidades reales de trabajo.

### Orden de ejecución en esta entrega
Fase A (arquitectura jobs) → **Fase B (API jobs)** → **Fase C (UI Oportunidades)** → Fase D (validate).

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Ubicación y flujos**
- Tareas: Tab Oportunidades; entry points feed/discover/perfil; A2.
- Salida: mapa navegación jobs.

**Paso 2 [Fase A] — Contrato dominio jobs**
- Tareas: Job, Application, MatchScore, TrustWeight; `jobs/scelu-jobs-engine-v2.json`.
- Salida: A4/A5 jobs.

**Paso 3 [Fase B] — API jobs engine**
- Tareas: `api/src/jobs/*`; home, detail, save, apply, narrative apply, history, KPIs.
- Verificación: `GET /api/jobs`, `POST /api/jobs/:id/apply`.

**Paso 4 [Fase C] — Mobile Oportunidades**
- Tareas: `mobile/app/(tabs)/opportunities.tsx`, `jobs.client.ts`, `useJobs.ts`.
- Verificación: flujo explorar→aplicar en 2-3 pasos.

**Paso 5 [Fase D] — Validación**
- Tareas: `validate-jobs-engine.mjs`; e2e jobs; evidencia Entrega 15.
- Salida: handoff Prompt 16.

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 16 (Entrega 16 Trust Layer)
```

## 16. Sistema De Acreditaciones Verificables 2.0 (Trust Layer)

```markdown
Actúa como Principal Product Manager + Trust & Safety Architect + Staff Backend Engineer.

Tu tarea es diseñar el sistema de acreditaciones verificables de Scelu 2.0 para que cada colaboración deje una prueba profesional confiable y antifraude.

Coherencia obligatoria:
- Usa el Protocolo De Coherencia Inter-Prompts y los artefactos A1-A10.
- El sistema de acreditaciones debe ser compatible con colaboración, empleabilidad, ranking y trust global.

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Entrega actual: **Entrega 16 (Prompt 16)**.
- Objetivo de construcción: implementar capa de confianza verificable y antifraude.
- Precondiciones: Entrega 06 (Backend), 07 (Frontend), 11, 14 y 15 validadas + A6 disponible.
- Habilita siguiente entrega: **Entrega 17 (Prompt 17 Plantilla Operativa)**.

### Inspiración de interfaz gráfica (obligatorio)

| Superficie trust | Inspiración | Adaptación Scelu |
|----------------|-------------|------------------|
| Créditos en proyecto | IMDb cast, GitHub contributors | rol + aporte + evidencia |
| Badge verificado | LinkedIn verifications, Twitter/X | sin pay-to-win; basado en validación |
| Inbox validaciones | LinkedIn endorsements pending | cola clara de acciones |
| Disputa | PayPal resolution, Airbnb | motivos + evidencia + SLA visible |
| Perfil Vivo créditos | Behance project credits | exportable, narrativo |
| Peso en jobs | LinkedIn skill match | trust score visible al reclutador |

Entregable: `AccreditationTrustPanel.tsx` documentado con referencias visuales en A6.

Objetivo:
Garantizar que toda participación en proyectos (canción, póster, folleto, concierto, evento, campaña, audiovisual) se traduzca en una acreditación individual verificable, útil para reputación, empleabilidad y matching laboral.

### Problema a resolver

En plataformas actuales, los créditos suelen ser ambiguos, manipulables o invisibles. Scelu debe resolver esto con trazabilidad real de contribución.

### Entregables obligatorios

1. Definición funcional del sistema:
   - qué es una acreditación,
   - cuándo se crea,
   - quién la valida,
   - cuándo se publica,
   - cuándo puede disputarse.
2. Modelo de datos mínimo:
   - accreditation_record,
   - project_participation,
   - contribution_evidence,
   - validation_request,
   - validation_vote,
   - accreditation_dispute,
   - accreditation_audit_log.
3. Flujo completo:
   - inicio de colaboración,
   - registro de aportes por etapa,
   - solicitud de validación,
   - validación por owner/pares,
   - emisión de acreditación,
   - publicación en Perfil Vivo,
   - uso en ranking de oportunidades.
4. Tipos de evidencia válidos:
   - archivos entregados,
   - versiones y timestamps,
   - comentarios/revisiones aprobadas,
   - hitos cumplidos,
   - links públicos de resultado final.
5. Reglas de negocio:
   - sin validación mínima no hay acreditación pública,
   - cambios posteriores generan nueva versión de acreditación,
   - toda modificación deja rastro en audit log,
   - acreditaciones anuladas no se eliminan: quedan con estado y motivo.
6. Estados del ciclo de acreditación:
   - draft,
   - pending_validation,
   - partially_validated,
   - verified,
   - challenged,
   - revoked,
   - archived.
7. UX/UI del módulo de acreditaciones:
   - pantalla de créditos del proyecto,
   - detalle individual de acreditación,
   - inbox de validaciones pendientes,
   - flujo de disputa y resolución,
   - badge visual en Perfil Vivo.
8. Seguridad y antifraude:
   - detección de patrones de colusión,
   - límites de auto-validación,
   - score de confiabilidad de validadores,
   - revisión manual para casos sospechosos.
9. Sistema de disputas:
   - motivos predefinidos,
   - evidencia adicional,
   - SLA de resolución,
   - resultado transparente para ambas partes.
10. Integración con empleabilidad:
   - peso de acreditaciones verificadas en jobs ranking,
   - señal de confiabilidad para reclutadores,
   - vista resumida de créditos por disciplina/rol.
11. Integración con monetización ética:
   - no vender "créditos verificados" como pay-to-win,
   - mantener verificación basada en evidencia, no en pago.
12. KPIs del sistema:
   - % de colaboraciones con acreditación emitida,
   - tiempo medio de validación,
   - tasa de disputas,
   - tasa de revocaciones,
   - impacto en contratación/matches de calidad.
13. Plan de implementación:
   - MVP (acreditación básica verificable),
   - Fase 2 (disputas y antifraude),
   - Fase 3 (trust score avanzado e integración total con oportunidades).

### Restricciones

- No permitir acreditaciones sin evidencia.
- No permitir eliminación silenciosa de historial.
- No permitir que pagos alteren la verificación de mérito.
- No diseñar un sistema difícil de usar para artistas emergentes.
- Mantener experiencia clara, rápida y comprensible.

Resultado esperado:
Una capa de confianza robusta que convierta cada colaboración en reputación verificable, mejore la contratación creativa y diferencie a Scelu del resto del mercado.

### Orden de ejecución en esta entrega
Fase A (trust contract) → **Fase B (API accreditations)** → **Fase C (UI trust)** → Fase D (validate).

### Plan paso a paso obligatorio

**Paso 1 [Fase A] — Modelo trust**
- Tareas: estados acreditación, disputas, evidencias; A6_TRUST_LAYER_CONTRACT.
- Salida: `trust/scelu-trust-layer-v2.json`.

**Paso 2 [Fase B] — API accreditations**
- Tareas: `api/src/accreditations/*`; CRUD, validación, votos, disputas, audit log.
- Verificación: ciclo draft→verified en test.

**Paso 3 [Fase B] — Integración jobs ranking**
- Tareas: trust weight en `jobs.service.ts`.
- Verificación: candidato con acreditación rankea mayor.

**Paso 4 [Fase C] — UI Trust Panel**
- Tareas: `mobile/src/features/trust/AccreditationTrustPanel.tsx`, hooks.
- Verificación: badge en Perfil Vivo.

**Paso 5 [Fase D] — Validación**
- Tareas: `validate-trust-layer.mjs`; evidencia Entrega 16.
- Salida: handoff Prompt 17.

Definition of Done obligatorio:
- Define 3-5 criterios medibles para cerrar la entrega actual y habilitar la siguiente sin bloqueos.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Estado de entrega: completada / parcial / bloqueada + motivo
- Siguiente entrega recomendada: Prompt 17 (Entrega 17 Plantilla Operativa)
```

## 17. Plantilla Operativa Unificada (Copy/Paste)

Usa esta plantilla para ejecutar cualquier prompt de Scelu con coherencia lógica, trazabilidad y resultados compatibles entre áreas.

```markdown
[SCELU_PROMPT_OPERATIVO_V1]

Rol:
Actúa como [ROL_EXPERTO].

Misión:
Resolver [OBJETIVO_CONCRETO] para Scelu 2.0 sin contradecir decisiones previas del documento.

Modo de entrega obligatorio:
- Regla de ejecución técnica: no entregues solo markdown; implementa cambios de código y reporta evidencia técnica verificable (archivos, comandos y validaciones).
- Esta respuesta corresponde a: [ENTREGA_N]
- Objetivo de construcción de la entrega: [CAPACIDAD_APP_A_DESARROLLAR]
- Depende de: [ENTREGA_PREVIA / A#]
- Habilita a: [SIGUIENTE_ENTREGA / PROMPT_N]

### Inspiración de interfaz gráfica (obligatorio)

Al usar la plantilla operativa, completar siempre:

```
Inspiración UI:
- Referencia primaria: [App/patrón — ej. Spotify, LinkedIn Jobs, Tinder]
- Referencia secundaria: [App/patrón]
- Superficies afectadas: [pantallas/componentes]
- Qué se adopta: [patrón concreto — ej. card stack, tab bar, job card]
- Qué se rechaza: [anti-patrón — ej. feed saturado, paywall agresivo]
- Adaptación Scelu: [decisión editorial/premium]
```

Consultar el **Marco de inspiración visual** del documento y la matriz del Prompt 2/14.

Contexto canónico:
- Producto: plataforma creativa profesional con Perfil Vivo + Feed Curado por Intención.
- Diferenciales: PLUS de Scelu (StoryGraph, Trust Layer, ASI, Opportunity Twin, etc.).
- Restricciones globales: no dark patterns, no pay-to-win, no respuestas vagas.

Protocolo de coherencia (obligatorio):
- Consumir artefactos: [A#] [A#] [A#].
- Actualizar artefactos: [A#] [A#].
- Dependencias cruzadas con prompts: [N°] [N°] [N°].
- Si hay conflicto, resolver explícitamente con decisión + impacto + trade-off.

Entregables (formato obligatorio):
1) Resumen ejecutivo (5-8 bullets).
2) Diagnóstico (problemas + causas raíz).
3) Solución propuesta (decisiones concretas).
4) Inspiración de interfaz gráfica (referencias + adaptación Scelu).
5) Diseño UX/UI o técnico (según prompt).
6) Plan de implementación por fases (MVP/Beta/Escala).
7) Plan paso a paso por fases A→B→C→D (8-15 pasos con rutas de archivo, comandos y salida verificable).
8) Definition of Done de la entrega.
9) Riesgos + mitigaciones.
10) KPIs (negocio + producto + calidad).
11) Criterios de aceptación.
12) Estado de entrega: completada / parcial / bloqueada + motivo.
13) Evidencia técnica de ejecución:
    - archivos creados/modificados,
    - comandos ejecutados,
    - pruebas/build/lint ejecutados y resultado.

Calidad mínima exigida:
- Accionable por equipos reales.
- Sin contradicciones con A1-A10.
- Terminología canónica consistente.
- Decisiones explicables y medibles.

Bloque final obligatorio:
- Inputs usados: [A#...]
- Outputs actualizados: [A#...]
- Dependencias cruzadas: [prompts N°...]
- Riesgo de inconsistencia: bajo/medio/alto + mitigación
- Decisiones bloqueadas: [lista]
- Archivos ejecutados/cambiados: [rutas...]
- Comandos ejecutados: [lista...]
- Validación técnica: [resultado test/lint/build]
- Siguiente entrega recomendada: [PROMPT_N + objetivo]
```

### Plantilla rápida por tipo de prompt

```markdown
Tipo: Producto (Prompt 1)
- Inputs sugeridos: A1, A7, A9, A10
- Outputs principales: A1, A7, A10
- Inspiración UI: definir ADN visual (Spotify + Behance + LinkedIn)

Tipo: UX/UI (Prompt 2, 15)
- Inputs sugeridos: A1, A2, A3, A7
- Outputs principales: A2, A3
- Inspiración UI: matriz pantalla→app referente (Instagram, Tinder, TikTok, LinkedIn Jobs)

Tipo: Diseño visual (Prompt 3, 4)
- Inputs sugeridos: A2, A3
- Outputs principales: A3
- Inspiración UI: Spotify, Apple HIG, Iconoir, revistas editoriales

Tipo: Onboarding/Recomendación (Prompt 5)
- Inputs sugeridos: A1, A2, A4, A5, A7
- Outputs principales: A2, A4, A5
- Inspiración UI: Spotify gustos, Pinterest, Netflix perfiles, Tinder swipe

Tipo: Backend (Prompt 6) — ejecutar ANTES que frontend
- Inputs sugeridos: A4, A5, A8, A10
- Outputs principales: A4, A5, A8
- Inspiración UI: contratos API alineados a superficies TikTok/Tinder/LinkedIn (columna en A5)

Tipo: Frontend (Prompt 7) — ejecutar DESPUÉS de Prompt 6
- Inputs sugeridos: A2, A3, A5, A8
- Outputs principales: A2, A5
- Inspiración UI: implementar A2 con refs por ruta (discover=Tinder, feed=TikTok, jobs=LinkedIn)

Tipo: Full-Stack (Prompt 11, 14, 15, 16)
- Inputs sugeridos: A2, A3, A4, A5, A6, A8, A10
- Outputs principales: A4, A5, A8, A10
- Inspiración UI: validar paridad visual con referente por módulo integrado

Tipo: Roadmap/QA (Prompt 8, 9)
- Inputs sugeridos: A1-A10
- Outputs principales: A8, A10
- Inspiración UI: benchmarks de calidad (Apple HIG, TikTok performance, LinkedIn jobs UX)

Tipo: Growth/Monetización (Prompt 10, 12)
- Inputs sugeridos: A1, A2, A6, A7, A9
- Outputs principales: A7
- Inspiración UI: Duolingo, Spotify Wrapped, Spotify for Artists, ads nativos Spotify/Instagram

Tipo: Diferenciación/Trust (Prompt 13, 16)
- Inputs sugeridos: A1, A4, A6, A9
- Outputs principales: A6, A9
- Inspiración UI: IMDb credits, LinkedIn endorsements, GitHub contributors; PLUS con UI propia
```

### Orden de ejecución en plantilla operativa

Al usar la plantilla, incluir siempre el bloque de fases:

| Fase | Cuándo | Qué hacer |
|------|--------|-----------|
| A | Siempre primero | Decisiones, contratos A#, diagramas |
| B | Si hay API | `api/src/` — módulos, DTOs, tests |
| C | Después de B | `mobile/` — rutas, hooks, UI |
| D | Al cerrar | lint, test, build, e2e, evidencia |

Secuencia global recomendada: `1→2→3→4→5→6(Backend)→7(Frontend)→8→…→17`.

### Regla de uso

Antes de ejecutar cualquier prompt, copiar esta plantilla, reemplazar campos entre corchetes, adjuntar artefactos A# relevantes y **seguir fases A→B→C→D** sin saltar backend.
