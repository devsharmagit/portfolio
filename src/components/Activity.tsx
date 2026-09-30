import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/data";
import GitHubContributions from "./GitHubContributions";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

export default function Activity() {
  return (
    <Section
      id="activity"
      index="04"
      label="Activity"
      title={
        <>
          Always <em className="font-serif font-normal italic tracking-normal">shipping</em>
        </>
      }
      intro="A year of commits, pull requests and reviews on GitHub."
    >
      <Reveal className="overflow-hidden rounded-2xl border border-border bg-card/60">
        <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
          <span className="font-mono text-[11px] text-subtle">contributions · last 12 months</span>
          <a
            href={`https://github.com/${site.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
          >
            @{site.github}
            <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
          </a>
        </div>
        <div className="p-3 sm:p-5">
          <GitHubContributions username={site.github} />
        </div>
      </Reveal>
    </Section>
  );
}
