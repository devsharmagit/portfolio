"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=/<>";
const SETTLE_MS = 70;
const FRAME_MS = 40;

type ScrambleTextProps = {
  text: string;
  delay?: number;
  className?: string;
};

/**
 * Decodes `text` from random glyphs, left to right, on mount and on hover.
 * The real text stays in the DOM (for layout, crawlers and screen readers);
 * the scrambled copy is an aria-hidden overlay that exists only while animating.
 */
export default function ScrambleText({ text, delay = 0, className = "" }: ScrambleTextProps) {
  const [scrambled, setScrambled] = useState<string | null>(null);
  const frame = useRef(0);

  const run = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(frame.current);

    const chars = [...text];
    const start = performance.now();
    let lastBucket = -1;

    const tick = (now: number) => {
      const elapsed = now - start;
      const settled = Math.floor(elapsed / SETTLE_MS);
      if (settled >= chars.length) {
        setScrambled(null);
        return;
      }
      const bucket = Math.floor(elapsed / FRAME_MS);
      if (bucket !== lastBucket) {
        lastBucket = bucket;
        setScrambled(
          chars
            .map((ch, i) => (ch === " " || i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
            .join(""),
        );
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [text]);

  useEffect(() => {
    const timer = window.setTimeout(run, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame.current);
    };
  }, [run, delay]);

  return (
    <span className={`relative inline-block whitespace-nowrap ${className}`} onMouseEnter={run}>
      <span className={scrambled ? "opacity-0" : undefined}>{text}</span>
      {scrambled && (
        <span aria-hidden className="absolute left-0 top-0">
          {scrambled}
        </span>
      )}
    </span>
  );
}
