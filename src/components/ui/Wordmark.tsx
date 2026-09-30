"use client";

import type { PointerEvent } from "react";

/** Oversized outlined name; a soft fill follows the cursor across the letters. */
export default function Wordmark({ text }: { text: string }) {
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const shared = "block whitespace-nowrap text-center text-[18.5vw] font-semibold leading-[0.8] tracking-[-0.07em] xl:text-[14.5rem]";

  return (
    <div aria-hidden onPointerMove={onPointerMove} className="group relative select-none overflow-hidden pt-4">
      <span className={`${shared} text-transparent [-webkit-text-stroke:1px_hsl(var(--border))]`}>{text}</span>
      <span
        className={`${shared} absolute inset-x-0 top-4 bg-clip-text text-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
        style={{
          backgroundImage:
            "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), hsl(var(--signal)), hsl(var(--signal) / 0.35) 35%, transparent 70%)",
        }}
      >
        {text}
      </span>
    </div>
  );
}
