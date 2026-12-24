import type { Metadata } from "next";
import { PronunciationView } from "@/components/features/pronunciation-view";

export const metadata: Metadata = {
  title: "Pronunciation Guidance",
  description:
    "Planned phonetic guidance and audio support for supported African languages. Requires an external speech service.",
};

export default function PronunciationPage() {
  return <PronunciationView />;
}
