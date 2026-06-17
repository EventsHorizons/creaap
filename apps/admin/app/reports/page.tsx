'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { FilterTabs } from '@/components/ui/FilterTabs';
import { api, getToken } from '@/lib/api';
import { useAdminAuth } from '@/lib/hooks/useAdminAuth';
import type { AdminReportItem, AdminReportStatus } from '@creaap/types';

export default function ReportsPage() {
  const router = useRouter();
  const { loading } = useAdminAuth();
  const [reports, setReports] = useState<AdminReportItem[]>([]);
  const [status, setStatus] = useState<AdminReportStatus | 'ALL'>('OPEN');

  const load = useCallback(() => {
    const token = getToken();
    if (!token) return router.push('/login');
    const qs = status === 'ALL' ? '' : `?status=${status}`;
    api<AdminReportItem[]>(`/reports${qs}`, {}, token).then(setReports).catch(() => router.push('/login'));
  }, [status, router]);

  useEffect(() => {
    if (!loading) load();
  }, [load, loading]);

  const review = async (id: string) => {
    const token = getToken();
    if (!token) return;
    await api(`/reports/${id}/review`, { method: 'PATCH' }, token);
    load();
  };

  const resolve = async (id: string, s: 'RESOLVED' | 'DISMISSED') => {
    const token = getToken();
    if (!token) return;
    await api(`/reports/${id}/resolve`, { method: 'PATCH', body: JSON.stringify({ status: s }) }, token);
    load();
  };

  return (
    <AdminShell>
      <PageHeader title="Reportes" description="Revisión y resolución de incidencias" />
      <FilterTabs
        tabs={[
          { id: 'OPEN' as const, label: 'Abiertos' },
          { id: 'REVIEWING' as const, label: 'En revisión' },
          { id: 'RESOLVED' as const, label: 'Resueltos' },
          { id: 'DISMISSED' as const, label: 'Descartados' },
          { id: 'ALL' as const, label: 'Todos' },
        ]}
        active={status}
        onChange={setStatus}
      />
      <div className="space-y-3">
        {reports.length === 0 && <p className="text-zinc-500 text-sm">No hay reportes en esta categoría</p>}
        {reports.map((r) => (
          <div key={r.id} className="bg-white border border-zinc-200 rounded-xl p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-medium">{r.reason}</p>
                  <StatusBadge status={r.status} />
                </div>
                <p className="text-sm text-zinc-500">
                  {r.targetType} · {r.targetId}
                </p>
                <p className="text-sm text-zinc-500">
                  Reportado por {r.reporter.email}
                  {r.reporter.profile?.username ? ` (@${r.reporter.profile.username})` : ''}
                </p>
                {r.details ? <p className="text-sm text-zinc-600 mt-2">{r.details}</p> : null}
                <p className="text-xs text-zinc-400 mt-2">{new Date(r.createdAt).toLocaleString('es')}</p>
              </div>
            </div>
            {(r.status === 'OPEN' || r.status === 'REVIEWING') && (
              <div className="flex gap-3 mt-3 pt-3 border-t border-zinc-100">
                {r.status === 'OPEN' ? (
                  <button type="button" onClick={() => review(r.id)} className="text-amber-700 text-sm">
                    Marcar en revisión
                  </button>
                ) : null}
                <button type="button" onClick={() => resolve(r.id, 'RESOLVED')} className="text-emerald-700 text-sm">
                  Resolver
                </button>
                <button type="button" onClick={() => resolve(r.id, 'DISMISSED')} className="text-zinc-500 text-sm">
                  Descartar
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
