import type { Metadata } from "next";
import { AuthForm } from "@/components/features/auth-form";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Create a verbball account to sync saved translations and preferences.",
};

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
