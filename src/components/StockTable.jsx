import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronRight } from 'lucide-react';
import {
  formatCompactCrores,
  formatINR,
  formatPercent,
  formatVolume,
  getMovementBg,
} from '../utils/formatters';

const SORT_COLUMNS = {
  symbol: (s) => s.shortName,
  price: (s) => s.priceData.price,
  changePercent: (s) => s.priceData.changePercent,
  volume: (s) => s.priceData.volume,
  marketCapCr: (s) => s.priceData.marketCapCr,
  peRatio: (s) => s.financials?.ratios?.peRatio || 0,
};

export default function StockTable({ stocks, compact = false, showHeaderSort = true }) {
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState('marketCapCr');
  const [sortDir, setSortDir] = useState('desc');

  const sortedStocks = useMemo(() => {
    if (!showHeaderSort) return stocks;
    const getter = SORT_COLUMNS[sortBy] || SORT_COLUMNS.marketCapCr;
    return [...stocks].sort((a, b) => {
      const av = getter(a);
      const bv = getter(b);
      if (typeof av === 'string') {
        return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortDir === 'asc' ? av - bv : bv - av;
    });
  }, [stocks, sortBy, sortDir, showHeaderSort]);

  const handleSort = (column) => {
    if (!showHeaderSort) return;
    if (sortBy === column) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(column);
      setSortDir(column === 'symbol' ? 'asc' : 'desc');
    }
  };

  const renderSortIcon = (column) => {
    if (!showHeaderSort) return null;
    if (sortBy !== column) return <ArrowUpDown className="h-3 w-3 opacity-40" />;
    return sortDir === 'asc' ? (
      <ArrowUp className="h-3 w-3 text-blue-400" />
    ) : (
      <ArrowDown className="h-3 w-3 text-blue-400" />
    );
  };

  return (
    <div className="surface-card overflow-hidden rounded-2xl">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-800/80 bg-[#080e1c] text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <th className="px-4 py-3.5 sm:px-5">
                <button
                  type="button"
                  onClick={() => handleSort('symbol')}
                  className="inline-flex items-center gap-1.5 hover:text-slate-200 cursor-pointer"
                >
                  Company / Symbol {renderSortIcon('symbol')}
                </button>
              </th>
              {!compact && <th className="px-4 py-3.5">Sector</th>}
              <th className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('price')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-slate-200 cursor-pointer"
                >
                  Sample Price {renderSortIcon('price')}
                </button>
              </th>
              <th className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('changePercent')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-slate-200 cursor-pointer"
                >
                  1D Change {renderSortIcon('changePercent')}
                </button>
              </th>
              <th className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('volume')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-slate-200 cursor-pointer"
                >
                  Volume {renderSortIcon('volume')}
                </button>
              </th>
              {!compact && (
                <>
                  <th className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('marketCapCr')}
                      className="inline-flex items-center justify-end gap-1.5 hover:text-slate-200 cursor-pointer"
                    >
                      Market Cap {renderSortIcon('marketCapCr')}
                    </button>
                  </th>
                  <th className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('peRatio')}
                      className="inline-flex items-center justify-end gap-1.5 hover:text-slate-200 cursor-pointer"
                    >
                      P/E {renderSortIcon('peRatio')}
                    </button>
                  </th>
                </>
              )}
              <th className="w-10 px-3 py-3.5" aria-label="Details" />
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-800/60 text-sm">
            {sortedStocks.map((stock) => {
              const { price, changePercent, volume, marketCapCr } = stock.priceData;
              const pe = stock.financials?.ratios?.peRatio;
              return (
                <tr
                  key={stock.symbol}
                  onClick={() => navigate(`/company/${stock.symbol}`)}
                  className="group cursor-pointer transition-colors hover:bg-blue-500/[0.06]"
                >
                  <td className="px-4 py-3.5 sm:px-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-800/70 font-mono text-[11px] font-bold text-blue-300 group-hover:border-blue-500/40 group-hover:bg-blue-500/10">
                        {stock.symbol.slice(0, 3)}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-white group-hover:text-blue-200">
                          {stock.shortName}
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-slate-400">
                          <span className="text-slate-300">NSE: {stock.symbol}</span>
                          <span className="text-slate-600">•</span>
                          <span>BSE: {stock.bseCode}</span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {!compact && (
                    <td className="px-4 py-3.5">
                      <span className="inline-flex rounded-md border border-slate-700/70 bg-slate-800/50 px-2 py-0.5 text-xs text-slate-300">
                        {stock.sector}
                      </span>
                    </td>
                  )}

                  <td className="px-4 py-3.5 text-right font-semibold text-white tabular-nums">
                    {formatINR(price)}
                  </td>

                  <td className="px-4 py-3.5 text-right">
                    <span
                      className={`inline-flex items-center justify-end rounded-full border px-2.5 py-0.5 text-xs font-semibold tabular-nums ${getMovementBg(
                        changePercent
                      )}`}
                    >
                      {formatPercent(changePercent)}
                    </span>
                  </td>

                  <td className="px-4 py-3.5 text-right text-slate-300 tabular-nums">
                    {formatVolume(volume)}
                  </td>

                  {!compact && (
                    <>
                      <td className="px-4 py-3.5 text-right text-slate-300 tabular-nums">
                        {formatCompactCrores(marketCapCr)}
                      </td>
                      <td className="px-4 py-3.5 text-right text-slate-300 tabular-nums">
                        {pe ? `${pe.toFixed(1)}x` : '—'}
                      </td>
                    </>
                  )}

                  <td className="px-3 py-3.5 text-right">
                    <ChevronRight className="ml-auto h-4 w-4 text-slate-600 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-400" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
