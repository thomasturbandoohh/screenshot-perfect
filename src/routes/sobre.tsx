import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { BookingSteps } from "@/components/site/BookingSteps";
import { PageIntro } from "@/components/site/PageIntro";
import { Testimonials } from "@/components/site/Testimonials";

const title = "Sobre | Catarina Make-Up & Hair, Luanda";
const description =
  "Conhece a Catarina Make-Up & Hair: maquilhagem e penteados em Luanda, com arte, elegância e dedicação a cada cliente.";

export const Route = createFileRoute("/sobre")({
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
        eyebrow="Sobre"
        title="A marca por detrás de cada visual."
        description="Elegância, confiança e delicadeza em cada detalhe, para noivas e para todas as mulheres que querem brilhar numa ocasião especial."
      />
      <About />
      <BookingSteps />
      <Testimonials />
    </>
  );
}
