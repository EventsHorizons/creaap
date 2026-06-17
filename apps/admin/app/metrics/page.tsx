'use client';

import { useEffect, useState } from 'react';
import { AdminShell } from '@/components/AdminShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { api, getToken } from '@/lib/api';
import { useAdminAuth } from '@/lib/hooks/useAdminAuth';
import type { AdminStats } from '@creaap/types';

export default function MetricsPage() {
  const { loading } = useAdminAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    api<AdminStats>('/admin/stats', {}, token).then(setStats);
  }, []);

  if (loading || !stats) {
    return (
      <AdminShell>
        <PageHeader title="Métricas" />
        <div className="h-48 bg-zinc-100 rounded-2xl animate-pulse" />
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <PageHeader title="Métricas" description="Analítica básica de la plataforma (últimos 7 días)" />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <StatCard label="Nuevos usuarios" value={stats.newUsersWeek} hint="Esta semana" accent />
        <StatCard label="Nuevas publicaciones" value={stats.newPostsWeek} hint="Esta semana" />
        <StatCard label="Usuarios activos" value={stats.activeUsersWeek} hint="Con actividad reciente" />
        <StatCard label="Total swipes" value={stats.swipes} />
        <StatCard label="Matches" value={stats.matches} />
        <StatCard label="Notificaciones enviadas" value={stats.notificationsWeek} hint="Esta semana" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <section className="bg-white border border-zinc-200 rounded-2xl p-5">
          <h2 className="font-medium mb-4">Reportes abiertos por motivo</h2>
          <div className="space-y-3">
            {stats.reportsByReason.map((r) => (
              <div key={r.reason}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{r.reason}</span>
                  <span className="font-medium">{r.count}</span>
                </div>
                <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-violet-500 rounded-full"
                    style={{
                      width: `${Math.min(100, (r.count / Math.max(stats.openReports, 1)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
            {stats.reportsByReason.length === 0 ? (
              <p className="text-sm text-zinc-400">Sin reportes abiertos</p>
            ) : null}
          </div>
        </section>

        <section className="bg-white border border-zinc-200 rounded-2xl p-5">
          <h2 className="font-medium mb-4">Inventario total</h2>
          <div className="space-y-3 text-sm">
            {[
              ['Usuarios', stats.users],
              ['Publicaciones', stats.posts],
              ['Matches', stats.matches],
              ['Verificaciones pendientes', stats.pendingVerifications],
              ['Colaboraciones pendientes', stats.pendingCollabs],
            ].map(([label, value]) => (
              <div key={String(label)} className="flex justify-between py-2 border-b border-zinc-50">
                <span className="text-zinc-600">{label}</span>
                <span className="font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
