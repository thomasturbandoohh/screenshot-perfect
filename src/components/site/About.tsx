import { Link } from "@tanstack/react-router";
import { ArrowRight, Brush, Heart, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { photos } from "@/data/site";

import { Picture } from "./Picture";
import { SectionHeading } from "./SectionHeading";

const pillars = [
  {
    icon: Brush,
    title: "Arte",
    text: "Cada rosto é único. Trabalhamos a maquilhagem e o penteado para realçar os teus traços.",
  },
  {
    icon: Sparkles,
    title: "Elegância",
    text: "Um resultado cuidado e harmonioso, pensado para ti e para a ocasião.",
  },
  {
    icon: Heart,
    title: "Dedicação",
    text: "Atenção ao detalhe do primeiro contacto ao último retoque.",
  },
] as const;

export function About({ showLink = false }: { showLink?: boolean }) {
  return (
    <section className="bg-card">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <figure className="reveal relative mx-auto w-full max-w-sm lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -right-4 left-8 top-8 rounded-3xl bg-muted"
          />
          <div className="relative overflow-hidden rounded-3xl shadow-soft">
            <Picture
              photo={photos.glam}
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 384px, 88vw"
              className="aspect-[4/5] w-full object-[50%_30%]"
            />
          </div>
          <figcaption className="relative mt-8 text-[0.6875rem] uppercase tracking-[0.24em] text-muted-foreground">
            Trabalho de Catarina Make-Up &amp; Hair
          </figcaption>
        </figure>

        <div>
          <SectionHeading
            align="left"
            eyebrow="Sobre a Catarina"
            title="Mais do que beleza, uma experiência."
            description="A Catarina Make-Up & Hair dedica-se à maquilhagem e aos penteados para noivas, cerimónias e ocasiões especiais, em Luanda."
          />
          <p className="reveal mt-5 max-w-xl text-pretty text-[0.95rem] leading-7 text-muted-foreground">
            Acreditamos que a beleza começa por te ouvir: o teu estilo, o teu evento e a forma como
            te queres sentir. A partir daí, cuidamos de cada detalhe para que te reconheças ao
            espelho e vivas o teu momento com confiança.
          </p>

          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }) => (
              <li key={title} className="reveal border-t border-border pt-5">
                <Icon className="size-5 text-taupe-deep" strokeWidth={1.25} aria-hidden="true" />
                <h3 className="mt-4 text-2xl leading-none">{title}</h3>
                <p className="mt-3 text-[0.8125rem] leading-6 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>

          {showLink ? (
            <Button asChild variant="outline" size="lg" className="reveal mt-10">
              <Link to="/sobre">
                Conhecer a marca
                <ArrowRight />
              </Link>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
