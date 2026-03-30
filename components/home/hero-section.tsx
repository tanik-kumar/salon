import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  SparklesIcon
} from "@/components/ui/icons";
import { siteConfig, workingHours } from "@/data/site";

export function HeroSection() {
  return (
    <section className="pb-10 pt-12 sm:pb-14 sm:pt-16">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-[36px] bg-hero-grid text-white shadow-card">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_48%)]" />
          <div className="relative grid gap-10 px-6 py-8 sm:px-8 sm:py-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)] lg:px-12 lg:py-14">
            <div className="max-w-3xl">
              <span className="eyebrow border-white/15 bg-white/10 text-white/82">
                Premium Urban Salon Experience
              </span>
              <h1 className="mt-6 text-5xl font-semibold leading-[0.95] text-balance sm:text-6xl lg:text-7xl">
                Premium Unisex Salon for Style, Grooming, and Self-Care
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/72 sm:text-lg">
                Crafted hair, grooming, skin, and event-ready services for clients who want clean
                execution, a luxury atmosphere, and a booking flow that feels effortless.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/book" className={buttonVariants({ size: "lg", className: "bg-white text-charcoal hover:bg-white/92" })}>
                  Book Appointment
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className={buttonVariants({
                    variant: "secondary",
                    size: "lg",
                    className:
                      "border-white/20 bg-white/8 text-white hover:border-white/35 hover:bg-white/12"
                  })}
                >
                  Explore Services
                </Link>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {siteConfig.stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="glass-card animate-fade-up px-4 py-5"
                    style={{ animationDelay: `${index * 120}ms` }}
                  >
                    <p className="text-3xl font-semibold">{stat.value}</p>
                    <p className="mt-2 text-sm leading-6 text-white/70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="glass-card animate-fade-up p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-gold">
                    <CalendarIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-white/55">
                      Booking Focus
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold">Reserve your preferred slot in minutes</h2>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-white/72">
                  Choose your service, stylist preference, date, and available slot with live mock
                  availability and a confirmation summary before final submit.
                </p>
                <div className="mt-5 rounded-[24px] border border-white/12 bg-white/6 p-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-white/52">Popular today</p>
                      <p className="mt-2 font-medium">Signature Haircut</p>
                      <p className="mt-1 text-sm text-white/66">11:00 AM onwards</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-white/52">Quick assist</p>
                      <p className="mt-2 font-medium">WhatsApp confirmation ready</p>
                      <p className="mt-1 text-sm text-white/66">Phone and email hooks prepared</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="glass-card p-5">
                  <div className="flex items-start gap-3">
                    <MapPinIcon className="mt-1 h-5 w-5 text-gold" />
                    <div>
                      <p className="text-sm font-semibold">Visit Us</p>
                      <p className="mt-1 text-sm leading-6 text-white/68">
                        {siteConfig.addressLine1}
                        <br />
                        {siteConfig.addressLine2}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="glass-card p-5">
                  <div className="flex items-start gap-3">
                    <PhoneIcon className="mt-1 h-5 w-5 text-gold" />
                    <div>
                      <p className="text-sm font-semibold">Quick Contact</p>
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                        className="mt-1 block text-sm leading-6 text-white/68 hover:text-white"
                      >
                        {siteConfig.phone}
                      </a>
                      <a href={`mailto:${siteConfig.email}`} className="block text-sm text-white/68 hover:text-white">
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <SparklesIcon className="h-5 w-5 text-gold" />
                    <p className="text-sm font-semibold">Today’s salon rhythm</p>
                  </div>
                  <ClockIcon className="h-5 w-5 text-white/66" />
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {workingHours.slice(0, 4).map((hour) => (
                    <div key={hour.day} className="rounded-2xl border border-white/10 bg-white/6 p-3">
                      <p className="text-sm font-medium">{hour.day}</p>
                      <p className="mt-1 text-sm text-white/66">{hour.hours}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
