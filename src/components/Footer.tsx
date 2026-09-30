import { ArrowUpRight, Calendar } from "lucide-react";
import { site, socials } from "@/lib/data";
import PaletteHint from "./PaletteHint";
import VisitorCounter from "./VisitorCounter";
import CopyEmail from "./ui/CopyEmail";
import Divider from "./ui/Divider";
import LocalTime from "./ui/LocalTime";
import Reveal from "./ui/Reveal";
import Wordmark from "./ui/Wordmark";

export default function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative">
      <Divider />
      <div className="shell pb-10 pt-20 sm:pt-28">
        <Reveal>
          <p className="label">
            <span className="text-signal">06</span>
            <span className="mx-2 text-border">/</span>
            Contact
          </p>
          <h2 id="contact-title" className="mt-6 max-w-4xl text-[clamp(2.6rem,7.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            Have something <em className="font-serif font-normal italic tracking-[-0.02em] text-signal">worth building?</em>
          </h2>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
            I&apos;m open to new opportunities and interesting problems — products, platforms, or the tooling in between.
            The fastest way to reach me is email.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-10 flex flex-wrap items-center gap-2.5">
          <CopyEmail className="btn-primary" />
          <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-ghost group">
            <Calendar className="h-3.5 w-3.5" />
            Book a call
            <ArrowUpRight className="h-3.5 w-3.5 text-subtle transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
          </a>
        </Reveal>

        <Reveal delay={200} className="mt-16 grid gap-x-8 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {socials
            .filter((s) => s.label !== "Email" && s.label !== "Book a call")
            .map(({ label, handle, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-baseline justify-between gap-4 border-b border-border py-3 text-[14px]"
              >
                <span className="text-foreground">{label}</span>
                <span className="flex items-center gap-1 font-mono text-[11px] text-subtle transition-colors group-hover:text-foreground">
                  {handle}
                  <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
                </span>
              </a>
            ))}
        </Reveal>

        <div className="mt-14 flex flex-col gap-4 font-mono text-[11px] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <VisitorCounter />
            <span>
              {site.location} · <LocalTime />
            </span>
            <PaletteHint />
          </div>
        </div>
      </div>
      <Wordmark text="dev sharma" />
    </footer>
  );
}
