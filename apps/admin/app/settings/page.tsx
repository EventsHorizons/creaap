'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { api, getToken } from '@/lib/api';
import { useAdminAuth } from '@/lib/hooks/useAdminAuth';
import type { AdminPlatformSettings } from '@creaap/types';

export default function SettingsPage() {
  const router = useRouter();
  const { loading } = useAdminAuth();
  const [settings, setSettings] = useState<AdminPlatformSettings | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    api<AdminPlatformSettings>('/admin/settings', {}, token).then(setSettings);
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = getToken();
    if (!token || !settings) return;
    await api('/admin/settings', { method: 'PATCH', body: JSON.stringify(settings) }, token);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (loading || !settings) {
    return (
      <AdminShell>
        <PageHeader title="Configuración" />
        <div className="h-64 bg-zinc-100 rounded-2xl animate-pulse" />
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <PageHeader title="Configuración" description="Ajustes globales de la plataforma" />
      <form onSubmit={save} className="max-w-xl space-y-6">
        <section className="bg-white border border-zinc-200 rounded-2xl p-5 space-y-4">
          <h2 className="font-medium">General</h2>
          <label className="block text-sm">
            <span className="text-zinc-500">Nombre de la plataforma</span>
            <input
              className="mt-1 w-full border border-zinc-200 rounded-xl px-3 py-2"
              value={String(settings.platformName)}
              onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
            />
          </label>
          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={Boolean(settings.maintenanceMode)}
              onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
            />
            <span>Modo mantenimiento</span>
          </label>
          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={Boolean(settings.allowRegistration)}
              onChange={(e) => setSettings({ ...settings, allowRegistration: e.target.checked })}
            />
            <span>Permitir registro de nuevos usuarios</span>
          </label>
        </section>

        <section className="bg-white border border-zinc-200 rounded-2xl p-5 space-y-4">
          <h2 className="font-medium">Moderación</h2>
          <label className="block text-sm">
            <span className="text-zinc-500">Máximo reportes por usuario / día</span>
            <input
              type="number"
              min={1}
              className="mt-1 w-full border border-zinc-200 rounded-xl px-3 py-2"
              value={Number(settings.maxReportsPerDay)}
              onChange={(e) => setSettings({ ...settings, maxReportsPerDay: parseInt(e.target.value, 10) || 10 })}
            />
          </label>
        </section>

        <section className="bg-white border border-zinc-200 rounded-2xl p-5 space-y-4">
          <h2 className="font-medium">Disciplinas destacadas</h2>
          <p className="text-xs text-zinc-400">Separadas por coma</p>
          <textarea
            className="w-full border border-zinc-200 rounded-xl px-3 py-2 text-sm min-h-[100px]"
            value={(settings.featuredDisciplines as string[]).join(', ')}
            onChange={(e) =>
              setSettings({
                ...settings,
                featuredDisciplines: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
              })
            }
          />
        </section>

        <button type="submit" className="px-6 py-3 rounded-xl bg-violet-600 text-white font-medium text-sm">
          {saved ? 'Guardado ✓' : 'Guardar cambios'}
        </button>
      </form>
    </AdminShell>
  );
}
