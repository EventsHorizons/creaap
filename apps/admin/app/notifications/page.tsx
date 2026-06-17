'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { api, getToken } from '@/lib/api';
import { useAdminAuth } from '@/lib/hooks/useAdminAuth';
import type { AdminNotificationItem } from '@creaap/types';

export default function NotificationsPage() {
  const router = useRouter();
  const { loading } = useAdminAuth();
  const [data, setData] = useState<AdminNotificationItem[]>([]);
  const [byType, setByType] = useState<{ type: string; count: number }[]>([]);

  const load = useCallback(() => {
    const token = getToken();
    if (!token) return router.push('/login');
    api<{ data: AdminNotificationItem[]; byTypeWeek: { type: string; count: number }[] }>(
      '/admin/notifications',
      {},
      token,
    )
      .then((r) => {
        setData(r.data);
        setByType(r.byTypeWeek);
      })
      .catch(() => router.push('/login'));
  }, [router]);

  useEffect(() => {
    if (!loading) load();
  }, [load, loading]);

  return (
    <AdminShell>
      <PageHeader title="Notificaciones" description="Actividad de notificaciones in-app (últimos 7 días)" />
      <div className="grid sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
        {byType.map((t) => (
          <div key={t.type} className="bg-white border border-zinc-200 rounded-xl p-4">
            <p className="text-xs text-zinc-400 uppercase">{t.type}</p>
            <p className="text-2xl font-semibold mt-1">{t.count}</p>
          </div>
        ))}
        {byType.length === 0 ? <p className="text-sm text-zinc-500 col-span-full">Sin actividad reciente</p> : null}
      </div>
      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50 text-zinc-500">
            <tr>
              <th className="text-left p-4">Tipo</th>
              <th className="text-left p-4">Título</th>
              <th className="text-left p-4">Usuario</th>
              <th className="text-left p-4">Fecha</th>
            </tr>
          </thead>
          <tbody>
            {data.map((n) => (
              <tr key={n.id} className="border-t border-zinc-100">
                <td className="p-4 text-zinc-500">{n.type}</td>
                <td className="p-4">
                  <p className="font-medium">{n.title}</p>
                  {n.body ? <p className="text-xs text-zinc-400 truncate max-w-xs">{n.body}</p> : null}
                </td>
                <td className="p-4 text-zinc-600">{n.user?.email ?? '—'}</td>
                <td className="p-4 text-zinc-400">{new Date(n.createdAt).toLocaleString('es')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
