import type { Metadata } from "next";
import { DashboardView } from "@/components/features/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your personal space for translations, saved items and account preferences.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
