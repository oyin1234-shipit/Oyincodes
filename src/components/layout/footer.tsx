import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/layout/brand-mark";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { FOOTER_GROUPS } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-900 text-ivory-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rule-grid-dark opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <Container className="relative pt-14 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral-400"
            >
              <BrandMark tone="dark" className="h-9 w-9" />
              <span className="text-xl font-bold tracking-[-0.045em]">
                verbball
              </span>
            </Link>
            <p className="tech-label text-coral-300">
              {siteConfig.brand.byline}
            </p>
            <p className="font-display text-2xl italic text-ivory-200/90">
              {siteConfig.brand.tagline}
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-ivory-200/65">
              {siteConfig.footer.description}
            </p>
            <div className="flex flex-col gap-2.5">
              <Link
                href="/translator"
                className="link-underline tech-label text-coral-300 hover:text-coral-200"
              >
                Open the workspace
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${siteConfig.footer.supportEmail}`}
                className="link-underline tech-label text-ivory-200/70 hover:text-ivory-100"
              >
                Contact support · {siteConfig.footer.supportEmail}
              </a>
            </div>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="tech-label text-ivory-200/50">{group.title}</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-ivory-100/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-navy-800 pt-6 font-mono text-[11px] text-ivory-200/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} verbball · YOR / IGB / HAU / PCM / ENG
          </p>
          <p>{siteConfig.footer.statusLine}</p>
        </div>
      </Container>
    </footer>
  );
}
