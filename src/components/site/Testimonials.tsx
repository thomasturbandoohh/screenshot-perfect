import { Instagram, Quote } from "lucide-react";

import { contact, testimonials } from "@/data/site";

import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section className="bg-muted/60">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Testemunhos"
          title={<span className="uppercase tracking-[0.02em]">O que dizem as nossas clientes.</span>}
        />

        {testimonials.length > 0 ? (
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => (
              <li key={`${item.name}-${item.quote.slice(0, 24)}`} className="reveal">
                <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-8 shadow-soft">
                  <Quote className="size-6 text-taupe" strokeWidth={1.25} aria-hidden="true" />
                  <blockquote className="mt-5 flex-1 font-display text-[1.35rem] leading-snug">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-7 border-t border-border pt-5 text-[0.6875rem] font-medium uppercase tracking-[0.22em]">
                    {item.name}
                    {item.occasion ? (
                      <span className="mt-1 block font-normal normal-case tracking-normal text-muted-foreground">
                        {item.occasion}
                      </span>
                    ) : null}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <div className="reveal mx-auto mt-14 max-w-xl rounded-3xl border border-border bg-card px-7 py-12 text-center shadow-soft">
            <Quote className="mx-auto size-7 text-taupe" strokeWidth={1.25} aria-hidden="true" />
            <p className="mt-6 font-display text-[1.6rem] leading-snug">
              Em breve, as palavras de quem confiou em nós.
            </p>
            <p className="mx-auto mt-4 max-w-sm text-[0.875rem] leading-6 text-muted-foreground">
              Os testemunhos são partilhados aqui apenas com a autorização de cada cliente. Até lá,
              podes acompanhar os nossos trabalhos no Instagram.
            </p>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-11 items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.22em] underline decoration-taupe underline-offset-8 transition-colors duration-300 hover:text-taupe-deep"
            >
              <Instagram className="size-4" strokeWidth={1.5} aria-hidden="true" />
              {contact.instagramHandle}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
