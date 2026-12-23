import { createFileRoute } from "@tanstack/react-router";

import { PujaListPage } from "@/components/puja/PujaListPage";

// Every pooja, grouped; each card opens /puja/<slug>.
// Rates, photos and text live in src/data/pujas.ts.
export const Route = createFileRoute("/puja")({
  head: () => ({
    meta: [
      { title: "समस्त पूजा, हवन एवं अनुष्ठान · माँ पीताम्बरा बगलामुखी मंदिर, उज्जैन" },
      {
        name: "description",
        content:
          "माँ पीताम्बरा बगलामुखी मंदिर, उज्जैन में संपन्न होने वाले दिव्य अनुष्ठान, महायज्ञ, हवन एवं विशेष साधनाएँ, दक्षिणा सहित।",
      },
    ],
  }),
  component: PujaListPage,
});
