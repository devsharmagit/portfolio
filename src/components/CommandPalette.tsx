"use client";

import { ArrowUpRight, Copy, CornerDownLeft, Hash, Moon, Search, type LucideIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import { medSpaMaps, projects, sections, site, socials } from "@/lib/data";
import { OPEN_PALETTE_EVENT } from "@/lib/palette";
import { switchTheme } from "@/lib/theme";

type Command = {
  id: string;
  group: "Navigate" | "Links" | "Actions";
  label: string;
  hint?: string;
  keywords?: string;
  icon: LucideIcon | ComponentType<{ className?: string }>;
  run: () => void;
};

const openExternal = (href: string) => {
  if (href.startsWith("mailto:")) window.location.href = href;
  else window.open(href, "_blank", "noopener,noreferrer");
};

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const dialogOpen = useRef(false);
  const { resolvedTheme, setTheme } = useTheme();
  dialogOpen.current = open;

  const dismiss = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const close = useCallback(() => {
    dismiss();
    returnFocus.current?.focus();
  }, [dismiss]);

  const commands = useMemo<Command[]>(() => {
    const scrollTo = (id: string) => {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById(id)?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
      history.replaceState(null, "", `#${id}`);
    };

    return [
      { id: "nav-home", group: "Navigate", label: "Home", icon: Hash, run: () => scrollTo("home") },
      ...sections.map<Command>((s) => ({
        id: `nav-${s.id}`,
        group: "Navigate",
        label: s.label,
        icon: Hash,
        run: () => scrollTo(s.id),
      })),
      {
        id: "link-medspamaps",
        group: "Links",
        label: medSpaMaps.name,
        hint: medSpaMaps.host,
        keywords: "growth99 live directory",
        icon: ArrowUpRight,
        run: () => openExternal(medSpaMaps.url),
      },
      ...projects.map<Command>((p) => ({
        id: `link-${p.title}`,
        group: "Links",
        label: p.title,
        hint: new URL(p.websiteUrl).host.replace(/^www\./, ""),
        keywords: `project ${p.tech.join(" ")}`,
        icon: ArrowUpRight,
        run: () => openExternal(p.websiteUrl),
      })),
      ...socials
        .filter((s) => s.label !== "Email")
        .map<Command>((s) => ({
          id: `link-${s.label}`,
          group: "Links",
          label: s.label,
          hint: s.handle,
          keywords: "social contact",
          icon: s.icon,
          run: () => openExternal(s.href),
        })),
      {
        id: "action-copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: site.email,
        keywords: "contact mail",
        icon: Copy,
        run: () => {
          navigator.clipboard.writeText(site.email).then(
            () => setToast("Email copied to clipboard"),
            () => openExternal(`mailto:${site.email}`),
          );
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        label: `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`,
        keywords: "dark light mode appearance",
        icon: Moon,
        run: () => switchTheme(resolvedTheme === "dark" ? "light" : "dark", setTheme),
      },
    ];
  }, [resolvedTheme, setTheme]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.hint ?? ""} ${c.keywords ?? ""} ${c.group}`.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogOpen.current) {
          dismiss();
        } else {
          returnFocus.current = document.activeElement as HTMLElement | null;
          setOpen(true);
        }
      }
    };
    const onOpen = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, [dismiss]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  const onQueryChange = (value: string) => {
    setQuery(value);
    setActive(0);
  };

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const execute = (command: Command | undefined) => {
    if (!command) return;
    dismiss();
    command.run();
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      execute(results[active]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      event.preventDefault();
    }
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]">
          <div className="absolute inset-0 animate-fade-in bg-background/70 backdrop-blur-sm" onClick={close} />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="relative w-full max-w-[560px] animate-palette-in overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-[0_24px_80px_-12px_rgb(0_0_0/0.45)]"
          >
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="h-4 w-4 shrink-0 text-subtle" aria-hidden />
              <input
                autoFocus
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Jump to a section, open a project, copy email…"
                className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-subtle"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-results"
                aria-activedescendant={results[active] ? `palette-${results[active].id}` : undefined}
                aria-autocomplete="list"
                spellCheck={false}
              />
              <kbd className="chip shrink-0">esc</kbd>
            </div>

            <ul ref={listRef} id="palette-results" role="listbox" aria-label="Commands" className="max-h-[min(420px,55vh)] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-10 text-center text-sm text-subtle">Nothing matches “{query}”.</li>}
              {results.map((command, index) => {
                const Icon = command.icon;
                const showGroup = index === 0 || results[index - 1].group !== command.group;
                const selected = index === active;
                return (
                  <li key={command.id} role="presentation">
                    {showGroup && <p className="label px-3 pb-1.5 pt-3">{command.group}</p>}
                    <div
                      id={`palette-${command.id}`}
                      role="option"
                      aria-selected={selected}
                      data-index={index}
                      onMouseMove={() => setActive(index)}
                      onClick={() => execute(command)}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${selected ? "bg-muted text-foreground" : "text-muted-foreground"}`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${selected ? "text-signal" : "text-subtle"}`} />
                      <span className="flex-1 truncate">{command.label}</span>
                      {command.hint && <span className="truncate font-mono text-[11px] text-subtle">{command.hint}</span>}
                      {selected && <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-subtle" aria-hidden />}
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-4 border-t border-border px-4 py-2.5 font-mono text-[11px] text-subtle">
              <span>↑↓ navigate</span>
              <span>↵ open</span>
              <span className="ml-auto">⌘K toggle</span>
            </div>
          </div>
        </div>
      )}

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 rounded-full border border-border bg-popover px-4 py-2 text-[13px] text-popover-foreground shadow-lg transition-all duration-300 ease-out ${toast ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
      >
        {toast}
      </div>
    </>
  );
}
