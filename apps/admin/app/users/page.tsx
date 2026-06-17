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
import type { AdminPaginated, AdminUserListItem, AdminUserStatus } from '@creaap/types';

export default function UsersPage() {
  const router = useRouter();
  const { loading } = useAdminAuth();
  const [users, setUsers] = useState<AdminUserListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState<AdminUserStatus | 'ALL'>('ALL');

  const load = useCallback(() => {
    const token = getToken();
    if (!token) return router.push('/login');
    const params = new URLSearchParams({ page: String(page) });
    if (q.trim()) params.set('q', q.trim());
    if (statusFilter !== 'ALL') params.set('status', statusFilter);
    api<AdminPaginated<AdminUserListItem>>(`/admin/users?${params}`, {}, token)
      .then((r) => {
        setUsers(r.data);
        setTotal(r.total);
      })
      .catch(() => router.push('/login'));
  }, [page, q, statusFilter, router]);

  useEffect(() => {
    if (!loading) load();
  }, [load, loading]);

  const updateStatus = async (id: string, status: AdminUserStatus) => {
    const token = getToken();
    if (!token) return;
    await api(`/admin/users/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }, token);
    load();
  };

  return (
    <AdminShell>
      <PageHeader title="Usuarios" description={`${total} usuarios registrados`} />
      <div className="flex flex-wrap gap-3 mb-4">
        <input
          className="border border-zinc-200 rounded-xl px-4 py-2 text-sm min-w-[240px]"
          placeholder="Buscar por email o username..."
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
        />
        <FilterTabs
          tabs={[
            { id: 'ALL' as const, label: 'Todos' },
            { id: 'ACTIVE' as const, label: 'Activos' },
            { id: 'SUSPENDED' as const, label: 'Suspendidos' },
            { id: 'BANNED' as const, label: 'Baneados' },
          ]}
          active={statusFilter}
          onChange={(s) => {
            setStatusFilter(s);
            setPage(1);
          }}
        />
      </div>
      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50 text-zinc-500">
            <tr>
              <th className="text-left p-4">Usuario</th>
              <th className="text-left p-4">Email</th>
              <th className="text-left p-4">Rol</th>
              <th className="text-left p-4">Estado</th>
              <th className="text-left p-4">Racha</th>
              <th className="p-4" />
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-zinc-100 hover:bg-zinc-50/50">
                <td className="p-4">
                  <Link href={`/users/${u.id}`} className="font-medium hover:text-violet-700">
                    {u.profile?.displayName ?? '—'}
                  </Link>
                  {u.profile?.username ? (
                    <p className="text-xs text-zinc-400">@{u.profile.username}</p>
                  ) : null}
                </td>
                <td className="p-4 text-zinc-600">{u.email}</td>
                <td className="p-4"><StatusBadge status={u.role} /></td>
                <td className="p-4"><StatusBadge status={u.status} /></td>
                <td className="p-4 text-zinc-500">{u.activeStreak ?? 0}d</td>
                <td className="p-4 text-right space-x-2">
                  <Link href={`/users/${u.id}`} className="text-violet-600 text-sm hover:underline">
                    Ver
                  </Link>
                  {u.status === 'ACTIVE' ? (
                    <button type="button" onClick={() => updateStatus(u.id, 'SUSPENDED')} className="text-amber-600 text-sm">
                      Suspender
                    </button>
                  ) : u.status === 'SUSPENDED' ? (
                    <button type="button" onClick={() => updateStatus(u.id, 'ACTIVE')} className="text-emerald-600 text-sm">
                      Reactivar
                    </button>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-between items-center mt-4 text-sm text-zinc-500">
        <span>Página {page}</span>
        <div className="flex gap-2">
          <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="px-3 py-1 rounded-lg border disabled:opacity-40">
            Anterior
          </button>
          <button type="button" disabled={users.length < 20} onClick={() => setPage((p) => p + 1)} className="px-3 py-1 rounded-lg border disabled:opacity-40">
            Siguiente
          </button>
        </div>
      </div>
    </AdminShell>
  );
}
