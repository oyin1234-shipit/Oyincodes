export interface PlanComparisonRow {
  capability: string;
  free: string;
  premium: string;
}

/**
 * Qualitative capability comparison only. Prices and numeric allowances are
 * administrator-configured on the server and are never hardcoded here.
 */
export const PLAN_COMPARISON: readonly PlanComparisonRow[] = [
  {
    capability: "Basic text translation",
    free: "Included",
    premium: "Included",
  },
  {
    capability: "Daily translation allowance",
    free: "Daily allowance",
    premium: "Higher allowance (fair-use)",
  },
  {
    capability: "Slang & proverb interpretation",
    free: "Basic",
    premium: "Advanced & detailed",
  },
  {
    capability: "Voice & image translation",
    free: "Limited access",
    premium: "Higher allowance",
  },
  {
    capability: "Translation history & saved items",
    free: "Not included",
    premium: "Included",
  },
  {
    capability: "Extended conversation mode",
    free: "Not included",
    premium: "Included",
  },
  {
    capability: "Priority processing",
    free: "Standard",
    premium: "Where available",
  },
] as const;
