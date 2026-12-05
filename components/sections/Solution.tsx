import { solution } from "@/lib/content";
import { Icon } from "../Icon";
import { AppBar, Phone } from "../Mock";
import { LogoMark } from "../Logo";

/** Solusi: the four pillars as rows on the left, the website and the app on the right. */
export function Solution() {
  return (
    <section className="section" id={solution.id} aria-labelledby="solusi-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="solusi-h">{solution.h2}</h2>
          <p>{solution.lead}</p>
        </div>
        <div className="grid">
          <ul className="pillars span-6">
            {solution.pillars.map((p) => (
              <li key={p.title}>
                <h3>
                  <Icon name={p.icon} size={22} className="h3-icon" />
                  {p.title}
                </h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
          <div className="span-6 start-7 devices" role="img" aria-label={solution.laptopLabel}>
            <div className="laptop">
              <div className="laptop__screen">
                <div className="site-mock">
                  <div className="site-mock__bar">
                    <LogoMark size={14} />
                    <span>MAWADDA</span>
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="site-mock__hero">
                    <LogoMark size={34} />
                    <p className="site-mock__title">{solution.web.title}</p>
                    <div className="site-mock__btns">
                      <span className="mock-btn mock-btn--fill">{solution.web.a}</span>
                      <span className="mock-btn">{solution.web.b}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="laptop__base" />
            </div>
            <Phone label="" className="phone--small">
              <AppBar title={solution.app.title} />
              <ul className="match-list">
                {solution.app.people.map((p) => (
                  <li key={p.name}>
                    <span className="avatar">{p.initial}</span>
                    <span>
                      <b>{p.name}</b>
                      <small>{p.meta}</small>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="match-note">{solution.app.note}</p>
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}
