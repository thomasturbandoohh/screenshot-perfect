import { createFileRoute } from "@tanstack/react-router";

import { Gallery } from "@/components/site/Gallery";
import { PageIntro } from "@/components/site/PageIntro";

const title = "Galeria de Maquilhagem e Penteados | Catarina Make-Up & Hair, Luanda";
const description =
  "Fotografias reais de maquilhagem de noivas, maquilhagem para eventos e penteados realizados pela Catarina Make-Up & Hair em Luanda.";

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro
        eyebrow="Galeria"
        title={<span className="uppercase tracking-[0.02em]">Beleza que fala por si.</span>}
        description="Fotografias reais de clientes e de trabalhos realizados pela Catarina. Toca numa fotografia para a ampliar."
      />
      <Gallery showHeading={false} />
    </>
  );
}
