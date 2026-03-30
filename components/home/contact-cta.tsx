import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ClockIcon, MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from "@/components/ui/icons";
import { SectionShell } from "@/components/ui/section-shell";
import { siteConfig, workingHours } from "@/data/site";

export function ContactCtaSection() {
  return (
    <SectionShell
      eyebrow="Contact and Hours"
      title="Need help choosing a service or confirming the right slot?"
      description="Call, email, or message the salon directly. The contact layer is built to feel immediate, not buried."
    >
      <div className="section-panel bg-paper-glow">
        <div className="grid gap-8 px-6 py-8 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.85fr)] lg:px-10 lg:py-10">
          <div>
            <h3 className="text-3xl font-semibold text-charcoal">Talk to the team before you visit</h3>
            <p className="mt-4 max-w-2xl text-base leading-7 text-charcoal/72">
              If you are unsure about a treatment, want a stylist recommendation, or need help
              coordinating an event appointment, the team can guide you quickly.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className="rounded-[24px] border border-line/70 bg-white/85 p-5 shadow-soft hover:-translate-y-0.5"
              >
                <PhoneIcon className="h-5 w-5 text-gold" />
                <p className="mt-4 text-sm font-semibold text-charcoal">Call Salon</p>
                <p className="mt-1 text-sm leading-6 text-charcoal/68">{siteConfig.phone}</p>
              </a>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="rounded-[24px] border border-line/70 bg-white/85 p-5 shadow-soft hover:-translate-y-0.5"
              >
                <MessageCircleIcon className="h-5 w-5 text-gold" />
                <p className="mt-4 text-sm font-semibold text-charcoal">WhatsApp Concierge</p>
                <p className="mt-1 text-sm leading-6 text-charcoal/68">Fast replies for booking and styling questions.</p>
              </a>
              <div className="rounded-[24px] border border-line/70 bg-white/85 p-5 shadow-soft">
                <MapPinIcon className="h-5 w-5 text-gold" />
                <p className="mt-4 text-sm font-semibold text-charcoal">Address</p>
                <p className="mt-1 text-sm leading-6 text-charcoal/68">
                  {siteConfig.addressLine1}
                  <br />
                  {siteConfig.addressLine2}
                </p>
              </div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="rounded-[24px] border border-line/70 bg-white/85 p-5 shadow-soft hover:-translate-y-0.5"
              >
                <MailIcon className="h-5 w-5 text-gold" />
                <p className="mt-4 text-sm font-semibold text-charcoal">Email</p>
                <p className="mt-1 text-sm leading-6 text-charcoal/68">{siteConfig.email}</p>
              </a>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/book" className={buttonVariants({ size: "lg" })}>
                Book Appointment
              </Link>
              <Link href="/contact" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                Contact Page
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-line/70 bg-charcoal p-6 text-white shadow-card">
            <div className="flex items-center gap-3">
              <ClockIcon className="h-5 w-5 text-gold" />
              <h3 className="text-2xl font-semibold">Opening Hours</h3>
            </div>
            <div className="mt-6 space-y-3">
              {workingHours.map((item) => (
                <div
                  key={item.day}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/6 px-4 py-3"
                >
                  <span className="text-sm font-medium">{item.day}</span>
                  <span className="text-sm text-white/68">{item.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
