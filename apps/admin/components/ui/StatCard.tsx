export function StatCard({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: number | string;
  hint?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        accent ? 'border-violet-200 bg-violet-50' : 'border-zinc-200 bg-white'
      }`}
    >
      <p className="text-sm text-zinc-500">{label}</p>
      <p className={`text-3xl font-semibold mt-1 ${accent ? 'text-violet-700' : 'text-zinc-900'}`}>
        {value}
      </p>
      {hint ? <p className="text-xs text-zinc-400 mt-2">{hint}</p> : null}
    </div>
  );
}
