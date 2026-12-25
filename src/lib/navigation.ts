export interface NavItem {
  label: string;
  href: string;
  available: boolean;
}

/** Focused primary navigation: core experiences plus in-page explainers. */
export const PRIMARY_NAV: readonly NavItem[] = [
  { label: "Translator", href: "/translator", available: true },
  { label: "Slang", href: "/slang", available: true },
  { label: "Proverbs", href: "/proverbs", available: true },
  { label: "How it works", href: "/#how-it-works", available: true },
  { label: "FAQ", href: "/#faq", available: true },
] as const;

/** Every UI route remains reachable from the footer. */
export const FOOTER_NAV: readonly NavItem[] = [
  ...PRIMARY_NAV,
  { label: "Voice", href: "/voice", available: true },
  { label: "Image", href: "/image", available: true },
  { label: "Pronunciation", href: "/pronunciation", available: true },
  { label: "Conversation", href: "/conversation", available: true },
  { label: "History", href: "/history", available: true },
  { label: "Saved", href: "/saved", available: true },
  { label: "Pricing", href: "/pricing", available: true },
  { label: "Log in", href: "/login", available: true },
  { label: "Register", href: "/register", available: true },
  { label: "Dashboard", href: "/dashboard", available: true },
  { label: "Checkout", href: "/checkout", available: true },
  { label: "Admin", href: "/admin", available: false },
] as const;

export const FOOTER_GROUPS: readonly {
  title: string;
  items: readonly { label: string; href: string }[];
}[] = [
  {
    title: "Explore",
    items: [
      { label: "Translator", href: "/translator" },
      { label: "Slang interpreter", href: "/slang" },
      { label: "Proverb interpreter", href: "/proverbs" },
      { label: "Languages", href: "/#languages" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "More surfaces",
    items: [
      { label: "Voice", href: "/voice" },
      { label: "Pronunciation", href: "/pronunciation" },
      { label: "Image", href: "/image" },
      { label: "Conversation", href: "/conversation" },
      { label: "History", href: "/history" },
      { label: "Saved", href: "/saved" },
    ],
  },
  {
    title: "Account & access",
    items: [
      { label: "Pricing", href: "/pricing" },
      { label: "Log in", href: "/login" },
      { label: "Register", href: "/register" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Checkout", href: "/checkout" },
      { label: "Admin", href: "/admin" },
    ],
  },
] as const;
