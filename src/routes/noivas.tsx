import { createFileRoute } from "@tanstack/react-router";

import { BookingCard } from "@/components/site/BookingCard";
import { BridalSection } from "@/components/site/BridalSection";
import { PageIntro } from "@/components/site/PageIntro";
import { Services } from "@/components/site/Services";
import { services } from "@/data/site";

const bridalServices = services.filter((service) => service.bridal);

const title = "Maquilhagem e Penteados para Noivas em Luanda, Angola | Catarina Make-Up & Hair";
const description =
  "Maquilhagem de noivas e penteados para noivas em Luanda, Angola. Planeia a beleza do teu grande dia com a Catarina Make-Up & Hair.";

export const Route = createFileRoute("/noivas")({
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
        eyebrow="Noivas"
        title="A beleza do teu casamento, pensada contigo."
        description="Da prova de maquilhagem ao dia do casamento, acompanhamos-te para que te sintas tu mesma, no teu melhor."
      />
      <BridalSection />
      <Services
        mode="full"
        items={bridalServices}
        eyebrow="Para noivas"
        title="Serviços para o teu grande dia."
        description="Maquilhagem, penteado e prova, para chegares ao dia com tudo definido."
      />
      <BookingCard initialServiceId="maquilhagem-noivas" />
    </>
  );
}
