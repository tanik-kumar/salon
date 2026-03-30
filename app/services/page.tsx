import type { Metadata } from "next";

import { ServiceCard } from "@/components/home/service-card";
import { PageHero } from "@/components/ui/page-hero";
import { SectionShell } from "@/components/ui/section-shell";
import { serviceCategories } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Aura Unisex Salon services including haircuts, hair spa, beard grooming, facials, manicure, bridal packages, hair coloring, and threading."
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Clear service menu with luxury presentation and straightforward pricing"
        description="The service page is built to make decisions easy. Categories are grouped cleanly, prices are shown as starting points, and durations help clients book with confidence."
        primaryHref="/book"
        primaryLabel="Book Appointment"
        secondaryHref="/contact"
        secondaryLabel="Ask a Question"
        aside={
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-charcoal">What’s included</h2>
            <div className="space-y-3 text-sm leading-7 text-charcoal/72">
              <p>Starting price visibility.</p>
              <p>Estimated duration for planning appointments.</p>
              <p>Service categories prepared for future filtering, search, and admin management.</p>
            </div>
          </div>
        }
      />

      {serviceCategories.map((category) => (
        <SectionShell
          key={category.name}
          eyebrow={category.name}
          title={category.name}
          description={category.description}
          className="py-10 first:pt-0"
        >
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {category.services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </SectionShell>
      ))}
    </>
  );
}
