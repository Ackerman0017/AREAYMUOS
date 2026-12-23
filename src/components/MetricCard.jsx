import { getMovementColor } from '../utils/formatters';

export default function MetricCard({
  label,
  value,
  subtext,
  icon: Icon,
  trend,
  badge,
  valueClassName = 'text-white',
}) {
  return (
    <div className="surface-card surface-card-hover rounded-2xl p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          {label}
        </span>
        {badge ? (
          <span className="rounded-md border border-slate-700/70 bg-slate-800/60 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-300">
            {badge}
          </span>
        ) : Icon ? (
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
            <Icon className="h-3.5 w-3.5" />
          </div>
        ) : null}
      </div>

      <div className={`mt-3 text-xl font-bold tracking-tight tabular-nums sm:text-2xl ${valueClassName}`}>
        {value}
      </div>

      {(subtext || trend !== undefined) && (
        <div className="mt-1.5 flex items-center gap-2 text-xs">
          {trend !== undefined && (
            <span className={`font-medium tabular-nums ${getMovementColor(trend)}`}>
              {trend > 0 ? '+' : ''}
              {Number(trend).toFixed(2)}%
            </span>
          )}
          {subtext && <span className="truncate text-slate-400">{subtext}</span>}
        </div>
      )}
    </div>
  );
}
