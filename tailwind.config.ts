import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/config/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef1f7",
          100: "#dce3f0",
          200: "#bcc8df",
          300: "#8fa1c4",
          400: "#5e749d",
          500: "#3d537c",
          600: "#263c63",
          700: "#1b2d4f",
          800: "#101c36",
          900: "#0a1429",
        },
        cobalt: {
          50: "#eaf0ff",
          100: "#d5e2ff",
          200: "#aec5ff",
          300: "#7ea2ff",
          400: "#4c7bff",
          500: "var(--primary)",
          600: "#1c40c4",
          700: "#16329b",
          800: "#112775",
          900: "#0c1d57",
        },
        ivory: {
          50: "#fbf8f1",
          100: "var(--background)",
          200: "#ede6d8",
          300: "#dcd2be",
        },
        coral: {
          50: "#fef1ed",
          100: "#fcdfda",
          200: "#f9c3b8",
          300: "#f39e8c",
          400: "#ee8169",
          500: "var(--accent)",
          600: "#d6543b",
          700: "#b43e29",
        },
        canvas: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted-foreground)",
        surface: "var(--surface)",
        line: "var(--border)",
      },
      fontFamily: {
        sans: [
          "var(--font-jakarta)",
          "var(--font-noto)",
          "Segoe UI",
          "system-ui",
          "sans-serif",
        ],
        body: [
          "var(--font-noto)",
          "var(--font-jakarta)",
          "Segoe UI",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--font-instrument)",
          "Georgia",
          "serif",
        ],
        mono: [
          "var(--font-plex-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      maxWidth: {
        site: "1360px",
      },
      boxShadow: {
        subtle: "var(--shadow-subtle)",
        soft: "var(--shadow-soft)",
        card: "0 1px 0 rgba(16, 28, 54, 0.06)",
      },
      borderRadius: {
        lg: "var(--radius)",
        xl: "var(--radius-lg)",
        "2xl": "0.75rem",
        "3xl": "1rem",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
