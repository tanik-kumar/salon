import Link from "next/link";

import { ServiceCard } from "@/components/home/service-card";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionShell } from "@/components/ui/section-shell";
import { featuredServices } from "@/data/services";

export function FeaturedServicesSection() {
  return (
    <SectionShell
      eyebrow="Featured Services"
      title="Crafted services built for everyday polish and special moments"
      description="Hair, grooming, treatment, skin, and event services are structured around clean execution, comfort, and a consistently premium finish."
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_320px]">
        {featuredServices.slice(0, 3).map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
        <div className="rounded-[30px] border border-line/70 bg-charcoal p-7 text-white shadow-card">
          <p className="eyebrow border-white/12 bg-white/10 text-white/78">Luxury Routine</p>
          <h3 className="mt-5 text-3xl font-semibold">Need a more tailored visit?</h3>
          <p className="mt-4 text-sm leading-7 text-white/70">
            Browse the full service menu, compare durations and pricing, then book around the
            exact experience you want.
          </p>
          <div className="mt-8 space-y-3 text-sm text-white/72">
            <p>Haircut and styling</p>
            <p>Hair spa and treatment rituals</p>
            <p>Beard, facial, manicure, bridal, and color services</p>
          </div>
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/services"
              className={buttonVariants({
                size: "lg",
                className: "bg-white text-charcoal hover:bg-white/92"
              })}
            >
              View All Services
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/book"
              className={buttonVariants({
                variant: "secondary",
                size: "lg",
                className:
                  "border-white/18 bg-white/8 text-white hover:border-white/28 hover:bg-white/12"
              })}
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
