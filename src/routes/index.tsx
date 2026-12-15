import { createFileRoute } from "@tanstack/react-router";

import { ViabilizaLandingPage } from "@/components/viabiliza/landing-page";

const title = "Viabiliza — Descubra quanto sobra de lucro na sua clínica";
const description =
  "DRE e fluxo de caixa com IA para clínicas odontológicas. Transforme extratos em números claros e teste a Viabiliza grátis por 7 dias.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: "Viabiliza" },
      { property: "og:site_name", content: "Viabiliza" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: ViabilizaLandingPage,
});
