'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { api, getToken } from '@/lib/api';
import { useAdminAuth } from '@/lib/hooks/useAdminAuth';
import type { AdminTag } from '@creaap/types';

export default function CategoriesPage() {
  const router = useRouter();
  const { loading } = useAdminAuth();
  const [tags, setTags] = useState<AdminTag[]>([]);
  const [slug, setSlug] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('discipline');

  const load = useCallback(() => {
    const token = getToken();
    if (!token) return router.push('/login');
    api<AdminTag[]>('/admin/tags', {}, token).then(setTags).catch(() => router.push('/login'));
  }, [router]);

  useEffect(() => {
    if (!loading) load();
  }, [load, loading]);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = getToken();
    if (!token || !slug.trim() || !name.trim()) return;
    await api('/admin/tags', {
      method: 'POST',
      body: JSON.stringify({ slug: slug.trim(), name: name.trim(), category: category.trim() }),
    }, token);
    setSlug('');
    setName('');
    load();
  };

  const remove = async (id: string) => {
    const token = getToken();
    if (!token) return;
    await api(`/admin/tags/${id}`, { method: 'DELETE' }, token);
    load();
  };

  const grouped = tags.reduce<Record<string, AdminTag[]>>((acc, tag) => {
    const key = tag.category ?? 'general';
    acc[key] = acc[key] ?? [];
    acc[key].push(tag);
    return acc;
  }, {});

  return (
    <AdminShell>
      <PageHeader title="Categorías" description="Tags y disciplinas de la plataforma" />
      <form onSubmit={create} className="bg-white border border-zinc-200 rounded-2xl p-5 mb-6 grid sm:grid-cols-4 gap-3">
        <input
          className="border border-zinc-200 rounded-xl px-3 py-2 text-sm"
          placeholder="slug (ej. fotografia)"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
        />
        <input
          className="border border-zinc-200 rounded-xl px-3 py-2 text-sm"
          placeholder="Nombre visible"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select className="border border-zinc-200 rounded-xl px-3 py-2 text-sm" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="discipline">Disciplina</option>
          <option value="style">Estilo</option>
          <option value="format">Formato</option>
          <option value="tag">Tag general</option>
        </select>
        <button type="submit" className="rounded-xl bg-violet-600 text-white text-sm font-medium py-2">
          Añadir
        </button>
      </form>
      {Object.keys(grouped).length === 0 ? (
        <p className="text-sm text-zinc-500">No hay categorías. Añade la primera arriba.</p>
      ) : (
        Object.entries(grouped).map(([cat, items]) => (
          <section key={cat} className="mb-6">
            <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-wide mb-3">{cat}</h2>
            <div className="bg-white border border-zinc-200 rounded-2xl divide-y divide-zinc-100">
              {items.map((tag) => (
                <div key={tag.id} className="flex items-center justify-between px-4 py-3">
                  <div>
                    <p className="font-medium text-sm">{tag.name}</p>
                    <p className="text-xs text-zinc-400">{tag.slug}</p>
                  </div>
                  <button type="button" onClick={() => remove(tag.id)} className="text-red-600 text-sm">
                    Eliminar
                  </button>
                </div>
              ))}
            </div>
          </section>
        ))
      )}
    </AdminShell>
  );
}
