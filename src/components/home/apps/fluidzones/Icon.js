/** The app's icon: three zones. `plain` leaves only the zones, as in the menu bar. */
export function FluidZonesIcon({ className, plain = false }) {
  if (plain)
    return (
      <svg viewBox="90 100 332 312" aria-hidden className={className} fill="currentColor">
        <rect x="90" y="100" width="180" height="312" rx="28" />
        <rect x="294" y="100" width="128" height="142" rx="22" />
        <rect x="294" y="270" width="128" height="142" rx="22" />
      </svg>
    )
  return (
    <svg viewBox="16 16 480 480" aria-hidden className={className}>
      <defs>
        <linearGradient id="fluidzones-amber" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FF9A4D" />
          <stop offset="1" stopColor="#C73700" />
        </linearGradient>
      </defs>
      <rect x="16" y="16" width="480" height="480" rx="110" fill="#2b221c" />
      <rect x="90" y="100" width="180" height="312" rx="28" fill="url(#fluidzones-amber)" />
      <rect x="294" y="100" width="128" height="142" rx="22" fill="#cba6f7" />
      <rect x="294" y="270" width="128" height="142" rx="22" fill="#F3F1EF" />
    </svg>
  )
}
