import { pricing } from "@/lib/content";
import { Icon } from "../Icon";
import { AppBar, Phone } from "../Mock";

/** Harga, two sections of one screen each (two on a phone, .g2m): the four plans for men, then the
 *  women's plan with the three promises, the note and the app's subscribe screen. */
export function Pricing() {
  const w = pricing.women;
  return (
    <>
      <section
        className="section pricing"
        id={pricing.id}
        aria-labelledby="harga-h"
      >
        <div className="wrap">
          <div className="section-head">
            <h2 id="harga-h">
              {pricing.h2} <span className="muted">{pricing.h2Muted}</span>
            </h2>
            <p>{pricing.lead}</p>
          </div>
          <p className="t-label plan-label">{pricing.menLabel}</p>
          <ul className="grid plans">
            {pricing.men.map((plan) => {
              const featured = "featured" in plan && plan.featured;
              return (
                <li
                  key={plan.name}
                  className={`card card--plan m-nolift span-3 ${featured ? "is-featured" : ""}`}
                >
                  {"badge" in plan && plan.badge ? (
                    <p className="badge plan__badge">{plan.badge}</p>
                  ) : null}
                  <h3>
                    {featured && (
                      <Icon name="crown" size={18} className="crown" />
                    )}
                    {plan.name}
                  </h3>
                  <p className="plan__period">{plan.period}</p>
                  <p className="price">
                    <span className="t-stat">{plan.price}</span>
                  </p>
                  <ul className="checks">
                    {plan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section
        className="section pricing"
        id={pricing.womenId}
        aria-labelledby="wanita-h"
      >
        <div className="wrap">
          <h2 id="wanita-h" className="women__h2">
            {pricing.womenH2}
          </h2>
          <div className="grid women">
            <div className="span-6">
              <div className="card card--plan m-nolift plan--women">
                <h3>{w.name}</h3>
                <p className="price">
                  <span className="t-stat">{w.price}</span>
                  <span className="muted">{w.period}</span>
                </p>
                <ul className="checks">
                  {w.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <ul className="promises">
                {pricing.promises.map((p) => (
                  <li key={p.text}>
                    <Icon name={p.icon} size={28} />
                    {p.text}
                  </li>
                ))}
              </ul>
              <p className="pricing-note">{pricing.note}</p>
            </div>
            <div className="span-6 start-7 plan-phone">
              <Phone label={w.screen.label} className="phone--plan">
                <AppBar title={w.screen.title} />
                <p className="plan-phone__price">
                  <b>{w.price}</b> {w.period}
                </p>
                <ul className="scr-checks">
                  {w.features.map((f) => (
                    <li key={f}>
                      {f}
                      <Icon name="check" size={14} />
                    </li>
                  ))}
                </ul>
                <p className="scr-title">{w.screen.inbox}</p>
                <ul className="scr-list">
                  {w.screen.messages.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
                <span className="mock-btn mock-btn--fill">{w.screen.cta}</span>
                <small className="plan-phone__note">{w.screen.note}</small>
              </Phone>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
