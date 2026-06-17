'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, setToken } from '@/lib/api';
import type { AdminMe } from '@creaap/types';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@creaap.app');
  const [password, setPassword] = useState('admin12345');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const data = await api<{ accessToken: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setToken(data.accessToken);
      const me = await api<AdminMe>('/admin/me', {}, data.accessToken);
      if (me.role !== 'ADMIN' && me.role !== 'MODERATOR') {
        setError('Esta cuenta no tiene permisos de administración');
        return;
      }
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error de autenticación');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-surface">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-semibold">Creaap Admin</h1>
          <p className="text-sm text-zinc-500 mt-1">Acceso restringido a administradores</p>
        </div>
        <input
          className="w-full border border-zinc-200 rounded-xl px-4 py-3 text-sm"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          autoComplete="username"
        />
        <input
          type="password"
          className="w-full border border-zinc-200 rounded-xl px-4 py-3 text-sm"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Contraseña"
          autoComplete="current-password"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          className="w-full py-3 rounded-xl text-white font-medium bg-gradient-to-r from-violet-600 to-indigo-500"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}
