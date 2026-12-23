import type { ReactNode } from "react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/whatsapp";

import { WhatsAppIcon } from "./WhatsAppIcon";

type Props = {
  message: string;
  children: ReactNode;
  variant?: NonNullable<ButtonProps["variant"]>;
  size?: NonNullable<ButtonProps["size"]>;
  className?: string;
  showIcon?: boolean;
};

/** Botão que abre uma conversa directa com a Catarina no WhatsApp. */
export function WhatsAppButton({
  message,
  children,
  variant = "default",
  size = "lg",
  className,
  showIcon = true,
}: Props) {
  return (
    <Button asChild variant={variant} size={size} {...(className ? { className } : {})}>
      <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
        {showIcon ? <WhatsAppIcon /> : null}
        {children}
      </a>
    </Button>
  );
}
