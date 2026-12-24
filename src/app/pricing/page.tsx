import type { Metadata } from "next";
import { PricingView } from "@/components/features/pricing-view";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Compare the planned Free and Premium capabilities. Prices, allowances and checkout require an external billing service.",
};

export default function PricingPage() {
  return <PricingView />;
}
