import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { WhatsAppFloatingButton } from "@/components/site/WhatsAppFloatingButton";
import { TooltipProvider } from "@/components/ui/tooltip";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

const actionClass =
  "inline-flex h-12 items-center justify-center rounded-full px-7 text-[0.6875rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-5 py-24">
      <div className="max-w-md text-center">
        <p className="eyebrow">Erro 404</p>
        <h1 className="mt-5 text-5xl leading-tight text-foreground">Página não encontrada</h1>
        <p className="mt-4 text-[0.95rem] leading-7 text-muted-foreground">
          A página que procuras não existe ou foi movida.
        </p>
        <div className="mt-8">
          <Link to="/" className={`${actionClass} bg-primary text-primary-foreground hover:bg-primary/90`}>
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="max-w-md text-center">
        <h1 className="text-4xl leading-tight text-foreground">Não foi possível abrir esta página</h1>
        <p className="mt-4 text-[0.95rem] leading-7 text-muted-foreground">
          Ocorreu um problema do nosso lado. Tenta novamente ou volta ao início.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className={`${actionClass} cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90`}
          >
            Tentar novamente
          </button>
          <a href="/" className={`${actionClass} border border-espresso/30 text-foreground hover:bg-accent`}>
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#F6F1EA" },
      { title: "Catarina Make-Up & Hair | Maquilhagem e Penteados em Luanda" },
      {
        name: "description",
        content:
          "Maquilhagem profissional e penteados para noivas, cerimónias e ocasiões especiais em Luanda, Angola.",
      },
      { name: "author", content: "Catarina Make-Up & Hair" },
      { property: "og:site_name", content: "Catarina Make-Up & Hair" },
      { property: "og:locale", content: "pt_AO" },
      { property: "og:title", content: "Catarina Make-Up & Hair | Maquilhagem e Penteados em Luanda" },
      {
        property: "og:description",
        content:
          "Maquilhagem profissional e penteados para noivas, cerimónias e ocasiões especiais em Luanda, Angola.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Montserrat:wght@400;500;600&display=swap",
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-xs focus:text-primary-foreground"
        >
          Saltar para o conteúdo
        </a>
        <Header />
        <main id="conteudo">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </main>
        <Footer />
        <WhatsAppFloatingButton />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
