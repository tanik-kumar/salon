import { SectionShell } from "@/components/ui/section-shell";
import { faqs } from "@/data/site";

export function FAQSection() {
  return (
    <SectionShell
      eyebrow="FAQs"
      title="Clear answers before you book"
      description="The FAQ is designed as an accessible native disclosure pattern and can later be replaced with managed CMS content without touching the visual system."
    >
      <div className="grid gap-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-[24px] border border-line/70 bg-white/85 px-5 py-4 shadow-soft open:border-gold/45 open:bg-white"
          >
            <summary className="cursor-pointer list-none text-lg font-semibold text-charcoal">
              {faq.question}
            </summary>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-charcoal/72">{faq.answer}</p>
          </details>
        ))}
      </div>
    </SectionShell>
  );
}
