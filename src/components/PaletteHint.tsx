"use client";

import { openPalette } from "@/lib/palette";

export default function PaletteHint() {
  return (
    <button type="button" onClick={openPalette} className="transition-colors hover:text-foreground">
      Press <kbd className="chip mx-0.5 px-1.5 py-0">⌘K</kbd> to explore
    </button>
  );
}
