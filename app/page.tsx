import Script from "next/script";

import { ContactCtaSection } from "@/components/home/contact-cta";
import { ExpertsSection } from "@/components/home/experts-section";
import { FAQSection } from "@/components/home/faq-section";
import { FeaturedServicesSection } from "@/components/home/featured-services";
import { GallerySection } from "@/components/home/gallery-section";
import { HeroSection } from "@/components/home/hero-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";
import { siteConfig, workingHours } from "@/data/site";

export default function HomePage() {
  const formatSchemaTime = (value: string) => {
    const [time, meridiem] = value.split(" ");
    const [rawHours, minutes] = time.split(":").map(Number);
    const hours =
      meridiem === "PM" && rawHours !== 12
        ? rawHours + 12
        : meridiem === "AM" && rawHours === 12
          ? 0
          : rawHours;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: siteConfig.name,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.addressLine1,
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560038",
      addressCountry: "IN"
    },
    openingHoursSpecification: workingHours.map((item) => {
      const [opens, closes] = item.hours.split(" - ");

      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${item.day}`,
        opens: formatSchemaTime(opens),
        closes: formatSchemaTime(closes)
      };
    })
  };

  return (
    <>
      <Script
        id="aura-local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <HeroSection />
      <FeaturedServicesSection />
      <WhyChooseSection />
      <ExpertsSection />
      <GallerySection />
      <TestimonialsSection />
      <FAQSection />
      <ContactCtaSection />
    </>
  );
}
