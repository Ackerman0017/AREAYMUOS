import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calendar,
  GitCompare,
  Globe,
  MapPin,
} from 'lucide-react';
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
import { marketService } from '../services/marketService';
import StockChart from '../components/StockChart';
import MetricCard from '../components/MetricCard';
import SampleDataBanner from '../components/SampleDataBanner';
import EmptyState, { LoadingCards, LoadingPanel } from '../components/EmptyState';
import {
  formatCompactCrores,
  formatCrores,
  formatINR,
  formatPercent,
  formatRatio,
  formatSignedPoints,
  formatVolume,
} from '../utils/formatters';

function FinancialTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-xl border border-slate-700/80 bg-[#0b1222]/95 px-3.5 py-2.5 text-xs shadow-xl">
      <p className="font-semibold text-white">{label}</p>
      <div className="mt-1.5 space-y-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4 tabular-nums">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
              {entry.name}
            </span>
            <span className="font-semibold text-white">{formatCrores(entry.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CompanyProfile() {
  const { symbol } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statementPeriod, setStatementPeriod] = useState('annual'); // 'annual' | 'quarterly'

  useEffect(() => {
    let active = true;
    setLoading(true);
    marketService.fetchCompanyProfile(symbol).then((result) => {
      if (active) {
        setCompany(result);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [symbol]);

  if (loading) {
    return (
      <div className="space-y-6">
        <LoadingCards count={4} />
        <LoadingPanel height="h-80" />
      </div>
    );
  }

  if (!company) {
    return (
      <EmptyState
        title="Company not found"
        description={`We couldn't find a company with symbol "${symbol}" in our sample NSE/BSE dataset.`}
        action={
          <Link
            to="/explorer"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Stock Explorer
          </Link>
        }
      />
    );
  }

  const { priceData, financials } = company;
  const { ratios } = financials;
  const isPositive = priceData.change >= 0;
  const statements =
    statementPeriod === 'annual' ? financials.annual : financials.quarterly;
  const latestAnnual = financials.annual[financials.annual.length - 1];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/explorer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Stock Explorer
        </Link>

        <button
          type="button"
          onClick={() => navigate(`/compare?symbols=${company.symbol},TCS`)}
          className="inline-flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-500/20 cursor-pointer"
        >
          <GitCompare className="h-3.5 w-3.5" />
          Compare {company.symbol}
        </button>
      </div>

      {/* Company header */}
      <section className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 font-mono text-xs font-semibold text-blue-300">
                NSE: {company.symbol}
              </span>
              <span className="rounded-md border border-slate-700 bg-slate-800/80 px-2 py-0.5 font-mono text-xs font-medium text-slate-300">
                BSE: {company.bseCode}
              </span>
              <span className="rounded-md border border-slate-700/70 bg-slate-800/50 px-2 py-0.5 text-xs text-slate-300">
                {company.sector}
              </span>
            </div>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {company.name}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {company.industry} · ISIN:{' '}
              <span className="font-mono text-slate-300">{company.isin}</span>
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end">
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Sample Stock Price
            </span>
            <div className="mt-1 text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
              {formatINR(priceData.price)}
            </div>
            <div
              className={`mt-1.5 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold tabular-nums ${
                isPositive
                  ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400'
                  : 'border-rose-500/25 bg-rose-500/10 text-rose-400'
              }`}
            >
              {isPositive ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {formatSignedPoints(priceData.change)} ({formatPercent(priceData.changePercent)})
            </div>
          </div>
        </div>

        {/* Intraday range stats */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-5 text-xs sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'Prev. Close', value: formatINR(priceData.previousClose) },
            { label: 'Day Open', value: formatINR(priceData.dayOpen) },
            { label: 'Day Range', value: `${formatINR(priceData.dayLow, 0)} - ${formatINR(priceData.dayHigh, 0)}` },
            { label: '52W Range', value: `${formatINR(priceData.week52Low, 0)} - ${formatINR(priceData.week52High, 0)}` },
            { label: 'Volume', value: formatVolume(priceData.volume) },
            { label: 'Market Cap', value: formatCompactCrores(priceData.marketCapCr) },
          ].map((item) => (
            <div key={item.label}>
              <div className="text-slate-400">{item.label}</div>
              <div className="mt-1 font-semibold text-slate-100 tabular-nums">{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      <SampleDataBanner />

      {/* Historical chart + Company overview */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <StockChart
            symbol={company.symbol}
            title={`${company.shortName} Price History`}
            subtitle={`NSE: ${company.symbol} · Simulated sample price series`}
            height={320}
            defaultTimeframe="6M"
          />
        </div>

        <div className="surface-card flex flex-col justify-between rounded-2xl p-5">
          <div>
            <h3 className="text-base font-semibold text-white">Company Overview</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{company.overview}</p>
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <MapPin className="h-3.5 w-3.5" /> Headquarters
              </span>
              <span className="font-medium text-slate-200">{company.headquarters}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <Calendar className="h-3.5 w-3.5" /> Founded
              </span>
              <span className="font-medium text-slate-200">{company.foundedYear}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <Building2 className="h-3.5 w-3.5" /> Exchanges
              </span>
              <span className="font-mono font-medium text-slate-200">
                {company.exchanges.join(' / ')}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <Globe className="h-3.5 w-3.5" /> Reference Domain
              </span>
              <span className="font-mono font-medium text-blue-400">{company.website}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Financial highlights & key ratios */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            Key Financial Ratios &amp; Highlights (Sample)
          </h3>
          <span className="text-xs text-slate-500">Latest FY: {latestAnnual.period}</span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <MetricCard
            label="Revenue (Annual)"
            value={formatCompactCrores(latestAnnual.revenue)}
            subtext={`Period: ${latestAnnual.period}`}
            badge="FY"
          />
          <MetricCard
            label="Net Profit (Annual)"
            value={formatCompactCrores(latestAnnual.netProfit)}
            subtext={`Net Margin: ${ratios.netMargin.toFixed(1)}%`}
            valueClassName="text-emerald-400"
            badge="PAT"
          />
          <MetricCard
            label="EPS"
            value={formatINR(ratios.eps)}
            subtext="Earnings Per Share"
            badge="₹/sh"
          />
          <MetricCard
            label="P/E Ratio"
            value={formatRatio(ratios.peRatio, 'x')}
            subtext={`P/B: ${ratios.pbRatio.toFixed(2)}x`}
            badge="VAL"
          />
          <MetricCard
            label="ROE"
            value={formatRatio(ratios.roe, '%')}
            subtext="Return on Equity"
          />
          <MetricCard
            label="ROCE"
            value={formatRatio(ratios.roce, '%')}
            subtext="Return on Capital Employed"
          />
          <MetricCard
            label="Debt-to-Equity"
            value={formatRatio(ratios.debtToEquity, 'x')}
            subtext={ratios.debtToEquity === 0 ? 'Bank / Financial structure' : 'Leverage ratio'}
          />
          <MetricCard
            label="Dividend Yield"
            value={formatRatio(priceData.dividendYield, '%')}
            subtext={`Operating Margin: ${ratios.operatingMargin.toFixed(1)}%`}
          />
        </div>
      </section>

      {/* Quarterly & Annual Financial Statements */}
      <section className="surface-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-white">
              {statementPeriod === 'annual' ? 'Annual' : 'Quarterly'} Financial Performance
            </h3>
            <p className="mt-0.5 text-xs text-slate-400">
              Revenue &amp; Net Profit trend in ₹ Crore (Sample data)
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-slate-800 bg-[#070c18] p-1">
            {[
              { id: 'annual', label: 'Annual' },
              { id: 'quarterly', label: 'Quarterly' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatementPeriod(tab.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  statementPeriod === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={statements} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="rgba(148, 163, 184, 0.08)"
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
              <Tooltip content={<FinancialTooltip />} cursor={{ fill: 'rgba(59,130,246,0.06)' }} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#cbd5e1' }} />
              <Bar
                dataKey="revenue"
                name="Revenue (₹ Cr)"
                fill="#3b82f6"
                radius={[6, 6, 0, 0]}
                maxBarSize={44}
              />
              <Bar
                dataKey="netProfit"
                name="Net Profit (₹ Cr)"
                fill="#10b981"
                radius={[6, 6, 0, 0]}
                maxBarSize={44}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-5 overflow-x-auto border-t border-slate-800/80 pt-4">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-2.5 pr-4">Metric</th>
                {statements.map((row) => (
                  <th key={row.period} className="px-4 py-2.5 text-right">
                    {row.period}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 tabular-nums">
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-300">Revenue (₹ Cr)</td>
                {statements.map((row) => (
                  <td key={row.period} className="px-4 py-3 text-right font-semibold text-white">
                    {formatCrores(row.revenue, false)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-300">Net Profit (₹ Cr)</td>
                {statements.map((row) => (
                  <td key={row.period} className="px-4 py-3 text-right font-semibold text-emerald-400">
                    {formatCrores(row.netProfit, false)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-300">EPS (₹)</td>
                {statements.map((row) => (
                  <td key={row.period} className="px-4 py-3 text-right text-slate-200">
                    {formatINR(row.eps)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-300">Operating Margin (%)</td>
                {statements.map((row) => (
                  <td key={row.period} className="px-4 py-3 text-right text-slate-200">
                    {row.operatingMargin.toFixed(1)}%
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
