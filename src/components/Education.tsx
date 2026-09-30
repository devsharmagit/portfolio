import { education } from "@/lib/data";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

export default function Education() {
  return (
    <Section
      id="education"
      index="05"
      label="Education"
      title={
        <>
          Still <em className="font-serif font-normal italic tracking-normal">learning</em>
        </>
      }
    >
      <ul className="border-b border-border">
        {education.map((item, i) => (
          <Reveal
            as="li"
            key={item.school}
            delay={i * 80}
            className="grid gap-1 border-t border-border py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
          >
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{item.degree}</h3>
              <p className="mt-1 text-[14px] text-muted-foreground">
                {item.school} · {item.location}
              </p>
            </div>
            <p className="font-mono text-xs text-subtle">{item.period}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
