import { describe, expect, it } from "vitest";

import {
  buildBookingMessage,
  buildBookingWhatsAppUrl,
  emptyBooking,
  validateBooking,
  type BookingValues,
} from "@/lib/booking";
import { whatsappUrl } from "@/lib/whatsapp";

const today = new Date(2026, 11, 23);

const valid: BookingValues = {
  nome: "Maria João",
  telefone: "+244 923 000 000",
  servico: "Maquilhagem de Noivas",
  data: "2027-02-14",
  local: "Talatona, Luanda",
  mensagem: "",
};

describe("pedido de marcação", () => {
  it("exige nome, telefone, serviço, data e local, mas não a mensagem", () => {
    const result = validateBooking(emptyBooking, today);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors).sort()).toEqual(["data", "local", "nome", "servico", "telefone"]);
  });

  it("aceita um pedido completo sem mensagem adicional", () => {
    expect(validateBooking(valid, today).ok).toBe(true);
  });

  it("recusa uma data de evento já passada e aceita o próprio dia", () => {
    const past = validateBooking({ ...valid, data: "2026-12-22" }, today);
    expect(past.ok).toBe(false);
    if (!past.ok) expect(past.errors.data).toBeDefined();
    expect(validateBooking({ ...valid, data: "2026-12-23" }, today).ok).toBe(true);
  });

  it("recusa um telefone inválido", () => {
    const result = validateBooking({ ...valid, telefone: "abc" }, today);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.telefone).toBeDefined();
  });

  it("organiza todos os dados na mensagem, como pedido e não como reserva confirmada", () => {
    const message = buildBookingMessage({ ...valid, mensagem: "Casamento de manhã." });
    expect(message).toContain("*Nome:* Maria João");
    expect(message).toContain("*Telefone:* +244 923 000 000");
    expect(message).toContain("*Serviço:* Maquilhagem de Noivas");
    expect(message).toContain("*Data do evento:* 14 de fevereiro de 2027");
    expect(message).toContain("*Local do evento:* Talatona, Luanda");
    expect(message).toContain("*Mensagem:* Casamento de manhã.");
    expect(message).toContain("solicitar uma marcação");
    expect(message).toContain("confirmação da disponibilidade");
  });

  it("abre a conversa no número oficial da Catarina com a mensagem preenchida", () => {
    expect(whatsappUrl()).toBe("https://wa.me/244942975659");
    const url = buildBookingWhatsAppUrl(valid);
    expect(url.startsWith("https://wa.me/244942975659?text=")).toBe(true);
    expect(decodeURIComponent(url.split("?text=")[1] ?? "")).toBe(buildBookingMessage(valid));
  });
});
