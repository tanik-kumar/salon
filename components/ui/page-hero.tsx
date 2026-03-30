import type { ReactNode } from "react";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  aside?: ReactNode;
};

function ActionLink({
  href,
  className,
  children
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  aside
}: PageHeroProps) {
  return (
    <section className="section-shell pt-12 sm:pt-16">
      <div className="site-container">
        <div className="section-panel overflow-hidden bg-paper-glow">
          <div className="grid gap-10 px-6 py-10 sm:px-8 md:px-10 md:py-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:items-center">
            <div>
              <span className="eyebrow">{eyebrow}</span>
              <h1 className="mt-5 text-4xl font-semibold leading-tight text-charcoal sm:text-5xl lg:text-6xl">
                {title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-charcoal/72 sm:text-lg">
                {description}
              </p>
              {(primaryHref || secondaryHref) && (
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {primaryHref && primaryLabel ? (
                    <ActionLink
                      href={primaryHref}
                      className={buttonVariants({ size: "lg" })}
                    >
                      {primaryLabel}
                      <ArrowRightIcon className="h-4 w-4" />
                    </ActionLink>
                  ) : null}
                  {secondaryHref && secondaryLabel ? (
                    <ActionLink
                      href={secondaryHref}
                      className={buttonVariants({ variant: "secondary", size: "lg" })}
                    >
                      {secondaryLabel}
                    </ActionLink>
                  ) : null}
                </div>
              )}
            </div>
            <div
              className={cn(
                "rounded-[28px] border border-line/70 bg-white/70 p-6 shadow-soft backdrop-blur",
                !aside && "hidden"
              )}
            >
              {aside}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
