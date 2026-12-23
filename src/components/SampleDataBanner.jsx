import { Info } from 'lucide-react';
import { SAMPLE_AS_OF } from '../data/marketData';

export default function SampleDataBanner({ compact = false }) {
  if (compact) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 text-[11px] font-medium text-blue-300">
        <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
        Sample Data
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-500/20 bg-blue-950/25 px-3.5 py-2.5 text-xs text-blue-200/90">
      <div className="flex items-center gap-2">
        <Info className="h-3.5 w-3.5 shrink-0 text-blue-400" />
        <span>
          <strong className="font-semibold text-blue-100">Sample Data Notice:</strong>{' '}
          All NSE/BSE stock prices, index levels, and financial metrics shown are illustrative
          sample figures for research simulation — not live market feeds.
        </span>
      </div>
      <span className="shrink-0 rounded-md border border-blue-400/20 bg-blue-500/10 px-2 py-0.5 font-mono text-[11px] text-blue-300">
        {SAMPLE_AS_OF}
      </span>
    </div>
  );
}
