export const OPEN_PALETTE_EVENT = "palette:open";

/** Opens the ⌘K command palette from anywhere (nav button, footer hint). */
export function openPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}
