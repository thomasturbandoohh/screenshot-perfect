import { contact } from "@/data/site";

/** Liga para uma conversa directa com a Catarina, com uma mensagem já escrita. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${contact.whatsappNumber}`;
  const text = message?.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const whatsappMessages = {
  general: "Olá, Catarina! Gostaria de saber mais sobre os vossos serviços de maquilhagem e penteados.",
  booking: "Olá, Catarina! Gostaria de fazer uma marcação.",
  gallery: "Olá, Catarina! Vi a vossa galeria e gostaria de fazer uma marcação.",
  service: (name: string) =>
    `Olá, Catarina! Gostaria de marcar o serviço "${name}". Podem indicar-me a disponibilidade?`,
} as const;
