export function Watermark() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden">
      <p className="-rotate-12 px-6 text-center font-display text-3xl tracking-widest text-ink opacity-10 sm:text-5xl">
        made by Omar Mohamed.
      </p>
    </div>
  );
}
