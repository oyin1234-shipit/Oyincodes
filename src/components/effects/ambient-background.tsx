import { designConfig } from "@/config/design";

interface AmbientBackgroundProps {
  tone?: "light" | "dark";
  position?: "top" | "bottom" | "full";
  grid?: boolean;
  noise?: boolean;
  className?: string;
}

export function AmbientBackground({
  tone = "light",
  position = "top",
  grid = false,
  noise = false,
  className = "",
}: AmbientBackgroundProps) {
  if (!designConfig.effects.enabled) return null;

  const glow = designConfig.effects.ambientGlow
    ? tone === "dark"
      ? "bg-ambient-dark"
      : "bg-ambient-light"
    : "";
  const showGrid = grid && designConfig.effects.grid;
  const showNoise = noise && designConfig.effects.noise;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {glow ? (
        <div
          className={`absolute inset-x-0 ${position === "bottom" ? "bottom-0 h-2/3" : position === "full" ? "inset-0" : "top-0 h-3/4"} ${glow}`}
        />
      ) : null}
      {showGrid ? (
        <div
          className={`absolute inset-0 ${tone === "dark" ? "bg-grid-dark" : "bg-grid-lines"} [mask-image:linear-gradient(to_bottom,black,transparent_85%)]`}
        />
      ) : null}
      {showNoise ? <div className="absolute inset-0 bg-noise opacity-60" /> : null}
    </div>
  );
}
