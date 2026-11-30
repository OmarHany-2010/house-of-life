const CALCULATOR = "https://www.desmos.com/testing/collegeboard/graphing";

export function DesmosPane() {
  return (
    <section className="flex h-96 flex-col overflow-hidden rounded-card border border-line bg-sheet lg:h-[calc(100dvh-10rem)] lg:min-h-96">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div>
          <h2 className="font-display text-base tracking-wide text-ink">Graphing calculator</h2>
          <p className="text-sm text-muted">The exam-style Desmos calculator, beside the question.</p>
        </div>
        <a
          className="inline-flex h-11 shrink-0 items-center rounded-md border border-line px-3 text-sm font-semibold text-lapis"
          href={CALCULATOR}
          target="_blank"
          rel="noreferrer"
        >
          Open tab
        </a>
      </div>
      <iframe
        title="Desmos graphing calculator"
        src={CALCULATOR}
        className="h-full min-h-72 w-full flex-1 border-0 bg-sheet"
        allow="fullscreen"
      />
    </section>
  );
}
