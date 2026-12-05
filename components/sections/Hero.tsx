import { actions, brand, hero } from "@/lib/content";
import { Backdrop } from "../Backdrop";
import { Icon } from "../Icon";
import { LogoMark } from "../Logo";
import { Phone } from "../Mock";
import { StoreButtons } from "../StoreButtons";

/** Hero (split): words on span-6, the app's welcome screen on a sunrise panel on span-6 start-7. */
export function Hero() {
  return (
    <section className="hero hero--split hero--mawadda" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero-split">
          <div className="hero-copy span-6">
            <ul className="faith-badges" aria-label="Untuk pengguna">
              {hero.faiths.map((f) => (
                <li key={f.id} className={`faith faith--${f.id}`}>
                  <Icon name={f.id === "muslim" ? "crescent" : "cross"} size={16} />
                  {f.label}
                </li>
              ))}
            </ul>
            <h1 id="hero-h">{hero.h1}</h1>
            <p className="tagline">{brand.tagline}</p>
            <p className="t-lead hero__lead">{hero.lead}</p>
            <div className="btn-row">
              <a className="btn btn--primary" href={actions.primary.href}>
                {actions.primary.label}
                <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </a>
              <a className="btn btn--secondary" href={actions.secondary.href}>
                {actions.secondary.label}
              </a>
            </div>
            <StoreButtons className="hero__stores" />
            <ul className="trust-chips" aria-label="Jaminan MAWADDA">
              {hero.trust.map((t) => (
                <li key={t}>
                  <Icon name="check" size={14} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-visual span-6 start-7 hero-scene">
            <Backdrop />
            <Phone label={hero.phone.label} className="phone--hero">
              <div className="welcome">
                <LogoMark size={56} />
                <p className="welcome__name">MAWADDA</p>
                <p className="welcome__arabic" lang="ar">
                  {brand.arabic}
                </p>
                <p className="welcome__line">{brand.category}</p>
                <div className="welcome__faiths">
                  <span className="faith faith--muslim">
                    <Icon name="crescent" size={12} />
                    Muslim
                  </span>
                  <span className="faith faith--kristen">
                    <Icon name="cross" size={12} />
                    Kristen
                  </span>
                </div>
                <svg className="welcome__scene" viewBox="0 0 200 70" aria-hidden="true">
                  <path d="M0 58 40 40l26 10 34-22 38 24 28-12 34 18v12H0z" fill="#ead6cf" />
                  <g fill="#c9aaa2">
                    <path d="M30 70V52h34v18zM34 52c0-9 6-15 13-15s13 6 13 15zM45.8 31h2.4v6h-2.4zM24 70V40h4v30zM66 70V40h4v30z" />
                    <path d="M132 70V50l15-12 15 12v20zM166 70V36l6-7 6 7v34zM171 18h2v11h-2zM168 22h8v2h-8z" />
                  </g>
                </svg>
                <p className="welcome__title">{hero.phone.title}</p>
                <span className="mock-btn mock-btn--fill">{hero.phone.register}</span>
                <span className="mock-btn">{hero.phone.login}</span>
              </div>
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}
