import { LogoMark } from "./Logo";

/** A phone frame drawn in HTML: the app's own screens live inside it as text. */
export function Phone({
  children,
  label,
  className = "",
}: {
  children: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`phone ${className}`}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <div className="phone__notch" />
      <div className="phone__screen">{children}</div>
    </div>
  );
}

/** The app's top bar: mark and name. */
export function AppBar({ title }: { title?: string }) {
  return (
    <div className="appbar">
      <LogoMark size={18} />
      <span>{title ?? "MAWADDA"}</span>
    </div>
  );
}

/** A neutral person silhouette for mock tiles (no faces). */
export function Silhouette({ kind }: { kind: string }) {
  const headwear =
    kind === "man" || kind === "elder-man" ? (
      <path d="M38 22h24v-5c0-2.5-5.4-4.5-12-4.5S38 14.5 38 17z" fill="var(--sil-cap)" />
    ) : kind === "woman" || kind === "elder-woman" || kind === "moderator" ? (
      <path d="M50 12c-11 0-18 9-18 20 0 7 2 12 5 16h26c3-4 5-9 5-16 0-11-7-20-18-20z" fill="var(--sil-scarf)" />
    ) : null;
  return (
    <svg viewBox="0 0 100 100" className="silhouette" aria-hidden="true">
      <circle cx="50" cy="34" r="13" fill="var(--sil-skin)" />
      {headwear}
      <path d="M20 100c0-20 13-34 30-34s30 14 30 34z" fill="var(--sil-body)" />
    </svg>
  );
}
