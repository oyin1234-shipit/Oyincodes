"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Lock, Mail, UserRound } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { UnavailablePanel } from "@/components/features/pending-service";

interface AuthFormProps {
  mode: "login" | "register";
}

const inputClass =
  "w-full rounded-xl border border-navy-200 bg-white py-2.5 pl-10 pr-3 text-sm text-navy-900 placeholder:text-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral-500 disabled:cursor-not-allowed disabled:bg-ivory-50 disabled:text-muted";

export function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register";
  const title = isRegister ? "Create an account" : "Log in";
  const description = isRegister
    ? "Register to save translation history, manage a subscription and sync your language preferences across devices."
    : "Account access for saved translations, synced preferences and subscription management. Basic translation will remain available without an account.";

  return (
    <Container className="py-10 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 focus-visible:outline-none focus-visible:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>

      <div className="mx-auto mt-6 max-w-lg">
        <Badge tone="coral" className="gap-1.5">
          <Clock className="h-3 w-3" aria-hidden="true" />
          UI ready · Authentication backend required
        </Badge>
        <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-navy-900 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">{description}</p>

        <Card className="mt-8 p-6 sm:p-8">
          <div className="space-y-5">
            <UnavailablePanel
              title="Accounts are not available in this browser-only build"
              description="Authentication and user management require an external backend. This form is a preview of the interface; no credentials are collected, stored or sent."
              details={[
                "Email and password authentication",
                "Google sign-in",
                "Email verification and password recovery",
              ]}
            />

            <form
              aria-label={title}
              onSubmit={(event) => event.preventDefault()}
              className="space-y-4"
            >
              {isRegister ? (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    Name
                  </label>
                  <div className="relative mt-1.5">
                    <UserRound
                      className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted"
                      aria-hidden="true"
                    />
                    <input
                      id="auth-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      disabled
                      className={inputClass}
                    />
                  </div>
                </div>
              ) : null}

              <div>
                <label
                  htmlFor="auth-email"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Email address
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    disabled
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Password
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-password"
                    name="password"
                    type="password"
                    autoComplete={
                      isRegister ? "new-password" : "current-password"
                    }
                    placeholder="••••••••"
                    disabled
                    className={inputClass}
                  />
                </div>
                {isRegister ? (
                  <p className="mt-1.5 text-xs text-muted">
                    Use a strong, unique password. Password rules will be
                    enforced when authentication is connected.
                  </p>
                ) : null}
              </div>

              <Button
                type="submit"
                size="lg"
                disabled
                className="w-full"
                title="Authentication backend is required"
              >
                {isRegister ? "Create account" : "Log in"}
              </Button>
            </form>

            <div className="relative flex items-center gap-3">
              <span className="h-px flex-1 bg-navy-100" aria-hidden="true" />
              <span className="text-xs uppercase tracking-wider text-muted">or</span>
              <span className="h-px flex-1 bg-navy-100" aria-hidden="true" />
            </div>

            <Button
              variant="outline"
              size="lg"
              disabled
              className="w-full"
              title="Google sign-in backend is required"
            >
              Continue with Google
            </Button>

            <p className="text-center text-sm text-muted">
              {isRegister ? (
                <>
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-navy-800 hover:underline"
                  >
                    Log in
                  </Link>
                </>
              ) : (
                <>
                  New to verbball?{" "}
                  <Link
                    href="/register"
                    className="font-semibold text-navy-800 hover:underline"
                  >
                    Create an account
                  </Link>
                </>
              )}
            </p>
          </div>
        </Card>

        <Alert tone="info" title="Using verbball without an account" className="mt-6">
          Your translator draft and private notes stay in this browser&apos;s
          local storage. Live translation, synced history and subscriptions
          require an external API or backend. No usage limits or subscription
          prices are shown until those systems are implemented.
        </Alert>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/translator" className={buttonStyles("primary", "md")}>
            Go to Translator
          </Link>
          <Link href="/dashboard" className={buttonStyles("outline", "md")}>
            View Dashboard
          </Link>
        </div>
      </div>
    </Container>
  );
}
