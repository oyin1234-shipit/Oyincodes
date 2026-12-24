import type { Metadata } from "next";
import { CheckoutView } from "@/components/features/checkout-view";

export const metadata: Metadata = {
  title: "Checkout status",
  description:
    "Planned checkout flow. No price is shown, no payment is started and no card details are collected.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
