export function FloatingBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Subtle Grid */}
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #6366f1 1px, transparent 1px), linear-gradient(to bottom, #6366f1 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      {/* Ambient radial glows */}
      <div className="absolute -top-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20" />
      <div className="absolute top-1/3 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/15" />
      <div className="absolute top-1/4 -right-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/15" />

      {/* Floating Browser Window SVG (Top Left) */}
      <svg
        viewBox="0 0 140 100"
        className="animate-float-slow absolute top-24 left-[4%] hidden w-32 text-indigo-500/25 lg:block dark:text-indigo-400/20"
        fill="none"
      >
        <rect x="4" y="4" width="132" height="92" rx="12" stroke="currentColor" strokeWidth="2.5" />
        <line x1="4" y1="26" x2="136" y2="26" stroke="currentColor" strokeWidth="2" />
        <circle cx="18" cy="15" r="3" fill="currentColor" />
        <circle cx="29" cy="15" r="3" fill="currentColor" />
        <circle cx="40" cy="15" r="3" fill="currentColor" />
        <rect x="18" y="40" width="48" height="12" rx="4" fill="currentColor" fillOpacity="0.4" />
        <rect x="18" y="60" width="104" height="8" rx="4" fill="currentColor" fillOpacity="0.25" />
        <rect x="18" y="74" width="76" height="8" rx="4" fill="currentColor" fillOpacity="0.25" />
      </svg>

      {/* Floating Code Brackets </> SVG (Top Right) */}
      <svg
        viewBox="0 0 120 120"
        className="animate-float-reverse absolute top-28 right-[5%] hidden w-28 text-cyan-500/25 lg:block dark:text-cyan-400/20"
        fill="none"
      >
        <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
        <path d="M44 44L26 60L44 76" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M76 44L94 60L76 76" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M66 38L54 82" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </svg>

      {/* Floating Spark / AI Magic SVG (Mid Left) */}
      <svg
        viewBox="0 0 80 80"
        className="animate-pulse-soft absolute top-[46%] left-[7%] hidden w-16 text-emerald-500/30 xl:block dark:text-emerald-400/25"
        fill="none"
      >
        <path
          d="M40 8L46.5 33.5L72 40L46.5 46.5L40 72L33.5 46.5L8 40L33.5 33.5L40 8Z"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="currentColor"
          fillOpacity="0.15"
        />
      </svg>

      {/* Floating Terminal / App Card SVG (Mid Right) */}
      <svg
        viewBox="0 0 120 90"
        className="animate-float-slow absolute top-[52%] right-[6%] hidden w-28 text-violet-500/25 xl:block dark:text-violet-400/20"
        style={{ animationDelay: '1.5s' }}
        fill="none"
      >
        <rect x="4" y="4" width="112" height="82" rx="12" stroke="currentColor" strokeWidth="2.5" />
        <path d="M22 30L36 42L22 54" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="44" y1="54" x2="72" y2="54" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
