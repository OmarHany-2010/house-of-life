import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Timer } from "lucide-react";
import { readTimerMs, useDesk, type TimerMode } from "@/lib/desk";

const PRESETS: { id: string; label: string; mode: TimerMode; ms: number }[] = [
  { id: "up", label: "Count up", mode: "up", ms: 0 },
  { id: "35", label: "35:00 module", mode: "down", ms: 35 * 60 * 1000 },
  { id: "70", label: "70:00 math", mode: "down", ms: 70 * 60 * 1000 },
];

function formatMs(ms: number, mode: TimerMode): string {
  const total =
    mode === "down" ? Math.ceil(Math.max(0, ms) / 1000 - 1e-6) : Math.floor(Math.max(0, ms) / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function Stopwatch() {
  const mode = useDesk((state) => state.mode);
  const running = useDesk((state) => state.running);
  const baseMs = useDesk((state) => state.baseMs);
  const presetMs = useDesk((state) => state.presetMs);
  const stamp = useDesk((state) => state.stamp);
  const toggleTimer = useDesk((state) => state.toggleTimer);
  const resetTimer = useDesk((state) => state.resetTimer);
  const setPreset = useDesk((state) => state.setPreset);
  const syncTimer = useDesk((state) => state.syncTimer);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      const tick = Date.now();
      setNow(tick);
      syncTimer(tick);
    }, 200);
    return () => window.clearInterval(id);
  }, [running, syncTimer]);

  const shown = readTimerMs({ mode, running, baseMs, presetMs, stamp }, now);
  const expired = mode === "down" && !running && shown === 0 && presetMs > 0;
  const presetId =
    mode === "up" ? "up" : presetMs === PRESETS[2].ms ? "70" : presetMs === PRESETS[1].ms ? "35" : "35";

  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-line/90 bg-papyrus/75 p-1.5 shadow-sm sm:gap-2">
      <span className="inline-flex size-8 items-center justify-center rounded-full bg-lapis/10 text-lapis">
        <Timer className="size-4" aria-hidden="true" />
      </span>
      <span
        className={`min-w-14 px-1 font-display text-lg tabular-nums tracking-wide ${expired ? "text-turquoise" : "text-ink"}`}
        role="timer"
        aria-live="off"
        aria-label={expired ? "Time is up" : `Stopwatch ${formatMs(shown, mode)}`}
      >
        {formatMs(shown, mode)}
      </span>
      <button
        type="button"
        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-ink px-3 text-xs font-semibold text-papyrus transition-colors hover:bg-lapis"
        onClick={toggleTimer}
      >
        {running ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
        {running ? "Pause" : "Start"}
      </button>
      <button
        type="button"
        aria-label="Reset stopwatch"
        className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-sheet text-ink transition-colors hover:border-gold hover:text-lapis"
        onClick={resetTimer}
      >
        <RotateCcw className="size-4" aria-hidden="true" />
      </button>
      <label className="sr-only" htmlFor="timer-preset">Timer length</label>
      <select
        id="timer-preset"
        className="min-h-10 min-w-0 max-w-32 rounded-full border border-line bg-sheet px-2 text-xs font-semibold text-ink"
        value={presetId}
        onChange={(event) => {
          const next = PRESETS.find((preset) => preset.id === event.target.value) ?? PRESETS[0];
          setPreset(next.mode, next.ms);
        }}
      >
        {PRESETS.map((preset) => (
          <option key={preset.id} value={preset.id}>{preset.label}</option>
        ))}
      </select>
      {expired ? <span className="pr-2 text-xs font-semibold text-turquoise">Time is up</span> : null}
    </div>
  );
}
