import type { ReactNode } from "react";

import { cn } from "~/lib/cn";

type SectionProps = {
  id?: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  headerClassName?: string;
};

export function Section({
  id,
  label,
  title,
  intro,
  children,
  className,
  headerClassName,
}: SectionProps) {
  return (
    <section id={id} className={cn("border-line border-t", className)}>
      <div className="container-page py-16 md:py-24">
        <div
          className={cn(
            "mb-10 grid gap-6 md:mb-14 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-end",
            headerClassName,
          )}
        >
          <div>
            <p className="label">{label}</p>
            <h2 className="mt-4 max-w-xl text-balance font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.95] tracking-[-0.02em]">
              {title}
            </h2>
          </div>
          {intro ? (
            <div className="text-muted max-w-xl text-pretty text-sm leading-7 md:text-base">{intro}</div>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
