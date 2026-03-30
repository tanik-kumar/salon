import Link from "next/link";

import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon
} from "@/components/ui/icons";
import { navigationItems, siteConfig, socialLinks, workingHours } from "@/data/site";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line/70 bg-charcoal text-white">
      <div className="site-container py-14">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm font-semibold uppercase tracking-[0.34em]">
                AU
              </div>
              <div>
                <p className="font-display text-2xl font-semibold">{siteConfig.name}</p>
                <p className="text-sm text-white/65">
                  Luxury cuts, grooming, skin care, and event styling.
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/68">
              Crafted for clients who want polished service, sharp booking flow, and a salon
              experience that feels elevated from the first click to the final mirror check.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/78 hover:border-gold/45 hover:text-white"
                  aria-label={link.label}
                >
                  {link.label === "Instagram" ? (
                    <InstagramIcon className="h-5 w-5" />
                  ) : link.label === "Facebook" ? (
                    <FacebookIcon className="h-5 w-5" />
                  ) : (
                    <PhoneIcon className="h-5 w-5" />
                  )}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Quick Links</h2>
            <div className="mt-5 flex flex-col gap-3 text-sm text-white/72">
              {navigationItems.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Contact</h2>
            <div className="mt-5 space-y-4 text-sm text-white/72">
              <div className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 flex-none" />
                <p>
                  {siteConfig.addressLine1}
                  <br />
                  {siteConfig.addressLine2}
                </p>
              </div>
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 hover:text-white"
              >
                <PhoneIcon className="h-4 w-4 flex-none" />
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 hover:text-white"
              >
                <MailIcon className="h-4 w-4 flex-none" />
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Opening Hours</h2>
            <div className="mt-5 space-y-3 text-sm text-white/72">
              {workingHours.map((item) => (
                <div key={item.day} className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-4 w-4 flex-none" />
                  <div>
                    <p className="text-white">{item.day}</p>
                    <p>{item.hours}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="gold-divider mt-12 h-px w-full" />
        <div className="mt-6 flex flex-col gap-2 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
          <p>Booking, WhatsApp confirmation, payment, and admin integrations are ready for backend wiring.</p>
        </div>
      </div>
    </footer>
  );
}
