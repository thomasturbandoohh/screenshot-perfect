import { startOfToday } from "date-fns";
import { pt } from "date-fns/locale";
import {
  CalendarDays,
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { contact, services } from "@/data/site";
import {
  buildBookingWhatsAppUrl,
  emptyBooking,
  formatEventDate,
  parseEventDate,
  toEventDateValue,
  validateBooking,
  type BookingErrors,
  type BookingField,
  type BookingValues,
} from "@/lib/booking";
import { whatsappMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

import { WhatsAppButton } from "./WhatsAppButton";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Status = { kind: "editing" } | { kind: "sent"; url: string; opened: boolean };

const fieldClass =
  "h-12 rounded-xl border-input bg-card px-4 text-[0.9375rem] shadow-none transition-colors duration-300 placeholder:text-muted-foreground/70 focus-visible:border-taupe focus-visible:ring-2 focus-visible:ring-taupe/30 aria-invalid:border-destructive md:text-[0.9375rem]";

const notes = [
  { icon: MessageCircle, text: "O pedido segue por WhatsApp, com os teus dados já organizados." },
  { icon: ClipboardCheck, text: "A marcação só fica confirmada depois de a equipa verificar a disponibilidade." },
  { icon: MapPin, text: contact.location },
] as const;

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-[0.8125rem] text-destructive">
      <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

function FieldLabel({ htmlFor, children, optional = false }: { htmlFor: string; children: string; optional?: boolean }) {
  return (
    <Label
      htmlFor={htmlFor}
      className="mb-2.5 flex items-baseline justify-between text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-foreground"
    >
      {children}
      {optional ? (
        <span className="font-normal normal-case tracking-normal text-muted-foreground">Opcional</span>
      ) : null}
    </Label>
  );
}

type Props = {
  /** Identificador do serviço a pré-seleccionar (ver `services` em src/data/site.ts). */
  initialServiceId?: string | undefined;
};

export function BookingCard({ initialServiceId }: Props) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const initialService = services.find((service) => service.id === initialServiceId)?.name ?? "";

  const [values, setValues] = useState<BookingValues>({ ...emptyBooking, servico: initialService });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "editing" });
  const [dateOpen, setDateOpen] = useState(false);
  const feedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialService) setValues((current) => ({ ...current, servico: initialService }));
  }, [initialService]);

  const set = (field: BookingField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateBooking(values, new Date());
    if (!result.ok) {
      setErrors(result.errors);
      requestAnimationFrame(() => feedbackRef.current?.focus());
      return;
    }
    setErrors({});
    const url = buildBookingWhatsAppUrl(result.data);
    // Aberto dentro do clique para o navegador não bloquear a nova janela.
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    setStatus({ kind: "sent", url, opened: opened !== null });
    requestAnimationFrame(() => feedbackRef.current?.focus());
  };

  const reset = () => {
    setValues({ ...emptyBooking, servico: initialService });
    setErrors({});
    setStatus({ kind: "editing" });
  };

  const errorCount = Object.keys(errors).length;
  const selectedDate = parseEventDate(values.data);
  const describedBy = (field: BookingField) =>
    errors[field] ? { "aria-describedby": id(`${field}-erro`), "aria-invalid": true } : {};

  return (
    <section id="marcacao" className="bg-secondary/55">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8 lg:py-32">
        <div className="reveal overflow-hidden rounded-[2rem] border border-border bg-background shadow-lift lg:grid lg:grid-cols-[0.85fr_1.15fr]">
          <div className="border-b border-border bg-muted/70 px-6 py-10 sm:px-10 lg:border-b-0 lg:border-r lg:py-14">
            <p className="eyebrow">Marcações</p>
            <h2 className="mt-4 text-balance text-[2rem] uppercase leading-[1.1] tracking-[0.02em] sm:text-[2.6rem]">
              Vamos preparar o teu grande dia?
            </h2>
            <span aria-hidden="true" className="mt-6 block h-px w-14 bg-taupe" />
            <p className="mt-6 text-[0.95rem] leading-7 text-muted-foreground">
              Conta-nos um pouco sobre o teu evento e solicita a tua marcação.
            </p>

            <ul className="mt-9 space-y-5">
              {notes.map(({ icon: Icon, text }) => (
                <li key={text} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                  <span className="flex size-10 items-center justify-center rounded-full border border-taupe/40 bg-background">
                    <Icon className="size-4 text-taupe-deep" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="pt-2 text-[0.875rem] leading-6 text-foreground/85">{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-border pt-7">
              <p className="text-[0.8125rem] text-muted-foreground">Preferes falar directamente?</p>
              <WhatsAppButton
                message={whatsappMessages.booking}
                variant="outline"
                size="default"
                className="mt-4"
              >
                {contact.whatsappDisplay}
              </WhatsAppButton>
            </div>
          </div>

          <div className="px-6 py-10 sm:px-10 lg:py-14">
            {status.kind === "sent" ? (
              <div
                ref={feedbackRef}
                tabIndex={-1}
                role="status"
                className="flex h-full flex-col items-start justify-center outline-hidden"
              >
                <span className="flex size-14 items-center justify-center rounded-full bg-secondary">
                  <CheckCircle2 className="size-6 text-espresso" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="mt-7 text-[2rem] leading-tight">
                  {status.opened ? "O teu pedido está pronto a enviar." : "Falta só abrir o WhatsApp."}
                </h3>
                <p className="mt-4 max-w-md text-[0.95rem] leading-7 text-muted-foreground">
                  {status.opened
                    ? "Abrimos o WhatsApp com a mensagem já preenchida. Carrega em enviar para a fazer chegar à Catarina."
                    : "Não foi possível abrir o WhatsApp automaticamente. Usa o botão abaixo para enviar o teu pedido."}
                </p>
                <p className="mt-4 max-w-md rounded-2xl border border-border bg-muted/70 px-5 py-4 text-[0.875rem] leading-6 text-foreground/85">
                  Este pedido ainda não é uma reserva confirmada: a equipa analisa a disponibilidade
                  para a data indicada e responde-te pelo WhatsApp.
                </p>
                <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <Button asChild size="lg">
                    <a href={status.url} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon />
                      {status.opened ? "Abrir novamente o WhatsApp" : "Abrir o WhatsApp"}
                    </a>
                  </Button>
                  <Button type="button" variant="outline" size="lg" onClick={reset}>
                    Fazer novo pedido
                  </Button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} aria-label="Pedido de marcação">
                <div
                  ref={feedbackRef}
                  tabIndex={-1}
                  className={cn("outline-hidden", errorCount > 0 && "mb-7")}
                >
                  {errorCount > 0 ? (
                    <p
                      role="alert"
                      className="flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 px-5 py-4 text-[0.875rem] leading-6 text-destructive"
                    >
                      <CircleAlert className="mt-1 size-4 shrink-0" aria-hidden="true" />
                      {errorCount === 1
                        ? "Falta preencher 1 campo para enviares o pedido."
                        : `Faltam preencher ${errorCount} campos para enviares o pedido.`}
                    </p>
                  ) : null}
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <FieldLabel htmlFor={id("nome")}>Nome completo</FieldLabel>
                    <Input
                      id={id("nome")}
                      name="nome"
                      autoComplete="name"
                      maxLength={100}
                      value={values.nome}
                      onChange={(event) => set("nome", event.target.value)}
                      className={fieldClass}
                      {...describedBy("nome")}
                    />
                    <FieldError id={id("nome-erro")} message={errors.nome} />
                  </div>

                  <div>
                    <FieldLabel htmlFor={id("telefone")}>Número de telefone</FieldLabel>
                    <Input
                      id={id("telefone")}
                      name="telefone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+244"
                      maxLength={20}
                      value={values.telefone}
                      onChange={(event) => set("telefone", event.target.value)}
                      className={fieldClass}
                      {...describedBy("telefone")}
                    />
                    <FieldError id={id("telefone-erro")} message={errors.telefone} />
                  </div>

                  <div>
                    <FieldLabel htmlFor={id("servico")}>Serviço pretendido</FieldLabel>
                    <Select value={values.servico} onValueChange={(value) => set("servico", value)}>
                      <SelectTrigger
                        id={id("servico")}
                        className={cn(fieldClass, "w-full data-[placeholder]:text-muted-foreground/70")}
                        {...describedBy("servico")}
                      >
                        <SelectValue placeholder="Escolhe um serviço" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-border">
                        {services.map((service) => (
                          <SelectItem
                            key={service.id}
                            value={service.name}
                            className="min-h-11 rounded-lg text-[0.9375rem]"
                          >
                            {service.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FieldError id={id("servico-erro")} message={errors.servico} />
                  </div>

                  <div>
                    <FieldLabel htmlFor={id("data")}>Data do evento</FieldLabel>
                    <Popover open={dateOpen} onOpenChange={setDateOpen}>
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          id={id("data")}
                          className={cn(
                            fieldClass,
                            "flex w-full cursor-pointer items-center justify-between gap-3 border text-left outline-hidden",
                            !values.data && "text-muted-foreground/70",
                          )}
                          {...describedBy("data")}
                        >
                          <span className="truncate">
                            {values.data ? formatEventDate(values.data) : "Escolhe a data"}
                          </span>
                          <CalendarDays
                            className="size-4 shrink-0 text-taupe-deep"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent align="start" className="w-auto rounded-2xl border-border p-1">
                        <Calendar
                          mode="single"
                          locale={pt}
                          weekStartsOn={1}
                          labels={{
                            labelNext: () => "Mês seguinte",
                            labelPrevious: () => "Mês anterior",
                          }}
                          selected={selectedDate}
                          defaultMonth={selectedDate ?? startOfToday()}
                          disabled={{ before: startOfToday() }}
                          onSelect={(date) => {
                            if (!date) return;
                            set("data", toEventDateValue(date));
                            setDateOpen(false);
                          }}
                          className="[--cell-size:2.5rem]"
                        />
                      </PopoverContent>
                    </Popover>
                    <FieldError id={id("data-erro")} message={errors.data} />
                  </div>

                  <div>
                    <FieldLabel htmlFor={id("local")}>Local do evento</FieldLabel>
                    <Input
                      id={id("local")}
                      name="local"
                      maxLength={150}
                      placeholder="Bairro, município ou salão"
                      value={values.local}
                      onChange={(event) => set("local", event.target.value)}
                      className={fieldClass}
                      {...describedBy("local")}
                    />
                    <FieldError id={id("local-erro")} message={errors.local} />
                  </div>

                  <div className="sm:col-span-2">
                    <FieldLabel htmlFor={id("mensagem")} optional>
                      Mensagem adicional
                    </FieldLabel>
                    <Textarea
                      id={id("mensagem")}
                      name="mensagem"
                      rows={4}
                      maxLength={600}
                      value={values.mensagem}
                      onChange={(event) => set("mensagem", event.target.value)}
                      className={cn(fieldClass, "h-auto min-h-28 resize-y py-3 leading-6")}
                      {...describedBy("mensagem")}
                    />
                    <FieldError id={id("mensagem-erro")} message={errors.mensagem} />
                  </div>
                </div>

                <Button type="submit" size="lg" className="mt-8 h-14 w-full">
                  <WhatsAppIcon />
                  Enviar pedido de marcação
                </Button>
                <p className="mt-4 text-center text-[0.8125rem] leading-6 text-muted-foreground">
                  Ao enviar, abre-se o WhatsApp com o teu pedido preenchido.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
