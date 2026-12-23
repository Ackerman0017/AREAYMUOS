import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { formatNumber, formatPercent, formatSignedPoints } from '../utils/formatters';

export default function MarketCard({ indexData, active = false, onClick }) {
  const isPositive = indexData.change >= 0;
  const strokeColor = isPositive ? '#10b981' : '#ef4444';
  const gradientId = `spark-${indexData.code}`;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`surface-card surface-card-hover w-full overflow-hidden rounded-2xl p-4 text-left sm:p-5 ${
        active
          ? 'border-blue-500/50 bg-[#101c34] ring-1 ring-blue-500/25'
          : ''
      } ${onClick ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-white whitespace-nowrap">{indexData.name}</div>
          <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-400">
            <span className="font-mono font-medium text-slate-300">{indexData.exchange}</span>
            <span>·</span>
            <span>Sample</span>
          </div>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-0.5 rounded-full border px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
            isPositive
              ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400'
              : 'border-rose-500/25 bg-rose-500/10 text-rose-400'
          }`}
        >
          {isPositive ? (
            <ArrowUpRight className="h-3 w-3" />
          ) : (
            <ArrowDownRight className="h-3 w-3" />
          )}
          {formatPercent(indexData.changePercent)}
        </span>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <div className="min-w-0 truncate text-xl font-bold tracking-tight text-white tabular-nums xl:text-[22px]">
          {formatNumber(indexData.value)}
        </div>
        <div
          className={`shrink-0 text-xs font-medium tabular-nums ${
            isPositive ? 'text-emerald-400' : 'text-rose-400'
          }`}
        >
          {formatSignedPoints(indexData.change)}
        </div>
      </div>

      {indexData.sparkline && indexData.sparkline.length > 0 && (
        <div className="mt-2.5 h-11 w-full overflow-hidden">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={indexData.sparkline} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={strokeColor} stopOpacity={0.32} />
                  <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="price"
                stroke={strokeColor}
                strokeWidth={1.75}
                fill={`url(#${gradientId})`}
                isAnimationActive={false}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-2.5 text-[11px] text-slate-400 tabular-nums">
        <span className="truncate">
          L: <span className="text-slate-300">{formatNumber(indexData.dayLow, 0)}</span>
        </span>
        <span className="truncate">
          H: <span className="text-slate-300">{formatNumber(indexData.dayHigh, 0)}</span>
        </span>
        <span className="shrink-0">
          P/E: <span className="text-slate-300">{indexData.peRatio}</span>
        </span>
      </div>
    </button>
  );
}
