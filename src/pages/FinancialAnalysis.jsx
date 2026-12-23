import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, Percent, ShieldCheck, TrendingUp } from 'lucide-react';
import { getAllStocks } from '../data/marketData';
import MetricCard from '../components/MetricCard';
import SampleDataBanner from '../components/SampleDataBanner';
import { formatCompactCrores, formatCrores, formatINR, formatRatio } from '../utils/formatters';

function SimpleTooltip({ active, payload, label, unit = 'cr' }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-xl border border-slate-700/80 bg-[#0b1222]/95 px-3.5 py-2.5 text-xs shadow-xl">
      <p className="font-semibold text-white">{label}</p>
      <div className="mt-1.5 space-y-1 tabular-nums">
        {payload.map((item) => (
          <div key={item.name} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
              {item.name}
            </span>
            <span className="font-semibold text-white">
              {unit === 'cr'
                ? formatCrores(item.value)
                : unit === 'inr'
                  ? formatINR(item.value)
                  : `${Number(item.value).toFixed(2)}%`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FinancialAnalysis() {
  const allStocks = useMemo(() => getAllStocks(), []);
  const [selectedSymbol, setSelectedSymbol] = useState('TCS');
  const [periodType, setPeriodType] = useState('annual'); // 'annual' | 'quarterly'

  const stock = useMemo(
    () => allStocks.find((s) => s.symbol === selectedSymbol) || allStocks[0],
    [allStocks, selectedSymbol]
  );

  const series = useMemo(() => {
    const raw =
      periodType === 'annual' ? stock.financials.annual : stock.financials.quarterly;
    return raw.map((row) => ({
      ...row,
      netMargin: row.revenue ? Number(((row.netProfit / row.revenue) * 100).toFixed(1)) : 0,
    }));
  }, [stock, periodType]);

  const roeComparisonData = useMemo(
    () =>
      [...allStocks]
        .sort((a, b) => b.financials.ratios.roe - a.financials.ratios.roe)
        .slice(0, 8)
        .map((s) => ({
          symbol: s.symbol,
          name: s.shortName,
          roe: s.financials.ratios.roe,
          roce: s.financials.ratios.roce,
          isSelected: s.symbol === stock.symbol,
        })),
    [allStocks, stock.symbol]
  );

  const ratios = stock.financials.ratios;
  const firstRow = series[0];
  const lastRow = series[series.length - 1];
  const revenueGrowth = firstRow?.revenue
    ? ((lastRow.revenue - firstRow.revenue) / firstRow.revenue) * 100
    : 0;
  const profitGrowth = firstRow?.netProfit
    ? ((lastRow.netProfit - firstRow.netProfit) / firstRow.netProfit) * 100
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Financial Analysis</h2>
          <p className="mt-1 text-sm text-slate-400">
            Analyze sample revenue growth, net profit trends, EPS progression, margins, and
            profitability indicators across NSE/BSE companies.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
            aria-label="Select company for financial analysis"
            className="rounded-xl border border-slate-700/80 bg-[#0b1222] px-3.5 py-2.5 text-sm font-medium text-white outline-none focus:border-blue-500/60 cursor-pointer"
          >
            {allStocks.map((s) => (
              <option key={s.symbol} value={s.symbol} className="bg-[#0b1222]">
                {s.shortName} ({s.symbol})
              </option>
            ))}
          </select>

          <div className="inline-flex rounded-xl border border-slate-800 bg-[#070c18] p-1">
            {[
              { id: 'annual', label: 'Annual' },
              { id: 'quarterly', label: 'Quarterly' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setPeriodType(t.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  periodType === t.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <SampleDataBanner />

      {/* Top ratio cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label={`Latest Revenue (${lastRow.period})`}
          value={formatCompactCrores(lastRow.revenue)}
          trend={revenueGrowth}
          subtext={`vs ${firstRow.period}`}
          icon={BarChart3}
        />
        <MetricCard
          label={`Latest Net Profit (${lastRow.period})`}
          value={formatCompactCrores(lastRow.netProfit)}
          trend={profitGrowth}
          subtext={`vs ${firstRow.period}`}
          icon={TrendingUp}
          valueClassName="text-emerald-400"
        />
        <MetricCard
          label="Return on Equity (ROE)"
          value={formatRatio(ratios.roe, '%')}
          subtext={`ROCE: ${ratios.roce.toFixed(1)}%`}
          icon={Percent}
        />
        <MetricCard
          label="Valuation & Leverage"
          value={formatRatio(ratios.peRatio, 'x P/E')}
          subtext={`Debt/Equity: ${ratios.debtToEquity.toFixed(2)}x`}
          icon={ShieldCheck}
        />
      </div>

      {/* Revenue & Net Profit Trend Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="surface-card rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white">
            {stock.shortName} — Revenue Trend
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            {periodType === 'annual' ? 'Annual' : 'Quarterly'} top-line revenue (₹ Crore, Sample)
          </p>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(148,163,184,0.08)"
                />
                <XAxis
                  dataKey="period"
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={68}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
                />
                <Tooltip content={<SimpleTooltip unit="cr" />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#3b82f6"
                  strokeWidth={2.5}
                  fill="url(#revGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white">
            {stock.shortName} — Net Profit &amp; Margin Trend
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Net profit (₹ Crore) across {periodType} reporting periods (Sample)
          </p>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={series} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(148,163,184,0.08)"
                />
                <XAxis
                  dataKey="period"
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={68}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
                />
                <Tooltip content={<SimpleTooltip unit="cr" />} />
                <Bar
                  dataKey="netProfit"
                  name="Net Profit"
                  fill="#10b981"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={48}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* EPS Trend + Cross-Company ROE Comparison */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="surface-card rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white">
            EPS &amp; Profitability Trend
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Earnings Per Share (₹) progression for {stock.symbol} (Sample)
          </p>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(148,163,184,0.08)"
                />
                <XAxis
                  dataKey="period"
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={56}
                  tickFormatter={(v) => `₹${v}`}
                />
                <Tooltip content={<SimpleTooltip unit="inr" />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line
                  type="monotone"
                  dataKey="eps"
                  name="EPS (₹)"
                  stroke="#38bdf8"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#38bdf8', stroke: '#050811', strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white">
            ROE Comparison — Top 8 Sample Companies
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Return on Equity (%) · Highlighted bar marks currently selected company
          </p>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={roeComparisonData}
                margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(148,163,184,0.08)"
                />
                <XAxis
                  dataKey="symbol"
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={44}
                />
                <YAxis
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={44}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip content={<SimpleTooltip unit="pct" />} />
                <Bar dataKey="roe" name="ROE (%)" radius={[6, 6, 0, 0]} maxBarSize={36}>
                  {roeComparisonData.map((entry) => (
                    <Cell
                      key={entry.symbol}
                      fill={entry.isSelected ? '#10b981' : '#3b82f6'}
                      fillOpacity={entry.isSelected ? 1 : 0.72}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Profitability indicator strip */}
      <div className="surface-card rounded-2xl p-5">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Profitability &amp; Efficiency Snapshot — {stock.shortName}
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Operating Margin', value: ratios.operatingMargin, color: 'bg-blue-500' },
            { label: 'Net Profit Margin', value: ratios.netMargin, color: 'bg-emerald-500' },
            { label: 'ROE', value: ratios.roe, color: 'bg-cyan-500' },
            { label: 'ROCE', value: ratios.roce, color: 'bg-indigo-500' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-slate-800 bg-[#070c18] p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">{item.label}</span>
                <span className="font-bold text-white tabular-nums">{item.value.toFixed(1)}%</span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full ${item.color}`}
                  style={{ width: `${Math.min(100, Math.max(4, item.value))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
