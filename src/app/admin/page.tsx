import type { Metadata } from "next";
import { AdminView } from "@/components/features/admin-view";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description:
    "Planned admin dashboard for users, plans, language quality, feedback and AI cost monitoring.",
};

export default function AdminPage() {
  return <AdminView />;
}
