"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/layout/brand-mark";
import { Container } from "@/components/ui/container";
import { buttonStyles } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { PRIMARY_NAV } from "@/lib/navigation";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ease-smooth ${
        scrolled || menuOpen
          ? "border-navy-200 bg-ivory-100 shadow-subtle"
          : "border-navy-100/70 bg-ivory-100/95"
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-md text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500"
            onClick={() => setMenuOpen(false)}
          >
            <BrandMark className="h-8 w-8" />
            <span className="text-[18px] font-bold tracking-[-0.045em]">
              verbball
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {PRIMARY_NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-md px-3 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500 ${
                    active
                      ? "text-cobalt-700"
                      : "text-navy-700 hover:text-cobalt-700"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-[20px] h-[2px] bg-cobalt-500"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <Link
              href="/login"
              className="link-underline text-[13px] font-semibold text-navy-800 hover:text-cobalt-700"
            >
              {siteConfig.nav.login}
            </Link>
            <Link
              href="/translator"
              className={`${buttonStyles("primary", "sm")} !px-4 !py-2.5`}
            >
              {siteConfig.nav.cta}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-navy-200 text-navy-900 transition-colors hover:border-cobalt-500 hover:text-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <div
          id="mobile-navigation"
          className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-smooth lg:hidden ${
            menuOpen ? "max-h-[40rem] opacity-100" : "max-h-0 opacity-0"
          }`}
          aria-hidden={!menuOpen}
        >
          <nav
            aria-label="Mobile navigation"
            className="border-t border-navy-100 py-4"
          >
            <div className="flex flex-col gap-0.5">
              {PRIMARY_NAV.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-md px-3 py-3 text-base font-semibold ${
                    pathname === item.href
                      ? "bg-cobalt-50 text-cobalt-700"
                      : "text-navy-900 hover:bg-ivory-200"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="tech-label text-muted/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-navy-100 pt-4">
                <Link
                  href="/login"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-semibold text-navy-800 hover:bg-ivory-200"
                >
                  {siteConfig.nav.login}
                </Link>
                <Link
                  href="/translator"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className={buttonStyles("primary", "md")}
                >
                  {siteConfig.nav.cta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </Container>
    </header>
  );
}
