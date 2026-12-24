import type { ReactNode } from "react";
import { Info, TriangleAlert } from "lucide-react";

interface AlertProps {
  children: ReactNode;
  tone?: "info" | "warning";
  title?: string;
  className?: string;
}

export function Alert({
  children,
  tone = "info",
  title,
  className = "",
}: AlertProps) {
  const styles =
    tone === "warning"
      ? "border-coral-200 bg-coral-50 text-navy-900"
      : "border-l-2 border-l-cobalt-500 border-navy-100 bg-ivory-50 text-navy-900";
  const Icon = tone === "warning" ? TriangleAlert : Info;

  return (
    <div
      role={tone === "warning" ? "alert" : "status"}
      className={`flex gap-3 rounded-md border p-4 text-sm leading-relaxed ${styles} ${className}`}
    >
      <Icon
        className={`mt-0.5 h-4 w-4 shrink-0 ${tone === "warning" ? "text-coral-600" : "text-cobalt-600"}`}
        aria-hidden="true"
      />
      <div className="space-y-1">
        {title ? <p className="font-semibold text-navy-900">{title}</p> : null}
        <div className="text-muted">{children}</div>
      </div>
    </div>
  );
}
