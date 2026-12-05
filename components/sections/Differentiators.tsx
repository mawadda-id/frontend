import Image from "next/image";
import { differentiators } from "@/lib/content";

/** Mengapa MAWADDA: five numbered rows beside a mosque and a church, side by side. */
export function Differentiators() {
  const { mosque, church } = differentiators.photos;
  return (
    <section className="section" id={differentiators.id} aria-labelledby="keunggulan-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="keunggulan-h">{differentiators.h2}</h2>
          <p>{differentiators.lead}</p>
        </div>
        <div className="grid">
          <ol className="num-rows span-6">
            {differentiators.items.map((d, i) => (
              <li key={d.title}>
                <h3>
                  <span className="num-rows__no">{i + 1}</span>
                  {d.title}
                </h3>
                <p>{d.body}</p>
              </li>
            ))}
          </ol>
          <div className="span-6 start-7 photo-pair">
            {/* TODO(client): licensed photography of an Indonesian Muslim couple (peci, hijab) before a mosque */}
            <div className="frame frame--photo frame--portrait photo-pair__item">
              <Image
                className="frame__img"
                src={mosque.src}
                alt={mosque.alt}
                fill
                sizes="(max-width: 639px) 400px, 900px"
                data-source="stand-in"
                data-subject="Masjid Istiqlal, Jakarta"
              />
            </div>
            {/* TODO(client): licensed photography of an Indonesian Christian couple before a church */}
            <div className="frame frame--photo frame--portrait photo-pair__item">
              <Image
                className="frame__img"
                src={church.src}
                alt={church.alt}
                fill
                sizes="(max-width: 639px) 50vw, 320px"
                data-source="stand-in"
                data-subject="Gereja Katedral Jakarta"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
