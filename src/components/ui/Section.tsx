import type { ReactNode } from "react";
import Divider from "./Divider";
import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
};

export default function Section({ id, index, label, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative">
      <Divider />
      <div className="shell py-20 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="label">
              <span className="text-signal">{index}</span>
              <span className="mx-2 text-border">/</span>
              {label}
            </p>
          </Reveal>
          <div className="min-w-0">
            <Reveal>
              <h2 id={`${id}-title`} className="text-3xl font-semibold leading-[1.05] sm:text-[2.75rem]">
                {title}
              </h2>
              {intro && <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{intro}</p>}
            </Reveal>
            <div className="mt-12 sm:mt-14">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
