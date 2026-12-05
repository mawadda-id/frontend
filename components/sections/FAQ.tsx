import { CONTACT_EMAIL, faq } from "@/lib/content";

/** FAQ: the split, the questions as a native <details> accordion (no script needed). */
export function FAQ() {
  return (
    <section className="section" id={faq.id} aria-labelledby="faq-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 faq-head">
            <h2 id="faq-h">{faq.h2}</h2>
            <p>{faq.lead}</p>
            <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
              {faq.contact}
            </a>
            <svg className="faq-art" viewBox="0 0 240 96" aria-hidden="true">
              <path d="M0 96V84l40-18 30 10 46-26 44 24 38-14 42 20v16z" fill="var(--c-hill-far)" />
              <g fill="var(--c-silhouette)">
                <path d="M36 96V72h46v24zM41 72c0-12 8-20 18-20s18 8 18 20zM57.5 44h3v8h-3zM28 96V56h6v40zM84 96V56h6v40z" />
                <path d="M150 96V70l20-16 20 16v26zM196 96V50l8-10 8 10v46zM202.6 26h2.8v14h-2.8zM198 31h11v2.8h-11z" />
              </g>
            </svg>
          </div>
          <div className="span-6 start-7 accordion">
            {faq.items.map((item, i) => (
              <details key={item.q} name="faq" open={i === 0}>
                <summary>
                  <h3>{item.q}</h3>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
