import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { contact, navigation } from "@/data/site";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-all duration-500",
        scrolled
          ? "border-border bg-background/92 shadow-soft backdrop-blur-md"
          : "border-transparent bg-background",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-all duration-500 sm:px-8",
          scrolled ? "h-16" : "h-20 lg:h-24",
        )}
      >
        <Logo className="shrink-0 text-foreground" />

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="relative py-2 text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-foreground/70 transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-taupe after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100 data-[status=active]:text-foreground data-[status=active]:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <Link to="/contactos">Fazer marcação</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-11 lg:hidden" aria-label="Abrir menu">
                <Menu className="size-5!" strokeWidth={1.5} />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-full flex-col border-l-0 bg-background px-7 pb-8 pt-7 sm:max-w-sm"
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Navegação do site e contactos</SheetDescription>
              <Logo className="text-foreground" onClick={() => setOpen(false)} />

              <nav aria-label="Navegação no telemóvel" className="mt-12 flex flex-col">
                {navigation.map((item, index) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-border py-4 font-display text-[1.75rem] leading-none text-foreground/75 transition-colors duration-300 hover:text-foreground data-[status=active]:text-foreground"
                  >
                    <span className="font-sans text-[0.625rem] font-medium tracking-[0.2em] text-taupe-deep">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-3 pt-10">
                <Button asChild size="lg">
                  <Link to="/contactos" onClick={() => setOpen(false)}>
                    Fazer marcação
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a
                    href={whatsappUrl(whatsappMessages.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon />
                    {contact.whatsappDisplay}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
