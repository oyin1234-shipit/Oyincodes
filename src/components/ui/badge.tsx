import type { ReactNode } from "react";

export type BadgeTone = "navy" | "coral" | "cobalt" | "neutral";

const tones: Record<BadgeTone, string> = {
  navy: "bg-navy-50 text-navy-800 border-navy-100",
  cobalt: "bg-cobalt-50 text-cobalt-700 border-cobalt-100",
  coral: "bg-coral-50 text-coral-700 border-coral-100",
  neutral: "bg-ivory-100 text-muted border-ivory-200",
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export function Badge({ children, tone = "navy", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.09em] ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
