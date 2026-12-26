import type { Metadata } from "next";
import { PricingView } from "@/components/features/pricing-view";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Compare the planned Free and Premium capabilities.",
};

export default function PricingPage() {
  return <PricingView />;
}
