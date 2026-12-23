import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import StockExplorer from './pages/StockExplorer';
import CompanyProfile from './pages/CompanyProfile';
import FinancialAnalysis from './pages/FinancialAnalysis';
import StockComparison from './pages/StockComparison';
import About from './pages/About';

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-[#050811] text-slate-100">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/explorer" element={<StockExplorer />} />
            <Route path="/company/:symbol" element={<CompanyProfile />} />
            <Route path="/analysis" element={<FinancialAnalysis />} />
            <Route path="/compare" element={<StockComparison />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="border-t border-slate-800/70 bg-[#070c18]/70 px-4 py-4 text-xs text-slate-500 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <span>
              <strong className="font-semibold text-slate-300">AREAYMUOS</strong> — Stock Market
              Intelligence Platform (Initial Prototype)
            </span>
            <span>Illustrative sample data only · Not live NSE/BSE prices or financial advice</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
