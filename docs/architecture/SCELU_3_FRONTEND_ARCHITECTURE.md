# SCELU 3.0 — FRONTEND ARCHITECTURE

# Mobile Feature-First · Clean Architecture · Constitución Frontend

| Campo | Valor |
|-------|--------|
| **Versión** | **1.2.0** |
| **Fecha** | 2026-07-19 |
| **Estado** | Normativo · Migración **completada** · Shims **eliminados** |
| **App** | `apps/mobile` (Expo 52 · Expo Router 4) |
| **Dominio** | [Product Blueprint](./SCELU_3_PRODUCT_BLUEPRINT.md) v3.1 |
| **Ejecución** | [Implementation Playbook](./SCELU_3_IMPLEMENTATION_PLAYBOOK.md) · **EPIC-FE** |

---

## Jerarquía

1. Product Blueprint  
2. Este Frontend Architecture  
3. Implementation Playbook (actualizado FE-ADR-001)  
4. Código mobile  

**Regla:** `app/` = rutas Expo Router thin re-export. Lógica en `src/features/`.

---

## Estructura target

```
apps/mobile/
  app/                          # Expo Router — solo re-exports
  src/
    core/                       # API, config, providers bootstrap
    design-system/              # Tokens, theme, UI primitivos
    shared/                     # Cross-feature (utils, feedback, shells)
    features/                   # Una carpeta por dominio Scelu
      discover/
        domain/
        application/
        infrastructure/
        presentation/
```

## Alias TypeScript / Metro / Babel

| Alias | Path |
|-------|------|
| `@core/*` | `src/core/*` |
| `@design-system/*` | `src/design-system/*` |
| `@shared/*` | `src/shared/*` |
| `@features/*` | `src/features/*` |
| `@/*` | `src/*` (solo `lib/`, assets internos — no usar para dominio) |

`babel-plugin-module-resolver` en `babel.config.js` replica los alias para Metro en runtime.

## Clean Architecture por feature

```
presentation → application → domain ← infrastructure
```

- **domain:** TS puro — entities, ports, rules. Sin React/RN.
- **application:** use cases (opcional v1 si hook + repo basta).
- **infrastructure:** repositories, React Query, stores persistidos.
- **presentation:** screens, components, UI hooks.

## Migración (strangler)

| Fase | Entregable |
|------|------------|
| 0 | ADR, aliases, este doc |
| 1 | `core/`, `design-system/`, `shared/` + shims |
| 2 | Piloto `features/discover` |
| 3+ | auth, feed, profile, connect… |
| N | ~~Eliminar shims legacy~~ **Hecho (v1.2)** — imports canónicos + codemod |

### Post-migración (v1.2)

- Codemod `scripts/migrate-imports.mjs` — 185 archivos → `@core`, `@features`, `@design-system`, `@shared`
- Eliminados shims: `components/`, `hooks/`, `stores/`, `services/`, `config/`, `theme/`, `utils/`, `interactions/`, `navigation/safeGoBack`
- Piloto repository: `features/discover/infrastructure/repositories/discover-api.repository.ts`
- Tests: `npm run test` (Node test runner + tsx) — `normalize-profile.test.ts`
- Smoke: `npm run export:web` ✓

## ADRs

### FE-ADR-001 — Feature First reemplaza árbol plano

**Decisión:** Migrar `src/components/{domain}` → `src/features/{domain}/presentation`. Shims eliminados en v1.2; imports canónicos obligatorios.  
**Anula:** Playbook regla “no src/features paralelo” — ahora es el target.

### FE-ADR-002 — Expo Router permanece en app/

Rutas file-based no movibles; screens viven en features, routes re-exportan.

### FE-ADR-003 — React Query en infrastructure

Server state en `features/*/infrastructure/queries/`. Zustand solo client state.

### FE-ADR-004 — Sin Redux / Jotai

Zustand + React Query + Context mínimo.

---

## Checklist feature nueva

- [ ] Carpeta bajo `src/features/{name}/`  
- [ ] Screen en presentation; route thin en `app/`  
- [ ] API vía repository, no `apiFetch` en component  
- [ ] Tests domain/infra donde aplique  
- [ ] Barrel `index.ts`  
- [ ] Sin import circular cross-feature (usar `@shared`)  
