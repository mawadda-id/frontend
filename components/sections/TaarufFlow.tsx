import { taaruf } from "@/lib/content";
import { Icon } from "../Icon";
import { AppBar, Phone, Silhouette } from "../Mock";

function Screen({ index }: { index: number }) {
  const s = taaruf.screens;
  switch (index) {
    case 0:
      return (
        <>
          <AppBar />
          <p className="scr-title">{s.register.brand}</p>
          <span className="scr-field">{s.register.a}</span>
          <span className="scr-field">{s.register.b}</span>
          <span className="mock-btn mock-btn--fill">{s.register.cta}</span>
        </>
      );
    case 1:
      return (
        <>
          <AppBar title={s.profile.title} />
          <ul className="scr-checks">
            {s.profile.rows.map((r) => (
              <li key={r}>
                {r}
                <Icon name="check" size={12} />
              </li>
            ))}
          </ul>
        </>
      );
    case 2:
      return (
        <>
          <AppBar title={s.match.title} />
          <span className="scr-avatar" />
          <p className="scr-title">{s.match.name}</p>
          <ul className="scr-checks">
            {s.match.rows.map((r) => (
              <li key={r}>
                {r}
                <Icon name="check" size={12} />
              </li>
            ))}
          </ul>
          <span className="mock-btn mock-btn--fill">{s.match.cta}</span>
        </>
      );
    case 3:
      return (
        <>
          <AppBar />
          <span className="scr-seal">
            <Icon name="consent" size={26} />
          </span>
          <p className="scr-title">{s.consent.title}</p>
          <ul className="scr-checks">
            {s.consent.rows.map((r) => (
              <li key={r}>
                {r}
                <Icon name="check" size={12} />
              </li>
            ))}
          </ul>
        </>
      );
    case 4:
      return (
        <>
          <AppBar title={s.payment.title} />
          <span className="scr-option scr-option--on">
            <b>{s.payment.free}</b>
            <small>{s.payment.freeNote}</small>
          </span>
          <span className="scr-option">
            <b>{s.payment.paid}</b>
            <small>{s.payment.paidNote}</small>
          </span>
          <span className="mock-btn mock-btn--fill">{s.payment.cta}</span>
        </>
      );
    default:
      return (
        <>
          <AppBar />
          <span className="scr-seal">
            <Icon name="clock" size={26} />
          </span>
          <p className="scr-title">{s.schedule.title}</p>
          <ul className="scr-list">
            {s.schedule.rows.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </>
      );
  }
}

/** Perjalanan Ta'aruf Online (two screens, .g2): six app screens, then the ±60 minute session. */
export function TaarufFlow() {
  const { session } = taaruf;
  return (
    <section className="section g2" id={taaruf.id} aria-labelledby="taaruf-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="taaruf-h">{taaruf.h2}</h2>
            <p>{taaruf.lead}</p>
          </div>
          <ol className="grid flow">
            {taaruf.steps.map((step, i) => (
              <li key={step.title} className="span-2 flow__step">
                <h3>
                  <span className="step-no">{i + 1}</span> {step.title}
                </h3>
                <p>{step.body}</p>
                <Phone label={`Layar aplikasi: ${step.title}`} className="phone--mini">
                  <Screen index={i} />
                </Phone>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid session">
          <div className="span-6 session__text">
            <h3>{session.h3}</h3>
            <p>{session.body}</p>
            <ul className="values">
              {session.values.map((v) => (
                <li key={v.title}>
                  <Icon name="check" size={16} />
                  <b>{v.title}.</b> {v.body}
                </li>
              ))}
            </ul>
          </div>
          <div className="span-6 start-7 call" role="img" aria-label={session.callLabel}>
            <div className="call__bar">
              <span>MAWADDA · Sesi Ta&apos;aruf Online</span>
              <span className="call__timer">{session.timer}</span>
            </div>
            <div className="call__grid">
              {session.attendees.map((a) => (
                <div key={a.role} className={`call__tile ${a.kind === "moderator" ? "call__tile--host" : ""}`}>
                  <Silhouette kind={a.kind} />
                  <span className="call__name">{a.role}</span>
                </div>
              ))}
            </div>
            <div className="call__controls" aria-hidden="true">
              <i />
              <i />
              <i />
              <i className="call__end" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
