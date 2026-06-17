'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { clearToken } from '@/lib/api';

const sections = [
  {
    title: 'General',
    items: [{ href: '/dashboard', label: 'Dashboard' }],
  },
  {
    title: 'Personas',
    items: [{ href: '/users', label: 'Usuarios' }],
  },
  {
    title: 'Contenido',
    items: [
      { href: '/content', label: 'Publicaciones' },
      { href: '/categories', label: 'Categorías' },
    ],
  },
  {
    title: 'Moderación',
    items: [
      { href: '/reports', label: 'Reportes' },
      { href: '/verification', label: 'Verificación' },
    ],
  },
  {
    title: 'Comunidad',
    items: [{ href: '/collaborations', label: 'Colaboraciones' }],
  },
  {
    title: 'Sistema',
    items: [
      { href: '/metrics', label: 'Métricas' },
      { href: '/notifications', label: 'Notificaciones' },
      { href: '/settings', label: 'Configuración' },
    ],
  },
];

function isActive(pathname: string, href: string) {
  if (href === '/users') return pathname === '/users' || pathname.startsWith('/users/');
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="min-h-screen flex bg-surface">
      <aside className="w-60 border-r border-zinc-200 bg-white flex flex-col shrink-0">
        <div className="p-6 border-b border-zinc-100">
          <div className="text-lg font-semibold bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
            Creaap Admin
          </div>
          <p className="text-xs text-zinc-400 mt-1">Panel de administración</p>
        </div>
        <nav className="flex-1 p-4 space-y-5 overflow-y-auto">
          {sections.map((section) => (
            <div key={section.title}>
              <p className="px-3 mb-1.5 text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                {section.title}
              </p>
              <div className="space-y-0.5">
                {section.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive(pathname, item.href)
                        ? 'bg-violet-50 text-violet-700 font-medium'
                        : 'text-zinc-600 hover:bg-zinc-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => {
            clearToken();
            router.push('/login');
          }}
          className="m-4 mt-0 px-3 py-2 text-left text-sm text-zinc-500 hover:text-red-600 rounded-lg hover:bg-red-50"
        >
          Cerrar sesión
        </button>
      </aside>
      <main className="flex-1 p-8 overflow-auto">{children}</main>
    </div>
  );
}
