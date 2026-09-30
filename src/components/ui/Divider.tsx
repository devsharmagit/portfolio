function Cross({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 11 11" className={`absolute h-[11px] w-[11px] text-subtle/70 ${className}`}>
      <path d="M5.5 0v11M0 5.5h11" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/** Full-bleed hairline with crosshair marks where it meets the page guides. */
export default function Divider() {
  return (
    <div aria-hidden className="relative">
      <div className="h-px w-full bg-border" />
      <div className="relative mx-auto hidden w-full max-w-[1120px] md:block">
        <Cross className="-left-[5px] -top-[6px]" />
        <Cross className="-right-[5px] -top-[6px]" />
      </div>
    </div>
  );
}
