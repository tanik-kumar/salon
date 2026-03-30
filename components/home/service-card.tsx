import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ClockIcon, ScissorsIcon } from "@/components/ui/icons";
import type { Service } from "@/lib/types";
import { cn, formatCurrency, formatDuration } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
  className?: string;
};

export function ServiceCard({ service, className }: ServiceCardProps) {
  return (
    <article
      className={cn(
        "group rounded-[28px] border border-line/70 bg-white/85 p-6 shadow-soft backdrop-blur hover:-translate-y-1 hover:border-gold/50 hover:shadow-card",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-accent/55 text-charcoal">
          <ScissorsIcon className="h-5 w-5" />
        </span>
        <span className="rounded-full border border-line/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-charcoal/58">
          {service.category}
        </span>
      </div>

      <div className="mt-5">
        <h3 className="text-2xl font-semibold text-charcoal">{service.name}</h3>
        <p className="mt-3 text-sm leading-7 text-charcoal/72">{service.description}</p>
      </div>

      <div className="mt-6 flex items-center gap-4 text-sm text-charcoal/68">
        <span className="font-semibold text-charcoal">{formatCurrency(service.priceFrom)}</span>
        <span className="inline-flex items-center gap-2">
          <ClockIcon className="h-4 w-4" />
          {formatDuration(service.durationMinutes)}
        </span>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-charcoal/56">Starting from</p>
        <Link href="/book" className={buttonVariants({ variant: "secondary", size: "sm" })}>
          Book this service
        </Link>
      </div>
    </article>
  );
}
