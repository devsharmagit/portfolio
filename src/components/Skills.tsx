import { stack } from "@/lib/data";
import { getTechIcon } from "@/lib/techIcons";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

export default function Skills() {
  return (
    <Section
      id="stack"
      index="03"
      label="Stack"
      title={
        <>
          Tools I <em className="font-serif font-normal italic tracking-normal">reach for</em>
        </>
      }
      intro="Boring, proven technology wherever possible — and sharp tools where it counts."
    >
      <div className="border-b border-border">
        {stack.map((group, i) => (
          <Reveal key={group.group} delay={i * 60} className="grid gap-4 border-t border-border py-6 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8">
            <p className="label pt-1.5">{group.group}</p>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((name) => {
                const icon = getTechIcon(name);
                return (
                  <li
                    key={name}
                    className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1.5 text-[13px] text-muted-foreground transition-colors duration-200 hover:border-foreground/20 hover:text-foreground"
                  >
                    {icon ? (
                      <span className="h-3.5 w-3.5 shrink-0 opacity-60 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 [&>svg]:h-full [&>svg]:w-full">
                        {icon}
                      </span>
                    ) : (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-subtle/60 transition-colors group-hover:bg-signal" aria-hidden />
                    )}
                    {name}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
