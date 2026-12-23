import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { getPriceHistory } from '../data/marketData';
import { formatINR, formatNumber, formatPercent, formatVolume } from '../utils/formatters';

const TIMEFRAMES = ['1M', '3M', '6M', '1Y'];

function CustomTooltip({ active, payload, isIndex }) {
  if (!active || !payload || !payload.length) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-700/80 bg-[#0b1222]/95 px-3.5 py-2.5 shadow-xl backdrop-blur">
      <p className="text-[11px] font-medium text-slate-400">{point.fullDate}</p>
      <p className="mt-1 text-sm font-bold text-white tabular-nums">
        {isIndex ? formatNumber(point.price) : formatINR(point.price)}
      </p>
      {!isIndex && point.volume ? (
        <p className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
          Vol: {formatVolume(point.volume)}
        </p>
      ) : null}
    </div>
  );
}

export default function StockChart({
  symbol,
  title,
  subtitle,
  isIndex = false,
  height = 300,
  defaultTimeframe = '6M',
}) {
  const [timeframe, setTimeframe] = useState(defaultTimeframe);

  const series = useMemo(() => getPriceHistory(symbol, timeframe), [symbol, timeframe]);

  const stats = useMemo(() => {
    if (!series.length) {
      return { change: 0, changePercent: 0, min: 0, max: 0, isPositive: true };
    }
    const first = series[0].price;
    const last = series[series.length - 1].price;
    const change = last - first;
    const changePercent = first ? (change / first) * 100 : 0;
    const prices = series.map((p) => p.price);
    return {
      change,
      changePercent,
      min: Math.min(...prices),
      max: Math.max(...prices),
      isPositive: change >= 0,
    };
  }, [series]);

  const strokeColor = stats.isPositive ? '#10b981' : '#ef4444';
  const gradientId = `chart-grad-${symbol}-${timeframe}`;

  return (
    <div className="surface-card rounded-2xl p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-base font-semibold text-white">{title}</h3>
            <span
              className={`rounded-md border px-2 py-0.5 text-xs font-semibold tabular-nums ${
                stats.isPositive
                  ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400'
                  : 'border-rose-500/25 bg-rose-500/10 text-rose-400'
              }`}
            >
              {formatPercent(stats.changePercent)} ({timeframe})
            </span>
          </div>
          {subtitle && <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>}
        </div>

        <div className="inline-flex rounded-xl border border-slate-800 bg-[#070c18] p-1">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframe(tf)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                timeframe === tf
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4" style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={series} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={strokeColor} stopOpacity={0.28} />
                <stop offset="100%" stopColor={strokeColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="rgba(148, 163, 184, 0.08)"
            />
            <XAxis
              dataKey="label"
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              minTickGap={34}
            />
            <YAxis
              domain={['auto', 'auto']}
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={64}
              tickFormatter={(v) =>
                isIndex ? `${Math.round(v).toLocaleString('en-IN')}` : `₹${Math.round(v)}`
              }
            />
            <Tooltip
              content={<CustomTooltip isIndex={isIndex} />}
              cursor={{ stroke: 'rgba(148, 163, 184, 0.28)', strokeWidth: 1, strokeDasharray: '4 4' }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke={strokeColor}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              isAnimationActive={false}
              activeDot={{ r: 4, fill: strokeColor, stroke: '#050811', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-[11px] text-slate-400">
        <div className="flex flex-wrap items-center gap-4 tabular-nums">
          <span>
            Period Low:{' '}
            <strong className="text-slate-200">
              {isIndex ? formatNumber(stats.min) : formatINR(stats.min)}
            </strong>
          </span>
          <span>
            Period High:{' '}
            <strong className="text-slate-200">
              {isIndex ? formatNumber(stats.max) : formatINR(stats.max)}
            </strong>
          </span>
        </div>
        <span className="text-slate-500">Simulated historical sample series</span>
      </div>
    </div>
  );
}
