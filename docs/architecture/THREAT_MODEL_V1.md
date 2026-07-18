# Threat Model v1 — Scelu / Creaap

**Fecha:** 2026-07-15  
**Entrega:** 08  
**Alcance:** MVP → beta (mobile + Nest API + Supabase Auth + media + chat WS)

> Modelo inicial. No sustituye pentest (fase 16). Prioriza amenazas reales del repo.

---

## 1. Activos

| Activo | Criticidad |
|--------|------------|
| Cuentas + sesiones (JWT / Supabase) | Crítica |
| Perfiles, CreativeDNA, reputación/ASI | Alta |
| Chat / matches / collab requests | Alta |
| Media uploads | Alta |
| Admin / moderation | Crítica |
| Tokens push / email | Media |

---

## 2. Superficie de ataque

| Superficie | Controles actuales | Gap |
|------------|-------------------|-----|
| HTTP REST | JWT híbrido, Throttler 120/min, ValidationPipe, CORS | Sin Helmet |
| Socket.IO chat | JWT **solo app secret** | No parity Supabase |
| Media | size, ext, magic-bytes | Continuar antivirus later |
| Admin | AdminGuard | Auditoría acciones limitada |
| Mobile client | Flags, Secure storage patrón | Evitar secretos en EXPO_PUBLIC |

---

## 3. Amenazas prioritarias (STRIDE-lite)

| ID | Amenaza | Vector | Impacto | Mitigación roadmap |
|----|---------|--------|---------|-------------------|
| T09 | WS auth bypass / silent fail | Token Supabase en WS | Alto | Fase 7 SG-07 |
| T16 | Account takeover | Cred stuffing / sesión | Crítico | Fase 10 + throttle auth |
| T27 | IDOR chat/perfil | IDs predecibles | Alto | Guards + tests SG-16 |
| T18 | Malware upload | Media | Alto | Magic-bytes (hoy) + SG-10 |
| T14 | Collab spam | API flood | Medio | Throttle + SG-09 |
| T12 | Recs manipulation | Farm swipes | Medio | Rate + SG-08 |
| T01 | Credential leak | .env / logs | Crítico | SG-01, CI secrets |
| T11 | Scraping / abuse | Public enumerations | Medio | Throttle + auth |

---

## 4. Trust boundaries

```
[Mobile Expo] --HTTPS/JWT--> [Nest API] --Prisma--> [Postgres/Supabase]
       |                         |
       +------- Socket.IO -------+  (auth gap hoy)
                 |
            [Supabase Auth] (HTTP verified; WS pending)
```

---

## 5. Security gates (resumen)

Ver `docs/roadmap/scelu-roadmap-v2.json` → `phases[].securityGate` (SG-01…SG-17).

Validación: `pnpm validate:security-gates`

---

## 6. Incident response (draft)

1. Detectar (logs/alerts).  
2. Contener (revocar sesiones, flag kill-switch, rate tighten).  
3. Erradicar (patch).  
4. Recuperar (restore si data).  
5. Postmortem en ≤72h.

Contactos: definir en Entrega 09 / ops runbook.

---

## Referencia

- A5 Service Contract  
- ENTREGA_08  
- OWASP ASVS L1 subset (fase 16)
