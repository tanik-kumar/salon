import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/contact-form";
import { PageHero } from "@/components/ui/page-hero";
import { ClockIcon, MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from "@/components/ui/icons";
import { SectionShell } from "@/components/ui/section-shell";
import { siteConfig, socialLinks, workingHours } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Aura Unisex Salon for bookings, service guidance, salon timings, WhatsApp support, and location details."
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapQuery)}&z=15&output=embed`;

  return (
    <>
      <PageHero
        eyebrow="Contact Aura"
        title="Reach the salon quickly and book with confidence"
        description="The contact page combines direct actions, working hours, inquiry capture, and a map placeholder so clients can move from interest to appointment without friction."
        primaryHref="/book"
        primaryLabel="Book Appointment"
        secondaryHref={siteConfig.whatsappHref}
        secondaryLabel="WhatsApp Us"
        aside={
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-charcoal">Quick details</h2>
            <div className="space-y-3 text-sm leading-7 text-charcoal/72">
              <p>{siteConfig.addressLine1}</p>
              <p>{siteConfig.addressLine2}</p>
              <p>{siteConfig.phone}</p>
              <p>{siteConfig.email}</p>
            </div>
          </div>
        }
      />

      <SectionShell
        eyebrow="Contact"
        title="Everything a client needs in one place"
        description="Use the inquiry form for longer requests, or switch to direct channels for immediate booking support."
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.85fr)]">
          <ContactForm />
          <div className="space-y-6">
            <div className="rounded-[30px] border border-line/70 bg-white/88 p-6 shadow-soft">
              <h2 className="text-2xl font-semibold text-charcoal">Direct contact</h2>
              <div className="mt-5 space-y-4 text-sm text-charcoal/72">
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 rounded-2xl border border-line/70 bg-background px-4 py-4 hover:border-gold/50"
                >
                  <PhoneIcon className="h-5 w-5 text-gold" />
                  {siteConfig.phone}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-line/70 bg-background px-4 py-4 hover:border-gold/50"
                >
                  <MailIcon className="h-5 w-5 text-gold" />
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-line/70 bg-background px-4 py-4 hover:border-gold/50"
                >
                  <MessageCircleIcon className="h-5 w-5 text-gold" />
                  WhatsApp Booking Concierge
                </a>
                <div className="rounded-2xl border border-line/70 bg-background px-4 py-4">
                  <div className="flex items-start gap-3">
                    <MapPinIcon className="mt-1 h-5 w-5 text-gold" />
                    <p>
                      {siteConfig.addressLine1}
                      <br />
                      {siteConfig.addressLine2}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[30px] border border-line/70 bg-charcoal p-6 text-white shadow-card">
              <div className="flex items-center gap-3">
                <ClockIcon className="h-5 w-5 text-gold" />
                <h2 className="text-2xl font-semibold">Working hours</h2>
              </div>
              <div className="mt-5 space-y-3">
                {workingHours.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm"
                  >
                    <span>{item.day}</span>
                    <span className="text-white/68">{item.hours}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-3 text-sm text-white/66">
                {socialLinks.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="hover:text-white">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Location"
        title="Google Maps embed placeholder"
        description="The embed area is already in place and can be swapped for a live, branded map integration later if needed."
      >
        <div className="overflow-hidden rounded-[32px] border border-line/70 bg-white shadow-card">
          <iframe
            title="Aura Unisex Salon location map"
            src={mapSrc}
            className="h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </SectionShell>
    </>
  );
}
