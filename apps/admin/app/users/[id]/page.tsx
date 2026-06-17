'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { api, getToken } from '@/lib/api';
import { useAdminAuth } from '@/lib/hooks/useAdminAuth';
import type { AdminUserDetail, AdminUserRole, AdminUserStatus } from '@creaap/types';

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { loading } = useAdminAuth();
  const [user, setUser] = useState<AdminUserDetail | null>(null);

  const load = () => {
    const token = getToken();
    if (!token || !id) return;
    api<AdminUserDetail>(`/admin/users/${id}`, {}, token)
      .then(setUser)
      .catch(() => router.push('/users'));
  };

  useEffect(() => {
    if (!loading) load();
  }, [loading, id]);

  const patchStatus = async (status: AdminUserStatus) => {
    const token = getToken();
    if (!token) return;
    await api(`/admin/users/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }, token);
    load();
  };

  const patchRole = async (role: AdminUserRole) => {
    const token = getToken();
    if (!token) return;
    await api(`/admin/users/${id}/role`, { method: 'PATCH', body: JSON.stringify({ role }) }, token);
    load();
  };

  const verify = async (verified: boolean) => {
    const token = getToken();
    if (!token || !user?.profile) return;
    await api(`/admin/profiles/${user.profile.id}/verify`, {
      method: 'PATCH',
      body: JSON.stringify({ verified }),
    }, token);
    load();
  };

  if (!user) {
    return (
      <AdminShell>
        <div className="h-64 rounded-2xl bg-zinc-100 animate-pulse" />
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <PageHeader
        title={user.profile?.displayName ?? user.email}
        description={`@${user.profile?.username ?? 'sin-perfil'} · ${user.email}`}
        action={
          <button type="button" onClick={() => router.push('/users')} className="text-sm text-zinc-500 hover:text-zinc-800">
            ← Volver
          </button>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-zinc-200 rounded-2xl p-5">
            <h2 className="font-medium mb-4">Perfil</h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div><span className="text-zinc-400">Estado</span><div className="mt-1"><StatusBadge status={user.status} /></div></div>
              <div><span className="text-zinc-400">Rol</span><div className="mt-1"><StatusBadge status={user.role} /></div></div>
              <div><span className="text-zinc-400">Verificado</span><p className="mt-1">{user.profile?.isVerified ? 'Sí' : 'No'}</p></div>
              <div><span className="text-zinc-400">Racha activa</span><p className="mt-1">{user.activeStreak ?? 0} días</p></div>
              <div className="sm:col-span-2"><span className="text-zinc-400">Bio</span><p className="mt-1">{user.profile?.bio ?? '—'}</p></div>
              <div className="sm:col-span-2"><span className="text-zinc-400">Disciplinas</span><p className="mt-1">{user.profile?.disciplines.join(', ') || '—'}</p></div>
            </div>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-5">
            <h2 className="font-medium mb-4">Publicaciones recientes</h2>
            {user.recentPosts.length === 0 ? (
              <p className="text-sm text-zinc-400">Sin publicaciones</p>
            ) : (
              <div className="space-y-2">
                {user.recentPosts.map((p) => (
                  <div key={p.id} className="flex justify-between items-center py-2 border-b border-zinc-50 last:border-0">
                    <div>
                      <p className="text-sm font-medium">{p.title ?? p.type}</p>
                      <p className="text-xs text-zinc-400">{new Date(p.createdAt).toLocaleDateString('es')}</p>
                    </div>
                    <StatusBadge status={p.visibility} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <aside className="space-y-4">
          <div className="bg-white border border-zinc-200 rounded-2xl p-5">
            <h2 className="font-medium mb-3">Estadísticas</h2>
            <div className="space-y-2 text-sm">
              {Object.entries(user.stats).map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <span className="text-zinc-500 capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-5 space-y-3">
            <h2 className="font-medium">Acciones</h2>
            {user.status !== 'BANNED' ? (
              <>
                {user.status === 'ACTIVE' ? (
                  <button type="button" onClick={() => patchStatus('SUSPENDED')} className="w-full py-2 rounded-xl text-sm border border-amber-200 text-amber-700 hover:bg-amber-50">
                    Suspender
                  </button>
                ) : (
                  <button type="button" onClick={() => patchStatus('ACTIVE')} className="w-full py-2 rounded-xl text-sm border border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                    Reactivar
                  </button>
                )}
                <button type="button" onClick={() => patchStatus('BANNED')} className="w-full py-2 rounded-xl text-sm border border-red-200 text-red-700 hover:bg-red-50">
                  Banear
                </button>
              </>
            ) : (
              <button type="button" onClick={() => patchStatus('ACTIVE')} className="w-full py-2 rounded-xl text-sm border border-emerald-200 text-emerald-700">
                Desbanear
              </button>
            )}
            <select
              className="w-full border border-zinc-200 rounded-xl px-3 py-2 text-sm"
              value={user.role}
              onChange={(e) => patchRole(e.target.value as AdminUserRole)}
            >
              <option value="CREATOR">CREATOR</option>
              <option value="MODERATOR">MODERATOR</option>
              <option value="ADMIN">ADMIN</option>
            </select>
            {user.profile ? (
              user.profile.isVerified ? (
                <button type="button" onClick={() => verify(false)} className="w-full py-2 rounded-xl text-sm border text-zinc-600">
                  Quitar verificación
                </button>
              ) : (
                <button type="button" onClick={() => verify(true)} className="w-full py-2 rounded-xl text-sm bg-violet-600 text-white">
                  Verificar perfil
                </button>
              )
            ) : null}
          </div>
        </aside>
      </div>
    </AdminShell>
  );
}
