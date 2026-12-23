import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { photos } from "@/data/site";

import { Picture } from "./Picture";
import { SectionHeading } from "./SectionHeading";

export function BridalSection() {
  return (
    <section className="relative overflow-hidden bg-espresso text-ivory">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:py-32">
        <div className="reveal relative mx-auto w-full max-w-sm lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-x-3 -top-3 bottom-8 rounded-t-full border border-champagne/35"
          />
          <div className="relative overflow-hidden rounded-t-full">
            <Picture
              photo={photos.bride}
              sizes="(min-width: 1024px) 38vw, (min-width: 640px) 384px, 88vw"
              className="aspect-[3/4] w-full object-[50%_32%]"
            />
          </div>
        </div>

        <div>
          <SectionHeading
            align="left"
            tone="light"
            eyebrow="Noivas"
            title={<span className="uppercase tracking-[0.02em]">O teu grande dia merece o melhor.</span>}
            description="Cada noiva tem uma beleza única. O nosso compromisso é valorizar a tua personalidade e ajudar-te a sentir especial num dos dias mais importantes da tua vida."
          />
          <Button asChild variant="light" size="lg" className="reveal mt-10">
            <Link to="/contactos" search={{ servico: "maquilhagem-noivas" }}>
              Planear a minha marcação
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
