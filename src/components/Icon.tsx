/** Small line icons, one 1.7px stroke weight on a 24px grid. Decorative: the heading beside each one names it. */
const paths = {
  user: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.5 20c.9-3.8 3.9-6 7.5-6s6.6 2.2 7.5 6" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
      <path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.5 13h17" />
    </>
  ),
  layers: (
    <>
      <path d="m12 4 8.5 4.5L12 13 3.5 8.5 12 4Z" />
      <path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5" />
    </>
  ),
  feed: (
    <>
      <rect x="4" y="4" width="16" height="7" rx="1.8" />
      <rect x="4" y="14" width="16" height="6" rx="1.8" />
    </>
  ),
  cap: (
    <>
      <path d="m12 5-9 4.5 9 4.5 9-4.5L12 5Z" />
      <path d="M7 12v4.2c0 1 2.2 2.3 5 2.3s5-1.3 5-2.3V12M21 9.5V15" />
    </>
  ),
  terminal: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2" />
      <path d="m7.5 10 3 2.5-3 2.5M13 15h3.5" />
    </>
  ),
  up: <path d="M12 19V6M6.5 11.5 12 6l5.5 5.5" />,
  arrow: <path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" />,
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "icon" }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
