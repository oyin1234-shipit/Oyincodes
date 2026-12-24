import type { Metadata } from "next";
import { HistoryView } from "@/components/features/history-view";

export const metadata: Metadata = {
  title: "Translation history",
  description: "Review, filter and manage private local notes stored in this browser.",
};

export default function HistoryPage() {
  return <HistoryView />;
}
