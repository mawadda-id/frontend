import Image from "next/image";
import { wedding } from "@/lib/content";
import { Icon } from "../Icon";
import { AppBar } from "../Mock";

function Visual({ kind }: { kind: string }) {
  if (kind === "wo-list") {
    return (
      <div className="wo-mock" role="img" aria-label={wedding.woList.label}>
        <AppBar title={wedding.woList.title} />
        <ul>
          {wedding.woList.items.map((w) => (
            <li key={w.name}>
              <span className="wo-mock__seal">
                <Icon name="shield" size={18} />
              </span>
              <span>
                <b>{w.name}</b>
                <small>{w.meta}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (kind === "plan") {
    return (
      <div className="wo-mock" role="img" aria-label={wedding.plan.label}>
        <AppBar title={wedding.plan.title} />
        <ul>
          {wedding.plan.items.map((p) => (
            <li key={p}>
              <span className="wo-mock__seal">
                <Icon name="check" size={18} />
              </span>
              <span>
                <b>{p}</b>
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    // TODO(client): replace with a licensed photograph from a partner wedding organizer
    <Image
      src={wedding.photo.src}
      alt={wedding.photo.alt}
      width={960}
      height={706}
      sizes="(max-width: 639px) 100vw, 628px"
      data-source="stand-in"
      data-subject="cincin kawin"
    />
  );
}

/** Dari Ta'aruf Menuju Pernikahan (dealt moment: pinned-chapters, two screens).
 *  Six timeline steps in three chapters; the frame on the right changes with each. */
export function WeddingReferral() {
  return (
    <section className="section" id={wedding.id} style={{ ["--h" as string]: 2 }} data-moment="pinned-chapters" aria-labelledby="nikah-h">
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <h2 id="nikah-h">{wedding.h2}</h2>
          <p className="wedding__lead">{wedding.lead}</p>
          <ol className="mo-pc__steps">
            {wedding.chapters.map((c) => (
              <li className="mo-pc__step" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <figure className="mo-pc__visual">
                  <Visual kind={c.visual} />
                </figure>
              </li>
            ))}
          </ol>
        </div>
        <div className="mo-pc__visuals frame" />
      </div>
    </section>
  );
}
