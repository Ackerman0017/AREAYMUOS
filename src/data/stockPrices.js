/**
 * Sample market price snapshots & historical price series.
 *
 * IMPORTANT: All prices, volumes, and index levels in this file are
 * illustrative SAMPLE DATA for educational and demonstration purposes only.
 * They are NOT live or real-time NSE/BSE market quotes.
 *
 * PostgreSQL-ready table mapping:
 *   - `market_indices` (code, name, exchange, value, previous_close, change, change_percent, high, low, updated_at)
 *   - `stock_price_snapshots` (symbol FK, price, previous_close, day_high, day_low, week_52_high, week_52_low, volume, market_cap_cr, updated_at)
 *   - `stock_price_history` (symbol FK, trade_date, close_price, volume)
 */

export const SAMPLE_AS_OF = 'Illustrative Dataset · Dec 2026';

export const marketIndices = [
  {
    code: 'NIFTY50',
    name: 'NIFTY 50',
    exchange: 'NSE',
    value: 24685.4,
    previousClose: 24472.15,
    change: 213.25,
    changePercent: 0.87,
    dayHigh: 24728.9,
    dayLow: 24448.6,
    advances: 34,
    declines: 16,
    peRatio: 22.8,
  },
  {
    code: 'SENSEX',
    name: 'BSE SENSEX',
    exchange: 'BSE',
    value: 81422.75,
    previousClose: 80795.4,
    change: 627.35,
    changePercent: 0.78,
    dayHigh: 81548.2,
    dayLow: 80710.1,
    advances: 20,
    declines: 10,
    peRatio: 23.4,
  },
  {
    code: 'NIFTYBANK',
    name: 'NIFTY BANK',
    exchange: 'NSE',
    value: 52894.6,
    previousClose: 53042.85,
    change: -148.25,
    changePercent: -0.28,
    dayHigh: 53180.0,
    dayLow: 52715.4,
    advances: 5,
    declines: 7,
    peRatio: 15.6,
  },
  {
    code: 'NIFTYIT',
    name: 'NIFTY IT',
    exchange: 'NSE',
    value: 43218.9,
    previousClose: 42362.75,
    change: 856.15,
    changePercent: 2.02,
    dayHigh: 43340.5,
    dayLow: 42405.2,
    advances: 8,
    declines: 2,
    peRatio: 31.2,
  },
];

export const stockPriceSnapshots = {
  RELIANCE: {
    price: 1324.6,
    previousClose: 1303.2,
    change: 21.4,
    changePercent: 1.64,
    dayOpen: 1308.0,
    dayHigh: 1331.4,
    dayLow: 1302.5,
    week52High: 1608.8,
    week52Low: 1217.0,
    volume: 14285400,
    marketCapCr: 1792450,
    dividendYield: 0.38,
  },
  TCS: {
    price: 4286.5,
    previousClose: 4168.9,
    change: 117.6,
    changePercent: 2.82,
    dayOpen: 4195.0,
    dayHigh: 4302.0,
    dayLow: 4188.4,
    week52High: 4592.25,
    week52Low: 3591.5,
    volume: 3842100,
    marketCapCr: 1551020,
    dividendYield: 1.42,
  },
  INFY: {
    price: 1942.3,
    previousClose: 1898.6,
    change: 43.7,
    changePercent: 2.3,
    dayOpen: 1906.0,
    dayHigh: 1951.8,
    dayLow: 1902.1,
    week52High: 2006.45,
    week52Low: 1358.35,
    volume: 9421800,
    marketCapCr: 806240,
    dividendYield: 2.08,
  },
  HDFCBANK: {
    price: 1768.4,
    previousClose: 1784.9,
    change: -16.5,
    changePercent: -0.92,
    dayOpen: 1782.0,
    dayHigh: 1789.6,
    dayLow: 1759.2,
    week52High: 1880.0,
    week52Low: 1363.55,
    volume: 16842300,
    marketCapCr: 1349820,
    dividendYield: 1.1,
  },
  ICICIBANK: {
    price: 1296.8,
    previousClose: 1281.4,
    change: 15.4,
    changePercent: 1.2,
    dayOpen: 1284.5,
    dayHigh: 1304.2,
    dayLow: 1279.0,
    week52High: 1362.35,
    week52Low: 985.5,
    volume: 11890400,
    marketCapCr: 913450,
    dividendYield: 0.77,
  },
  ITC: {
    price: 478.25,
    previousClose: 484.1,
    change: -5.85,
    changePercent: -1.21,
    dayOpen: 483.8,
    dayHigh: 485.0,
    dayLow: 475.6,
    week52High: 528.5,
    week52Low: 399.35,
    volume: 18426700,
    marketCapCr: 598120,
    dividendYield: 2.88,
  },
  LT: {
    price: 3648.9,
    previousClose: 3612.2,
    change: 36.7,
    changePercent: 1.02,
    dayOpen: 3618.0,
    dayHigh: 3668.4,
    dayLow: 3601.5,
    week52High: 3963.5,
    week52Low: 3175.0,
    volume: 2948200,
    marketCapCr: 501680,
    dividendYield: 0.77,
  },
  BHARTIARTL: {
    price: 1624.5,
    previousClose: 1581.2,
    change: 43.3,
    changePercent: 2.74,
    dayOpen: 1589.0,
    dayHigh: 1632.8,
    dayLow: 1585.4,
    week52High: 1779.0,
    week52Low: 1098.0,
    volume: 7654200,
    marketCapCr: 924800,
    dividendYield: 0.49,
  },
  WIPRO: {
    price: 304.8,
    previousClose: 309.65,
    change: -4.85,
    changePercent: -1.57,
    dayOpen: 308.9,
    dayHigh: 310.2,
    dayLow: 302.1,
    week52High: 320.0,
    week52Low: 208.5,
    volume: 12915600,
    marketCapCr: 318940,
    dividendYield: 0.33,
  },
  SBIN: {
    price: 836.2,
    previousClose: 849.8,
    change: -13.6,
    changePercent: -1.6,
    dayOpen: 848.5,
    dayHigh: 851.9,
    dayLow: 831.4,
    week52High: 912.0,
    week52Low: 600.65,
    volume: 15482900,
    marketCapCr: 746280,
    dividendYield: 1.64,
  },
  HINDUNILVR: {
    price: 2418.7,
    previousClose: 2441.5,
    change: -22.8,
    changePercent: -0.93,
    dayOpen: 2440.0,
    dayHigh: 2448.6,
    dayLow: 2409.3,
    week52High: 3035.0,
    week52Low: 2172.05,
    volume: 2184900,
    marketCapCr: 568310,
    dividendYield: 1.74,
  },
  BAJFINANCE: {
    price: 7184.3,
    previousClose: 7048.6,
    change: 135.7,
    changePercent: 1.93,
    dayOpen: 7072.0,
    dayHigh: 7215.0,
    dayLow: 7054.8,
    week52High: 7829.0,
    week52Low: 6187.8,
    volume: 1842300,
    marketCapCr: 444920,
    dividendYield: 0.5,
  },
};

