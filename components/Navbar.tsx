import { actions, nav } from "@/lib/content";
import { Logo } from "./Logo";

/** nav-mega (dealt): one fixed opaque bar; "Tentang" opens a flat panel of link columns.
 *  The phone sheet, Esc and aria-expanded come from the kit's system.js. */
export function Navbar() {
  return (
    <header className="nav">
      <a className="skip-link" href="#top">
        {nav.skip}
      </a>
      <div className="wrap nav__bar">
        <Logo />
        <nav className="nav__links" aria-label="Navigasi utama">
          {nav.links.map((link) =>
            link.label === nav.panel.under ? (
              <div className="nav__item" key={link.href}>
                <a className="nav__link" href={link.href}>
                  {link.label}
                  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <div className="nav__menu">
                  <div className="wrap grid">
                    {nav.panel.columns.map((col) => (
                      <div className="menu-col span-3" key={col.heading}>
                        <p className="t-label">{col.heading}</p>
                        {col.links.map((l) => (
                          <a href={l.href} key={l.href}>
                            {l.label}
                            <span>{l.note}</span>
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="nav__item" key={link.href}>
                <a className="nav__link" href={link.href}>
                  {link.label}
                </a>
              </div>
            ),
          )}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={actions.primary.href}>
            {actions.primary.label}
            <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
              <path className="m-arrow__stem" d="M1 6h8" />
              <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
            </svg>
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label={nav.menuLabel}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
