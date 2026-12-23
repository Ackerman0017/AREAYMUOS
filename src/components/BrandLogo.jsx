export default function BrandLogo({ compact = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/25 via-blue-600/20 to-cyan-500/15 border border-blue-400/30 shadow-sm shadow-blue-950/50">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-blue-400"
        >
          <path
            d="M4 17.5L9.5 11.5L13 14.5L20 6.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 6.5H20V11"
            stroke="#34d399"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="11.5" r="1.5" fill="#60a5fa" />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-[15px] font-bold tracking-[0.12em] text-white">
            AREAYMUOS
          </span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">
            Market Intelligence
          </span>
        </div>
      )}
    </div>
  );
}
