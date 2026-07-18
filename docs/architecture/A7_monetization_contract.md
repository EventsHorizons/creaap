# A7 — Monetization Contract (Creative Professional OS™)

**Actualizado:** Entrega 12 (2026-07-15)  
**Informe:** [`ENTREGA_12.md`](./ENTREGA_12.md)  
**Prompt:** `docs/prompts/12.5.md`  
**Estado:** slice parcial — flags default off; Stripe skeleton sin cobros

> Monetización ética: herramientas profesionales, no alcance comprado ni reputación de pago.

---

## 1. Principios

| Sí | No |
|----|-----|
| Analytics, productividad, colaboración estructurada | Likes / followers comprados |
| Visibilidad editorial contextual (boost ético) | Subasta pay-to-win de Discover |
| Ads nativos solo en free, etiquetados | Ads en premium / interrupciones agresivas |
| Free valioso y completo (NSM intacto) | Paywall que bloquee Discover/Feed/Collab/Chat |
| Cancelación y precios claros | Dark patterns / friction artificial |

---

## 2. Planes (USD)

| Plan | Mensual | Anual (~2 meses free) | Audiencia |
|------|---------|----------------------|-----------|
| **Free** | 0 | 0 | Todos |
| **Pro** | 12 | 120 | Freelancers / artistas |
| **Studio** | 29 | 290 | Equipos / bandas / estudios |
| **Business** | 79 | 790 | Marcas / agencias / labels |

Intervalos: `month` | `year`. Trial: diferido (no activo en slice).  
Cupones / upgrade / downgrade / cancelación: contratos en billing stub; UI portal cuando Stripe keys.

---

## 3. Matriz Free vs Premium (entitlements)

| Entitlement | Free | Pro | Studio | Business | Runtime E12 |
|-------------|------|-----|--------|----------|-------------|
| `core.nsm` (discover/feed/collab/chat) | ✓ | ✓ | ✓ | ✓ | siempre |
| `ads.free_feed` | ✓ (flag) | — | — | — | flag `feedNativeSponsored` |
| `analytics.studio` | preview | ✓ | ✓ | ✓ | flag `premiumAnalytics` |
| `portfolio.intelligence` | básico | ✓ | ✓ | ✓ | diferido UI profunda |
| `career.coach` | — | ✓ | ✓ | ✓ | **diferido E13** |
| `studio.project_hub` | — | — | ✓ | ✓ | **diferido** |
| `business.ats_crm` | — | — | — | ✓ | **diferido** |
| `marketplace.list` | — | ✓ | ✓ | ✓ | **contrato only** |
| `boost.ethical` | add-on | add-on | add-on | add-on | **diferido** |

Resolver: `EntitlementsService.resolve(userId)` → plan activo + set de keys.

---

## 4. Publicidad nativa

- Solo plan **Free**.
- Flag `feedNativeSponsored` default **false**.
- Ratio: `sponsoredFeedRatio` (default 20) → 1 slot cada N items orgánicos.
- Label obligatorio: **«Patrocinado»** (`SPONSORED_LABEL`).
- Formatos E12: Sponsored Opportunity / Sponsored Project (feed card).
- Nunca en rutas premium hub analytics (usuario Pro+ sin ads).

---

## 5. Boost ético (contrato)

Se vende visibilidad **compatible** (disciplina/escena/calidad), no reach absoluto.  
No implementado runtime en E12 — ver handoff E13.

---

## 6. Marketplace (contrato only)

Catálogo de servicios creativos (mix, diseño, foto, etc.), comisiones y pagos: **diferido**.  
Entitlement `marketplace.list` reservado; sin UI de checkout marketplace.

---

## 7. Creative Reputation™

No se compra con dinero. Señales = portfolio, collabs cerradas, verificación, cumplimiento.  
E12 mantiene `ReputationScore` existente; scoring engine nuevo diferido.

---

## 8. Triggers de conversión (sanos)

- Completar CreativeDNA → preview analytics.
- Querer métricas de portfolio / audiencia.
- Escalar colabs / Project Hub (Studio).
- Contratar talento (Business).

**Prohibido:** bloquear NSM, spam modal al login, “soft lock” de Discover.

Eventos growth: `premium_visited`, `premium_converted` (allowlist).

---

## 9. Billing técnico

| Endpoint | Comportamiento |
|----------|----------------|
| `GET /monetization/plans` | catálogo estático |
| `GET /monetization/me` | plan + entitlements |
| `POST /billing/checkout-session` | Stripe si keys; si no `provider: none` stub |
| `POST /billing/webhook` | firma Stripe cuando configurada |
| `POST /billing/portal` | stub / Stripe Customer Portal |

Env: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_*` (opcionales).

---

## 10. Métricas

### Negocio
MRR, ARR, ARPU, LTV, CAC, churn, free→pro conversion, mix month/year.

### Creador
Visitas perfil, contactos, collabs, oportunidades, calidad portfolio/reputación.

### Salud
Reportes de ads, fatiga feed, percepción pay-to-win, satisfacción free, trust premium.

---

## 11. DoD E12 (slice)

1. Premium analytics + hub existen y son owner/flag-gated.
2. NSM free no gated; flags ads/premium default off.
3. Ads intercalados + label detrás de flag.
4. Billing skeleton + entitlements sin keys.
5. Este contrato + `validate:monetization` verde.

---

## Referencia

Prompt 12.5 — Creative Professional OS™ · Constitución Prompt 00 · Growth A7
