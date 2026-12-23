import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, RotateCcw, Search } from 'lucide-react';
import { marketService } from '../services/marketService';
import StockTable from '../components/StockTable';
import SampleDataBanner from '../components/SampleDataBanner';
import EmptyState, { LoadingPanel } from '../components/EmptyState';

export default function StockExplorer() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [sector, setSector] = useState('All Sectors');
  const [trendFilter, setTrendFilter] = useState('all'); // 'all' | 'gainers' | 'losers'
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  const sectorOptions = useMemo(() => marketService.getSectors(), []);

  useEffect(() => {
    const paramQ = searchParams.get('q') || '';
    if (paramQ !== query) {
      setQuery(paramQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    marketService.fetchStocks({ query, sector }).then((results) => {
      if (active) {
        setStocks(results);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [query, sector]);

  const filteredStocks = useMemo(() => {
    if (trendFilter === 'gainers') {
      return stocks.filter((s) => s.priceData.changePercent > 0);
    }
    if (trendFilter === 'losers') {
      return stocks.filter((s) => s.priceData.changePercent < 0);
    }
    return stocks;
  }, [stocks, trendFilter]);

  const handleQueryChange = (val) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const resetFilters = () => {
    setQuery('');
    setSector('All Sectors');
    setTrendFilter('all');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Stock Explorer</h2>
          <p className="mt-1 text-sm text-slate-400">
            Search and filter NSE/BSE companies by name, symbol, BSE scrip code, or sector. Click
            any row to open its full company profile.
          </p>
        </div>
        <div className="text-xs font-medium text-slate-400 tabular-nums">
          Showing <span className="font-semibold text-white">{filteredStocks.length}</span>{' '}
          {filteredStocks.length === 1 ? 'company' : 'companies'}
        </div>
      </div>

      <SampleDataBanner />

      {/* Search & filter controls */}
      <div className="surface-card flex flex-col gap-3 rounded-2xl p-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search by company name, NSE symbol (e.g. TCS), or BSE code (e.g. 500325)..."
            aria-label="Search stocks"
            className="w-full rounded-xl border border-slate-700/70 bg-[#070c18] py-2.5 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex items-center">
            <Filter className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400" />
            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              aria-label="Filter by sector"
              className="appearance-none rounded-xl border border-slate-700/70 bg-[#070c18] py-2.5 pl-9 pr-8 text-xs font-medium text-slate-200 outline-none focus:border-blue-500/60 sm:text-sm cursor-pointer"
            >
              {sectorOptions.map((opt) => (
                <option key={opt} value={opt} className="bg-[#0b1222]">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="inline-flex rounded-xl border border-slate-700/70 bg-[#070c18] p-1">
            {[
              { id: 'all', label: 'All' },
              { id: 'gainers', label: 'Gainers' },
              { id: 'losers', label: 'Losers' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTrendFilter(item.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  trendFilter === item.id
                    ? item.id === 'gainers'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : item.id === 'losers'
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {(query || sector !== 'All Sectors' || trendFilter !== 'all') && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/70 bg-slate-800/50 px-3 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <LoadingPanel height="h-96" />
      ) : filteredStocks.length === 0 ? (
        <EmptyState
          title="No matching companies found"
          description="We couldn't find any NSE/BSE companies matching your current search or filter criteria."
          action={
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
            >
              Clear all filters
            </button>
          }
        />
      ) : (
        <StockTable stocks={filteredStocks} />
      )}
    </div>
  );
}
