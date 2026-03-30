import { SectionShell } from "@/components/ui/section-shell";
import { StarIcon } from "@/components/ui/icons";
import { testimonials } from "@/data/site";

export function TestimonialsSection() {
  return (
    <SectionShell
      eyebrow="Testimonials"
      title="What regular clients say after the mirror check"
      description="Social proof is a major trust layer for salons. These testimonials are realistic placeholders structured for CMS or review API integration later."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {testimonials.map((testimonial) => (
          <blockquote
            key={testimonial.name}
            className="rounded-[28px] border border-line/70 bg-white/85 p-6 shadow-soft"
          >
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: testimonial.rating }).map((_, index) => (
                <StarIcon key={index} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-5 text-sm leading-7 text-charcoal/75">“{testimonial.quote}”</p>
            <footer className="mt-6 border-t border-line/70 pt-4">
              <p className="font-semibold text-charcoal">{testimonial.name}</p>
              <p className="text-sm text-charcoal/56">{testimonial.role}</p>
            </footer>
          </blockquote>
        ))}
      </div>
    </SectionShell>
  );
}
