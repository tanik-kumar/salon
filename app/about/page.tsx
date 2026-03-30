import type { Metadata } from "next";

import { ExpertsSection } from "@/components/home/experts-section";
import { PageHero } from "@/components/ui/page-hero";
import { SectionShell } from "@/components/ui/section-shell";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Aura Unisex Salon, our mission, hygiene standards, stylist expertise, and the premium salon care philosophy behind every appointment."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Aura"
        title="A premium salon studio built around trust, taste, and consistent care"
        description="Aura Unisex Salon blends luxury atmosphere with grounded service standards. The brand is designed for clients who want beautiful results without the chaos, guesswork, or generic salon experience."
        primaryHref="/book"
        primaryLabel="Book Appointment"
        secondaryHref="/contact"
        secondaryLabel="Contact Us"
        aside={
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-charcoal">What defines the experience</h2>
            <div className="space-y-3 text-sm leading-7 text-charcoal/72">
              <p>Consultation-first appointments with clear service recommendations.</p>
              <p>Sanitized tools, fresh setup, premium products, and comfort-led service pacing.</p>
              <p>Skilled stylists for hair, grooming, skin, bridal, and color work.</p>
            </div>
          </div>
        }
      />

      <SectionShell
        eyebrow="Our Approach"
        title="Salon care that feels elevated but remains practical"
        description="Every visit is structured to be calm, clean, and worth repeating. That means better consultations, reliable timing, and services chosen for outcomes rather than upselling."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-[28px] border border-line/70 bg-white/88 p-6 shadow-soft">
            <h3 className="text-2xl font-semibold text-charcoal">Mission</h3>
            <p className="mt-4 text-sm leading-7 text-charcoal/72">
              Deliver premium styling and grooming that respects time, hygiene, and personal taste.
              Aura is built for repeat trust, not one-off impressions.
            </p>
          </article>
          <article className="rounded-[28px] border border-line/70 bg-white/88 p-6 shadow-soft">
            <h3 className="text-2xl font-semibold text-charcoal">Hygiene and Care</h3>
            <p className="mt-4 text-sm leading-7 text-charcoal/72">
              Stations are reset between clients, tools are sanitized, disposable items are used where needed,
              and skin or hair concerns are discussed before service begins.
            </p>
          </article>
          <article className="rounded-[28px] border border-line/70 bg-white/88 p-6 shadow-soft">
            <h3 className="text-2xl font-semibold text-charcoal">Products and Finish</h3>
            <p className="mt-4 text-sm leading-7 text-charcoal/72">
              Professional product ranges are selected for performance and finish quality, including
              color, scalp care, beard care, and bridal-ready skin prep.
            </p>
          </article>
        </div>
      </SectionShell>

      <ExpertsSection />

      <SectionShell
        eyebrow="Premium Products"
        title="Professional formulas that support lasting results"
        description="Aura’s service direction is product-aware. Treatments, color work, and finish routines rely on professional-grade formulas chosen for performance, comfort, and client aftercare."
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            "Color-safe care for gloss, tone, and longevity.",
            "Scalp health products for detox, calm, and hydration.",
            "Finish products for shape memory, texture, and shine.",
            "Skin prep essentials for cleanup, radiance, and event makeup."
          ].map((copy) => (
            <div
              key={copy}
              className="rounded-[28px] border border-line/70 bg-white/88 p-6 shadow-soft"
            >
              <p className="text-sm leading-7 text-charcoal/72">{copy}</p>
            </div>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
