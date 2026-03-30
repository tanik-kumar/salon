import type { Metadata } from "next";

import { BookingForm } from "@/components/booking/booking-form";
import { PageHero } from "@/components/ui/page-hero";
import { services } from "@/data/services";
import { stylists } from "@/data/stylists";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Reserve a salon appointment at Aura Unisex Salon with service selection, live slot availability, review step, and confirmation-ready booking flow."
};

export default function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Book Your Visit"
        title="A polished slot booking flow built for real salon operations"
        description="The booking experience is the core of this build. It supports service selection, stylist preference, past-slot protection, mock availability, validation, review, and confirmation states."
        aside={
          <div className="space-y-5">
            <h2 className="text-2xl font-semibold text-charcoal">Booking data ready</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-line/70 bg-background px-4 py-3">
                <p className="text-sm font-semibold text-charcoal">{services.length} services</p>
                <p className="mt-1 text-sm text-charcoal/64">Typed mock catalog</p>
              </div>
              <div className="rounded-2xl border border-line/70 bg-background px-4 py-3">
                <p className="text-sm font-semibold text-charcoal">{stylists.length} experts</p>
                <p className="mt-1 text-sm text-charcoal/64">Stylists and specialties</p>
              </div>
            </div>
            <p className="text-sm leading-7 text-charcoal/72">
              This structure is ready to connect with a backend, admin panel, notifications, payment flows,
              or calendar sync without rebuilding the UI.
            </p>
          </div>
        }
      />

      <section className="section-shell pt-4">
        <div className="site-container">
          <BookingForm />
        </div>
      </section>
    </>
  );
}
