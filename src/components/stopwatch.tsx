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
    <div className="flex flex-wrap items-center gap-2 rounded-card border border-line bg-sheet px-2 py-1.5">
      <Timer className="size-4 text-lapis" aria-hidden="true" />
      <span
        className={`min-w-14 font-display text-lg tabular-nums tracking-wide ${expired ? "text-lapis" : "text-ink"}`}
        role="timer"
        aria-live="polite"
        aria-label={expired ? "Time is up" : `Stopwatch ${formatMs(shown, mode)}`}
      >
        {formatMs(shown, mode)}
      </span>
      <button
        type="button"
        className="inline-flex h-11 items-center gap-1 rounded-md bg-ink px-3 text-sm font-semibold text-papyrus"
        onClick={toggleTimer}
      >
        {running ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        {running ? "Pause" : "Start"}
      </button>
      <button
        type="button"
        className="inline-flex h-11 items-center gap-1 rounded-md border border-line bg-papyrus px-3 text-sm font-semibold text-ink"
        onClick={resetTimer}
      >
        <RotateCcw className="size-4" aria-hidden="true" />
        Reset
      </button>
      <label className="sr-only" htmlFor="timer-preset">
        Timer length
      </label>
      <select
        id="timer-preset"
        className="h-11 rounded-md border border-line bg-papyrus px-2 text-sm text-ink"
        value={presetId}
        onChange={(event) => {
          const next = PRESETS.find((preset) => preset.id === event.target.value) ?? PRESETS[0];
          setPreset(next.mode, next.ms);
        }}
      >
        {PRESETS.map((preset) => (
          <option key={preset.id} value={preset.id}>
            {preset.label}
          </option>
        ))}
      </select>
      {expired ? <span className="text-sm font-semibold text-lapis">Time is up</span> : null}
    </div>
  );
}
