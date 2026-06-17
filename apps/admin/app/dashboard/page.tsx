'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AdminShell } from '@/components/AdminShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { api, getToken } from '@/lib/api';
import { useAdminAuth } from '@/lib/hooks/useAdminAuth';
import type { AdminStats } from '@creaap/types';

export default function DashboardPage() {
  const { loading } = useAdminAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    api<AdminStats>('/admin/stats', {}, token).then(setStats).catch(() => undefined);
  }, []);

  if (loading || !stats) {
    return (
      <AdminShell>
        <PageHeader title="Dashboard" description="Resumen de la plataforma" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-zinc-100 animate-pulse" />
          ))}
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <PageHeader
        title="Dashboard"
        description="Vista general de actividad y tareas pendientes"
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Usuarios" value={stats.users} hint={`+${stats.newUsersWeek} esta semana`} />
        <StatCard label="Publicaciones" value={stats.posts} hint={`+${stats.newPostsWeek} esta semana`} />
        <StatCard label="Matches activos" value={stats.matches} />
        <StatCard label="Usuarios activos (7d)" value={stats.activeUsersWeek} accent />
        <StatCard label="Reportes abiertos" value={stats.openReports} accent={stats.openReports > 0} />
        <StatCard label="Verificaciones pendientes" value={stats.pendingVerifications} />
        <StatCard label="Colaboraciones pendientes" value={stats.pendingCollabs} />
        <StatCard label="Notificaciones (7d)" value={stats.notificationsWeek} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <section className="bg-white border border-zinc-200 rounded-2xl p-5">
          <h2 className="font-medium mb-4">Acciones rápidas</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { href: '/reports', label: 'Revisar reportes', count: stats.openReports },
              { href: '/verification', label: 'Verificaciones', count: stats.pendingVerifications },
              { href: '/collaborations', label: 'Colaboraciones', count: stats.pendingCollabs },
              { href: '/users', label: 'Gestionar usuarios' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="p-4 rounded-xl border border-zinc-100 hover:border-violet-200 hover:bg-violet-50/50 transition-colors"
              >
                <p className="text-sm font-medium">{item.label}</p>
                {'count' in item && item.count !== undefined ? (
                  <p className="text-2xl font-semibold mt-1 text-violet-700">{item.count}</p>
                ) : null}
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-white border border-zinc-200 rounded-2xl p-5">
          <h2 className="font-medium mb-4">Reportes por estado</h2>
          <div className="space-y-2">
            {stats.reportsByStatus.map((r) => (
              <div key={r.status} className="flex justify-between text-sm">
                <span className="text-zinc-600">{r.status}</span>
                <span className="font-medium">{r.count}</span>
              </div>
            ))}
            {stats.reportsByStatus.length === 0 ? (
              <p className="text-sm text-zinc-400">Sin reportes registrados</p>
            ) : null}
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
