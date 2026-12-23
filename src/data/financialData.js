/**
 * Sample quarterly & annual financial statements and key ratios.
 *
 * Units:
 *   - Revenue & Net Profit: ₹ Crore (Cr)
 *   - EPS: ₹ per share
 *   - ROE, ROCE, Operating Margin, Net Margin: %
 *   - P/E Ratio, Debt-to-Equity: multiples (x)
 *
 * IMPORTANT: All numbers are illustrative sample figures for academic/demo use.
 *
 * PostgreSQL-ready table mapping:
 *   - `company_ratios` (symbol FK, roe, roce, pe_ratio, debt_to_equity, operating_margin, net_margin, pb_ratio)
 *   - `financial_statements` (symbol FK, period_type ['ANNUAL'|'QUARTERLY'], period_label, revenue_cr, net_profit_cr, eps, operating_profit_cr)
 */

export const financialDataBySymbol = {
  RELIANCE: {
    ratios: {
      peRatio: 23.95,
      pbRatio: 2.24,
      roe: 9.2,
      roce: 10.1,
      debtToEquity: 0.41,
      operatingMargin: 17.6,
      netMargin: 7.7,
      eps: 55.3,
    },
    annual: [
      { period: 'FY22', revenue: 699962, netProfit: 60705, eps: 44.86, operatingMargin: 15.8 },
      { period: 'FY23', revenue: 877835, netProfit: 66702, eps: 49.3, operatingMargin: 16.2 },
      { period: 'FY24', revenue: 901064, netProfit: 69621, eps: 51.45, operatingMargin: 17.9 },
      { period: 'FY25E', revenue: 964200, netProfit: 74850, eps: 55.3, operatingMargin: 18.1 },
    ],
    quarterly: [
      { period: 'Q3 FY25', revenue: 238120, netProfit: 18420, eps: 13.61, operatingMargin: 17.5 },
      { period: 'Q4 FY25', revenue: 244890, netProfit: 19280, eps: 14.25, operatingMargin: 18.2 },
      { period: 'Q1 FY26', revenue: 241350, netProfit: 18110, eps: 13.38, operatingMargin: 17.1 },
      { period: 'Q2 FY26', revenue: 249640, netProfit: 19690, eps: 14.55, operatingMargin: 18.0 },
    ],
  },
  TCS: {
    ratios: {
      peRatio: 31.2,
      pbRatio: 16.4,
      roe: 51.5,
      roce: 64.3,
      debtToEquity: 0.08,
      operatingMargin: 24.8,
      netMargin: 19.3,
      eps: 137.39,
    },
    annual: [
      { period: 'FY22', revenue: 191754, netProfit: 38327, eps: 103.62, operatingMargin: 25.3 },
      { period: 'FY23', revenue: 225458, netProfit: 42147, eps: 115.19, operatingMargin: 24.1 },
      { period: 'FY24', revenue: 240893, netProfit: 45908, eps: 125.88, operatingMargin: 24.6 },
      { period: 'FY25E', revenue: 258400, netProfit: 49820, eps: 137.39, operatingMargin: 24.9 },
    ],
    quarterly: [
      { period: 'Q3 FY25', revenue: 63970, netProfit: 12380, eps: 34.2, operatingMargin: 24.5 },
      { period: 'Q4 FY25', revenue: 65120, netProfit: 12640, eps: 34.92, operatingMargin: 25.0 },
      { period: 'Q1 FY26', revenue: 64890, netProfit: 12410, eps: 34.28, operatingMargin: 24.4 },
      { period: 'Q2 FY26', revenue: 66740, netProfit: 12960, eps: 35.8, operatingMargin: 25.1 },
    ],
  },
  INFY: {
    ratios: {
      peRatio: 29.4,
      pbRatio: 9.1,
      roe: 31.8,
      roce: 40.2,
      debtToEquity: 0.09,
      operatingMargin: 21.1,
      netMargin: 16.9,
      eps: 66.06,
    },
    annual: [
      { period: 'FY22', revenue: 121641, netProfit: 22110, eps: 52.52, operatingMargin: 23.0 },
      { period: 'FY23', revenue: 146767, netProfit: 24095, eps: 57.63, operatingMargin: 21.0 },
      { period: 'FY24', revenue: 153670, netProfit: 26233, eps: 63.39, operatingMargin: 20.7 },
      { period: 'FY25E', revenue: 163800, netProfit: 27420, eps: 66.06, operatingMargin: 21.2 },
    ],
    quarterly: [
      { period: 'Q3 FY25', revenue: 40920, netProfit: 6810, eps: 16.41, operatingMargin: 21.0 },
      { period: 'Q4 FY25', revenue: 41680, netProfit: 7020, eps: 16.92, operatingMargin: 21.3 },
      { period: 'Q1 FY26', revenue: 42150, netProfit: 6940, eps: 16.72, operatingMargin: 20.8 },
      { period: 'Q2 FY26', revenue: 43290, netProfit: 7260, eps: 17.49, operatingMargin: 21.5 },
    ],
  },
  HDFCBANK: {
    ratios: {
      peRatio: 19.8,
      pbRatio: 2.85,
      roe: 16.4,
      roce: 7.4,
      debtToEquity: 0.0,
      operatingMargin: 28.5,
      netMargin: 21.8,
      eps: 89.31,
    },
    annual: [
      { period: 'FY22', revenue: 157263, netProfit: 36961, eps: 66.8, operatingMargin: 27.9 },
      { period: 'FY23', revenue: 192800, netProfit: 44108, eps: 79.25, operatingMargin: 28.4 },
      { period: 'FY24', revenue: 283649, netProfit: 60812, eps: 80.1, operatingMargin: 28.0 },
      { period: 'FY25E', revenue: 312400, netProfit: 67890, eps: 89.31, operatingMargin: 28.7 },
    ],
    quarterly: [
      { period: 'Q3 FY25', revenue: 77420, netProfit: 16780, eps: 22.08, operatingMargin: 28.3 },
      { period: 'Q4 FY25', revenue: 79850, netProfit: 17420, eps: 22.92, operatingMargin: 28.9 },
      { period: 'Q1 FY26', revenue: 78910, netProfit: 17110, eps: 22.51, operatingMargin: 28.4 },
      { period: 'Q2 FY26', revenue: 81240, netProfit: 17890, eps: 23.54, operatingMargin: 29.0 },
    ],
  },
  ICICIBANK: {
    ratios: {
      peRatio: 19.6,
      pbRatio: 3.42,
      roe: 18.9,
      roce: 7.9,
      debtToEquity: 0.0,
      operatingMargin: 31.4,
      netMargin: 25.1,
      eps: 66.16,
    },
    annual: [
      { period: 'FY22', revenue: 104892, netProfit: 23339, eps: 33.66, operatingMargin: 28.2 },
      { period: 'FY23', revenue: 129062, netProfit: 31896, eps: 45.79, operatingMargin: 30.1 },
      { period: 'FY24', revenue: 159516, netProfit: 40888, eps: 58.38, operatingMargin: 31.2 },
      { period: 'FY25E', revenue: 184200, netProfit: 46520, eps: 66.16, operatingMargin: 31.6 },
    ],
    quarterly: [
      { period: 'Q3 FY25', revenue: 45810, netProfit: 11520, eps: 16.38, operatingMargin: 31.2 },
      { period: 'Q4 FY25', revenue: 47240, netProfit: 11980, eps: 17.04, operatingMargin: 31.8 },
      { period: 'Q1 FY26', revenue: 46980, netProfit: 11840, eps: 16.84, operatingMargin: 31.4 },
      { period: 'Q2 FY26', revenue: 48620, netProfit: 12410, eps: 17.65, operatingMargin: 32.0 },
    ],
  },
  ITC: {
    ratios: {
      peRatio: 28.9,
      pbRatio: 8.15,
      roe: 28.4,
      roce: 37.6,
      debtToEquity: 0.01,
      operatingMargin: 36.2,
      netMargin: 28.9,
      eps: 16.55,
    },
    annual: [
      { period: 'FY22', revenue: 60668, netProfit: 15243, eps: 12.22, operatingMargin: 34.1 },
      { period: 'FY23', revenue: 70937, netProfit: 19192, eps: 15.15, operatingMargin: 36.0 },
      { period: 'FY24', revenue: 70881, netProfit: 20459, eps: 16.39, operatingMargin: 36.4 },
      { period: 'FY25E', revenue: 74900, netProfit: 21120, eps: 16.55, operatingMargin: 36.1 },
    ],
    quarterly: [
      { period: 'Q3 FY25', revenue: 18820, netProfit: 5290, eps: 4.14, operatingMargin: 35.9 },
      { period: 'Q4 FY25', revenue: 19140, netProfit: 5410, eps: 4.24, operatingMargin: 36.4 },
      { period: 'Q1 FY26', revenue: 18980, netProfit: 5260, eps: 4.12, operatingMargin: 35.8 },
      { period: 'Q2 FY26', revenue: 19560, netProfit: 5520, eps: 4.33, operatingMargin: 36.5 },
    ],
  },
  LT: {
    ratios: {
      peRatio: 34.8,
      pbRatio: 5.7,
      roe: 15.6,
      roce: 13.8,
      debtToEquity: 1.24,
      operatingMargin: 10.6,
      netMargin: 6.2,
      eps: 104.85,
    },
    annual: [
      { period: 'FY22', revenue: 156521, netProfit: 8669, eps: 61.71, operatingMargin: 11.6 },
      { period: 'FY23', revenue: 183341, netProfit: 10471, eps: 74.51, operatingMargin: 11.3 },
      { period: 'FY24', revenue: 221113, netProfit: 13059, eps: 93.92, operatingMargin: 10.6 },
      { period: 'FY25E', revenue: 248600, netProfit: 14420, eps: 104.85, operatingMargin: 10.7 },
    ],
    quarterly: [
      { period: 'Q3 FY25', revenue: 61840, netProfit: 3510, eps: 25.52, operatingMargin: 10.5 },
      { period: 'Q4 FY25', revenue: 68920, netProfit: 4180, eps: 30.39, operatingMargin: 11.2 },
      { period: 'Q1 FY26', revenue: 59120, netProfit: 3190, eps: 23.19, operatingMargin: 10.3 },
      { period: 'Q2 FY26', revenue: 63480, netProfit: 3680, eps: 26.76, operatingMargin: 10.8 },
    ],
  },
  BHARTIARTL: {
    ratios: {
      peRatio: 52.6,
      pbRatio: 10.2,
      roe: 18.2,
      roce: 13.9,
      debtToEquity: 1.85,
      operatingMargin: 52.8,
      netMargin: 11.4,
      eps: 30.88,
    },
    annual: [
      { period: 'FY22', revenue: 116547, netProfit: 4255, eps: 7.62, operatingMargin: 49.3 },
      { period: 'FY23', revenue: 139145, netProfit: 8346, eps: 14.8, operatingMargin: 51.2 },
      { period: 'FY24', revenue: 149982, netProfit: 7467, eps: 13.12, operatingMargin: 52.2 },
      { period: 'FY25E', revenue: 169400, netProfit: 17580, eps: 30.88, operatingMargin: 53.1 },
    ],
    quarterly: [
      { period: 'Q3 FY25', revenue: 42860, netProfit: 4410, eps: 7.75, operatingMargin: 52.9 },
      { period: 'Q4 FY25', revenue: 44120, netProfit: 4820, eps: 8.47, operatingMargin: 53.4 },
      { period: 'Q1 FY26', revenue: 44980, netProfit: 4960, eps: 8.71, operatingMargin: 53.2 },
      { period: 'Q2 FY26', revenue: 46350, netProfit: 5310, eps: 9.33, operatingMargin: 53.8 },
    ],
  },
  WIPRO: {
    ratios: {
      peRatio: 25.1,
      pbRatio: 4.15,
      roe: 15.8,
      roce: 19.4,
      debtToEquity: 0.21,
      operatingMargin: 16.5,
      netMargin: 13.8,
      eps: 12.14,
    },
    annual: [
      { period: 'FY22', revenue: 79093, netProfit: 12219, eps: 11.15, operatingMargin: 17.7 },
      { period: 'FY23', revenue: 90488, netProfit: 11350, eps: 10.35, operatingMargin: 15.8 },
      { period: 'FY24', revenue: 89760, netProfit: 11045, eps: 10.58, operatingMargin: 16.1 },
      { period: 'FY25E', revenue: 91200, netProfit: 12690, eps: 12.14, operatingMargin: 16.6 },
    ],
    quarterly: [
      { period: 'Q3 FY25', revenue: 22640, netProfit: 3120, eps: 2.98, operatingMargin: 16.5 },
      { period: 'Q4 FY25', revenue: 22980, netProfit: 3260, eps: 3.12, operatingMargin: 16.9 },
      { period: 'Q1 FY26', revenue: 22810, netProfit: 3180, eps: 3.04, operatingMargin: 16.4 },
      { period: 'Q2 FY26', revenue: 23350, netProfit: 3340, eps: 3.19, operatingMargin: 16.8 },
    ],
  },
  SBIN: {
    ratios: {
      peRatio: 10.4,
      pbRatio: 1.72,
      roe: 18.6,
      roce: 6.8,
      debtToEquity: 0.0,
      operatingMargin: 21.6,
      netMargin: 16.1,
      eps: 80.4,
    },
    annual: [
      { period: 'FY22', revenue: 316021, netProfit: 31676, eps: 35.49, operatingMargin: 18.9 },
      { period: 'FY23', revenue: 368719, netProfit: 50232, eps: 56.29, operatingMargin: 20.5 },
      { period: 'FY24', revenue: 439189, netProfit: 61077, eps: 68.44, operatingMargin: 21.2 },
      { period: 'FY25E', revenue: 472800, netProfit: 71760, eps: 80.4, operatingMargin: 21.9 },
    ],
    quarterly: [
      { period: 'Q3 FY25', revenue: 118420, netProfit: 17910, eps: 20.07, operatingMargin: 21.6 },
      { period: 'Q4 FY25', revenue: 121680, netProfit: 18640, eps: 20.89, operatingMargin: 22.1 },
      { period: 'Q1 FY26', revenue: 120150, netProfit: 18120, eps: 20.3, operatingMargin: 21.5 },
      { period: 'Q2 FY26', revenue: 123940, netProfit: 19050, eps: 21.35, operatingMargin: 22.2 },
    ],
  },
  HINDUNILVR: {
    ratios: {
      peRatio: 54.2,
      pbRatio: 11.1,
      roe: 20.4,
      roce: 27.2,
      debtToEquity: 0.03,
      operatingMargin: 23.4,
      netMargin: 16.8,
      eps: 44.62,
    },
    annual: [
      { period: 'FY22', revenue: 51193, netProfit: 8818, eps: 37.53, operatingMargin: 24.4 },
      { period: 'FY23', revenue: 59144, netProfit: 9962, eps: 42.4, operatingMargin: 23.0 },
      { period: 'FY24', revenue: 60469, netProfit: 10114, eps: 43.05, operatingMargin: 23.2 },
      { period: 'FY25E', revenue: 62600, netProfit: 10480, eps: 44.62, operatingMargin: 23.5 },
    ],
    quarterly: [
      { period: 'Q3 FY25', revenue: 15680, netProfit: 2610, eps: 11.11, operatingMargin: 23.4 },
      { period: 'Q4 FY25', revenue: 15820, netProfit: 2660, eps: 11.32, operatingMargin: 23.7 },
      { period: 'Q1 FY26', revenue: 15740, netProfit: 2590, eps: 11.02, operatingMargin: 23.2 },
      { period: 'Q2 FY26', revenue: 16090, netProfit: 2710, eps: 11.53, operatingMargin: 23.6 },
    ],
  },
  BAJFINANCE: {
    ratios: {
      peRatio: 28.4,
      pbRatio: 5.4,
      roe: 21.3,
      roce: 11.8,
      debtToEquity: 3.42,
      operatingMargin: 41.2,
      netMargin: 25.8,
      eps: 252.97,
    },
    annual: [
      { period: 'FY22', revenue: 31640, netProfit: 7028, eps: 116.64, operatingMargin: 38.4 },
      { period: 'FY23', revenue: 41406, netProfit: 11508, eps: 190.53, operatingMargin: 40.9 },
      { period: 'FY24', revenue: 54983, netProfit: 14451, eps: 236.89, operatingMargin: 41.1 },
      { period: 'FY25E', revenue: 63200, netProfit: 15660, eps: 252.97, operatingMargin: 41.4 },
    ],
    quarterly: [
      { period: 'Q3 FY25', revenue: 15940, netProfit: 3980, eps: 64.29, operatingMargin: 41.0 },
      { period: 'Q4 FY25', revenue: 16480, netProfit: 4120, eps: 66.55, operatingMargin: 41.5 },
      { period: 'Q1 FY26', revenue: 16890, netProfit: 4210, eps: 68.0, operatingMargin: 41.2 },
      { period: 'Q2 FY26', revenue: 17520, netProfit: 4410, eps: 71.24, operatingMargin: 41.8 },
    ],
  },
};
