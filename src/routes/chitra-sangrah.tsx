import { createFileRoute } from "@tanstack/react-router";
import { Gallery } from "@/components/temple/Gallery";

// चित्र संग्रह lives on its own page, reached from the navbar; it is not part
// of the homepage scroll.
export const Route = createFileRoute("/chitra-sangrah")({
  head: () => ({
    meta: [
      { title: "चित्र संग्रह · माँ पीताम्बरा बगलामुखी मंदिर, उज्जैन" },
      {
        name: "description",
        content: "माँ पीताम्बरा बगलामुखी मंदिर, उज्जैन के दर्शन एवं मंदिर परिसर के चित्र।",
      },
    ],
  }),
  component: ChitraSangrahPage,
});

function ChitraSangrahPage() {
  return (
    <main>
      {/* deep band behind the fixed navbar, so its light links stay readable */}
      <div aria-hidden="true" className="h-20 bg-[#3f100b]" />
      <Gallery headingAs="h1" />
    </main>
  );
}
