/*
  type: software (an app and website; site-kind software)
  deal: hero split (dealt triptych re-dealt: the brief fixes a phone mockup beside two buttons),
        nav-mega, close-word, footer-dark, rhythm space, buttons arrow, mark: the client's own (placeholder SVG)
        palette: the client's own maroon, gold, cream and navy (start.mjs brand); type: the brief's
        Cormorant Garamond + Plus Jakarta Sans + Amiri
  moments: word-highlight on #nilai (the statement), pinned-chapters on #pernikahan (the WO steps)
*/
import { SITE_URL, STORE_LINKS, brand } from "@/lib/content";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Challenges } from "@/components/sections/Challenges";
import { Solution } from "@/components/sections/Solution";
import { Statement } from "@/components/sections/Statement";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Differentiators } from "@/components/sections/Differentiators";
import { TaarufFlow } from "@/components/sections/TaarufFlow";
import { Pricing } from "@/components/sections/Pricing";
import { WeddingReferral } from "@/components/sections/WeddingReferral";
import { Impact } from "@/components/sections/Impact";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { KitScripts } from "@/components/KitScripts";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brand.name,
  alternateName: brand.arabic,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  slogan: brand.tagline,
  description: brand.description,
  areaServed: { "@type": "Country", name: "Indonesia" },
  sameAs: [STORE_LINKS.googlePlay, STORE_LINKS.appStore],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main id="top">
        <Hero />
        <Challenges />
        <Solution />
        <Statement />
        <HowItWorks />
        <Differentiators />
        <TaarufFlow />
        <Pricing />
        <WeddingReferral />
        <Impact />
        <FAQ />
      </main>
      <Footer />
      <KitScripts />
    </>
  );
}
