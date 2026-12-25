import type { TranslateResult } from "@/lib/translate-validation";

interface MeaningBreakdownProps {
  result: TranslateResult;
  surface?: "light" | "dark";
  className?: string;
}

/**
 * Editorial breakdown of a live translation result.
 * Never contains hardcoded interpretations — every line comes from the server API.
 */
export function MeaningBreakdown({
  result,
  surface = "light",
  className = "",
}: MeaningBreakdownProps) {
  const dark = surface === "dark";
  const breakdown = result.breakdown;

  const rows: readonly { label: string; value: string | null }[] = breakdown
    ? [
        { label: "Literal meaning", value: breakdown.literal },
        { label: "Natural meaning", value: breakdown.natural },
        { label: "Tone", value: breakdown.tone },
        { label: "Cultural context", value: breakdown.culturalContext },
        { label: "Alternative interpretation", value: breakdown.alternative },
      ]
    : [{ label: "Context note", value: result.contextNotes }];

  const visible = rows.filter((row) => row.value);

  if (visible.length === 0) return null;

  return (
    <dl
      className={`divide-y ${
        dark ? "divide-navy-700" : "divide-navy-100"
      } border-t ${dark ? "border-navy-700" : "border-navy-100"} ${className}`}
    >
      {visible.map((row) => (
        <div
          key={row.label}
          className="grid gap-1.5 py-3 sm:grid-cols-[10.5rem_1fr] sm:gap-4"
        >
          <dt
            className={`tech-label ${
              dark ? "text-coral-300" : "text-coral-600"
            }`}
          >
            {row.label}
          </dt>
          <dd
            className={`text-sm leading-relaxed ${
              dark ? "text-ivory-100/85" : "text-navy-900"
            }`}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
