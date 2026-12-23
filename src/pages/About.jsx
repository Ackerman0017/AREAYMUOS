import {
  Database,
  Layers,
  LineChart,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';

const ROADMAP_ITEMS = [
  {
    icon: Database,
    title: 'PostgreSQL & Backend APIs',
    description:
      'Replace the modular local data service layer with Node.js + Express REST APIs backed by PostgreSQL tables for companies, price history, and statements.',
  },
  {
    icon: TrendingUp,
    title: 'Licensed NSE / BSE Market Feeds',
    description:
      'Integrate authorized market data providers for delayed or real-time quotes, corporate actions, and historical OHLCV datasets.',
  },
  {
    icon: LineChart,
    title: 'Technical Indicators & Screeners',
    description:
      'Add configurable multi-condition equity screeners alongside technical indicators such as RSI, MACD, and exponential moving averages.',
  },
  {
    icon: Sparkles,
    title: 'Watchlists & AI Research Assistant',
    description:
      'Introduce user authentication, personal watchlists, automated annual report summaries, and an AI-assisted research companion.',
  },
];

export default function About() {
  return (
    <div className="space-y-6">
      {/* Hero section */}
      <section className="surface-card relative overflow-hidden rounded-2xl p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl" />
        <BrandLogo />
        <h2 className="mt-5 max-w-3xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
          About AREAYMUOS
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
          AREAYMUOS is an emerging stock market intelligence platform designed to simplify
          financial information, company research and market analysis through technology.
        </p>

        <div className="mt-6 inline-flex items-start gap-3 rounded-xl border border-blue-500/25 bg-blue-950/30 p-4 sm:items-center">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-300">
              Our Vision
            </div>
            <p className="mt-0.5 text-sm font-medium text-white">
              &ldquo;Making financial intelligence accessible through technology, data and
              innovation.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Architecture overview */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="surface-card rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-blue-400">
            <Layers className="h-5 w-5" />
            <h3 className="text-base font-semibold text-white">Clean, Modular Architecture</h3>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            Built with React, JavaScript, Tailwind CSS, Recharts, and Lucide React, this initial
            release separates UI presentation, formatting utilities, static company metadata, price
            series, and financial statement datasets into distinct modules.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
              <span>
                <strong className="text-slate-200">Separated Data Models:</strong> Company profiles
                (<code className="font-mono text-xs text-blue-300">companies.js</code>), price series
                (<code className="font-mono text-xs text-blue-300">stockPrices.js</code>), and
                financials (<code className="font-mono text-xs text-blue-300">financialData.js</code>)
                mirror normalized relational database tables.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
              <span>
                <strong className="text-slate-200">Service Layer Abstraction:</strong> Pages query{' '}
                <code className="font-mono text-xs text-blue-300">marketService.js</code>, enabling a
                straightforward migration to REST APIs without rewriting UI components.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
              <span>
                <strong className="text-slate-200">Responsive Design:</strong> Optimized layout for
                desktop research monitors, tablets, and mobile devices.
              </span>
            </li>
          </ul>
        </div>

        <div className="surface-card rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-amber-400">
            <ShieldAlert className="h-5 w-5" />
            <h3 className="text-base font-semibold text-white">Data Transparency &amp; Disclaimer</h3>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            This version of AREAYMUOS uses <strong className="text-white">illustrative sample data</strong>{' '}
            strictly for software engineering demonstration, academic learning, and UI/UX
            exploration.
          </p>
          <div className="mt-4 space-y-2.5 rounded-xl border border-slate-800 bg-[#070c18] p-4 text-xs leading-relaxed text-slate-400">
            <p>• Displayed stock prices, volumes, and index values are NOT live NSE/BSE feeds.</p>
            <p>
              • Historical price charts are deterministically generated sample trajectories anchored
              to illustrative snapshot values.
            </p>
            <p>
              • Financial ratios and statements are simplified educational examples and do not
              constitute investment advice or buy/sell recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* Future roadmap */}
      <section>
        <div className="mb-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            Planned Scalability Roadmap
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ROADMAP_ITEMS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="surface-card surface-card-hover rounded-2xl p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <h4 className="mt-3.5 text-sm font-semibold text-white">{title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
