import type { Metadata } from "next";
import { InterpretationView } from "@/components/features/interpretation-view";

export const metadata: Metadata = {
  title: "Slang Explorer",
  description:
    "Planned contextual interpretation for African slang and informal expressions.",
};

export default function SlangPage() {
  return <InterpretationView mode="slang" />;
}
