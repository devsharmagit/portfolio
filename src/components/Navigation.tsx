"use client";

import Image from "next/image";
import { Command, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { sections, socials } from "@/lib/data";
import { openPalette } from "@/lib/palette";
import ThemeToggle from "./ThemeToggle";

const navLinks = sections.filter((s) => s.id !== "contact");

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Scrollspy: the section crossing the middle of the viewport is "active".
  useEffect(() => {
    const targets = ["home", ...sections.map((s) => s.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || menuOpen ? "border-b border-border bg-background/75 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav aria-label="Primary" className="shell flex h-16 items-center justify-between">
          <a href="#home" className="group flex items-center gap-2.5" aria-label="Dev Sharma — back to top">
            <span className="relative h-8 w-8 shrink-0">
              <span className="absolute inset-0 overflow-hidden rounded-full ring-1 ring-border transition duration-300 group-hover:ring-foreground/30">
                <Image src="https://github.com/devsharmagit.png" alt="" fill sizes="32px" className="object-cover" priority />
              </span>
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-signal ring-2 ring-background" />
            </span>
            <span className="hidden text-sm font-medium tracking-tight sm:inline">Dev Sharma</span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const active = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={active ? "true" : undefined}
                  className={`relative rounded-full px-3 py-1.5 text-[13px] transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-signal transition-all duration-300 ${active ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                  />
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={openPalette}
              className="hidden h-9 items-center gap-2 rounded-full border border-border bg-background/60 pl-3 pr-1.5 text-[13px] text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground sm:inline-flex"
              aria-label="Open command menu"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
              <kbd className="inline-flex h-6 items-center gap-0.5 rounded-full bg-muted px-2 font-mono text-[10px] text-subtle">
                {isMac ? <Command className="h-2.5 w-2.5" /> : "Ctrl"}K
              </kbd>
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className={`absolute h-px w-4 bg-foreground transition-transform duration-300 ${menuOpen ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-px w-4 bg-foreground transition-transform duration-300 ${menuOpen ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-background/95 backdrop-blur-xl transition-[opacity,visibility] duration-300 md:hidden ${menuOpen ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="shell flex h-full flex-col pb-10 pt-28">
          <ul className="space-y-1">
            {sections.map((link, i) => (
              <li
                key={link.id}
                className={`transition-all duration-500 ease-out ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                style={{ transitionDelay: menuOpen ? `${60 + i * 40}ms` : "0ms" }}
              >
                <a href={`#${link.id}`} onClick={() => setMenuOpen(false)} className="flex items-baseline gap-4 py-2">
                  <span className="font-mono text-xs text-signal">0{i + 1}</span>
                  <span className="text-4xl font-semibold tracking-tight">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="icon-btn"
                aria-label={label}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
