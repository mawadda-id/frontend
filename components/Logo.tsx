/**
 * Placeholder MAWADDA mark: a heart of two interlocking arcs (maroon and gold) holding a
 * male and a female silhouette. TODO(client): swap this file for the final logo SVG;
 * every use goes through <LogoMark /> and <Logo />.
 */
export function LogoMark({ size = 32, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className="logo-mark"
    >
      {/* left arc, maroon */}
      <path
        d="M24 42C14 34.5 5 27 5 17.5 5 11.2 9.9 6.5 15.7 6.5c3.6 0 6.4 1.7 8.3 4.6"
        fill="none"
        stroke="var(--c-maroon)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* right arc, gold */}
      <path
        d="M24 42c10-7.5 19-15 19-24.5 0-6.3-4.9-11-10.7-11-3.6 0-6.4 1.7-8.3 4.6"
        fill="none"
        stroke="var(--c-gold)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* him: head and shoulders, peci shape */}
      <path d="M14.4 17.3h5.8v-1.2c0-.8-1.3-1.5-2.9-1.5s-2.9.7-2.9 1.5z" fill="var(--c-maroon)" />
      <circle cx="17.3" cy="20" r="2.6" fill="var(--c-maroon)" />
      <path d="M12.2 30c0-3.4 2.3-5.8 5.1-5.8s5.1 2.4 5.1 5.8z" fill="var(--c-maroon)" />
      {/* her: head covered, shoulders */}
      <path
        d="M30.7 15.6c-1.9 0-3.4 1.6-3.4 3.6 0 1.5.6 2.6 1.4 3.2-1.8.8-3.1 2.4-3.4 4.6l-.4 3h11.6l-.4-3c-.3-2.2-1.6-3.8-3.4-4.6.8-.6 1.4-1.7 1.4-3.2 0-2-1.5-3.6-3.4-3.6z"
        fill="var(--c-gold-deep)"
      />
    </svg>
  );
}

export function Logo({ className = "nav__logo", href = "/#top" }: { className?: string; href?: string }) {
  return (
    <a className={className} href={href} aria-label="MAWADDA, ke awal halaman">
      <LogoMark size={30} />
      <span className="logo-word">MAWADDA</span>
    </a>
  );
}
