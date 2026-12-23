# AREAYMUOS — Indian Stock Market Intelligence Platform

A modern, responsive, dark-themed stock market research platform focused on NSE and BSE-listed Indian companies. Built as an initial prototype using structured **illustrative sample data**, cleanly architected for future integration with Node.js/Express APIs, PostgreSQL, and licensed market data feeds.

> **Disclaimer:** All stock prices, index values, trading volumes, historical price series, and financial metrics in this repository are **sample/illustrative data** for educational and portfolio demonstration purposes. They are NOT live NSE/BSE prices or financial advice.

## Tech Stack

- **Frontend:** React 18 (JavaScript), React Router DOM v7
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4
- **Charts:** Recharts
- **Icons:** Lucide React
- **Future Backend / DB Ready:** Separated data modules and async `marketService` layer structured to swap in Node.js + Express + PostgreSQL

## Pages & Features

1. **Dashboard (`/`)** — Welcome header ("Your Market. Your Intelligence."), NIFTY 50, SENSEX, NIFTY BANK & NIFTY IT overview cards with sparklines, clickable historical index performance chart (`1M`, `3M`, `6M`, `1Y`), market breadth summary, Top Gainers, Top Losers, and Most Active stocks.
2. **Stock Explorer (`/explorer`)** — Search by company name, NSE symbol, BSE scrip code, or sector; filter by sector and movement (All / Gainers / Losers); sortable columns; click any row to open its profile.
3. **Company Profile (`/company/:symbol`)** — NSE/BSE/ISIN identifiers, sample price & daily movement, intraday and 52-week ranges, interactive historical price chart, company overview, key financial ratios (Revenue, Net Profit, EPS, P/E, P/B, ROE, ROCE, Debt-to-Equity, Dividend Yield), and Annual/Quarterly performance charts & tables.
4. **Financial Analysis (`/analysis`)** — Select any tracked company and toggle Annual/Quarterly periods to inspect Revenue trends, Net Profit trends, EPS progression, profitability bars, and a top-8 ROE peer chart.
5. **Stock Comparison (`/compare`)** — Compare 2 or 3 companies side by side with quick industry presets (`IT Leaders`, `Banking Giants`, `FMCG Peers`, `Index Heavyweights`), highlighted comparison matrix, and comparative bar charts.
6. **About (`/about`)** — Platform mission, vision, modular architecture overview, data transparency disclaimer, and scalability roadmap.

## Project Structure

```text
src/
├── components/
│   ├── BrandLogo.jsx         # AREAYMUOS geometric mark & wordmark
│   ├── EmptyState.jsx        # Empty state & loading skeleton helpers
│   ├── MarketCard.jsx        # Index card with inline Recharts sparkline
│   ├── MetricCard.jsx        # Reusable KPI / ratio card
│   ├── Navbar.jsx            # Sticky header with global quick-jump search
│   ├── SampleDataBanner.jsx  # Clear sample data notice badge & banner
│   ├── Sidebar.jsx           # Responsive collapsible sidebar navigation
│   ├── StockChart.jsx        # Interactive historical area chart with timeframe toggle
│   └── StockTable.jsx        # Sortable, clickable NSE/BSE stock table
├── data/
│   ├── companies.js          # Static company master metadata (NSE, BSE, ISIN, sector)
│   ├── stockPrices.js        # Price snapshots, indices & deterministic history generator
│   ├── financialData.js      # Quarterly/annual financial statements & ratios
│   └── marketData.js         # Selector/join layer mirroring DB queries
├── services/
│   └── marketService.js      # Async-ready abstraction for future REST APIs
├── pages/
│   ├── Dashboard.jsx
│   ├── StockExplorer.jsx
│   ├── CompanyProfile.jsx
│   ├── FinancialAnalysis.jsx
│   ├── StockComparison.jsx
│   └── About.jsx
├── utils/
│   └── formatters.js         # en-IN currency, Crores, volume, percentage & ratio formatters
├── App.jsx                   # Layout shell & client-side routes
├── index.css                 # Tailwind v4 theme & dark fintech utilities
└── main.jsx                  # Application entry point
```

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

> **Windows PowerShell Note:** If script execution policy blocks `npm`, run `npm.cmd install` and `npm.cmd run dev`.
