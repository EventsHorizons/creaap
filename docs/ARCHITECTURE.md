# Creaap / Scelu — Arquitectura (índice legacy)

> **Autoridad vigente:**  
> - Dominio: [`architecture/SCELU_3_PRODUCT_BLUEPRINT.md`](./architecture/SCELU_3_PRODUCT_BLUEPRINT.md)  
> - Sistema: [`architecture/SCELU_3_SYSTEM_ARCHITECTURE.md`](./architecture/SCELU_3_SYSTEM_ARCHITECTURE.md)  
> - IA (Creative Intelligence Engine): [`architecture/SCELU_3_AI_PLATFORM.md`](./architecture/SCELU_3_AI_PLATFORM.md)  
> - Frontend (Feature First): [`architecture/SCELU_3_FRONTEND_ARCHITECTURE.md`](./architecture/SCELU_3_FRONTEND_ARCHITECTURE.md)  
> - Design System (Visual Language): [`architecture/SCELU_3_DESIGN_SYSTEM.md`](./architecture/SCELU_3_DESIGN_SYSTEM.md)  
> Este archivo describe el **estado actual del monorepo** (strangler fase MVP). No redefine el dominio.

## Monorepo

```
creaap/
├── apps/
│   ├── api/          NestJS + Prisma + PostgreSQL + Socket.io  (= BFF+core modules hoy)
│   ├── mobile/       Expo + React Native + Expo Router
│   ├── web/          Next.js 15 — landing + perfiles públicos
│   └── admin/        Next.js 15 — panel moderación
├── packages/
│   └── types/        Tipos TypeScript compartidos
└── docs/
```

## Stack (hoy)

| Capa | Tecnología |
|------|------------|
| Mobile | Expo 52, Expo Router, Zustand, TanStack Query, Reanimated |
| API | NestJS 10, Prisma, PostgreSQL, Socket.io |
| Web/Admin | Next.js 15, Tailwind CSS |
| Auth | JWT híbrido app + Supabase (WS: app JWT — deuda E11) |
| Media | Dual debt → autoridad única en E11 / System Arch §12 |
| Realtime | Socket.io namespace `/realtime` |

## Target (System Architecture)

PostgreSQL · Redis · Kafka · OpenSearch · S3-compatible · Kubernetes/Helm · OTel — por fases (§25), no big-bang.

## Escalabilidad

Monolito modular → extraer servicios con **gate de escala** (System Arch §0, §25). No microservicios prematuros.

