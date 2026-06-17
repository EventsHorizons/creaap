import Link from 'next/link';
import { fetchPublic } from '@/lib/api';

type Opportunity = {
  id: string;
  type: string;
  title?: string;
  body?: string;
  author?: { username: string; displayName: string; avatarUrl?: string };
};

export default async function ExplorePage() {
  let opportunities: Opportunity[] = [];
  try {
    opportunities = await fetchPublic<Opportunity[]>('/opportunities/public');
  } catch {
    opportunities = [];
  }

  const creators = ['luna_visuals', 'marc_sound', 'sofia_motion', 'alex_ink'];

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-semibold mb-2">Explorar</h1>
      <p className="text-zinc-600 mb-10">Creativos destacados en la plataforma</p>

      <div className="grid sm:grid-cols-2 gap-4 mb-16">
        {creators.map((username) => (
          <Link
            key={username}
            href={`/creator/${username}`}
            className="block bg-white border border-zinc-200 rounded-2xl p-6 hover:border-violet-300 transition-colors"
          >
            <p className="font-medium">@{username}</p>
            <p className="text-sm text-zinc-500 mt-1">Ver perfil creativo →</p>
          </Link>
        ))}
      </div>

      <h2 id="opportunities" className="text-2xl font-semibold mb-4">
        Oportunidades
      </h2>
      <div className="space-y-4">
        {opportunities.length === 0 && (
          <p className="text-zinc-500">Conecta la API para ver convocatorias activas.</p>
        )}
        {opportunities.map((o) => (
          <div key={o.id} className="bg-white border border-zinc-200 rounded-2xl p-6">
            <span className="text-xs uppercase tracking-wide text-violet-600 font-medium">{o.type}</span>
            <h3 className="font-semibold mt-1">{o.title ?? 'Sin título'}</h3>
            <p className="text-sm text-zinc-600 mt-2">{o.body}</p>
            {o.author && (
              <Link href={`/creator/${o.author.username}`} className="text-sm text-violet-600 mt-3 inline-block">
                Por {o.author.displayName}
              </Link>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
