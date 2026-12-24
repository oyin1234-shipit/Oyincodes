import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

interface PlannedFeatureProps {
  title: string;
  description: string;
  phase: string;
  capabilities: string[];
}

export function PlannedFeature({
  title,
  description,
  phase,
  capabilities,
}: PlannedFeatureProps) {
  return (
    <Container className="py-12 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 focus-visible:outline-none focus-visible:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>

      <div className="mt-8 max-w-3xl">
        <Badge tone="coral" className="gap-1.5">
          <Clock className="h-3 w-3" aria-hidden="true" />
          Planned · {phase}
        </Badge>
        <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-navy-900 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>
      </div>

      <Card className="mt-8 p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-navy-900">Planned capabilities</h2>
        <ul className="mt-4 grid gap-3 text-sm text-muted sm:grid-cols-2">
          {capabilities.map((capability) => (
            <li key={capability} className="flex items-start gap-2">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral-500"
                aria-hidden="true"
              />
              <span>{capability}</span>
            </li>
          ))}
        </ul>

        <Alert tone="info" title="Not yet available" className="mt-6">
          This page is part of the planned product roadmap. No interactive
          feature is presented here until its external service is connected and
          tested.
        </Alert>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/translator" className={buttonStyles("primary", "md")}>
            Go to Translator
          </Link>
          <Link href="/#platform" className={buttonStyles("outline", "md")}>
            Explore features
          </Link>
        </div>
      </Card>
    </Container>
  );
}
