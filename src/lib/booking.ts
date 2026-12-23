import { format } from "date-fns";
import { pt } from "date-fns/locale";
import { z } from "zod";

import { whatsappUrl } from "@/lib/whatsapp";

export type BookingValues = {
  nome: string;
  telefone: string;
  servico: string;
  /** Data do evento em formato AAAA-MM-DD. */
  data: string;
  local: string;
  mensagem: string;
};

export type BookingField = keyof BookingValues;
export type BookingErrors = Partial<Record<BookingField, string>>;

export const emptyBooking: BookingValues = {
  nome: "",
  telefone: "",
  servico: "",
  data: "",
  local: "",
  mensagem: "",
};

const schema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, "Indica o teu nome completo.")
    .max(100, "O nome é demasiado longo."),
  telefone: z
    .string()
    .trim()
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return /^[\d\s+()-]+$/.test(value) && digits.length >= 9 && digits.length <= 15;
    }, "Indica um número de telefone válido."),
  servico: z.string().trim().min(1, "Escolhe o serviço pretendido."),
  data: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Escolhe a data do evento."),
  local: z
    .string()
    .trim()
    .min(2, "Indica o local do evento.")
    .max(150, "O local é demasiado longo."),
  mensagem: z.string().trim().max(600, "A mensagem pode ter até 600 caracteres."),
});

export function parseEventDate(value: string): Date | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return undefined;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function toEventDateValue(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function formatEventDate(value: string): string {
  const date = parseEventDate(value);
  return date ? format(date, "d 'de' MMMM 'de' yyyy", { locale: pt }) : value;
}

export type BookingValidation =
  | { ok: true; data: BookingValues }
  | { ok: false; errors: BookingErrors };

/** Valida o pedido. Só a mensagem adicional é opcional; a data não pode ser anterior a hoje. */
export function validateBooking(values: BookingValues, today: Date): BookingValidation {
  const result = schema.safeParse(values);
  const errors: BookingErrors = {};

  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && field in values) {
        const key = field as BookingField;
        errors[key] ??= issue.message;
      }
    }
  }

  if (!errors.data) {
    const date = parseEventDate(values.data);
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (!date) errors.data = "Escolhe a data do evento.";
    else if (date < start) errors.data = "A data do evento não pode ser anterior a hoje.";
  }

  if (!result.success || Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data: result.data };
}

/** Mensagem enviada à Catarina. É um pedido: a disponibilidade é confirmada depois pela equipa. */
export function buildBookingMessage(data: BookingValues): string {
  const lines = [
    "Olá, Catarina! Gostaria de solicitar uma marcação.",
    "",
    `*Nome:* ${data.nome}`,
    `*Telefone:* ${data.telefone}`,
    `*Serviço:* ${data.servico}`,
    `*Data do evento:* ${formatEventDate(data.data)}`,
    `*Local do evento:* ${data.local}`,
  ];
  if (data.mensagem) lines.push(`*Mensagem:* ${data.mensagem}`);
  lines.push("", "Fico a aguardar a confirmação da disponibilidade. Obrigada!");
  return lines.join("\n");
}

export function buildBookingWhatsAppUrl(data: BookingValues): string {
  return whatsappUrl(buildBookingMessage(data));
}
