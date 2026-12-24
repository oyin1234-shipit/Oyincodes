import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  id?: string;
  accent?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
  accent,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow ? (
        <p className="tech-label mb-4 text-cobalt-600">{eyebrow}</p>
      ) : null}
      <h2
        id={id}
        className="text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-navy-900 sm:text-4xl lg:text-5xl"
      >
        {title}{" "}
        {accent ? (
          <span className="font-display font-normal italic text-coral-600">
            {accent}
          </span>
        ) : null}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