/** Deterministic pseudo-random generator for reproducible sample charts */
function createSeededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function hashCode(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Generates ~12 months of reproducible historical sample points ending on `endValue`.
 * Uses a backwards anchor walk so the final point matches the snapshot value exactly.
 */
function generateHistorySeries(key, endValue, baseVol, annualTrend, numPoints = 120) {
  const rand = createSeededRandom(hashCode(key));
  const now = new Date('2026-12-23T15:30:00+05:30');
  const stepDays = Math.floor(365 / numPoints);

  // Build normalized path forward starting at 1.0
  const raw = [1];
  for (let i = 1; i < numPoints; i += 1) {
    const shock = (rand() - 0.5) * 2 * baseVol;
    const drift = annualTrend / numPoints;
    const wave = Math.sin(i / 9) * baseVol * 0.25;
    raw.push(Math.max(0.6, raw[i - 1] * (1 + drift + shock + wave)));
  }

  const scale = endValue / raw[raw.length - 1];

  return raw.map((factor, idx) => {
    const daysAgo = (numPoints - 1 - idx) * stepDays;
    const d = new Date(now);
    d.setDate(now.getDate() - daysAgo);
    const label = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
    const fullDate = d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const value = Number((factor * scale).toFixed(2));
    return {
      date: d.toISOString().slice(0, 10),
      label,
      fullDate,
      price: value,
      volume: Math.round(baseVol * 600000000 * (0.6 + rand() * 0.9)),
    };
  });
}

const trendConfig = {
  NIFTY50: { vol: 0.011, trend: 0.14 },
  SENSEX: { vol: 0.011, trend: 0.13 },
  NIFTYBANK: { vol: 0.013, trend: 0.09 },
  NIFTYIT: { vol: 0.016, trend: 0.22 },
  RELIANCE: { vol: 0.017, trend: 0.06 },
  TCS: { vol: 0.015, trend: 0.18 },
  INFY: { vol: 0.018, trend: 0.24 },
  HDFCBANK: { vol: 0.014, trend: 0.11 },
  ICICIBANK: { vol: 0.016, trend: 0.22 },
  ITC: { vol: 0.013, trend: 0.08 },
  LT: { vol: 0.018, trend: 0.14 },
  BHARTIARTL: { vol: 0.017, trend: 0.31 },
  WIPRO: { vol: 0.02, trend: 0.15 },
  SBIN: { vol: 0.019, trend: 0.16 },
  HINDUNILVR: { vol: 0.013, trend: -0.04 },
  BAJFINANCE: { vol: 0.021, trend: 0.1 },
};

export const priceHistoryBySymbol = {};

marketIndices.forEach((index) => {
  const cfg = trendConfig[index.code] || { vol: 0.012, trend: 0.12 };
  priceHistoryBySymbol[index.code] = generateHistorySeries(
    index.code,
    index.value,
    cfg.vol,
    cfg.trend,
    120
  );
});

Object.entries(stockPriceSnapshots).forEach(([symbol, snap]) => {
  const cfg = trendConfig[symbol] || { vol: 0.016, trend: 0.12 };
  priceHistoryBySymbol[symbol] = generateHistorySeries(
    symbol,
    snap.price,
    cfg.vol,
    cfg.trend,
    120
  );
});

export const TIMEFRAME_SLICE = {
  '1M': 10,
  '3M': 30,
  '6M': 60,
  '1Y': 120,
};
