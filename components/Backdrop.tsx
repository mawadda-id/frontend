/** Faint silhouettes for the hero: mountains, Borobudur, and a mosque beside a church. Decorative only. */
export function Backdrop() {
  return (
    <svg className="hero-backdrop" viewBox="0 0 640 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {/* mountains */}
      <path d="M0 300 90 230l60 40 80-90 90 85 60-45 110 95 80-55 70 50v110H0z" fill="var(--c-hill-far)" />
      <path d="M0 340 120 290l90 30 70-35 100 45 80-25 100 40 80-20v95H0z" fill="var(--c-hill-near)" />
      {/* Borobudur, centred on the far ridge */}
      <g fill="var(--c-hill-far)" transform="translate(260 255)">
        <path d="M0 50h120v-8H0zM8 42h104v-9H8zM16 33h88v-9H16zM26 24h68v-8H26zM36 16h48v-7H36z" />
        <path d="M52 9c0-6 3.5-10 8-10s8 4 8 10zM58.8-9h2.4V-1h-2.4z" />
      </g>
      {/* mosque and church side by side */}
      <g fill="var(--c-silhouette)">
        <path d="M150 380v-40h70v40z" />
        <path d="M160 340c0-18 11-30 25-30s25 12 25 30z" />
        <path d="M183.5 300h3v10h-3z" />
        <path d="M138 380v-70h8v70zM137 310l5-14 5 14z" />
        <path d="M232 380v-70h8v70zM231 310l5-14 5 14z" />
        <path d="M430 380v-46l30-24 30 24v46z" />
        <path d="M494 380v-78l12-14 12 14v78z" />
        <path d="M504.5 270h3v18h-3zM500 276h12v3h-12z" />
      </g>
    </svg>
  );
}
