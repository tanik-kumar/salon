import { SectionShell } from "@/components/ui/section-shell";
import { stylists } from "@/data/stylists";

export function ExpertsSection() {
  return (
    <SectionShell
      eyebrow="Meet Our Experts"
      title="Skilled stylists and grooming specialists with consultation-first service"
      description="Aura’s team combines salon precision with hospitality. Every appointment starts with listening, then moves into a service plan that fits your look and upkeep."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stylists.map((stylist, index) => (
          <article
            key={stylist.id}
            className="rounded-[28px] border border-line/70 bg-white/85 p-6 shadow-soft"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-14 w-14 animate-float items-center justify-center rounded-full bg-charcoal text-lg font-semibold text-white">
                {stylist.name
                  .split(" ")
                  .map((name) => name[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <span className="rounded-full border border-line/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-charcoal/56">
                {stylist.experience}
              </span>
            </div>
            <h3 className="mt-5 text-2xl font-semibold text-charcoal">{stylist.name}</h3>
            <p className="mt-1 text-sm font-medium text-gold">{stylist.title}</p>
            <p className="mt-4 text-sm leading-7 text-charcoal/72">{stylist.bio}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {stylist.specialties.map((specialty) => (
                <span
                  key={specialty}
                  className="rounded-full border border-line/70 bg-background px-3 py-1 text-xs text-charcoal/68"
                >
                  {specialty}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
