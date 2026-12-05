export function WebAppGuyLogo({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="wagGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="55%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#wagGrad)" />
      {/* Stylized friendly Web App Guy head + visor glasses */}
      <circle cx="32" cy="33" r="16" fill="#0F172A" fillOpacity="0.22" />
      <path
        d="M19 29C19 21.82 24.82 16 32 16C39.18 16 45 21.82 45 29V35C45 42.18 39.18 48 32 48C24.82 48 19 42.18 19 35V29Z"
        fill="#FFFFFF"
      />
      {/* Cool tech visor */}
      <rect x="21" y="25" width="22" height="9" rx="4.5" fill="#1E1B4B" />
      <circle cx="27.5" cy="29.5" r="2" fill="#38BDF8" />
      <circle cx="36.5" cy="29.5" r="2" fill="#34D399" />
      {/* Smile */}
      <path
        d="M27.5 39C29 41 35 41 36.5 39"
        stroke="#4F46E5"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Antenna / spark */}
      <circle cx="48" cy="14" r="3" fill="#34D399" />
    </svg>
  );
}
