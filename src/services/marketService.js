/**
 * Service layer abstracting data access for AREAYMUOS.
 *
 * Currently resolves from structured local sample data modules.
 * Future migration path: replace function bodies with `fetch('/api/v1/...')`
 * backed by Node.js + Express + PostgreSQL and licensed NSE/BSE data feeds.
 */

import {
  getAllStocks,
  getStockBySymbol,
  getMarketIndices,
  getPriceHistory,
  getMarketMovers,
  getMarketSummaryStats,
  sectors,
  SAMPLE_AS_OF,
} from '../data/marketData';

const SIMULATED_DELAY_MS = 180;

function delay(ms = SIMULATED_DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const marketService = {
  async fetchDashboardOverview() {
    await delay(140);
    return {
      indices: getMarketIndices(),
      movers: getMarketMovers(),
      summary: getMarketSummaryStats(),
      asOf: SAMPLE_AS_OF,
    };
  },

  async fetchStocks({ query = '', sector = 'All Sectors' } = {}) {
    await delay(120);
    const q = query.trim().toLowerCase();
    return getAllStocks().filter((stock) => {
      const matchesSector = sector === 'All Sectors' || stock.sector === sector;
      if (!matchesSector) return false;
      if (!q) return true;
      return (
        stock.name.toLowerCase().includes(q) ||
        stock.shortName.toLowerCase().includes(q) ||
        stock.symbol.toLowerCase().includes(q) ||
        stock.bseCode.toLowerCase().includes(q) ||
        stock.sector.toLowerCase().includes(q)
      );
    });
  },

  async fetchCompanyProfile(symbol) {
    await delay(160);
    return getStockBySymbol(symbol);
  },

  getPriceHistorySync(symbol, timeframe = '6M') {
    return getPriceHistory(symbol, timeframe);
  },

  getAllStocksSync() {
    return getAllStocks();
  },

  getSectors() {
    return sectors;
  },

  getSampleLabel() {
    return SAMPLE_AS_OF;
  },
};
