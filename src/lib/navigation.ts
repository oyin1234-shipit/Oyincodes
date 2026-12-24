export interface NavItem {
  label: string;
  href: string;
  available: boolean;
}

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: "Translator", href: "/translator", available: true },
  { label: "Slang", href: "/slang", available: true },
  { label: "Proverbs", href: "/proverbs", available: true },
  { label: "Voice", href: "/voice", available: true },
  { label: "Image", href: "/image", available: true },
  { label: "Pricing", href: "/pricing", available: true },
] as const;

export const FOOTER_NAV: readonly NavItem[] = [
  ...PRIMARY_NAV,
  { label: "Conversation", href: "/conversation", available: true },
  { label: "History", href: "/history", available: true },
  { label: "Saved", href: "/saved", available: true },
  { label: "Log in", href: "/login", available: true },
  { label: "Dashboard", href: "/dashboard", available: true },
  { label: "Checkout", href: "/checkout", available: true },
  { label: "Pronunciation", href: "/pronunciation", available: true },
  { label: "Admin", href: "/admin", available: false },
] as const;

export const FOOTER_GROUPS: readonly {
  title: string;
  items: readonly { label: string; href: string }[];
}[] = [
  {
    title: "Platform",
    items: [
      { label: "Translator", href: "/translator" },
      { label: "Slang interpreter", href: "/slang" },
      { label: "Proverb interpreter", href: "/proverbs" },
      { label: "Pronunciation", href: "/pronunciation" },
    ],
  },
  {
    title: "Surfaces",
    items: [
      { label: "Voice", href: "/voice" },
      { label: "Image", href: "/image" },
      { label: "Conversation", href: "/conversation" },
      { label: "Admin", href: "/admin" },
    ],
  },
  {
    title: "Account & access",
    items: [
      { label: "Pricing", href: "/pricing" },
      { label: "Log in", href: "/login" },
      { label: "Register", href: "/register" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "History", href: "/history" },
      { label: "Saved", href: "/saved" },
      { label: "Checkout", href: "/checkout" },
    ],
  },
] as const;
