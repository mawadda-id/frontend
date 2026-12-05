import { challenges } from "@/lib/content";
import { Icon } from "../Icon";

/** Tantangan (two screens, .g2): the h2 and challenges 1–4, then 5–7 and the summary line.
 *  Each card opens on a small sunrise panel with its icon. */
export function Challenges() {
  const first = challenges.items.slice(0, 4);
  const rest = challenges.items.slice(4);
  return (
    <section className="section g2" id={challenges.id} aria-labelledby="tantangan-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="tantangan-h">{challenges.h2}</h2>
            <p>{challenges.intro}</p>
          </div>
          <ol className="grid challenge-grid">
            {first.map((item, i) => (
              <Card key={item.title} item={item} n={i + 1} span="span-3" />
            ))}
          </ol>
        </div>
        <div className="challenge-rest">
          <ol className="grid challenge-grid" start={5}>
            {rest.map((item, i) => (
              <Card key={item.title} item={item} n={i + 5} span="span-4" />
            ))}
          </ol>
          <p className="challenge-sum">
            <span>
              <span className="challenge-sum__label">{challenges.sumLabel}</span> {challenges.lead}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

function Card({ item, n, span }: { item: (typeof challenges.items)[number]; n: number; span: string }) {
  return (
    <li className={`card m-nolift challenge ${span}`}>
      <div className="challenge__panel" aria-hidden="true">
        <Icon name={item.icon} size={40} />
        <span className="challenge__no">{n}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.body}</p>
    </li>
  );
}
