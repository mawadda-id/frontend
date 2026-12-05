import Image from "next/image";
import { impact } from "@/lib/content";

/** Dampak & Manfaat: seven rows beside Borobudur at sunrise. */
export function Impact() {
  return (
    <section className="section" id={impact.id} aria-labelledby="dampak-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="dampak-h">{impact.h2}</h2>
          <p>{impact.lead}</p>
        </div>
        <div className="grid">
          <ul className="impact-rows span-6">
            {impact.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
          <div className="frame frame--photo photo-tall span-6 start-7">
            <Image
              className="frame__img"
              src={impact.photo.src}
              alt={impact.photo.alt}
              fill
              sizes="(max-width: 639px) 640px, (max-width: 1023px) 100vw, 1100px"
              data-source="stand-in"
              data-subject="Candi Borobudur"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
