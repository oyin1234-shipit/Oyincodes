import type { Metadata } from "next";
import { VoiceView } from "@/components/features/voice-view";

export const metadata: Metadata = {
  title: "Voice Translator",
  description:
    "Planned language-gated voice translation for verified languages.",
};

export default function VoicePage() {
  return <VoiceView />;
}
