import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Plus, X } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { getAllStocks } from '../data/marketData';
import SampleDataBanner from '../components/SampleDataBanner';
import {
  formatCompactCrores,
  formatCrores,
  formatINR,
  formatPercent,
  formatRatio,
  getMovementColor,
} from '../utils/formatters';

const SERIES_COLORS = ['#3b82f6', '#10b981', '#a78bfa'];

function CompareTooltip({ active, payload, label, suffix = '', isCrores = false, isINR = false }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-xl border border-slate-700/80 bg-[#0b1222]/95 px-3.5 py-2.5 text-xs shadow-xl">
      <p className="font-semibold text-white">{label}</p>
      <div className="mt-1.5 space-y-1 tabular-nums">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
              {entry.name}
            </span>
            <span className="font-semibold text-white">
              {isCrores
                ? formatCrores(entry.value)
                : isINR
                  ? formatINR(entry.value)
                  : `${Number(entry.value).toFixed(2)}${suffix}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function StockComparison() {
  const allStocks = useMemo(() => getAllStocks(), []);
  const [searchParams, setSearchParams] = useSearchParams();

  const initialSymbols = useMemo(() => {
    const param = searchParams.get('symbols');
    if (param) {
      const parsed = param
        .split(',')
        .map((s) => s.trim().toUpperCase())
        .filter((s) => allStocks.some((st) => st.symbol === s));
      const unique = Array.from(new Set(parsed)).slice(0, 3);
      if (unique.length >= 2) return unique;
    }
    return ['TCS', 'INFY', 'WIPRO'];
  }, [allStocks, searchParams]);

  const [selectedSymbols, setSelectedSymbols] = useState(initialSymbols);
  const [pickerSymbol, setPickerSymbol] = useState('');

  useEffect(() => {
    setSearchParams({ symbols: selectedSymbols.join(',') }, { replace: true });
  }, [selectedSymbols, setSearchParams]);

  const selectedStocks = useMemo(
    () =>
      selectedSymbols
        .map((sym) => allStocks.find((s) => s.symbol === sym))
        .filter(Boolean),
    [selectedSymbols, allStocks]
  );

  const availableToAdd = useMemo(
    () => allStocks.filter((s) => !selectedSymbols.includes(s.symbol)),
    [allStocks, selectedSymbols]
  );

  const addStock = (sym) => {
    const target = sym || pickerSymbol;
    if (!target || selectedSymbols.includes(target) || selectedSymbols.length >= 3) return;
    setSelectedSymbols((prev) => [...prev, target]);
    setPickerSymbol('');
  };

  const removeStock = (sym) => {
    if (selectedSymbols.length <= 2) return;
    setSelectedSymbols((prev) => prev.filter((s) => s !== sym));
  };

  const scaleChartData = useMemo(() => {
    const metrics = [
      { key: 'Revenue', extract: (s) => s.financials.annual[s.financials.annual.length - 1].revenue },
      { key: 'Net Profit', extract: (s) => s.financials.annual[s.financials.annual.length - 1].netProfit },
    ];
    return metrics.map((m) => {
      const row = { metric: m.key };
      selectedStocks.forEach((s) => {
        row[s.symbol] = m.extract(s);
      });
      return row;
    });
  }, [selectedStocks]);

  const ratioChartData = useMemo(() => {
    const metrics = [
      { key: 'ROE (%)', extract: (s) => s.financials.ratios.roe },
      { key: 'ROCE (%)', extract: (s) => s.financials.ratios.roce },
      { key: 'P/E (x)', extract: (s) => s.financials.ratios.peRatio },
      { key: 'Op. Margin (%)', extract: (s) => s.financials.ratios.operatingMargin },
    ];
    return metrics.map((m) => {
      const row = { metric: m.key };
      selectedStocks.forEach((s) => {
        row[s.symbol] = m.extract(s);
      });
      return row;
    });
  }, [selectedStocks]);

  const comparisonRows = [
    {
      label: 'Sample Stock Price',
      getValue: (s) => s.priceData.price,
      format: (v) => formatINR(v),
      highlight: null,
    },
    {
      label: '1D Movement',
      getValue: (s) => s.priceData.changePercent,
      format: (v) => formatPercent(v),
      isMovement: true,
    },
    {
      label: 'Market Cap',
      getValue: (s) => s.priceData.marketCapCr,
      format: (v) => formatCompactCrores(v),
      highlight: 'max',
    },
    {
      label: 'Revenue (Latest FY)',
      getValue: (s) => s.financials.annual[s.financials.annual.length - 1].revenue,
      format: (v) => formatCompactCrores(v),
      highlight: 'max',
    },
    {
      label: 'Net Profit (Latest FY)',
      getValue: (s) => s.financials.annual[s.financials.annual.length - 1].netProfit,
      format: (v) => formatCompactCrores(v),
      highlight: 'max',
    },
    {
      label: 'EPS (₹)',
      getValue: (s) => s.financials.ratios.eps,
      format: (v) => formatINR(v),
      highlight: 'max',
    },
    {
      label: 'ROE (%)',
      getValue: (s) => s.financials.ratios.roe,
      format: (v) => formatRatio(v, '%'),
      highlight: 'max',
    },
    {
      label: 'ROCE (%)',
      getValue: (s) => s.financials.ratios.roce,
      format: (v) => formatRatio(v, '%'),
      highlight: 'max',
    },
    {
      label: 'P/E Ratio (x)',
      getValue: (s) => s.financials.ratios.peRatio,
      format: (v) => formatRatio(v, 'x'),
      highlight: 'min',
    },
    {
      label: 'Debt-to-Equity (x)',
      getValue: (s) => s.financials.ratios.debtToEquity,
      format: (v) => formatRatio(v, 'x'),
      highlight: 'min',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">Stock Comparison</h2>
        <p className="mt-1 text-sm text-slate-400">
          Select two or three NSE/BSE companies to compare revenue, net profit, EPS, profitability
          ratios, valuation, and leverage side by side.
        </p>
      </div>

      <SampleDataBanner />

      {/* Company selection bar */}
      <div className="surface-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {selectedStocks.map((stock, idx) => (
              <div
                key={stock.symbol}
                className="flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-[#070c18] px-3 py-2"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: SERIES_COLORS[idx] }}
                />
                <div className="leading-tight">
                  <div className="text-xs font-semibold text-white">{stock.shortName}</div>
                  <div className="font-mono text-[10px] text-slate-400">{stock.symbol}</div>
                </div>
                <button
                  type="button"
                  disabled={selectedStocks.length <= 2}
                  onClick={() => removeStock(stock.symbol)}
                  title={
                    selectedStocks.length <= 2
                      ? 'Keep at least 2 companies to compare'
                      : `Remove ${stock.symbol}`
                  }
                  className={`rounded-md p-1 transition-colors ${
                    selectedStocks.length <= 2
                      ? 'cursor-not-allowed text-slate-700'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer'
                  }`}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {selectedStocks.length < 3 ? (
            <div className="flex items-center gap-2">
              <select
                value={pickerSymbol}
                onChange={(e) => setPickerSymbol(e.target.value)}
                aria-label="Add a third company to compare"
                className="rounded-xl border border-slate-700/80 bg-[#070c18] px-3 py-2 text-xs font-medium text-slate-200 outline-none focus:border-blue-500/60 sm:text-sm cursor-pointer"
              >
                <option value="">Add 3rd company...</option>
                {availableToAdd.map((s) => (
                  <option key={s.symbol} value={s.symbol} className="bg-[#0b1222]">
                    {s.shortName} ({s.symbol})
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={!pickerSymbol}
                onClick={() => addStock(pickerSymbol)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
          ) : (
            <span className="text-xs text-slate-400">
              Maximum of 3 companies selected. Remove one to swap.
            </span>
          )}
        </div>

        {/* Quick presets */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-3.5 text-xs">
          <span className="text-slate-500">Quick presets:</span>
          {[
            { label: 'IT Leaders', symbols: ['TCS', 'INFY', 'WIPRO'] },
            { label: 'Banking Giants', symbols: ['HDFCBANK', 'ICICIBANK', 'SBIN'] },
            { label: 'FMCG Peers', symbols: ['ITC', 'HINDUNILVR'] },
            { label: 'Index Heavyweights', symbols: ['RELIANCE', 'HDFCBANK', 'TCS'] },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setSelectedSymbols(preset.symbols)}
              className="rounded-lg border border-slate-700/70 bg-slate-800/50 px-2.5 py-1 text-slate-300 transition-colors hover:border-blue-500/40 hover:text-white cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Side-by-side comparison table */}
      <div className="surface-card overflow-hidden rounded-2xl">
        <div className="border-b border-slate-800/80 px-5 py-4">
          <h3 className="text-base font-semibold text-white">Fundamental Comparison Matrix</h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Best relative value per row is highlighted with a subtle check marker (illustrative only,
            not investment advice).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-[#080e1c] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3.5">Metric</th>
                {selectedStocks.map((s, idx) => (
                  <th key={s.symbol} className="px-5 py-3.5 text-right">
                    <Link
                      to={`/company/${s.symbol}`}
                      className="inline-flex items-center justify-end gap-2 text-white hover:text-blue-300"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: SERIES_COLORS[idx] }}
                      />
                      <span>{s.shortName}</span>
                    </Link>
                    <div className="mt-0.5 font-mono text-[10px] font-normal text-slate-500">
                      {s.symbol} · {s.sector}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 tabular-nums">
              {comparisonRows.map((row) => {
                const values = selectedStocks.map((s) => row.getValue(s));
                const bestValue =
                  row.highlight === 'max'
                    ? Math.max(...values)
                    : row.highlight === 'min'
                      ? Math.min(...values)
                      : null;

                return (
                  <tr key={row.label} className="hover:bg-blue-500/[0.03]">
                    <td className="px-5 py-3.5 font-medium text-slate-300">{row.label}</td>
                    {selectedStocks.map((s, idx) => {
                      const val = values[idx];
                      const isBest = bestValue !== null && val === bestValue;
                      return (
                        <td
                          key={s.symbol}
                          className={`px-5 py-3.5 text-right font-semibold ${
                            row.isMovement
                              ? getMovementColor(val)
                              : isBest
                                ? 'text-emerald-400'
                                : 'text-slate-100'
                          }`}
                        >
                          <span className="inline-flex items-center justify-end gap-1.5">
                            {isBest && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400/90" />}
                            {row.format(val)}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Comparison Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="surface-card rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white">Revenue &amp; Net Profit (₹ Cr)</h3>
          <p className="mt-0.5 text-xs text-slate-400">Latest annual sample financial scale</p>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scaleChartData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(148,163,184,0.08)"
                />
                <XAxis
                  dataKey="metric"
                  tick={{ fill: '#cbd5e1', fontSize: 12 }}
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
                <Tooltip content={<CompareTooltip isCrores />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {selectedStocks.map((s, idx) => (
                  <Bar
                    key={s.symbol}
                    dataKey={s.symbol}
                    name={s.shortName}
                    fill={SERIES_COLORS[idx]}
                    radius={[6, 6, 0, 0]}
                    maxBarSize={44}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white">Key Ratio Comparison</h3>
          <p className="mt-0.5 text-xs text-slate-400">
            ROE, ROCE, P/E Ratio, and Operating Margin (Sample)
          </p>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ratioChartData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(148,163,184,0.08)"
                />
                <XAxis
                  dataKey="metric"
                  tick={{ fill: '#cbd5e1', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={44}
                />
                <Tooltip content={<CompareTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {selectedStocks.map((s, idx) => (
                  <Bar
                    key={s.symbol}
                    dataKey={s.symbol}
                    name={s.shortName}
                    fill={SERIES_COLORS[idx]}
                    radius={[6, 6, 0, 0]}
                    maxBarSize={36}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
