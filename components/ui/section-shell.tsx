import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionShellProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  children: ReactNode;
  align?: "left" | "center";
};

export function SectionShell({
  eyebrow,
  title,
  description,
  className,
  children,
  align = "left"
}: SectionShellProps) {
  return (
    <section className={cn("section-shell page-fade", className)}>
      <div className="site-container">
        <div className={cn("mb-10 max-w-3xl", align === "center" && "mx-auto text-center")}>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2 className="section-title mt-4 text-balance">{title}</h2>
          {description ? <p className="section-copy mt-4">{description}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
