export type PlanId = 'free' | 'pro' | 'studio' | 'business';
export type BillingInterval = 'month' | 'year';

export const PLAN_CATALOG: Record<
  PlanId,
  {
    id: PlanId;
    name: string;
    monthlyUsd: number;
    yearlyUsd: number;
    audience: string;
    entitlements: string[];
  }
> = {
  free: {
    id: 'free',
    name: 'Free',
    monthlyUsd: 0,
    yearlyUsd: 0,
    audience: 'Todos los creadores',
    entitlements: ['core.nsm', 'ads.free_feed'],
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    monthlyUsd: 12,
    yearlyUsd: 120,
    audience: 'Freelancers y artistas independientes',
    entitlements: [
      'core.nsm',
      'analytics.studio',
      'portfolio.intelligence',
      'career.coach',
      'marketplace.list',
    ],
  },
  studio: {
    id: 'studio',
    name: 'Studio',
    monthlyUsd: 29,
    yearlyUsd: 290,
    audience: 'Equipos, bandas y estudios',
    entitlements: [
      'core.nsm',
      'analytics.studio',
      'portfolio.intelligence',
      'career.coach',
      'marketplace.list',
      'studio.project_hub',
    ],
  },
  business: {
    id: 'business',
    name: 'Business',
    monthlyUsd: 79,
    yearlyUsd: 790,
    audience: 'Marcas, agencias y labels',
    entitlements: [
      'core.nsm',
      'analytics.studio',
      'portfolio.intelligence',
      'career.coach',
      'marketplace.list',
      'studio.project_hub',
      'business.ats_crm',
    ],
  },
};

/** Runtime gates still deferred (E13+) even if plan lists them. */
export const DEFERRED_ENTITLEMENTS = new Set([
  'career.coach',
  'studio.project_hub',
  'business.ats_crm',
  'marketplace.list',
  'boost.ethical',
]);
