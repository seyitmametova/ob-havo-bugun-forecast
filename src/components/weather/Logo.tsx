export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--sun)" />
          <stop offset="1" stopColor="oklch(0.62 0.17 250)" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#logo-bg)" />
      <circle cx="40" cy="24" r="10" fill="var(--sun)" />
      <path
        d="M20 46h24a9 9 0 0 0 0-18 12 12 0 0 0-22.6 3.6A7.2 7.2 0 0 0 20 46Z"
        fill="var(--cloud)"
      />
    </svg>
  );
}
