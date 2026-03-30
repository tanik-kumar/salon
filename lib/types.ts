export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type WorkingHour = {
  day: string;
  hours: string;
};

export type WhyChooseItem = {
  title: string;
  description: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type Service = {
  id: string;
  name: string;
  category: string;
  description: string;
  priceFrom: number;
  durationMinutes: number;
  featured?: boolean;
};

export type ServiceCategory = {
  name: string;
  description: string;
  services: Service[];
};

export type Stylist = {
  id: string;
  name: string;
  title: string;
  experience: string;
  bio: string;
  specialties: string[];
};

export type GalleryItem = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

export type BookingInput = {
  fullName: string;
  phone: string;
  email?: string;
  preference?: string;
  serviceId: string;
  stylistId?: string;
  date: string;
  slot: string;
  notes?: string;
};

export type BookingRecord = BookingInput & {
  id: string;
  createdAt: string;
};
