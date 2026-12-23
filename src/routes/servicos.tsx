import { createFileRoute } from "@tanstack/react-router";

import { BookingSteps } from "@/components/site/BookingSteps";
import { PageIntro } from "@/components/site/PageIntro";
import { Services } from "@/components/site/Services";

const title = "Serviços de Maquilhagem e Penteados em Luanda | Catarina Make-Up & Hair";
const description =
  "Maquilhagem de noivas, penteados de noivas, maquilhagem para eventos, provas de maquilhagem e pacotes de beleza em Luanda. Marca pelo WhatsApp.";

export const Route = createFileRoute("/servicos")({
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
        eyebrow="Serviços"
        title="Maquilhagem e penteados para os teus momentos."
        description="Escolhe o serviço que procuras e fala connosco: cada pedido é tratado de forma pessoal."
      />
      <Services
        mode="full"
        eyebrow="O que fazemos"
        title="Um serviço para cada ocasião."
        description="Marca directamente pelo WhatsApp ou envia-nos um pedido com os detalhes do teu evento."
      />
      <BookingSteps />
    </>
  );
}
