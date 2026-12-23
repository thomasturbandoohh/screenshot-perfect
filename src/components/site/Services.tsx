import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { services as allServices, type Service } from "@/data/site";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";

import { Picture } from "./Picture";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Props = {
  /** Lista de serviços a mostrar; por omissão, todos. */
  items?: Service[];
  eyebrow?: string;
  title?: string;
  description?: string;
  /** "preview" liga à página de serviços; "full" leva ao formulário com o serviço escolhido. */
  mode?: "preview" | "full";
};

const linkClass =
  "inline-flex min-h-11 items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300";

export function Services({
  items = allServices,
  eyebrow = "Serviços",
  title = "Cuidamos de cada detalhe do teu visual.",
  description = "Maquilhagem e penteados para noivas, cerimónias e ocasiões especiais.",
  mode = "preview",
}: Props) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-32">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <ul className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
          {items.map((service, index) => (
            <li key={service.id} className="reveal">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div className="relative overflow-hidden">
                  <Picture
                    photo={service.photo}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                    className="aspect-[4/5] w-full object-[50%_28%] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1.5 text-[0.625rem] font-medium tracking-[0.2em] text-foreground backdrop-blur-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-6 pb-6 pt-7">
                  <h3 className="text-[1.75rem] leading-[1.1]">{service.name}</h3>
                  <p className="mt-3 flex-1 text-[0.875rem] leading-6 text-muted-foreground">
                    {service.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 border-t border-border pt-4">
                    <a
                      href={whatsappUrl(whatsappMessages.service(service.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Marcar este serviço: ${service.name}`}
                      className={`${linkClass} text-foreground hover:text-taupe-deep`}
                    >
                      <WhatsAppIcon className="size-4" />
                      Marcar este serviço
                    </a>
                    {mode === "preview" ? (
                      <Link
                        to="/servicos"
                        aria-label={`Saber mais sobre ${service.name}`}
                        className={`${linkClass} text-muted-foreground hover:text-foreground`}
                      >
                        Saber mais
                        <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    ) : (
                      <Link
                        to="/contactos"
                        search={{ servico: service.id }}
                        aria-label={`Solicitar marcação: ${service.name}`}
                        className={`${linkClass} text-muted-foreground hover:text-foreground`}
                      >
                        Solicitar marcação
                        <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
