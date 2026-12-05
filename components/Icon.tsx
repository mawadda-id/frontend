/** Line icons drawn for MAWADDA's own UI (no third-party marks here). */
const paths: Record<string, React.ReactNode> = {
  signpost: (
    <>
      <path d="M12 3v18M12 6h6l2 2-2 2h-6M12 12H6l-2 2 2 2h6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  id: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="8.5" cy="11" r="2" />
      <path d="M5.5 16c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M14 10h4M14 13.5h3" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4 2.8 19.5h18.4z" />
      <path d="M12 10v4.5M12 17.2v.3" />
    </>
  ),
  family: (
    <>
      <circle cx="8" cy="7" r="2.3" />
      <circle cx="16" cy="7" r="2.3" />
      <circle cx="12" cy="13.2" r="1.7" />
      <path d="M4 20v-4.5C4 12.8 5.8 11 8 11s3 1 3.4 2M20 20v-4.5c0-2.7-1.8-4.5-4-4.5s-3 1-3.4 2M9.5 20v-1.5c0-1.6 1.1-2.7 2.5-2.7s2.5 1.1 2.5 2.7V20" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.5C10 5 7.5 4.5 4 4.8v13.5c3.5-.3 6 .2 8 1.7 2-1.5 4.5-2 8-1.7V4.8c-3.5-.3-6 .2-8 1.7zM12 6.5V20" />
    </>
  ),
  ban: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M6 6l12 12" />
    </>
  ),
  faith: (
    <>
      <path d="M9.5 4.5a5.5 5.5 0 1 0 4 9.8 4.4 4.4 0 1 1-4-9.8z" />
      <path d="M18 3.5v8M15.5 6h5" />
      <path d="M3 20.5h18" />
    </>
  ),
  scale: (
    <>
      <path d="M12 4v16M7 20h10M5 7h14M5 7l-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z" />
    </>
  ),
  rings: (
    <>
      <circle cx="9" cy="14" r="5.5" />
      <circle cx="15" cy="14" r="5.5" />
      <path d="M10 5.5 12 3l2 2.5-2 2z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  phone: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  form: (
    <>
      <rect x="4.5" y="3" width="15" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  match: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5.5 5.5M8 10.5l2 2 3-3.5" />
    </>
  ),
  consent: (
    <>
      <path d="M3 12.5 7 9l3 1.5 3.5-3 2.5 1 5 4" />
      <path d="M7 9v6l4 3.5 2-1.5 2 1 3.5-3.5" />
    </>
  ),
  mediator: (
    <>
      <circle cx="12" cy="6.5" r="2.5" />
      <circle cx="5" cy="13" r="2" />
      <circle cx="19" cy="13" r="2" />
      <path d="M8 21v-2.5a4 4 0 0 1 8 0V21M2 21v-1.5A3 3 0 0 1 5 16.5M22 21v-1.5a3 3 0 0 0-3-3" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.3" />
      <path d="M3.5 20v-1.5C3.5 15.5 6 13.5 9 13.5s5.5 2 5.5 5V20M15.5 13.6c3 0 5 1.8 5 4.6V20" />
    </>
  ),
  lotus: (
    <>
      <path d="M12 19c-3-2-4.5-5-4.5-8.5C9.5 11.5 11 13 12 15c1-2 2.5-3.5 4.5-4.5 0 3.5-1.5 6.5-4.5 8.5zM12 15c-.8-3.5-.3-7 0-10 .3 3 .8 6.5 0 10zM7.5 10.5C5.5 10 4 10.2 2.5 11c1 4 4.5 7 9.5 8M16.5 10.5c2-.5 3.5-.3 5 .5-1 4-4.5 7-9.5 8" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.5" />
    </>
  ),
  crown: <path d="M4 18h16M4.5 15.5 3 7l5 4 4-6 4 6 5-4-1.5 8.5z" />,
  crescent: <path d="M14.5 3.6a8.6 8.6 0 1 0 6 13.4A7 7 0 1 1 14.5 3.6z" />,
  cross: <path d="M12 3v18M6.5 8.5h11" />,
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" />,
};

export function Icon({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name] ?? null}
    </svg>
  );
}
