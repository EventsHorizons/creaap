# A7 — Growth & Retention Contract

**Actualizado:** Entrega 10 (2026-07-15)  
**Informe:** [`ENTREGA_10.md`](./ENTREGA_10.md)  
**Certificación:** parcial (E09) — growth sin ads/ASI; cohorte privada

> Crecimiento por valor creativo y colaboraciones reales. Prohibido: dark patterns, spam, gamificación infantil.

---

## 1. Loops sanos (patrón central)

```
Intención (DNA)
  → Descubrir relevante
  → Guardar / conectar
  → Colaborar
  → Publicar resultado
  → Reputación / oportunidades
  → Volver por utilidad
```

| Loop | Señal | Superficie | Evitar |
|------|-------|------------|--------|
| Activación D1 | DNA / perfil / primer swipe útil | Onboarding flag, progress card | Forced tutorials endless |
| “Me entiende” | tips `dna-seed`, daily picks | Discover/Feed/Retention | Fake personalization |
| Retención | digest semanal, progreso profesional | RetentionHome | Streak addiction pressure |
| Colaboración | request→accept (NSM) | Connect/Collab | Spam requests |
| Re-engagement | return summary (>24h) | banner + notify útil | Push diarios vacíos |
| Premium ético | métricas avanzadas (flag) | futuro E12 | Paywall bloqueante NSM |

### Specs UI (inspiración citada)

| Superficie | Inspiración | Patrón Scelu |
|------------|-------------|--------------|
| Activación / progreso | Duolingo/Spotify (checklist) → **profesional** | “Presencia profesional” % señales — no XP |
| Digest | Spotify Wrapped / Strava light | “Tu resumen creativo” líneas + 1 CTA |
| Acciones sugeridas | Linear/Notion empty CTA | chips con razón útil |
| Welcome return | Apple/Spotify discrete | banner dismissible |
| Notifs retention | LinkedIn short | dedupe/día; milestones streak 3/7/14/30 |

---

## 2. Instrumentación de eventos

Persistencia: `RecommendationEvent` con `entityType = GROWTH`.

Servicio: `apps/api/src/modules/growth/`

| Evento | Origen | Notas |
|--------|--------|-------|
| `creative_dna_generated` / `_confirmed` | creative-identity | servidor |
| `session_check_in` | retention check-in | servidor |
| `first_follow` | interactions | once |
| `first_collaboration_request` | interactions | once |
| `first_collaboration_accepted` | collaborations | once ambos lados |
| `profile_progress_viewed` | mobile | client allowlist |
| `digest_opened` / `digest_cta_clicked` | mobile | client |
| `reengagement_clicked` / `notification_opened` / `premium_visited` | client | allowlist |

API:

| Método | Path |
|--------|------|
| GET | `/growth/progress` |
| GET | `/growth/digest` |
| POST | `/growth/events` |

También embebidos en `GET /retention/home` → `progress`, `digest`.

---

## 3. Sistema de progreso (no infantil)

Señales: identidad, disciplinas, DNA, portfolio c/media, primera publicación, colaboración aceptada.

Score = % señales completas. CTA = siguiente señal incompleta.

---

## 4. Digests & notificaciones

| Tipo | Cuándo | Anti-ruido |
|------|--------|------------|
| DAILY_PICK | nuevo día streak | 1/día |
| STREAK | 3/7/14/30 | once por hito |
| RETURN_SUMMARY | ≥24h away + actividad | 1/día |
| WEEKLY_PULSE | weekKey nuevo | lastRetentionDigestKey |
| SAVED_REMINDER | ≥3 saves | 1/día |
| OPPORTUNITY | nuevas CALL/PROJECT | 1/día |

Inline digest: GrowthDigestCard en RetentionHome.

---

## 5. Métricas

### Activación
- DNA calibrate rate (flag on)
- Tiempo a primer follow / collab request
- Progress score D1

### Retención
- D1/D7/D30 vía `session_check_in` cohorts
- Digest open rate
- Meaningful sessions (save/collab/match >0)

### Valor
- Collabs accepted (NSM)
- Saves / week
- dna-seed tip exposure

### Salud / abuso
- Notif disable rate (futuro prefs)
- Report rate
- Collab request/accept ratio (spam)
- No ASI badge / no ads en growth

---

## 6. LATAM

Segmentar análisis por: ciudad (`location`), disciplina, idioma ES/PT, escena.  
Tácticas: digests con oportunidades locales cuando `sceneRadarLatam` flag; crecimiento escena-a-escena antes que viral vacío.

---

## 7. Premium & monetización ética

Contrato canónico: [`A7_monetization_contract.md`](./A7_monetization_contract.md) (Entrega 12).

| Regla | Detalle |
|-------|---------|
| Free valioso | Discover / Feed / Collab / Chat **nunca** bloqueados por paywall |
| Premium vende | analytics, herramientas, productividad — **no** alcance ni reputación |
| Ads | solo free, flag `feedNativeSponsored` default off, label «Patrocinado» |
| Analytics | flag `premiumAnalytics` default off; owner-only |
| Eventos | `premium_visited`, `premium_converted` (allowlist growth) |

Gana: insights visitas, filtros profundos, priorización oportunidades — **sin** degradar free.  
Paywall = soft CTA en hub/settings; sin dark patterns.

---

## 8. Criterios calidad growth

- Cada CTA tiene razón concreta.  
- Máx. 1 banner re-engagement visible.  
- Notifs justificados + dedupe.  
- Progreso profesional ≠ puntos de juego.  
- Respeta A8 + certificación parcial.

---

## Referencia

Prompt 10 — Growth / Retención 2.0 · Prompt 12.5 — Monetización
