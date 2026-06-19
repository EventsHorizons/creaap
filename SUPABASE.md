# Supabase integration — Creaap

Creaap uses **Supabase** as the managed backend layer: PostgreSQL, Auth, Storage, Realtime and Row Level Security. The NestJS API and Prisma remain the domain layer for business logic.

## Architecture

```
Mobile (Expo)
  ├─ @creaap/supabase client
  ├─ Supabase Auth (sessions, refresh)
  ├─ Supabase Storage (media uploads)
  ├─ Supabase Realtime (notifications, messages, likes, matches)
  └─ NestJS API (Bearer = Supabase JWT or legacy JWT)
        └─ Prisma → Supabase PostgreSQL
```

When `EXPO_PUBLIC_SUPABASE_URL` is **not** set, the app falls back to legacy JWT auth (`/auth/login`, `/auth/register`).

## Setup

### 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a project.
2. Copy from **Settings → API**:
   - Project URL → `EXPO_PUBLIC_SUPABASE_URL` / `SUPABASE_URL`
   - `anon` key → `EXPO_PUBLIC_SUPABASE_ANON_KEY`
   - JWT Secret → `SUPABASE_JWT_SECRET`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (server only, never in mobile)

### 2. Database

Point Prisma to Supabase Postgres (shared pooler, `aws-1-us-west-2`):

```env
# apps/api/.env
DATABASE_URL="postgresql://postgres.iaoayvwohiwuajffsrfn:[PASSWORD]@aws-1-us-west-2.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.iaoayvwohiwuajffsrfn:[PASSWORD]@aws-1-us-west-2.pooler.supabase.com:5432/postgres"
```

Run migrations:

```bash
cd apps/api
pnpm exec prisma migrate deploy
```

Apply Supabase-specific SQL (RLS, storage, realtime):

```bash
# With Supabase CLI linked to your project:
supabase db push

# Or run manually in SQL Editor:
# supabase/migrations/20250618120000_supabase_auth_link.sql
# supabase/migrations/20250618120100_rls_policies.sql
# supabase/migrations/20250618120200_storage_buckets.sql
# supabase/migrations/20250618120300_realtime_publication.sql
```

### 3. Mobile env (`apps/mobile/.env`)

```env
EXPO_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJ...
EXPO_PUBLIC_API_URL=http://localhost:3001/api/v1
```

### 4. API env (`apps/api/.env`)

```env
SUPABASE_JWT_SECRET=your-jwt-secret
DATABASE_URL=postgresql://...
```

## Auth flow (Supabase enabled)

1. **Register** — `supabase.auth.signUp` → `POST /auth/supabase/sync` creates/links `User` + `Profile` in Prisma.
2. **Login** — `supabase.auth.signInWithPassword` → sync → session stored securely (SecureStore / localStorage).
3. **API calls** — `Authorization: Bearer <supabase_access_token>` validated by `JwtStrategy` (dual: legacy JWT or Supabase JWT).
4. **Logout** — `supabase.auth.signOut()` + clear local state.
5. **Password reset** — `supabase.auth.resetPasswordForEmail`.

## Storage buckets

| Bucket        | Public | Use              |
|---------------|--------|------------------|
| `avatars`     | yes    | Profile photos   |
| `covers`      | yes    | Cover images     |
| `videos`      | no     | Video uploads    |
| `attachments` | no     | Chat / docs      |

Path pattern: `{userId}/{timestamp}-{filename}`

Mobile helper: `uploadToSupabaseStorage()` in `apps/mobile/src/lib/supabase/storage.ts`.

## Realtime

Subscriptions in `apps/mobile/src/hooks/useSupabaseRealtime.ts`:

- Notifications
- Messages
- Likes
- Matches

Requires Realtime enabled on tables (see `20250618120300_realtime_publication.sql`).

## Security (RLS)

Policies in `supabase/migrations/20250618120100_rls_policies.sql` restrict direct client access. The NestJS API uses the service connection and enforces business rules in guards/services.

## File map

| Path | Purpose |
|------|---------|
| `packages/supabase/` | Shared client + config |
| `supabase/migrations/` | RLS, storage, auth link SQL |
| `apps/api/src/modules/supabase/` | JWT verify + user sync |
| `apps/mobile/src/lib/supabase/` | Auth, storage, realtime |
| `apps/mobile/src/stores/authStore.ts` | Hybrid auth (Supabase or legacy) |

## Verify

```bash
curl http://localhost:3001/api/v1/auth/supabase/status
# → { "enabled": true } when SUPABASE_JWT_SECRET is set
```

## MCP (Cursor)

Project-scoped Supabase MCP is configured in `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "supabase": {
      "type": "http",
      "url": "https://mcp.supabase.com/mcp?project_ref=iaoayvwohiwuajffsrfn&read_only=true"
    }
  }
}
```

1. **Cursor** → Settings → **MCP** → enable the `supabase` server
2. Click **Authenticate** when prompted (OAuth in browser)
3. Dashboard shortcut: [Connect → MCP tab](https://supabase.com/dashboard/project/iaoayvwohiwuajffsrfn?showConnect=true&tab=mcp)

`read_only=true` prevents destructive SQL via the agent. Remove it only when you explicitly need writes/migrations through MCP.

After login on mobile, `GET /auth/me` with Supabase Bearer token should return the app user profile.
