import type { ReactNode } from "react";
import { Alert } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";

interface UnavailablePanelProps {
  title: string;
  description: string;
  details?: readonly string[];
}

export function UnavailablePanel({
  title,
  description,
  details,
}: UnavailablePanelProps) {
  return (
    <Card className="p-6 sm:p-8" data-testid="unavailable-panel">
      <Alert tone="info" title={title}>
        <p>{description}</p>
        {details && details.length > 0 ? (
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        ) : null}
      </Alert>
    </Card>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-xl border border-dashed border-navy-200 bg-ivory-50/60 px-6 py-10 text-center"
      data-testid="empty-state"
    >
      <h3 className="text-sm font-semibold text-navy-900">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
        {description}
      </p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
