import { SectionShell } from "@/components/ui/section-shell";
import { CalendarIcon, ShieldIcon, SparklesIcon, UsersIcon } from "@/components/ui/icons";
import { whyChooseUs } from "@/data/site";

const icons = [SparklesIcon, ShieldIcon, UsersIcon, CalendarIcon];

export function WhyChooseSection() {
  return (
    <SectionShell
      eyebrow="Why Aura"
      title="Luxury feel, reliable systems, and a team that pays attention"
      description="The salon is designed to feel elevated without becoming intimidating. Every touchpoint, from hygiene to booking clarity, is built around trust."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {whyChooseUs.map((item, index) => {
          const Icon = icons[index % icons.length];

          return (
            <article
              key={item.title}
              className="rounded-[28px] border border-line/70 bg-white/85 p-6 shadow-soft hover:-translate-y-1 hover:border-gold/50"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/55 text-charcoal">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-charcoal">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-charcoal/72">{item.description}</p>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}
