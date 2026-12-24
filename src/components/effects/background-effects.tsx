import { designConfig } from "@/config/design";

export type EffectAccent = "primary" | "accent";

interface GlowProps {
  accent?: EffectAccent;
  className?: string;
}

export function Glow({ accent = "accent", className = "" }: GlowProps) {
  if (!designConfig.effects.enabled || !designConfig.effects.ambientGlow) {
    return null;
  }
  const color =
    accent === "accent" ? "bg-cobalt-100/50" : "bg-navy-200/35";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full blur-3xl ${color} ${className}`}
    />
  );
}

interface GridBackgroundProps {
  tone?: "light" | "dark";
  className?: string;
}

export function GridBackground({
  tone = "light",
  className = "",
}: GridBackgroundProps) {
  if (!designConfig.effects.enabled || !designConfig.effects.grid) return null;
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${tone === "dark" ? "bg-grid-dark" : "bg-grid-lines"} ${className}`}
    />
  );
}

export function NoiseOverlay({ className = "" }: { className?: string }) {
  if (!designConfig.effects.enabled || !designConfig.effects.noise) return null;
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 bg-noise opacity-60 ${className}`}
    />
  );
}
