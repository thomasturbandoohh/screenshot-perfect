import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin } from "lucide-react";

import { BookingCard } from "@/components/site/BookingCard";
import { PageIntro } from "@/components/site/PageIntro";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { contact } from "@/data/site";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";

const title = "Contactos e Marcações | Catarina Make-Up & Hair, Luanda";
const description =
  "Pede a tua marcação de maquilhagem e penteado em Luanda pelo WhatsApp +244 942 975 659. Catarina Make-Up & Hair, Viana, Luanda, Angola.";

export const Route = createFileRoute("/contactos")({
  // "servico" pré-selecciona um serviço no formulário (ver ids em src/data/site.ts).
  validateSearch: (search: Record<string, unknown>): { servico?: string } => {
    const servico = search["servico"];
    return typeof servico === "string" && servico ? { servico } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const cardClass =
  "reveal flex h-full flex-col items-start gap-4 rounded-3xl border border-border bg-background p-7 shadow-soft transition-all duration-500";
const linkCardClass = `${cardClass} hover:-translate-y-1 hover:shadow-lift`;

function Page() {
  const { servico } = Route.useSearch();

  const channels = [
    {
      label: "WhatsApp",
      value: contact.whatsappDisplay,
      href: whatsappUrl(whatsappMessages.general),
      icon: <WhatsAppIcon className="size-5 text-taupe-deep" />,
    },
    {
      label: "Instagram",
      value: contact.instagramHandle,
      href: contact.instagramUrl,
      icon: <Instagram className="size-5 text-taupe-deep" strokeWidth={1.5} aria-hidden="true" />,
    },
    {
      label: "Facebook",
      value: contact.facebookName,
      href: contact.facebookUrl,
      icon: <Facebook className="size-5 text-taupe-deep" strokeWidth={1.5} aria-hidden="true" />,
    },
  ];

  return (
    <>
      <PageIntro
        eyebrow="Contactos"
        title="Fala connosco e faz a tua marcação."
        description="Envia-nos o teu pedido pelo formulário ou fala directamente com a Catarina pelo WhatsApp."
      />
      <BookingCard initialServiceId={servico} />

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <h2 className="reveal text-center text-[2.1rem] leading-tight sm:text-5xl">
            Onde nos encontrar
          </h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkCardClass}
                >
                  {channel.icon}
                  <span className="eyebrow">{channel.label}</span>
                  <span className="break-words font-display text-[1.5rem] leading-tight">
                    {channel.value}
                  </span>
                </a>
              </li>
            ))}
            <li>
              <div className={cardClass}>
                <MapPin className="size-5 text-taupe-deep" strokeWidth={1.5} aria-hidden="true" />
                <span className="eyebrow">Localização</span>
                <span className="font-display text-[1.5rem] leading-tight">{contact.location}</span>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
