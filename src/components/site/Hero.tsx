import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contact, photos } from "@/data/site";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";

import { Picture } from "./Picture";
import { WhatsAppButton } from "./WhatsAppButton";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-12">
        <div className="order-2 lg:order-1">
          <p className="eyebrow animate-fade-up">Maquilhagem &amp; Penteados · Luanda</p>
          <h1 className="mt-6 animate-fade-up text-balance text-[2.6rem] font-medium uppercase leading-[1.04] tracking-[0.02em] [animation-delay:90ms] sm:text-6xl xl:text-[4.5rem]">
            Beleza que torna cada momento{" "}
            <em className="font-normal text-taupe-deep">inesquecível.</em>
          </h1>
          <p className="mt-7 max-w-md animate-fade-up text-pretty text-[0.95rem] leading-7 text-muted-foreground [animation-delay:180ms]">
            Realçamos a tua beleza com arte, elegância e dedicação. Preparadas para tornar o teu
            grande dia ainda mais especial.
          </p>

          <div className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:270ms] sm:flex-row sm:items-center">
            <WhatsAppButton message={whatsappMessages.booking}>Reservar pelo WhatsApp</WhatsAppButton>
            <Button asChild variant="outline" size="lg">
              <Link to="/galeria">
                Explorar galeria
                <ArrowRight />
              </Link>
            </Button>
          </div>

          <a
            href={whatsappUrl(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex animate-fade-up items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-foreground/80 underline decoration-taupe underline-offset-8 transition-colors duration-300 [animation-delay:360ms] hover:text-foreground"
          >
            Falar com a Catarina
            <span className="normal-case tracking-normal text-muted-foreground no-underline">
              {contact.whatsappDisplay}
            </span>
          </a>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-md animate-fade-up lg:order-2 lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-x-3 -top-3 bottom-6 rounded-t-full border border-taupe/50 lg:-inset-x-4 lg:-top-4"
          />
          <div className="relative overflow-hidden rounded-t-full shadow-lift">
            <Picture
              photo={photos.traditional}
              priority
              sizes="(min-width: 1024px) 42vw, (min-width: 640px) 448px, 90vw"
              className="aspect-[3/4] w-full object-[50%_30%]"
            />
          </div>

          <div className="absolute -bottom-8 -left-2 hidden w-36 overflow-hidden rounded-2xl border-4 border-background shadow-lift sm:block lg:-left-12 lg:w-44">
            <Picture
              photo={photos.bride}
              sizes="176px"
              className="aspect-[4/5] w-full object-[50%_35%]"
            />
          </div>

          <p className="absolute -right-1 bottom-10 hidden origin-bottom-right rotate-90 text-[0.625rem] font-medium uppercase tracking-[0.34em] text-taupe-deep lg:block">
            Trabalho real · Catarina Make-Up &amp; Hair
          </p>
        </div>
      </div>
    </section>
  );
}
