import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";

import { gallery, type Photo } from "@/data/site";
import { whatsappMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

import { Picture } from "./Picture";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppButton } from "./WhatsAppButton";

type Entry = { photo: Photo; index: number };

/** Distribui as fotografias por colunas, mantendo a ordem de leitura. */
function toColumns(photos: Photo[], count: number): Entry[][] {
  const columns: Entry[][] = Array.from({ length: count }, () => []);
  photos.forEach((photo, index) => {
    columns[index % count]?.push({ photo, index });
  });
  return columns;
}

function Tile({ entry, sizes, onOpen }: { entry: Entry; sizes: string; onOpen: (index: number) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(entry.index)}
      aria-label={`Ampliar fotografia: ${entry.photo.caption}`}
      className="reveal group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-champagne shadow-soft outline-hidden transition-shadow duration-500 hover:shadow-lift focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <Picture
        photo={entry.photo}
        sizes={sizes}
        className="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.035]"
      />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-espresso/75 to-transparent px-4 pb-4 pt-16 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="text-[0.625rem] font-medium uppercase tracking-[0.2em] text-ivory">
          {entry.photo.caption}
        </span>
        <Expand className="size-4 shrink-0 text-ivory" strokeWidth={1.5} aria-hidden="true" />
      </span>
    </button>
  );
}

type Props = {
  photos?: Photo[];
  /** Esconde o título quando a página já o apresenta. */
  showHeading?: boolean;
};

export function Gallery({ photos = gallery, showHeading = true }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);
  const total = photos.length;

  const step = useCallback(
    (delta: number) => {
      setActive((current) => (current === null ? current : (current + delta + total) % total));
    },
    [total],
  );

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const onTouchStart = (event: TouchEvent) => {
    touchStart.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent) => {
    const start = touchStart.current;
    const end = event.changedTouches[0]?.clientX;
    touchStart.current = null;
    if (start === null || end === undefined) return;
    if (Math.abs(end - start) > 48) step(end < start ? 1 : -1);
  };

  const current = active === null ? undefined : photos[active];
  const twoColumns = toColumns(photos, 2);
  const threeColumns = toColumns(photos, 3);

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-32">
        {showHeading ? (
          <SectionHeading
            eyebrow="Galeria"
            title={<span className="uppercase tracking-[0.02em]">Beleza que fala por si.</span>}
            description="Fotografias reais de clientes e de trabalhos realizados pela Catarina."
            className="mb-14 lg:mb-20"
          />
        ) : null}

        {/* Telemóvel e tablet: duas colunas desencontradas */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:hidden" data-gallery="compact">
          {twoColumns.map((column, columnIndex) => (
            <div
              key={columnIndex}
              className={cn("flex flex-col gap-3 sm:gap-5", columnIndex === 1 && "pt-10 sm:pt-16")}
            >
              {column.map((entry) => (
                <Tile
                  key={entry.photo.id}
                  entry={entry}
                  sizes="(min-width: 640px) 46vw, 45vw"
                  onOpen={setActive}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Computador: três colunas de larguras e alturas diferentes */}
        <div
          className="hidden grid-cols-[1.15fr_1fr_0.85fr] items-start gap-7 lg:grid"
          data-gallery="wide"
        >
          {threeColumns.map((column, columnIndex) => (
            <div
              key={columnIndex}
              className={cn(
                "flex flex-col gap-7",
                columnIndex === 1 && "pt-24",
                columnIndex === 2 && "pt-10",
              )}
            >
              {column.map((entry) => (
                <Tile key={entry.photo.id} entry={entry} sizes="32vw" onOpen={setActive} />
              ))}
            </div>
          ))}
        </div>

        <div className="reveal mt-16 flex flex-col items-center gap-7 rounded-3xl bg-secondary px-6 py-12 text-center lg:mt-24 lg:py-16">
          <p className="max-w-xl text-balance font-display text-[1.75rem] uppercase leading-[1.15] tracking-[0.03em] sm:text-4xl">
            Queres um resultado assim? Faz a tua marcação.
          </p>
          <WhatsAppButton message={whatsappMessages.gallery}>Fazer marcação</WhatsAppButton>
        </div>
      </div>

      <Dialog.Root open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-espresso/95 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            onKeyDown={onKeyDown}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center px-3 py-16 outline-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 sm:px-20"
          >
            <Dialog.Title className="sr-only">Fotografia ampliada</Dialog.Title>
            <Dialog.Description className="sr-only">
              {current ? current.alt : "Galeria de trabalhos"}
            </Dialog.Description>

            {current ? (
              <figure className="flex max-h-full flex-col items-center">
                <img
                  key={current.id}
                  src={current.src}
                  width={current.width}
                  height={current.height}
                  alt={current.alt}
                  className="max-h-[calc(100dvh-11rem)] w-auto max-w-full animate-fade-up rounded-xl object-contain [animation-duration:500ms]"
                />
                <figcaption
                  aria-live="polite"
                  className="mt-5 flex items-center gap-4 text-[0.625rem] font-medium uppercase tracking-[0.24em] text-ivory/80"
                >
                  <span>{current.caption}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-ivory/40" />
                  <span>
                    {(active ?? 0) + 1} / {total}
                  </span>
                </figcaption>
              </figure>
            ) : null}

            <Dialog.Close
              aria-label="Fechar fotografia"
              className="absolute right-4 top-4 flex size-11 cursor-pointer items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors duration-300 hover:bg-ivory hover:text-espresso focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ivory"
            >
              <X className="size-5" strokeWidth={1.5} />
            </Dialog.Close>

            {total > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Fotografia anterior"
                  className="absolute bottom-4 left-4 flex size-11 cursor-pointer items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors duration-300 hover:bg-ivory hover:text-espresso focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ivory sm:bottom-auto sm:left-5 sm:top-1/2 sm:-translate-y-1/2"
                >
                  <ChevronLeft className="size-5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Fotografia seguinte"
                  className="absolute bottom-4 right-4 flex size-11 cursor-pointer items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors duration-300 hover:bg-ivory hover:text-espresso focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ivory sm:bottom-auto sm:right-5 sm:top-1/2 sm:-translate-y-1/2"
                >
                  <ChevronRight className="size-5" strokeWidth={1.5} />
                </button>
              </>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
