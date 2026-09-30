"use client";

import type { HTMLAttributes, PointerEvent } from "react";

/** Card whose border lights up under the cursor (see `.spotlight` in globals.css). */
export default function SpotlightCard({ children, className = "", onPointerMove, ...props }: HTMLAttributes<HTMLElement>) {
  const trackPointer = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
    onPointerMove?.(event);
  };

  return (
    <article {...props} onPointerMove={trackPointer} className={`spotlight ${className}`}>
      {children}
    </article>
  );
}
