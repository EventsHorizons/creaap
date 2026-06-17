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
import type { AdminVerificationRequest } from '@creaap/types';

export default function VerificationPage() {
  const router = useRouter();
  const { loading } = useAdminAuth();
  const [requests, setRequests] = useState<AdminVerificationRequest[]>([]);
  const [filter, setFilter] = useState<'PENDING' | 'APPROVED' | 'REJECTED' | 'ALL'>('PENDING');

  const load = useCallback(() => {
    const token = getToken();
    if (!token) return router.push('/login');
    api<AdminVerificationRequest[]>(`/admin/verification-requests?status=${filter}`, {}, token)
      .then(setRequests)
      .catch(() => router.push('/login'));
  }, [filter, router]);

  useEffect(() => {
    if (!loading) load();
  }, [load, loading]);

  const approve = async (profileId: string) => {
    const token = getToken();
    if (!token) return;
    await api(`/admin/profiles/${profileId}/verify`, {
      method: 'PATCH',
      body: JSON.stringify({ verified: true }),
    }, token);
    load();
  };

  const reject = async (requestId: string) => {
    const token = getToken();
    if (!token) return;
    await api(`/admin/verification-requests/${requestId}/reject`, { method: 'PATCH' }, token);
    load();
  };

  return (
    <AdminShell>
      <PageHeader title="Verificación" description="Solicitudes de verificación de perfiles" />
      <FilterTabs
        tabs={[
          { id: 'PENDING' as const, label: 'Pendientes' },
          { id: 'APPROVED' as const, label: 'Aprobadas' },
          { id: 'REJECTED' as const, label: 'Rechazadas' },
          { id: 'ALL' as const, label: 'Todas' },
        ]}
        active={filter}
        onChange={setFilter}
      />
      <div className="space-y-3">
        {requests.length === 0 && <p className="text-sm text-zinc-500">No hay solicitudes</p>}
        {requests.map((r) => (
          <div key={r.id} className="bg-white border border-zinc-200 rounded-xl p-4 flex justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <p className="font-medium">{r.user.profile?.displayName ?? r.user.email}</p>
                <StatusBadge status={r.status} />
              </div>
              <p className="text-sm text-zinc-500">@{r.user.profile?.username ?? '—'} · {r.user.email}</p>
              <p className="text-sm text-zinc-500 mt-1">{r.user.profile?.disciplines.join(', ') || 'Sin disciplinas'}</p>
              {r.message ? <p className="text-sm text-zinc-600 mt-2 italic">&ldquo;{r.message}&rdquo;</p> : null}
              <p className="text-xs text-zinc-400 mt-2">{new Date(r.createdAt).toLocaleString('es')}</p>
              {r.user.profile ? (
                <Link href={`/users/${r.user.id}`} className="text-xs text-violet-600 mt-2 inline-block">
                  Ver usuario →
                </Link>
              ) : null}
            </div>
            {r.status === 'PENDING' && r.user.profile ? (
              <div className="flex flex-col gap-2 shrink-0">
                <button type="button" onClick={() => approve(r.user.profile!.id)} className="px-4 py-2 rounded-xl text-sm bg-violet-600 text-white">
                  Aprobar
                </button>
                <button type="button" onClick={() => reject(r.id)} className="px-4 py-2 rounded-xl text-sm border border-red-200 text-red-700">
                  Rechazar
                </button>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
