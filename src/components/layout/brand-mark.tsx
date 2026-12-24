interface BrandMarkProps {
  tone?: "light" | "dark";
  className?: string;
  labelled?: boolean;
}

/**
 * Concept 1 — "The Thread / Exchange Knot".
 * One continuous stroke weaves an asymmetric knot with two open ends;
 * the coral terminal point marks the hand-off of meaning.
 * Original geometry created for verbball, not sourced from an icon library.
 */
export function BrandMark({
  tone = "light",
  className = "h-8 w-8",
  labelled = false,
}: BrandMarkProps) {
  const stroke = tone === "dark" ? "#f7f3ea" : "#2450e8";
  const dot = "#e86a50";

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      role={labelled ? "img" : undefined}
      aria-label={labelled ? "verbball" : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      <path
        d="M10 44 C10 27 22 16 35 19 C47 22 50 36 40 42 C30 48 21 40 27 31 C33 22 44 24 50 33"
        stroke={stroke}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="54" cy="36" r="4" fill={dot} />
    </svg>
  );
}
