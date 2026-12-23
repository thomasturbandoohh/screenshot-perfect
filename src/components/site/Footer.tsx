import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin } from "lucide-react";

import { brand, contact, navigation } from "@/data/site";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";

import { Logo } from "./Logo";
import { WhatsAppButton } from "./WhatsAppButton";
import { WhatsAppIcon } from "./WhatsAppIcon";

const itemClass =
  "inline-flex min-h-11 items-center gap-3 text-[0.875rem] text-ivory/80 transition-colors duration-300 hover:text-ivory";

export function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-8 border-b border-ivory/15 py-16 text-center lg:py-24">
          <p className="eyebrow text-champagne">Marcações</p>
          <p className="max-w-3xl text-balance font-display text-[2.1rem] uppercase leading-[1.1] tracking-[0.03em] sm:text-5xl">
            A tua beleza começa com uma marcação.
          </p>
          <WhatsAppButton message={whatsappMessages.booking} variant="light">
            Marcar pelo WhatsApp
          </WhatsAppButton>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-[1.3fr_1fr_1.2fr] lg:gap-20">
          <div>
            <Logo className="text-ivory" />
            <p className="mt-6 max-w-xs text-[0.875rem] leading-6 text-ivory/70">
              {brand.description}
            </p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="eyebrow text-champagne">Navegação</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 md:grid-cols-1">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={itemClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-champagne">Contactos</h2>
            <ul className="mt-4">
              <li>
                <a
                  href={whatsappUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={itemClass}
                >
                  <WhatsAppIcon className="size-4 shrink-0" />
                  <span>
                    <span className="sr-only">WhatsApp: </span>
                    {contact.whatsappDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={itemClass}
                >
                  <Instagram className="size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    <span className="sr-only">Instagram: </span>
                    {contact.instagramHandle}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={itemClass}
                >
                  <Facebook className="size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    <span className="sr-only">Facebook: </span>
                    {contact.facebookName}
                  </span>
                </a>
              </li>
              <li className={`${itemClass} hover:text-ivory/80`}>
                <MapPin className="size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                {contact.location}
              </li>
            </ul>
          </div>
        </div>

        {/* O espaço à direita evita que o botão flutuante do WhatsApp tape o texto. */}
        <div className="border-t border-ivory/15 py-7 pr-20 text-[0.75rem] leading-5 text-ivory/60 sm:pr-24">
          © {new Date().getFullYear()} {brand.name}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
