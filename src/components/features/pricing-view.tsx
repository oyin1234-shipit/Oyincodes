"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  CreditCard,
  ShieldCheck,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { UnavailablePanel } from "@/components/features/pending-service";
import { PLAN_COMPARISON } from "@/lib/plans";

const PLANS = [
  {
    id: "free",
    name: "Free",
    description: "Essential translation for everyday exploration.",
    highlights: [
      "Basic text translation across supported languages",
      "Context-aware phrasing where available",
      "A daily allowance configured by the service operator",
    ],
    cta: "Continue with Free",
  },
  {
    id: "premium",
    name: "Premium",
    description: "Deeper context and capacity for frequent users.",
    highlights: [
      "Higher service-configured translation allowance",
      "Deeper slang, proverb and idiom interpretation",
      "History, saved items and extended conversation mode",
    ],
    cta: "Choose Premium",
  },
] as const;

export function PricingView() {
  return (
    <Container className="py-10 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 focus-visible:outline-none focus-visible:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>

      <div className="mt-6 max-w-2xl">
        <Badge tone="coral" className="gap-1.5">
          <Clock className="h-3 w-3" aria-hidden="true" />
          UI ready · Plans &amp; billing backend required
        </Badge>
        <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-navy-900 sm:text-5xl">
          Free to start, room to grow
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Compare the planned Free and Premium capabilities. Prices, allowances
          and checkout require an external billing integration — no prices or
          numeric limits are hardcoded in this interface.
        </p>
      </div>

      <div className="mt-8 space-y-6">
        <UnavailablePanel
          title="Plans, limits and checkout are not active yet"
          description="Plan pricing, usage enforcement and payment checkout require an external backend. This page previews the interface only; no price, allowance or payment is presented or collected."
          details={[
            "Prices and allowances configured by the service operator",
            "Server-side usage enforcement",
            "Payment sessions with verified webhooks",
          ]}
        />

        <div className="grid gap-5 md:grid-cols-2">
          {PLANS.map((plan) => (
            <Card
              key={plan.id}
              className={`flex flex-col p-6 sm:p-7 ${
                plan.id === "premium" ? "ring-1 ring-navy-200" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-navy-900">
                  {plan.name}
                </h2>
                <Badge tone={plan.id === "premium" ? "navy" : "neutral"}>
                  {plan.id === "premium" ? "Planned upgrade" : "Planned"}
                </Badge>
              </div>
              <p className="mt-2 text-sm text-muted">{plan.description}</p>
              <p className="mt-5 rounded-xl border border-dashed border-navy-200 bg-ivory-50 px-4 py-3 text-sm font-medium text-navy-800">
                Price: not yet configured
              </p>
              <ul className="mt-5 flex-1 space-y-2.5 text-sm text-muted">
                {plan.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-navy-700"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.id === "premium" ? "primary" : "outline"}
                size="lg"
                disabled
                className="mt-6 w-full"
                title="Accounts, plan configuration and checkout require a backend"
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>

        <Card className="overflow-hidden">
          <div className="border-b border-navy-100 bg-ivory-50 px-5 py-4">
            <h2 className="text-base font-semibold text-navy-900">
              Qualitative capability comparison
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <caption className="sr-only">
                Comparison of Free and Premium plan capabilities
              </caption>
              <thead className="bg-ivory-100 text-navy-900">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Capability
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Free
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Premium
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100">
                {PLAN_COMPARISON.map((row) => (
                  <tr key={row.capability}>
                    <th
                      scope="row"
                      className="px-5 py-3.5 font-medium text-navy-900"
                    >
                      {row.capability}
                    </th>
                    <td className="px-5 py-3.5 text-muted">{row.free}</td>
                    <td className="px-5 py-3.5 font-medium text-navy-800">
                      {row.premium}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Alert tone="info" title="Secure payments require an external provider">
          When billing is connected, checkout will be handled by the payment
          provider; verbball never collects card details in this browser build.
          This page never simulates a purchase.
        </Alert>

        <div className="flex flex-wrap gap-3">
          <Link href="/translator" className={buttonStyles("primary", "md")}>
            Open Translator
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/checkout" className={buttonStyles("outline", "md")}>
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            View checkout status
          </Link>
        </div>
      </div>
    </Container>
  );
}
