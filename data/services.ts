import type { Service, ServiceCategory } from "@/lib/types";

export const services: Service[] = [
  {
    id: "signature-haircut",
    name: "Signature Haircut",
    category: "Haircut & Styling",
    description: "Precision cut with wash, consultation, and finish tailored to your routine.",
    priceFrom: 699,
    durationMinutes: 45,
    featured: true
  },
  {
    id: "express-blowout",
    name: "Express Blowout",
    category: "Haircut & Styling",
    description: "Smooth, polished styling for workdays, evenings, or quick resets.",
    priceFrom: 899,
    durationMinutes: 50
  },
  {
    id: "repair-hair-spa",
    name: "Repair Hair Spa",
    category: "Hair Spa / Hair Treatment",
    description: "Deep nourishment ritual for stressed, dry, or chemically treated hair.",
    priceFrom: 1499,
    durationMinutes: 75,
    featured: true
  },
  {
    id: "scalp-detox",
    name: "Scalp Detox Therapy",
    category: "Hair Spa / Hair Treatment",
    description: "Purifying treatment focused on scalp comfort, balance, and healthy roots.",
    priceFrom: 1299,
    durationMinutes: 60
  },
  {
    id: "beard-sculpt",
    name: "Classic Beard Sculpt",
    category: "Beard Grooming",
    description: "Structured shaping, neckline detailing, and post-care finish.",
    priceFrom: 499,
    durationMinutes: 30,
    featured: true
  },
  {
    id: "skin-refresh",
    name: "Skin Refresh Cleanup",
    category: "Facial / Cleanup",
    description: "Quick reset for brighter skin, lighter congestion, and event prep.",
    priceFrom: 999,
    durationMinutes: 45
  },
  {
    id: "radiance-facial",
    name: "Radiance Facial",
    category: "Facial / Cleanup",
    description: "Layered facial for glow, hydration, and texture refinement.",
    priceFrom: 1799,
    durationMinutes: 70,
    featured: true
  },
  {
    id: "mani-pedi",
    name: "Luxury Mani-Pedi",
    category: "Manicure / Pedicure",
    description: "Detail-focused nail and skin care with buffing and hydration.",
    priceFrom: 1899,
    durationMinutes: 75
  },
  {
    id: "bridal-package",
    name: "Bridal Signature Package",
    category: "Bridal / Groom Makeup",
    description: "Hair, makeup, skin prep, and finishing support for ceremonial looks.",
    priceFrom: 8999,
    durationMinutes: 180,
    featured: true
  },
  {
    id: "groom-package",
    name: "Groom Styling Session",
    category: "Bridal / Groom Makeup",
    description: "Camera-ready grooming, styling, and complexion finishing.",
    priceFrom: 3999,
    durationMinutes: 90
  },
  {
    id: "creative-color",
    name: "Dimensional Hair Color",
    category: "Hair Coloring",
    description: "Highlights, global color, gloss, or tonal correction with consultation.",
    priceFrom: 2999,
    durationMinutes: 150,
    featured: true
  },
  {
    id: "wax-thread",
    name: "Waxing and Threading Edit",
    category: "Waxing / Threading",
    description: "Clean, efficient brow and face detailing with comfort-focused care.",
    priceFrom: 299,
    durationMinutes: 25
  }
];

const categoryDescriptions: Record<string, string> = {
  "Haircut & Styling": "Contemporary cuts, finish work, and polished everyday styling.",
  "Hair Spa / Hair Treatment": "Restorative treatment rituals designed for scalp and strand health.",
  "Beard Grooming": "Shaping, fade balance, and refined detail work.",
  "Facial / Cleanup": "Skin-first services for reset, glow, and camera-ready comfort.",
  "Manicure / Pedicure": "Clean grooming care with subtle luxury and long-wear finish.",
  "Bridal / Groom Makeup": "Occasion styling with consultation-led product and look planning.",
  "Hair Coloring": "Personalized color work with gloss, correction, and finish recommendations.",
  "Waxing / Threading": "Quick maintenance services executed with hygiene and precision."
};

export const serviceCategories: ServiceCategory[] = Object.entries(categoryDescriptions).map(
  ([name, description]) => ({
    name,
    description,
    services: services.filter((service) => service.category === name)
  })
);

export const featuredServices = services.filter((service) => service.featured);
