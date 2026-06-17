'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { api, getToken } from '@/lib/api';
import { useAdminAuth } from '@/lib/hooks/useAdminAuth';
import type { AdminPaginated, AdminPostItem } from '@creaap/types';

export default function ContentPage() {
  const router = useRouter();
  const { loading } = useAdminAuth();
  const [posts, setPosts] = useState<AdminPostItem[]>([]);
  const [q, setQ] = useState('');

  const load = useCallback(() => {
    const token = getToken();
    if (!token) return router.push('/login');
    const params = q.trim() ? `?q=${encodeURIComponent(q.trim())}` : '';
    api<AdminPaginated<AdminPostItem>>(`/admin/posts${params}`, {}, token)
      .then((r) => setPosts(r.data))
      .catch(() => router.push('/login'));
  }, [q, router]);

  useEffect(() => {
    if (!loading) load();
  }, [load, loading]);

  const hide = async (id: string) => {
    const token = getToken();
    if (!token) return;
    await api(`/admin/posts/${id}/hide`, { method: 'PATCH' }, token);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm('¿Eliminar publicación permanentemente?')) return;
    const token = getToken();
    if (!token) return;
    await api(`/admin/posts/${id}`, { method: 'DELETE' }, token);
    load();
  };

  return (
    <AdminShell>
      <PageHeader title="Publicaciones" description="Moderación de contenido publicado" />
      <input
        className="border border-zinc-200 rounded-xl px-4 py-2 text-sm mb-4 min-w-[280px]"
        placeholder="Buscar por título o contenido..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && load()}
      />
      <div className="space-y-3">
        {posts.length === 0 && <p className="text-zinc-500 text-sm">No hay publicaciones</p>}
        {posts.map((p) => (
          <div key={p.id} className="bg-white border border-zinc-200 rounded-xl p-4 flex gap-4 justify-between items-start">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-medium truncate">{p.title ?? p.type}</p>
                <StatusBadge status={p.visibility} />
              </div>
              <p className="text-sm text-zinc-500">
                @{p.author.profile?.username ?? 'unknown'} · {p.likeCount} likes · {p.commentCount} comentarios
              </p>
              {p.body ? <p className="text-sm text-zinc-600 mt-2 line-clamp-2">{p.body}</p> : null}
              <p className="text-xs text-zinc-400 mt-1">{new Date(p.createdAt).toLocaleString('es')}</p>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              {p.visibility === 'PUBLIC' ? (
                <button type="button" onClick={() => hide(p.id)} className="text-amber-700 text-sm hover:underline">
                  Ocultar
                </button>
              ) : null}
              <button type="button" onClick={() => remove(p.id)} className="text-red-600 text-sm hover:underline">
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
