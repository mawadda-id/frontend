import type { Metadata, Viewport } from "next";
import { Amiri, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL, brand } from "@/lib/content";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const text = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  // no synthetic "Fallback" face: it counts as a fourth font family in the perf budget, and the
  // measured layout shift stays 0 without it (the text face is preloaded)
  adjustFontFallback: false,
});

const arabic = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const title = "MAWADDA: platform pencarian pasangan serius untuk Muslim dan Kristen di Indonesia";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description:
    "Aplikasi dan website ta'aruf dengan profil terverifikasi, pencocokan sesama keyakinan dan perantara yang mendampingi sampai menikah. Daftar gratis.",
  applicationName: brand.name,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: brand.name,
    title,
    description: `${brand.tagline} Daftar dan matching gratis untuk Muslim dan Kristen di seluruh Indonesia.`,
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "MAWADDA, platform pencarian pasangan serius menuju pernikahan" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: `${brand.tagline} Daftar dan matching gratis.`,
    images: ["/share.jpg"],
  },
  // canonical: set once the production domain is known (TODO(client))
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbf7f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-type="software"
      data-radius="soft"
      data-buttons="arrow"
      data-motion=""
      className={`${display.variable} ${text.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        {/* the skill's kit (public/assets, unchanged copies): grid, sections, buttons, nav, motion layer */}
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        {/* the hero's entrance waits for motion.js; the moments' guard (references/motion.md, moments.md) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)",
          }}
        />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
        <link rel="modulepreload" href="/assets/moments/pinned-chapters/moment.js" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
