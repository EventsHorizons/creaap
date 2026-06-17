'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { FilterTabs } from '@/components/ui/FilterTabs';
import { api, getToken } from '@/lib/api';
import { useAdminAuth } from '@/lib/hooks/useAdminAuth';
import type { AdminCollaborationItem } from '@creaap/types';

type CollabFilter = 'ALL' | 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'CANCELLED';

export default function CollaborationsPage() {
  const router = useRouter();
  const { loading } = useAdminAuth();
  const [items, setItems] = useState<AdminCollaborationItem[]>([]);
  const [filter, setFilter] = useState<CollabFilter>('PENDING');

  const load = useCallback(() => {
    const token = getToken();
    if (!token) return router.push('/login');
    const qs = filter === 'ALL' ? '' : `?status=${filter}`;
    api<{ data: AdminCollaborationItem[] }>(`/admin/collaborations${qs}`, {}, token)
      .then((r) => setItems(r.data))
      .catch(() => router.push('/login'));
  }, [filter, router]);

  useEffect(() => {
    if (!loading) load();
  }, [load, loading]);

  const updateStatus = async (id: string, status: 'ACCEPTED' | 'DECLINED' | 'CANCELLED') => {
    const token = getToken();
    if (!token) return;
    await api(`/admin/collaborations/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }, token);
    load();
  };

  return (
    <AdminShell>
      <PageHeader title="Colaboraciones" description="Propuestas de colaboración entre creativos" />
      <FilterTabs
        tabs={[
          { id: 'PENDING' as const, label: 'Pendientes' },
          { id: 'ACCEPTED' as const, label: 'Activas' },
          { id: 'DECLINED' as const, label: 'Rechazadas' },
          { id: 'CANCELLED' as const, label: 'Canceladas' },
          { id: 'ALL' as const, label: 'Todas' },
        ]}
        active={filter}
        onChange={setFilter}
      />
      <div className="space-y-3">
        {items.length === 0 && <p className="text-sm text-zinc-500">No hay colaboraciones</p>}
        {items.map((c) => (
          <div key={c.id} className="bg-white border border-zinc-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <StatusBadge status={c.status} />
              <span className="text-xs text-zinc-400">{new Date(c.createdAt).toLocaleString('es')}</span>
            </div>
            <p className="text-sm">
              <Link href={`/users/${c.from.id}`} className="font-medium text-violet-700 hover:underline">
                {c.from.profile?.displayName ?? c.from.email}
              </Link>
              <span className="text-zinc-400"> → </span>
              <Link href={`/users/${c.to.id}`} className="font-medium text-violet-700 hover:underline">
                {c.to.profile?.displayName ?? c.to.email}
              </Link>
            </p>
            {c.message ? <p className="text-sm text-zinc-600 mt-2">{c.message}</p> : null}
            {c.status === 'PENDING' ? (
              <div className="flex gap-3 mt-3 pt-3 border-t border-zinc-100">
                <button type="button" onClick={() => updateStatus(c.id, 'ACCEPTED')} className="text-emerald-700 text-sm">
                  Aprobar
                </button>
                <button type="button" onClick={() => updateStatus(c.id, 'DECLINED')} className="text-red-600 text-sm">
                  Rechazar
                </button>
                <button type="button" onClick={() => updateStatus(c.id, 'CANCELLED')} className="text-zinc-500 text-sm">
                  Cancelar
                </button>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
