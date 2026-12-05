import { howItWorks } from "@/lib/content";
import { Icon } from "../Icon";

/** Cara Kerja: seven steps on one rail (vertical on a phone), then the feature chips. */
export function HowItWorks() {
  return (
    <section className="section" id={howItWorks.id} aria-labelledby="cara-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="cara-h">{howItWorks.h2}</h2>
          <p>{howItWorks.lead}</p>
        </div>
        <ol className="stepper">
          {howItWorks.steps.map((s, i) => (
            <li key={s.title}>
              <span className="stepper__icon">
                <Icon name={s.icon} size={26} />
                <span className="stepper__no">{i + 1}</span>
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="feature-chips">
          <p className="t-label">{howItWorks.featuresLabel}</p>
          <ul className="grid">
            {howItWorks.features.map((f) => (
              <li key={f.label} className="span-2">
                <Icon name={f.icon} size={28} />
                {f.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
