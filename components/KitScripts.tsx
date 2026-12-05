"use client";

import { useEffect } from "react";

const SCRIPTS = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"];

/**
 * Loads the skill's kit scripts (nav sheet, hover layer, hero entrance, moments) only after React
 * has hydrated: they rewrite parts of the DOM (the hero's word masks, the moments' frames), and
 * doing that before hydration ends makes React throw away and re-render the page.
 */
export function KitScripts() {
  useEffect(() => {
    const stopSpy = spyOnSections();
    for (const src of SCRIPTS) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
    return stopSpy;
  }, []);
  return null;
}

/** Marks the nav link of the section on screen (aria-current="location") as the visitor scrolls. */
function spyOnSections() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav__links a.nav__link[href^="#"]')];
  const byId = new Map(links.map((a) => [a.hash.slice(1), a]));
  const sections = [...byId.keys()].map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        for (const a of links) a.removeAttribute("aria-current");
        byId.get(e.target.id)?.setAttribute("aria-current", "location");
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((s) => io.observe(s));
  return () => io.disconnect();
}
