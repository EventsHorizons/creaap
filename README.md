# Creaap — Ecosistema creativo para artistas

Monorepo completo: API, mobile, web pública y panel admin.

## Apps

| App | Puerto | Comando |
|-----|--------|---------|
| API (NestJS) | 3001 | `pnpm dev:api` |
| Mobile (Expo) | 8081 | `pnpm dev:mobile` |
| Web (Next.js) | 3000 | `pnpm dev:web` |
| Admin (Next.js) | 3002 | `pnpm dev:admin` |

## Setup rápido (Windows)

1. **Inicia Docker Desktop**
2. Ejecuta:
```bash
pnpm install
pnpm setup
```
3. En terminales separadas:
```bash
pnpm dev:api
pnpm dev:mobile
pnpm dev:web      # opcional
pnpm dev:admin    # opcional
```

## Cuentas

| Rol | Email | Password |
|-----|-------|----------|
| Demo creator | demo@creaap.app | demo12345 |
| Admin | admin@creaap.app | admin12345 |

## Funcionalidades

### Mobile
- Discover con scroll + swipe dual (like persona / interés contenido)
- Feed creativo + publicar (galería o URL)
- Perfiles, matches, chat en tiempo real (WebSocket)
- Library, colecciones, oportunidades
- Notificaciones in-app

### API
- Auth JWT + refresh
- Media upload (`POST /media/upload`)
- Recomendación basada en eventos
- WebSocket `/realtime` para chat
- Admin endpoints (`/admin/*`)
- Moderación (`/reports`)

### Web (`localhost:3000`)
- Landing, explorar creativos, perfiles públicos SEO
- Oportunidades públicas

### Admin (`localhost:3002`)
- Dashboard métricas
- Gestión usuarios (suspender)
- Moderación contenido y reportes

## Estructura

```
apps/
  api/       NestJS + Prisma + PostgreSQL
  mobile/    Expo + React Native
  web/       Next.js landing + perfiles
  admin/     Next.js panel admin
packages/
  types/     Tipos compartidos
docs/        Producto y arquitectura
```

## Scripts

```bash
pnpm dev          # Todas las apps en paralelo
pnpm build        # Build all
pnpm test         # Tests API
pnpm db:push      # Sync schema
pnpm db:seed      # Datos demo
pnpm setup        # Docker + DB + seed
```

## Mobile en dispositivo físico

Edita `apps/mobile/.env`:
```
EXPO_PUBLIC_API_URL=http://TU_IP_LOCAL:3001/api/v1
```

## Despliegue (próximo)

- API: Railway / Render + PostgreSQL (Neon)
- Web/Admin: Vercel
- Mobile: EAS Build
- Media: S3 + CloudFront

## Documentación

- [PRODUCT.md](./docs/PRODUCT.md)
- [ARCHITECTURE.md](./docs/ARCHITECTURE.md)
