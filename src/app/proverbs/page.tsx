import type { Metadata } from "next";
import { InterpretationView } from "@/components/features/interpretation-view";

export const metadata: Metadata = {
  title: "Proverb Explorer",
  description:
    "Planned literal and cultural interpretation for African proverbs without invented origin claims. Requires an external API.",
};

export default function ProverbsPage() {
  return <InterpretationView mode="proverbs" />;
}
