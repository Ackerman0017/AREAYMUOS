/**
 * Repository/selector layer joining static company profiles, price snapshots,
 * and financial statements. Keeping joins here mirrors a future PostgreSQL
 * backend API response shape.
 */

import { companies, sectors } from './companies';
import {
  marketIndices,
  stockPriceSnapshots,
  priceHistoryBySymbol,
  TIMEFRAME_SLICE,
  SAMPLE_AS_OF,
} from './stockPrices';
import { financialDataBySymbol } from './financialData';

export { sectors, SAMPLE_AS_OF };

export function getAllStocks() {
  return companies.map((company) => ({
    ...company,
    priceData: stockPriceSnapshots[company.symbol] || null,
    financials: financialDataBySymbol[company.symbol] || null,
  }));
}

export function getStockBySymbol(symbol) {
  if (!symbol) return null;
  const upper = symbol.toUpperCase();
  const company = companies.find((c) => c.symbol === upper || c.bseCode === upper);
  if (!company) return null;
  return {
    ...company,
    priceData: stockPriceSnapshots[company.symbol] || null,
    financials: financialDataBySymbol[company.symbol] || null,
  };
}

export function getMarketIndices() {
  return marketIndices.map((idx) => ({
    ...idx,
    sparkline: (priceHistoryBySymbol[idx.code] || []).slice(-24),
  }));
}

export function getPriceHistory(symbol, timeframe = '6M') {
  const key = (symbol || '').toUpperCase();
  const fullSeries = priceHistoryBySymbol[key] || [];
  const count = TIMEFRAME_SLICE[timeframe] || TIMEFRAME_SLICE['6M'];
  return fullSeries.slice(-count);
}

export function getMarketMovers() {
  const all = getAllStocks();
  const topGainers = [...all]
    .sort((a, b) => b.priceData.changePercent - a.priceData.changePercent)
    .slice(0, 5);
  const topLosers = [...all]
    .sort((a, b) => a.priceData.changePercent - b.priceData.changePercent)
    .slice(0, 5);
  const mostActive = [...all]
    .sort((a, b) => b.priceData.volume - a.priceData.volume)
    .slice(0, 5);

  return { topGainers, topLosers, mostActive };
}

export function getMarketSummaryStats() {
  const all = getAllStocks();
  const totalMarketCapCr = all.reduce((sum, s) => sum + (s.priceData?.marketCapCr || 0), 0);
  const advancers = all.filter((s) => s.priceData.changePercent > 0).length;
  const decliners = all.filter((s) => s.priceData.changePercent < 0).length;
  const avgPe =
    all.reduce((sum, s) => sum + (s.financials?.ratios?.peRatio || 0), 0) / all.length;

  return {
    trackedCompanies: all.length,
    totalMarketCapCr,
    advancers,
    decliners,
    avgPe,
  };
}
