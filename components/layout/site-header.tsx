"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";
import { navigationItems, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-background/88 backdrop-blur-xl">
      <div className="site-container flex min-h-[78px] items-center justify-between gap-4">
        <Link href="/" className="group inline-flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 bg-charcoal text-sm font-semibold uppercase tracking-[0.34em] text-white shadow-soft">
            AU
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-charcoal">{siteConfig.name}</p>
            <p className="text-xs uppercase tracking-[0.3em] text-charcoal/55">
              Premium salon studio
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium text-charcoal/70 hover:text-charcoal",
                  isActive && "text-charcoal"
                )}
              >
                <span className="relative">
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-2 left-0 h-px w-full bg-gold transition-opacity",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  />
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 text-sm text-charcoal/75 hover:text-charcoal"
          >
            <PhoneIcon className="h-4 w-4" />
            {siteConfig.phone}
          </a>
          <Link href="/book" className={buttonVariants({ size: "md" })}>
            Book Appointment
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line/80 bg-white/80 text-charcoal md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen ? (
        <div className="border-t border-line/70 bg-background/95 md:hidden">
          <div className="site-container py-5">
            <nav className="flex flex-col gap-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-2xl px-4 py-3 text-sm font-medium text-charcoal/80 hover:bg-white/80 hover:text-charcoal",
                    pathname === item.href && "bg-white text-charcoal shadow-soft"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className={buttonVariants({ variant: "secondary", size: "md", fullWidth: true })}
              >
                Call {siteConfig.phone}
              </a>
              <Link
                href="/book"
                className={buttonVariants({ size: "md", fullWidth: true })}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
