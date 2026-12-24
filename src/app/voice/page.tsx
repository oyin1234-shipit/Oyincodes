import type { Metadata } from "next";
import { VoiceView } from "@/components/features/voice-view";

export const metadata: Metadata = {
  title: "Voice Translator",
  description:
    "Planned language-gated voice translation. Requires an external speech service and verified languages.",
};

export default function VoicePage() {
  return <VoiceView />;
}
