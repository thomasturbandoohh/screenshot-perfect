import type { ReactNode } from "react";

/** Abertura das páginas interiores, com o título principal da página. */
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-muted/60">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 lg:py-24">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="mt-5 animate-fade-up text-balance text-[2.5rem] leading-[1.05] [animation-delay:80ms] sm:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-xl animate-fade-up text-pretty text-[0.95rem] leading-7 text-muted-foreground [animation-delay:160ms]">
          {description}
        </p>
      </div>
    </section>
  );
}
