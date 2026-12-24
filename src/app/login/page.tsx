import type { Metadata } from "next";
import { AuthForm } from "@/components/features/auth-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Account access for saved translations, preferences and subscriptions.",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
