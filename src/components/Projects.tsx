"use client";

import { ArrowUpRight, Package, Play } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { projects, type Project } from "@/lib/data";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import SpotlightCard from "./ui/SpotlightCard";
import TechList from "./ui/TechList";

const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

/** Hover-to-play on pointer devices; in-view autoplay on touch, where there is no hover. */
function useProjectVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? void video.play().catch(() => {}) : video.pause()),
      { threshold: 0.6 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const play = () => void ref.current?.play().catch(() => {});
  const pause = () => ref.current?.pause();

  return { ref, playing, setPlaying, play, pause };
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const video = useProjectVideo();

  return (
    <SpotlightCard
      onPointerEnter={video.play}
      onPointerLeave={video.pause}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/60 transition-colors duration-300 hover:border-foreground/15"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
        <video
          ref={video.ref}
          src={project.video}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => video.setPlaying(true)}
          onPause={() => video.setPlaying(false)}
          aria-label={`Preview of ${project.title}`}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/45 px-2 py-0.5 font-mono text-[10px] text-white/90 backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className={`absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[10px] text-white/90 backdrop-blur transition-opacity duration-300 ${video.playing ? "opacity-0" : "opacity-100"}`}
          aria-hidden
        >
          <Play className="h-2.5 w-2.5" fill="currentColor" /> preview
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold tracking-tight">
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 after:absolute after:inset-0 after:z-[2] after:content-[''] focus-visible:outline-none"
            >
              {project.title}
              <ArrowUpRight className="h-4 w-4 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
            </a>
          </h3>
          <div className="relative z-[4] flex shrink-0 items-center gap-0.5">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`} className="rounded-full p-2 text-subtle transition-colors hover:bg-muted hover:text-foreground">
                <FaGithub className="h-4 w-4" />
              </a>
            )}
            {project.npmUrl && (
              <a href={project.npmUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} npm package`} className="rounded-full p-2 text-subtle transition-colors hover:bg-muted hover:text-foreground">
                <Package className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
        <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted-foreground">{project.description}</p>
        <TechList items={project.tech} className="mt-5" />
      </div>
    </SpotlightCard>
  );
}

/** Compact list; on pointer devices a live preview trails the cursor. */
function ProjectIndex() {
  const [active, setActive] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (!video) return;
      if (i === active) void video.play().catch(() => {});
      else video.pause();
    });
  }, [active]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const animate = () => {
    pos.current.x += (target.current.x - pos.current.x) * 0.18;
    pos.current.y += (target.current.y - pos.current.y) * 0.18;
    if (previewRef.current) {
      previewRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
    }
    const settled = Math.abs(target.current.x - pos.current.x) < 0.3 && Math.abs(target.current.y - pos.current.y) < 0.3;
    frame.current = settled ? 0 : requestAnimationFrame(animate);
  };

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    target.current = { x: event.clientX + 28, y: event.clientY - 90 };
    if (active === null) pos.current = { ...target.current };
    if (!frame.current) frame.current = requestAnimationFrame(animate);
  };

  return (
    <div className="mt-16">
      <Reveal>
        <p className="label mb-4">Also shipped</p>
        <ul onPointerMove={onPointerMove} onPointerLeave={() => setActive(null)} className="border-b border-border">
          {more.map((project, i) => (
            <li key={project.title} onPointerEnter={() => setActive(i)}>
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-4 border-t border-border py-5 transition-colors sm:gap-6"
              >
                <span className="font-mono text-[11px] text-subtle">{String(featured.length + i + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-1">{project.title}</span>
                  <span className="mt-1 block text-[14px] text-muted-foreground">{project.description}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <div
        ref={previewRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-30 hidden [@media(hover:hover)]:block"
      >
        <div
          className={`relative aspect-video w-72 overflow-hidden rounded-xl border border-border bg-muted shadow-[0_24px_60px_-12px_rgb(0_0_0/0.5)] transition-[opacity,transform] duration-300 ease-out ${active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"}`}
        >
          {more.map((project, i) => (
            <video
              key={project.title}
              ref={(el) => {
                videos.current[i] = el;
              }}
              src={project.video}
              muted
              loop
              playsInline
              preload="none"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <Section
      id="work"
      index="02"
      label="Work"
      title={
        <>
          Things I&apos;ve <em className="font-serif font-normal italic tracking-normal">built</em>
        </>
      }
      intro="Side projects and client work — each one live, most of them open source. Hover a card to play the demo."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 90} className="h-full">
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>
      <ProjectIndex />
    </Section>
  );
}
