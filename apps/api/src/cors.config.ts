import type { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

const DEV_ORIGINS = [
  'http://localhost:8081',
  'http://localhost:19006',
  'http://localhost:3000',
  'http://localhost:3002',
];

/** Browsers reject `Access-Control-Allow-Origin: *` when credentials are included. */
export function buildCorsOptions(): CorsOptions {
  const raw = process.env.CORS_ORIGIN?.trim();
  const isProduction = process.env.NODE_ENV === 'production';

  const common: CorsOptions = {
    credentials: true,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  };

  if (!raw || raw === '*') {
    if (isProduction) {
      return { ...common, origin: DEV_ORIGINS };
    }
    return {
      ...common,
      origin: (origin, callback) => {
        if (!origin || DEV_ORIGINS.includes(origin)) {
          callback(null, origin ?? DEV_ORIGINS[0]);
          return;
        }
        callback(null, origin);
      },
    };
  }

  return {
    ...common,
    origin: raw.split(',').map((o) => o.trim()).filter(Boolean),
  };
}
