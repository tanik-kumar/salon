import Image from "next/image";

import { SectionShell } from "@/components/ui/section-shell";
import { galleryItems } from "@/data/site";

export function GallerySection() {
  return (
    <SectionShell
      eyebrow="Gallery"
      title="A preview of the atmosphere, finish, and salon mood"
      description="Abstract placeholders are used for now, but the grid is already structured for production image replacement and optimized gallery scaling."
    >
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {galleryItems.map((item, index) => (
          <figure
            key={item.title}
            className="group overflow-hidden rounded-[30px] border border-line/70 bg-white shadow-soft"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority={index < 2}
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-charcoal/70 to-transparent" />
            </div>
            <figcaption className="p-6">
              <h3 className="text-2xl font-semibold text-charcoal">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-charcoal/70">{item.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </SectionShell>
  );
}
