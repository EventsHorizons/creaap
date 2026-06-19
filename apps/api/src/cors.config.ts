import type { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

const DEV_ORIGINS = [
  'http://localhost:8081',
  'http://localhost:8088',
  'http://localhost:19006',
  'http://localhost:3000',
  'http://localhost:3002',
];

/** LAN / demo en móvil (pnpm demo:phone, Expo LAN). */
function isPrivateNetworkOrigin(origin: string): boolean {
  try {
    const { protocol, hostname } = new URL(origin);
    if (protocol !== 'http:' && protocol !== 'https:') return false;
    if (hostname === 'localhost' || hostname === '127.0.0.1') return true;
    if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(hostname)) return true;
    if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname)) return true;
    if (/^172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}$/.test(hostname)) return true;
    return false;
  } catch {
    return false;
  }
}

function parseEnvOrigins(raw: string | undefined): string[] {
  if (!raw?.trim() || raw.trim() === '*') return [...DEV_ORIGINS];
  return raw
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
}

export function isAllowedCorsOrigin(origin: string | undefined, envOrigins: string[]): boolean {
  if (!origin) return true;
  if (envOrigins.includes(origin) || DEV_ORIGINS.includes(origin)) return true;
  if (process.env.NODE_ENV !== 'production' && isPrivateNetworkOrigin(origin)) return true;
  return false;
}

/** Shared origin resolver for HTTP CORS and Socket.IO. */
export function resolveCorsOrigin(
  origin: string | undefined,
  callback: (err: Error | null, allow?: boolean | string) => void,
): void {
  const envOrigins = parseEnvOrigins(process.env.CORS_ORIGIN);
  if (!origin) {
    callback(null, envOrigins[0] ?? DEV_ORIGINS[0]);
    return;
  }
  if (isAllowedCorsOrigin(origin, envOrigins)) {
    callback(null, origin);
    return;
  }
  callback(new Error(`CORS blocked origin: ${origin}`), false);
}

/** Browsers reject `Access-Control-Allow-Origin: *` when credentials are included. */
export function buildCorsOptions(): CorsOptions {
  const raw = process.env.CORS_ORIGIN?.trim();
  const isProduction = process.env.NODE_ENV === 'production';
  const envOrigins = parseEnvOrigins(raw);

  const common: CorsOptions = {
    credentials: true,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  };

  if (isProduction && raw && raw !== '*') {
    return { ...common, origin: envOrigins };
  }

  return {
    ...common,
    origin: resolveCorsOrigin,
  };
}
