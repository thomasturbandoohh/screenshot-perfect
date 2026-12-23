import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { BookingCard } from "@/components/site/BookingCard";
import { BridalSection } from "@/components/site/BridalSection";
import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Testimonials } from "@/components/site/Testimonials";
import { brand, contact } from "@/data/site";

const title = "Catarina Make-Up & Hair | Maquilhagem de Noivas em Luanda";
const description =
  "Maquilhagem profissional e penteados para noivas, cerimónias e ocasiões especiais em Luanda, Angola. Faz a tua marcação pelo WhatsApp.";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: brand.name,
  description: brand.description,
  telephone: `+${contact.whatsappNumber}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Viana",
    addressRegion: "Luanda",
    addressCountry: "AO",
  },
  areaServed: "Luanda, Angola",
  sameAs: [contact.instagramUrl],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About showLink />
      <Services />
      <BridalSection />
      <Gallery />
      <BookingCard />
      <Testimonials />
    </>
  );
}
