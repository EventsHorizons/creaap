const STYLES: Record<string, string> = {
  ACTIVE: 'bg-emerald-50 text-emerald-700',
  SUSPENDED: 'bg-amber-50 text-amber-700',
  BANNED: 'bg-red-50 text-red-700',
  OPEN: 'bg-red-50 text-red-700',
  REVIEWING: 'bg-amber-50 text-amber-700',
  RESOLVED: 'bg-emerald-50 text-emerald-700',
  DISMISSED: 'bg-zinc-100 text-zinc-600',
  PENDING: 'bg-amber-50 text-amber-700',
  ACCEPTED: 'bg-emerald-50 text-emerald-700',
  DECLINED: 'bg-red-50 text-red-700',
  CANCELLED: 'bg-zinc-100 text-zinc-600',
  APPROVED: 'bg-emerald-50 text-emerald-700',
  REJECTED: 'bg-red-50 text-red-700',
  PUBLIC: 'bg-emerald-50 text-emerald-700',
  PRIVATE: 'bg-zinc-100 text-zinc-600',
  CREATOR: 'bg-zinc-100 text-zinc-700',
  MODERATOR: 'bg-violet-50 text-violet-700',
  ADMIN: 'bg-indigo-50 text-indigo-700',
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex px-2 py-0.5 rounded-md text-xs font-medium ${
        STYLES[status] ?? 'bg-zinc-100 text-zinc-600'
      }`}
    >
      {status}
    </span>
  );
}
