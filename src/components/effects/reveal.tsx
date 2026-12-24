import type { ReactNode } from "react";
import { designConfig } from "@/config/design";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "fade";
}

export function Reveal({
  children,
  className = "",
  delay,
  variant = "up",
}: RevealProps) {
  if (!designConfig.effects.reveal) {
    return <div className={className}>{children}</div>;
  }

  const animation = variant === "fade" ? "reveal-fade" : "reveal";
  const style = delay ? { animationDelay: `${delay}ms` } : undefined;

  return (
    <div className={`${animation} ${className}`} style={style}>
      {children}
    </div>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
}

export function Stagger({ children, className = "" }: StaggerProps) {
  return (
    <div
      className={`${designConfig.effects.reveal ? "reveal-stagger" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
