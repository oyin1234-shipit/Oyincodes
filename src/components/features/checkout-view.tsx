"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CreditCard,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { UnavailablePanel } from "@/components/features/pending-service";

const CHECKOUT_STEPS = [
  "An authenticated service creates a checkout session using the operator-configured price.",
  "Payment is completed on the external payment provider; verbball never collects or stores card details.",
  "A signature-verified webhook confirms the transaction and updates the subscription.",
  "Usage enforcement applies the new allowance, with free-plan fallback on expiry or cancellation.",
] as const;

export function CheckoutView() {
  return (
    <Container className="py-10 sm:py-14">
      <Link
        href="/pricing"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 focus-visible:outline-none focus-visible:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to plans
      </Link>

      <div className="mt-6 max-w-2xl">
        <Badge tone="coral" className="gap-1.5">
          <Clock className="h-3 w-3" aria-hidden="true" />
          UI ready · Payments backend required
        </Badge>
        <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-navy-900 sm:text-5xl">
          Checkout status
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          This page shows the planned checkout flow. No payment is started, no
          price is shown and no card details are requested.
        </p>
      </div>

      <div className="mt-8">
        <div className="space-y-6">
          <UnavailablePanel
            title="Checkout is not active in this browser-only build"
            description="Billing configuration, checkout sessions and verified payment webhooks require an external backend. No checkout session is created and no simulated purchase can be completed here."
            details={[
              "Prices and subscription terms are operator-configured",
              "Checkout is initiated only by an authenticated service",
              "Webhook signatures are verified before any subscription change",
            ]}
          />

          <div className="grid gap-5 md:grid-cols-2">
            <Card className="p-6">
              <h2 className="flex items-center gap-2 text-base font-semibold text-navy-900">
                <CreditCard
                  className="h-4 w-4 text-navy-700"
                  aria-hidden="true"
                />
                Order summary
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4 border-b border-navy-100 pb-3">
                  <dt className="text-muted">Plan</dt>
                  <dd className="font-medium text-navy-900">
                    Not selected
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-navy-100 pb-3">
                  <dt className="text-muted">Amount</dt>
                  <dd className="font-medium text-navy-900">
                    Not yet configured
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">Payment provider</dt>
                  <dd className="font-medium text-navy-900">
                    External (planned)
                  </dd>
                </div>
              </dl>
              <p className="mt-5 text-xs leading-relaxed text-muted">
                Amounts and allowances come from external configuration when
                billing launches; they are never hardcoded in the frontend.
              </p>
            </Card>

            <Card className="p-6">
              <h2 className="flex items-center gap-2 text-base font-semibold text-navy-900">
                <ShieldCheck
                  className="h-4 w-4 text-navy-700"
                  aria-hidden="true"
                />
                Planned payment flow
              </h2>
              <ol className="mt-4 space-y-3 text-sm text-muted">
                {CHECKOUT_STEPS.map((step, index) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50 text-xs font-semibold text-navy-800">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </Card>
          </div>

          <Alert tone="info" title="No payment information is collected">
            <p className="flex items-start gap-2">
              <LockKeyhole
                className="mt-0.5 h-4 w-4 shrink-0 text-navy-700"
                aria-hidden="true"
              />
              <span>
                The checkout button on the plans page stays disabled until
                billing is connected. When enabled, card entry happens on the
                payment provider&apos;s hosted checkout, never on verbball.
              </span>
            </p>
          </Alert>

          <div className="flex flex-wrap gap-3">
            <Link href="/pricing" className={buttonStyles("primary", "md")}>
              Compare plans
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/dashboard" className={buttonStyles("outline", "md")}>
              Go to dashboard
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}
