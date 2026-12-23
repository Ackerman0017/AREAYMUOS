import { SearchX } from 'lucide-react';

export default function EmptyState({
  icon: Icon = SearchX,
  title = 'No results found',
  description = 'Try adjusting your search query or filters.',
  action = null,
}) {
  return (
    <div className="surface-card flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/60 bg-slate-800/60 text-slate-400">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-slate-400">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function LoadingCards({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="surface-card h-32 animate-pulse rounded-2xl p-5"
        >
          <div className="h-3 w-20 rounded bg-slate-800" />
          <div className="mt-4 h-7 w-32 rounded bg-slate-800" />
          <div className="mt-3 h-3 w-24 rounded bg-slate-800/70" />
        </div>
      ))}
    </div>
  );
}

export function LoadingPanel({ height = 'h-72' }) {
  return (
    <div className={`surface-card ${height} w-full animate-pulse rounded-2xl p-6`}>
      <div className="h-4 w-44 rounded bg-slate-800" />
      <div className="mt-3 h-3 w-64 rounded bg-slate-800/70" />
      <div className="mt-6 h-[70%] w-full rounded-xl bg-slate-800/40" />
    </div>
  );
}
