import { ArrowDown } from "lucide-react";
import { socials } from "@/lib/data";
import CopyEmail from "./ui/CopyEmail";
import HeroField from "./ui/HeroField";
import Reveal from "./ui/Reveal";
import ScrambleText from "./ui/ScrambleText";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <HeroField className="absolute inset-0 h-full w-full" />

      <div className="shell relative pb-24 pt-36 sm:pb-32 sm:pt-44">
        <h1 className="text-[clamp(3.4rem,13vw,10rem)] font-semibold leading-[0.88] tracking-[-0.06em]">
          <ScrambleText text="Dev Sharma" delay={250} />
        </h1>

        <Reveal delay={120}>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Full-stack engineer building{" "}
            <em className="font-serif text-[1.18em] italic tracking-normal text-foreground">AI-native</em> products end
            to end — from crawlers and Postgres schemas to interfaces that feel effortless.
          </p>
        </Reveal>

        <Reveal delay={220} className="mt-9 flex flex-wrap items-center gap-2.5">
          <a href="#work" className="btn-primary group">
            See the work
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
          <CopyEmail />
          <span className="mx-1 hidden h-5 w-px bg-border sm:block" aria-hidden />
          <div className="flex items-center gap-1.5">
            {socials
              .filter((s) => s.label !== "Email")
              .map(({ icon: Icon, href, label }) => (
                <Tooltip key={label}>
                  <TooltipTrigger asChild>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={label}>
                      <Icon className="h-4 w-4" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">{label}</TooltipContent>
                </Tooltip>
              ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
