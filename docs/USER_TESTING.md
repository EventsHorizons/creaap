# Creaap — Plan de pruebas con usuarios (v0.1)

## Objetivo de las sesiones

Validar que usuarios creativos **entienden la app en < 30 segundos**, completan acciones core sin ayuda, y **quieren volver**.

No medir features nuevas — medir **comprensión, confianza, fluidez e interés**.

---

## Perfil de participantes

- 5–8 creativos (fotografía, música, diseño, motion, escritura)
- Mix: 50% familiarizados con apps sociales, 50% no técnicos
- Dispositivo: iOS o Android con Expo Go, misma Wi‑Fi que el servidor de demo

---

## Setup del facilitador

1. API + seed corriendo
2. Cuenta demo disponible pero **no revelar credenciales** hasta que el usuario esté bloqueado
3. Grabación de pantalla (con consentimiento) o notas observacionales
4. Cronómetro para tareas cronometradas

---

## Escenarios y tareas (45–60 min / sesión)

### Bloque A — Primera impresión (5 min, sin instrucciones)

**Tarea:** "Abre la app y explora libremente."

**Observar:**
- ¿Entienden qué es Creaap?
- ¿Tocan Discover primero?
- ¿Encuentran gestos (swipe, scroll) solos?
- Expresiones de confusión o deleite

**Éxito:** Usuario interactúa con al menos 1 perfil en 2 min.

---

### Bloque B — Descubrimiento (10 min)

**Tareas guiadas (leer en voz alta):**
1. "Encuentra un creativo que te interese y guarda su perfil."
2. "Indica que te gusta un perfil."
3. "Si aparece un match, envía un mensaje."

**Métricas:**
- Tiempo hasta primer swipe exitoso
- ¿Usa long-press para guardar?
- ¿Completa flujo match → chat?

**Preguntas post-bloque:**
- ¿Qué significaba cada gesto?
- ¿Te sentiste en control?

---

### Bloque C — Contenido y perfil (10 min)

**Tareas:**
1. "Publica algo en el feed (texto o imagen)."
2. "Visita el perfil de alguien desde el feed."
3. "Encuentra lo que guardaste."

**Métricas:**
- Pasos hasta publicar (ideal ≤ 4)
- ¿Encuentra Library sin ayuda?

---

### Bloque D — Conexión (10 min)

**Tareas:**
1. "Revisa tus matches y abre una conversación."
2. "Envía un mensaje de colaboración desde un perfil."

**Métricas:**
- Tiempo hasta primer mensaje enviado
- Claridad de Connect vs Chat

---

### Bloque E — Cierre (10 min)

**Cuestionario rápido (1–5 escala):**

1. ¿Qué tan clara fue la navegación?
2. ¿La app se sintió rápida?
3. ¿Confiarías en usarla para conectar con otros creativos?
4. ¿Volverías mañana?
5. ¿Qué fue lo más confuso? (abierta)
6. ¿Qué fue lo mejor? (abierta)

**Pregunta clave:** "Si tuvieras que explicar Creaap a un amigo en una frase, ¿qué dirías?"

---

## Métricas de éxito (sesión completa)

| Métrica | Objetivo mínimo |
|---------|-----------------|
| Completa onboarding sin ayuda | ≥ 80% |
| Primer swipe en Discover | ≤ 3 min |
| Guarda al menos 1 item | ≥ 70% |
| Publica 1 post | ≥ 50% |
| Envía 1 mensaje | ≥ 60% |
| NPS informal (volvería) ≥ 4/5 | ≥ 60% |
| Abandonos por frustración | ≤ 1 por sesión |

---

## Checklist de fricción (facilitador)

Marcar si ocurre:

- [ ] No entiende gestos Discover
- [ ] Swipe no avanza / parece roto
- [ ] Error de red sin mensaje claro
- [ ] No encuentra Settings
- [ ] Library vacía sin explicación
- [ ] Chat no actualiza en vivo
- [ ] Textos en inglés mezclados
- [ ] Botón sin respuesta visible
- [ ] Demasiados pasos para publicar
- [ ] Desconfianza por aspecto "beta" o "demo"

---

## Script de introducción (30 seg)

> "Estamos probando Creaap, una app para descubrir creativos y colaborar. No hay respuestas correctas — queremos ver qué funciona y qué no. Piensa en voz alta mientras usas la app."

---

## Post-sesión (equipo)

1. Consolidar notas en `docs/QA_RELEASE.md` → sección "Feedback usuarios"
2. Priorizar fixes por frecuencia × severidad
3. No añadir features hasta cerrar bugs críticos de sesión

---

## Cuentas de prueba

| Rol | Email | Password |
|-----|-------|----------|
| Demo creativo | demo@creaap.app | demo12345 |
| Admin | admin@creaap.app | admin12345 |
| Showcase | elena@ / kai@ / noa@ creaap.app | demo12345 |

Usar cuentas showcase para simular matches entre participantes cuando sea posible.
