import { Controller, Get } from '@nestjs/common';

/** Root of /api/v1 — avoids 404 when the base URL is opened in a browser. */
@Controller()
export class ApiRootController {
  @Get()
  root() {
    return {
      name: 'Creaap API',
      version: 'v1',
      status: 'ok',
      health: '/api/v1/health',
      auth: {
        status: '/api/v1/auth/supabase/status',
        login: '/api/v1/auth/login',
      },
    };
  }
}
