import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';
import { getAllStocks } from '../data/marketData';
import { formatINR, formatPercent, getMovementColor } from '../utils/formatters';
import SampleDataBanner from './SampleDataBanner';

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/explorer': 'Stock Explorer',
  '/analysis': 'Financial Analysis',
  '/compare': 'Stock Comparison',
  '/about': 'About AREAYMUOS',
};

export default function Navbar({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const searchRef = useRef(null);

  const allStocks = useMemo(() => getAllStocks(), []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allStocks.slice(0, 5);
    return allStocks
      .filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.shortName.toLowerCase().includes(q) ||
          s.symbol.toLowerCase().includes(q) ||
          s.bseCode.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [allStocks, query]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const pageTitle = location.pathname.startsWith('/company/')
    ? 'Company Profile'
    : PAGE_TITLES[location.pathname] || 'AREAYMUOS';

  const handleSelect = (symbol) => {
    setQuery('');
    setOpen(false);
    navigate(`/company/${symbol}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setOpen(false);
      navigate(`/explorer?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-800/80 bg-[#070c18]/85 px-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white lg:hidden cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold text-white sm:text-base">{pageTitle}</h1>
          <p className="hidden text-[11px] text-slate-400 sm:block">
            Indian Equities Research · NSE &amp; BSE
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div ref={searchRef} className="relative w-44 sm:w-72 md:w-80">
          <form onSubmit={handleSubmit}>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onFocus={() => setOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpen(true);
              }}
              placeholder="Search NSE/BSE stock..."
              aria-label="Search companies by name or symbol"
              className="w-full rounded-xl border border-slate-800 bg-[#0b1222] py-2 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/15 sm:text-sm"
            />
          </form>

          {open && (
            <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1222] shadow-2xl sm:w-full">
              <div className="border-b border-slate-800 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                {query.trim() ? 'Matching Companies' : 'Quick Jump (Sample Data)'}
              </div>
              {matches.length === 0 ? (
                <div className="px-4 py-5 text-center text-xs text-slate-400">
                  No stocks match &ldquo;{query}&rdquo;
                </div>
              ) : (
                <ul className="max-h-72 divide-y divide-slate-800/60 overflow-y-auto">
                  {matches.map((stock) => (
                    <li key={stock.symbol}>
                      <button
                        type="button"
                        onClick={() => handleSelect(stock.symbol)}
                        className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-blue-500/10 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-white">
                            {stock.shortName}
                          </div>
                          <div className="font-mono text-[11px] text-slate-400">
                            {stock.symbol} · {stock.bseCode}
                          </div>
                        </div>
                        <div className="shrink-0 text-right tabular-nums">
                          <div className="text-xs font-semibold text-slate-100">
                            {formatINR(stock.priceData.price)}
                          </div>
                          <div
                            className={`text-[11px] font-medium ${getMovementColor(
                              stock.priceData.changePercent
                            )}`}
                          >
                            {formatPercent(stock.priceData.changePercent)}
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="hidden md:block">
          <SampleDataBanner compact />
        </div>
      </div>
    </header>
  );
}
