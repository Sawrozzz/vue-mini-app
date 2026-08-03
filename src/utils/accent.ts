/**
 * Two accents carry the whole UI: `brand` marks anything going through the
 * platform SDK, `neutral` marks the plain-web fallback beside it.
 */
export type Accent = "brand" | "neutral";

export interface AccentStyles {
  chip: string;
  button: string;
  loader: string;
  icon: string;
}

export function accentStyles(accent: Accent): AccentStyles {
  if (accent === "brand") {
    return {
      chip: "border-brand-100 bg-brand-50 text-brand-700",
      button: "btn-brand",
      loader: "text-brand-500",
      icon: "bg-brand-50 text-brand-600",
    };
  }
  return {
    chip: "border-line bg-ink-50 text-ink-600",
    button: "btn-neutral",
    loader: "text-ink-400",
    icon: "bg-ink-100 text-ink-600",
  };
}
