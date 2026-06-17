import Link from 'next/link';
import { fetchPublic } from '@/lib/api';
import { notFound } from 'next/navigation';

type Profile = {
  username: string;
  displayName: string;
  bio?: string;
  location?: string;
  disciplines: string[];
  avatarUrl?: string;
  coverUrl?: string;
  reputationScore: number;
  reputationTier: string;
};

export default async function CreatorPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  let profile: Profile;
  try {
    profile = await fetchPublic<Profile>(`/profiles/public/${username}`);
  } catch {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/explore" className="text-sm text-zinc-500 hover:text-violet-600 mb-6 inline-block">
        ← Volver
      </Link>

      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
        {profile.coverUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={profile.coverUrl} alt="" className="w-full h-48 object-cover" />
        )}
        <div className="p-8">
          <div className="flex items-end gap-4 -mt-16 mb-6">
            {profile.avatarUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatarUrl}
                alt={profile.displayName}
                className="w-24 h-24 rounded-full border-4 border-white object-cover"
              />
            )}
            <div>
              <h1 className="text-2xl font-semibold">{profile.displayName}</h1>
              <p className="text-zinc-500">@{profile.username}</p>
            </div>
          </div>

          {profile.bio && <p className="text-zinc-700 mb-4">{profile.bio}</p>}
          {profile.location && <p className="text-sm text-zinc-500 mb-4">{profile.location}</p>}

          <div className="flex flex-wrap gap-2 mb-6">
            {profile.disciplines.map((d) => (
              <span key={d} className="px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-sm">
                {d}
              </span>
            ))}
          </div>

          <p className="text-sm text-zinc-500">
            Reputación: {Math.round(profile.reputationScore)} · {profile.reputationTier}
          </p>
        </div>
      </div>
    </main>
  );
}
