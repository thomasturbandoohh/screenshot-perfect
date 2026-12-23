import { bookingSteps } from "@/data/site";

import { SectionHeading } from "./SectionHeading";

/** Explica que o pedido é analisado antes de a marcação ficar confirmada. */
export function BookingSteps() {
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Como funciona"
          title="Da tua mensagem à confirmação."
          description="Cada pedido é analisado pela equipa antes de a marcação ficar confirmada."
        />
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {bookingSteps.map((step, index) => (
            <li key={step.title} className="reveal border-t border-border pt-6">
              <span className="font-display text-5xl leading-none text-taupe">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-[1.6rem] leading-tight">{step.title}</h3>
              <p className="mt-3 text-[0.875rem] leading-6 text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
