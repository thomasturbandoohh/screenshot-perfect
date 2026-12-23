import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";

import { WhatsAppIcon } from "./WhatsAppIcon";

const label = "Fala connosco pelo WhatsApp";

/** Botão fixo no canto inferior direito, visível em todas as páginas. */
export function WhatsAppFloatingButton() {
  return (
    <Tooltip delayDuration={150}>
      <TooltipTrigger asChild>
        <a
          href={whatsappUrl(whatsappMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="group fixed bottom-4 right-4 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift transition-transform duration-300 hover:scale-108 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:bottom-6 sm:right-6"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-soft-ping rounded-full bg-whatsapp"
          />
          <WhatsAppIcon className="relative size-7" />
        </a>
      </TooltipTrigger>
      <TooltipContent side="left" sideOffset={10} className="bg-espresso text-ivory">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
