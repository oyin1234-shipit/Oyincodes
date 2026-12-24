"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Clock,
  Coins,
  Languages,
  LockKeyhole,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import {
  EmptyState,
  UnavailablePanel,
} from "@/components/features/pending-service";

const OVERVIEW_METRICS = [
  { label: "Users", note: "Requires admin auth and database" },
  { label: "Translation requests", note: "Requires metering backend" },
  { label: "Average feedback rating", note: "Requires connected feedback store" },
  { label: "AI expenditure", note: "Requires provider cost reporting" },
] as const;

const ADMIN_AREAS = [
  {
    title: "Users & roles",
    icon: Users,
    description:
      "Admin-only authentication, role management and account deletion requests enforced with database row-level security.",
  },
  {
    title: "Plans & limits",
    icon: SlidersHorizontal,
    description:
      "Administrator-configured prices, allowances and fair-use rules. No amounts or numeric limits are hardcoded in this UI.",
  },
  {
    title: "Languages & pair quality",
    icon: Languages,
    description:
      "Manage language and language-pair capability flags. All active pairs remain unevaluated until competent speakers review them.",
  },
  {
    title: "Feedback & errors",
    icon: BarChart3,
    description:
      "Aggregated ratings and error trends without storing user source text. Only anonymised development metadata is collected today.",
  },
  {
    title: "AI cost monitoring",
    icon: Coins,
    description:
      "Provider usage and expenditure tracking tied to verified billing data. No cost figures are estimated or displayed here.",
  },
  {
    title: "System configuration",
    icon: Settings2,
    description:
      "Provider selection, timeouts and feature flags controlled by the external service. Secrets always remain outside the frontend.",
  },
] as const;

export function AdminView() {
  return (
    <Container className="py-10 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 focus-visible:outline-none focus-visible:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>

      <div className="mt-6 max-w-3xl">
        <Badge tone="coral" className="gap-1.5">
          <Clock className="h-3 w-3" aria-hidden="true" />
          UI ready · External backend required
        </Badge>
        <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-navy-900 sm:text-5xl">
          Admin Dashboard
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Administrative controls for users, translation requests, subscription
          plans, configurable limits, languages, feedback and AI expenditure.
          This page previews the layout only — no metrics or costs are shown.
        </p>
      </div>

      <div className="mt-8">
        <div className="space-y-6">
          <UnavailablePanel
            title="Admin analytics and controls are not connected yet"
            description="There is no admin authentication, metrics database or AI cost reporting backend. No user counts, request volumes, ratings, charts or expenditure figures are displayed or invented."
            details={[
              "Admin-only access enforced by the external service with role checks",
              "Real usage, feedback and error metrics from connected storage",
              "Verified provider cost reporting and plan configuration",
            ]}
          />

          <div>
            <h2 className="text-base font-semibold text-navy-900">
              Overview
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {OVERVIEW_METRICS.map((metric) => (
                <Card key={metric.label} className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {metric.label}
                  </p>
                  <p
                    className="mt-2 text-2xl font-bold text-navy-900"
                    aria-label="Not connected"
                  >
                    —
                  </p>
                  <p className="mt-1 text-xs text-muted">{metric.note}</p>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-base font-semibold text-navy-900">
              Planned admin areas
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {ADMIN_AREAS.map((area) => {
                const Icon = area.icon;
                return (
                  <Card key={area.title} className="p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                      <Icon
                        className="h-4 w-4 text-navy-700"
                        aria-hidden="true"
                      />
                      {area.title}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {area.description}
                    </p>
                    <Badge tone="neutral" className="mt-4">
                      Pending
                    </Badge>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="p-6">
              <h2 className="flex items-center gap-2 text-base font-semibold text-navy-900">
                <BarChart3
                  className="h-4 w-4 text-navy-700"
                  aria-hidden="true"
                />
                Analytics
              </h2>
              <div className="mt-4">
                <EmptyState
                  title="No analytics shown"
                  description="Charts and aggregates appear only after an authenticated admin backend is connected. Zero values are never used to imply measured activity."
                />
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="flex items-center gap-2 text-base font-semibold text-navy-900">
                <Coins
                  className="h-4 w-4 text-navy-700"
                  aria-hidden="true"
                />
                AI cost monitoring
              </h2>
              <div className="mt-4">
                <EmptyState
                  title="No cost data shown"
                  description="Provider token usage and expenditure require verified billing and AI provider reporting. No cost figures are estimated or fabricated."
                />
              </div>
            </Card>
          </div>

          <Alert tone="info" title="Access and privacy">
            <p className="flex items-start gap-2">
              <LockKeyhole
                className="mt-0.5 h-4 w-4 shrink-0 text-navy-700"
                aria-hidden="true"
              />
              <span>
                No admin credentials are collected here. The current
                translation endpoint does not store source text; optional
                development feedback stores ratings and comments only.
              </span>
            </p>
          </Alert>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/translator"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:underline"
            >
              <Languages className="h-4 w-4" aria-hidden="true" />
              Open Translator
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/#plans"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:underline"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Review plans
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}
