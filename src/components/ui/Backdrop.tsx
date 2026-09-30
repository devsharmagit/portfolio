/** Page-wide texture: film grain plus two vertical guide lines framing the content column. */
export default function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <div className="grain absolute inset-0" />
      <div className="absolute inset-y-0 left-1/2 hidden w-full max-w-[1120px] -translate-x-1/2 border-x border-border/70 md:block" />
    </div>
  );
}
