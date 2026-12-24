import type { Metadata } from "next";
import {
  IBM_Plex_Mono,
  Instrument_Serif,
  Noto_Sans,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { AmbientBackground } from "@/components/effects/ambient-background";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { designConfig } from "@/config/design";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

// Noto Sans covers Yoruba and Igbo diacritics (latin-ext / vietnamese subsets).
const noto = Noto_Sans({
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
  variable: "--font-noto",
});

// Instrument Serif lends editorial personality to display accents.
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument",
});

// IBM Plex Mono provides crisp, restrained metadata labels.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: {
    default: "verbball — African Languages. Understood.",
    template: "%s | verbball",
  },
  description:
    "Translate African languages with more context, culture and meaning. From everyday conversations to traditional expressions, understand what people really mean.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${noto.variable} ${instrument.variable} ${plexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cobalt-500 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to main content
        </a>
        <div className="relative flex min-h-screen flex-col">
          {designConfig.effects.enabled ? (
            <AmbientBackground
              position="top"
              grid
              noise
              className="fixed -z-10 opacity-80"
            />
          ) : null}
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
