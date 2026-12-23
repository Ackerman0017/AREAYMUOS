import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BarChart2,
  Building2,
  Flame,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { marketService } from '../services/marketService';
import MarketCard from '../components/MarketCard';
import MetricCard from '../components/MetricCard';
import StockChart from '../components/StockChart';
import SampleDataBanner from '../components/SampleDataBanner';
import { LoadingCards, LoadingPanel } from '../components/EmptyState';
import {
  formatCompactCrores,
  formatINR,
  formatPercent,
  formatVolume,
  getMovementBg,
} from '../utils/formatters';

function MoverList({ title, subtitle, icon: Icon, accentClass, items, metric = 'change' }) {
  const navigate = useNavigate();

  return (
    <div className="surface-card flex flex-col rounded-2xl p-4 sm:p-5">
      <div className="mb-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className={`flex h-8 w-8 items-center justify-center rounded-xl border ${accentClass}`}>
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">{title}</h3>
            <p className="text-[11px] text-slate-400">{subtitle}</p>
          </div>
        </div>
        <Link
          to="/explorer"
          className="text-[11px] font-medium text-blue-400 hover:text-blue-300"
        >
          View all
        </Link>
      </div>

      <div className="divide-y divide-slate-800/60">
        {items.map((stock) => (
          <button
            key={stock.symbol}
            type="button"
            onClick={() => navigate(`/company/${stock.symbol}`)}
            className="flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:bg-blue-500/[0.05] rounded-lg px-1.5 -mx-1.5 cursor-pointer"
          >
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-white">{stock.shortName}</div>
              <div className="font-mono text-[11px] text-slate-400">
                {stock.symbol} · {formatINR(stock.priceData.price)}
              </div>
            </div>
            {metric === 'volume' ? (
              <div className="shrink-0 text-right tabular-nums">
                <div className="text-xs font-semibold text-slate-100">
                  {formatVolume(stock.priceData.volume)}
                </div>
                <div
                  className={`text-[11px] font-medium ${
                    stock.priceData.changePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {formatPercent(stock.priceData.changePercent)}
                </div>
              </div>
            ) : (
              <span
                className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold tabular-nums ${getMovementBg(
                  stock.priceData.changePercent
                )}`}
              >
                {formatPercent(stock.priceData.changePercent)}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState('NIFTY50');

  useEffect(() => {
    let active = true;
    marketService.fetchDashboardOverview().then((res) => {
      if (active) {
        setData(res);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const activeIndexObj = data?.indices.find((i) => i.code === selectedIndex) || data?.indices[0];

  return (
    <div className="space-y-6">
      {/* Hero welcome header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-[11px] font-medium text-blue-300">
            <Activity className="h-3.5 w-3.5" />
            NSE &amp; BSE Research Overview
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Your Market. Your Intelligence.
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
            Explore Indian equity benchmarks, daily market movers, company fundamentals, and
            side-by-side financial comparisons in a clean research workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/explorer"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-500"
          >
            Explore Stocks
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/compare"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-blue-500/40 hover:text-white"
          >
            Compare Companies
          </Link>
        </div>
      </section>

      <SampleDataBanner />

      {loading || !data ? (
        <div className="space-y-6">
          <LoadingCards count={4} />
          <LoadingPanel height="h-80" />
        </div>
      ) : (
        <>
          {/* Benchmark indices row (NIFTY 50, SENSEX, NIFTY BANK, NIFTY IT) */}
          <section aria-label="Market indices">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Benchmark Indices (Click to Chart)
              </h3>
              <span className="text-[11px] text-slate-500">Illustrative daily snapshot</span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {data.indices.map((idx) => (
                <MarketCard
                  key={idx.code}
                  indexData={idx}
                  active={selectedIndex === idx.code}
                  onClick={() => setSelectedIndex(idx.code)}
                />
              ))}
            </div>
          </section>

          {/* Historical chart + Market summary sidebar */}
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
            <div className="xl:col-span-2">
              {activeIndexObj && (
                <StockChart
                  symbol={activeIndexObj.code}
                  title={`${activeIndexObj.name} Historical Performance`}
                  subtitle={`${activeIndexObj.exchange} · Simulated historical index series`}
                  isIndex
                  height={310}
                  defaultTimeframe="6M"
                />
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-1">
              <MetricCard
                label="Tracked Companies"
                value={data.summary.trackedCompanies}
                subtext="Large-cap NSE & BSE universe"
                icon={Building2}
              />
              <MetricCard
                label="Combined Market Cap"
                value={formatCompactCrores(data.summary.totalMarketCapCr)}
                subtext="Sample aggregate valuation"
                icon={BarChart2}
              />
              <div className="surface-card rounded-2xl p-4 sm:col-span-2 xl:col-span-1 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Daily Market Breadth
                  </span>
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    Avg P/E: <strong className="text-slate-200">{data.summary.avgPe.toFixed(1)}x</strong>
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm font-semibold tabular-nums">
                  <span className="text-emerald-400">{data.summary.advancers} Advances</span>
                  <span className="text-rose-400">{data.summary.decliners} Declines</span>
                </div>
                <div className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full bg-emerald-500 transition-all"
                    style={{
                      width: `${
                        (data.summary.advancers /
                          Math.max(1, data.summary.advancers + data.summary.decliners)) *
                        100
                      }%`,
                    }}
                  />
                  <div className="h-full flex-1 bg-rose-500" />
                </div>
                <p className="mt-2 text-[11px] text-slate-500">
                  Across tracked sample stocks in the demo dataset.
                </p>
              </div>
            </div>
          </section>

          {/* Market movers */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <MoverList
              title="Top Gainers"
              subtitle="Highest sample 1D % gain"
              icon={TrendingUp}
              accentClass="border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
              items={data.movers.topGainers}
            />
            <MoverList
              title="Top Losers"
              subtitle="Largest sample 1D % dip"
              icon={TrendingDown}
              accentClass="border-rose-500/25 bg-rose-500/10 text-rose-400"
              items={data.movers.topLosers}
            />
            <MoverList
              title="Most Active"
              subtitle="Highest sample trading volume"
              icon={Flame}
              accentClass="border-blue-500/25 bg-blue-500/10 text-blue-400"
              items={data.movers.mostActive}
              metric="volume"
            />
          </section>
        </>
      )}
    </div>
  );
}
