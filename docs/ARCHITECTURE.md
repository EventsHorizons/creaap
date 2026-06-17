# Creaap — Arquitectura

## Monorepo

```
creaap/
├── apps/
│   ├── api/          NestJS + Prisma + PostgreSQL + Socket.io
│   ├── mobile/       Expo + React Native + Expo Router
│   ├── web/          Next.js 15 — landing + perfiles públicos
│   └── admin/        Next.js 15 — panel moderación
├── packages/
│   └── types/        Tipos TypeScript compartidos
└── docs/
```

## Stack

| Capa | Tecnología |
|------|------------|
| Mobile | Expo 52, Expo Router, Zustand, TanStack Query, Reanimated |
| API | NestJS 10, Prisma, PostgreSQL, Socket.io |
| Web/Admin | Next.js 15, Tailwind CSS |
| Auth | JWT access + refresh |
| Media | Multer → local uploads (MVP) → S3 prod |
| Realtime | Socket.io namespace `/realtime` |

## Módulos API

auth, users, profiles, discovery, swipes, feed, collections, matches, chat (+ gateway), media, notifications, moderation, admin, opportunities, health

## Navegación mobile

Root → (auth) | (onboarding) | (tabs): discover, feed, connect, library + FAB create

## Recomendación

Señales: PROFILE_LIKE, CONTENT_INTEREST, SAVE, dwell time, disciplinas/intereses compartidos, exploration noise.

## Escalabilidad

Monolito modular → extraer recommendation, media, chat cuando escale.
