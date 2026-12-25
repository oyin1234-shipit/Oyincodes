import { ChevronDown } from "lucide-react";
import { LANGUAGES, type LanguageCode } from "@/lib/languages";

export type SourceLanguageValue = LanguageCode | "auto";

interface LanguageSelectProps<T extends SourceLanguageValue> {
  id: string;
  label: string;
  value: T;
  onChange: (value: T) => void;
  allowAutoDetect?: boolean;
  exclude?: SourceLanguageValue;
}

export function LanguageSelect<T extends SourceLanguageValue>({
  id,
  label,
  value,
  onChange,
  allowAutoDetect = false,
  exclude,
}: LanguageSelectProps<T>) {
  const selected = LANGUAGES.find((language) => language.code === value);

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <label htmlFor={id} className="tech-label text-muted">
        {label}
      </label>
      <div className="group relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value as T)}
          className="w-full cursor-pointer appearance-none rounded-md border border-navy-200 bg-surface py-3 pl-3.5 pr-10 text-sm font-semibold text-navy-900 transition-colors hover:border-cobalt-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500"
        >
          {allowAutoDetect ? <option value="auto">Auto-detect</option> : null}
          {LANGUAGES.map((language) => (
            <option
              key={language.code}
              value={language.code}
              disabled={language.code === exclude}
            >
              {language.name} · {language.nativeName}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-500 transition-transform duration-200 ease-smooth group-focus-within:rotate-180"
          aria-hidden="true"
        />
      </div>
      <p className="min-h-[1rem] font-mono text-[10px] uppercase tracking-[0.12em] text-muted/70">
        {value === "auto"
          ? "AUTO-DETECT PREFERENCE"
          : selected
            ? `${selected.code.toUpperCase()} · ${selected.nativeName}`
            : ""}
      </p>
    </div>
  );
}
