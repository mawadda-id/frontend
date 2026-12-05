import { brand, closing, footer } from "@/lib/content";
import { Logo } from "../Logo";
import { StoreButtons } from "../StoreButtons";

/** CTA + footer as one last screen (footer.closing): row 1 the dealt close-word with the store
 *  buttons, row 2 the dealt footer-dark directory and the legal row. */
export function Footer() {
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--word" id={closing.id}>
          <div className="section-head--split">
            <div>
              <h2 id="close-h" className="close__tagline">
                {closing.h2}
              </h2>
              <p className="t-lead">{closing.line}</p>
            </div>
            <StoreButtons className="store-row--close" lazy />
          </div>
          <p className="close__word" aria-hidden="true">
            MAWADDA
          </p>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Logo href="#top" />
              <p className="footer__lede">
                {brand.footerLine} <span lang="ar">{brand.arabic}</span>
              </p>
            </div>
            {footer.columns.map((col) => (
              <div className="span-2 footer__col" key={col.heading}>
                <h3>{col.heading}</h3>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="footer__legal">
            <span>
              &copy; {footer.year} {footer.rights}
            </span>
            <div className="socials" />
            <p className="credits">
              <a href="/kredit">Foto via Wikimedia Commons: kredit dan lisensi</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
