import type { Metadata } from "next";
import { SavedView } from "@/components/features/saved-view";

export const metadata: Metadata = {
  title: "Saved translations",
  description: "Keep and organise private local notes in this browser.",
};

export default function SavedPage() {
  return <SavedView />;
}
