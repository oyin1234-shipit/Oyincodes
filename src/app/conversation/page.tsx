import type { Metadata } from "next";
import { ConversationView } from "@/components/features/conversation-view";

export const metadata: Metadata = {
  title: "Conversation Mode",
  description:
    "Planned two-person translated conversation space. No messages are simulated.",
};

export default function ConversationPage() {
  return <ConversationView />;
}
