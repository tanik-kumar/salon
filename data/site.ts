import type {
  FAQItem,
  GalleryItem,
  NavItem,
  SocialLink,
  Testimonial,
  WhyChooseItem,
  WorkingHour
} from "@/lib/types";

export const navigationItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Book", href: "/book" },
  { label: "Contact", href: "/contact" }
];

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com/auraunisexsalon" },
  { label: "Facebook", href: "https://facebook.com/auraunisexsalon" },
  { label: "WhatsApp", href: "https://wa.me/919876543210" }
];

export const workingHours: WorkingHour[] = [
  { day: "Monday", hours: "10:00 AM - 8:00 PM" },
  { day: "Tuesday", hours: "10:00 AM - 8:00 PM" },
  { day: "Wednesday", hours: "10:00 AM - 8:00 PM" },
  { day: "Thursday", hours: "10:00 AM - 8:00 PM" },
  { day: "Friday", hours: "10:00 AM - 9:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 9:00 PM" },
  { day: "Sunday", hours: "9:00 AM - 7:00 PM" }
];

export const whyChooseUs: WhyChooseItem[] = [
  {
    title: "Premium Urban Experience",
    description:
      "A calm, polished salon environment designed for precision styling, grooming, and self-care without the rush."
  },
  {
    title: "Hygiene Without Compromise",
    description:
      "Sanitized tools, fresh station setup for every client, and carefully managed service protocols throughout the day."
  },
  {
    title: "Stylists Who Listen",
    description:
      "Consultative appointments that balance your personal style, maintenance preference, and hair or skin goals."
  },
  {
    title: "Products That Perform",
    description:
      "Professional formulas for coloring, scalp health, beard care, skin preparation, and long-lasting finish."
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Rhea Mehta",
    role: "Regular client",
    quote:
      "Aura feels consistently premium. The consultation is thoughtful, the finish is polished, and the whole experience is calm from start to finish.",
    rating: 5
  },
  {
    name: "Aman Kapoor",
    role: "Grooming client",
    quote:
      "The beard sculpt and haircut combo is excellent. Slots run on time, the salon is spotless, and the team remembers what works for me.",
    rating: 5
  },
  {
    name: "Shalini Rao",
    role: "Color and treatment client",
    quote:
      "I booked for color correction and a recovery treatment. The team explained every step clearly and the result looked expensive in the best way.",
    rating: 5
  },
  {
    name: "Kunal Shah",
    role: "First-time visitor",
    quote:
      "Easy booking, excellent service, and no generic salon feel. It feels like a brand with standards, not just another appointment slot.",
    rating: 5
  }
];

export const faqs: FAQItem[] = [
  {
    question: "Do I need to book in advance?",
    answer:
      "Advance booking is recommended, especially for weekends, color services, and bridal or event sessions. Walk-ins are accepted when a slot is open."
  },
  {
    question: "Can I choose a stylist?",
    answer:
      "Yes. You can request a preferred stylist while booking. If they are unavailable, we will suggest the closest specialist for your selected service."
  },
  {
    question: "What if I miss my slot?",
    answer:
      "Please call or message us as soon as possible. We do our best to adjust the appointment, but late arrivals may require a shorter service or a rescheduled slot."
  },
  {
    question: "Do you accept walk-ins?",
    answer:
      "Yes, but booked appointments are prioritized. For a guaranteed time and stylist preference, use the booking page or contact us directly."
  },
  {
    question: "Which payment methods are accepted?",
    answer:
      "We accept UPI, major debit and credit cards, net banking, and cash. Payment links can be added later for online confirmation flows."
  }
];

export const galleryItems: GalleryItem[] = [
  {
    title: "Editorial Finish",
    description: "Polished blowouts, sharp texture, and a balanced unisex styling aesthetic.",
    image: "/gallery/editorial-finish.svg",
    alt: "Premium salon styling corner with mirrors and warm ambient lighting"
  },
  {
    title: "Scalp and Hair Rituals",
    description: "Treatment-led care focused on shine, repair, and healthy scalp maintenance.",
    image: "/gallery/scalp-ritual.svg",
    alt: "Hair treatment station with care products and salon chair"
  },
  {
    title: "Precision Grooming",
    description: "Beard shaping, fades, detailing, and clean finishing work.",
    image: "/gallery/precision-grooming.svg",
    alt: "Modern grooming setup with barber tools and a premium chair"
  },
  {
    title: "Skin Prep Lounge",
    description: "Cleanup, facials, and skin-focused prep for event-ready confidence.",
    image: "/gallery/skin-prep.svg",
    alt: "Facial treatment bed with neutral towels and ambient spa decor"
  },
  {
    title: "Color Studio",
    description: "Dimensional color, root touch-ups, glossing, and transformative tones.",
    image: "/gallery/color-studio.svg",
    alt: "Salon color bar with brushes, bowls, and premium color palette"
  },
  {
    title: "Bridal and Event Looks",
    description: "Refined hair and makeup sessions tailored for ceremonies and celebrations.",
    image: "/gallery/event-ready.svg",
    alt: "Elegant bridal styling vanity with warm golden accents"
  }
];

export const siteConfig = {
  name: "Aura Unisex Salon",
  shortName: "Aura",
  title: "Aura Unisex Salon | Premium Styling, Grooming, and Self-Care",
  description:
    "Aura Unisex Salon is a premium urban salon in Indiranagar, Bengaluru offering luxury haircut, grooming, facial, color, bridal, and treatment experiences with easy online slot booking.",
  tagline: "Premium Unisex Salon for Style, Grooming, and Self-Care",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  whatsappHref: "https://wa.me/919876543210?text=Hi%20Aura%20Salon,%20I%E2%80%99d%20like%20to%20book%20an%20appointment.",
  email: "hello@auraunisexsalon.com",
  addressLine1: "24, 12th Main Road",
  addressLine2: "Indiranagar, Bengaluru, Karnataka 560038",
  mapQuery: "24 12th Main Road Indiranagar Bengaluru Karnataka 560038",
  ogImage: "/gallery/editorial-finish.svg",
  stats: [
    { label: "Years of premium care", value: "12+" },
    { label: "Styling and grooming experts", value: "9" },
    { label: "Average rating from regulars", value: "4.9/5" }
  ]
};
