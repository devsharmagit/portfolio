import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { company, medSpaMaps, roles } from "@/lib/data";
import InViewVideo from "./ui/InViewVideo";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import TechList from "./ui/TechList";

function MedSpaMapsPreview() {
  return (
    <a
      href={medSpaMaps.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${medSpaMaps.host}`}
      className="group mt-6 block overflow-hidden rounded-2xl border border-border bg-card/60 transition-colors duration-300 hover:border-foreground/15"
    >
      <div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
        </div>
        <span className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md bg-muted px-3 py-1 font-mono text-[11px] text-muted-foreground">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
          <span className="truncate">{medSpaMaps.host}</span>
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
      </div>
      <div className="aspect-video overflow-hidden bg-muted">
        <InViewVideo
          src={medSpaMaps.video}
          poster={medSpaMaps.poster}
          label="Screen recording of the Med Spa Maps home page and search results"
          className="h-full w-full object-cover"
        />
      </div>
    </a>
  );
}

export default function Experience() {
  return (
    <Section
      id="experience"
      index="01"
      label="Experience"
      title={
        <>
          Where I&apos;ve <em className="font-serif font-normal italic tracking-normal">shipped</em>
        </>
      }
    >
      <Reveal className="flex items-center gap-4">
        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-border bg-card">
          <Image src={company.logo} alt="" fill sizes="44px" className="object-contain p-2" unoptimized />
        </span>
        <div className="min-w-0 flex-1">
          <a href={company.websiteUrl} target="_blank" rel="noopener noreferrer" className="link-underline text-lg font-semibold">
            {company.name}
          </a>
          <p className="text-[13px] text-muted-foreground">{company.location}</p>
        </div>
        <p className="label hidden sm:block">{company.period}</p>
      </Reveal>

      <ol className="relative mt-8 sm:ml-[21px] sm:border-l sm:border-border">
        {roles.map((role) => (
          <li key={role.period} className="relative pb-12 last:pb-0 sm:pl-10">
            {role.current ? (
              <span className="absolute -left-[5px] top-2 hidden h-[9px] w-[9px] sm:flex" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal/60" />
                <span className="relative h-[9px] w-[9px] rounded-full bg-signal" />
              </span>
            ) : (
              <span className="absolute -left-[4.5px] top-2 hidden h-2 w-2 rounded-full border border-subtle bg-background sm:block" aria-hidden />
            )}

            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold">
                  {role.title}{" "}
                  <span className="block text-muted-foreground sm:inline">
                    <span className="hidden sm:inline">· </span>
                    {role.product}
                  </span>
                </h3>
                <p className={`font-mono text-xs ${role.current ? "text-signal" : "text-subtle"}`}>{role.period}</p>
              </div>
              {role.summary && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{role.summary}</p>}
              {role.current && <MedSpaMapsPreview />}

              <ul className="mt-5 space-y-2.5">
                {role.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[14.5px] leading-relaxed text-muted-foreground">
                    <span className={`mt-[9px] h-1 w-2.5 shrink-0 rounded-full ${role.current ? "bg-signal/80" : "bg-border"}`} aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {role.stack && <TechList items={role.stack} className="group mt-5" />}
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
