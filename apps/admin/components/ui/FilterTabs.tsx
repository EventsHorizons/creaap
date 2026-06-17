'use client';

export function FilterTabs<T extends string>({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: T; label: string }[];
  active: T;
  onChange: (id: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
            active === tab.id
              ? 'bg-violet-100 text-violet-800 font-medium'
              : 'text-zinc-600 hover:bg-zinc-100'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
