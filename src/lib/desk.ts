import { create } from "zustand";

export type Attempt = {
  choice: string;
  correct: boolean;
  tries?: number;
};

export type TimerMode = "up" | "down";

type TimerSlice = {
  mode: TimerMode;
  running: boolean;
  baseMs: number;
  presetMs: number;
  stamp: number | null;
};

type DeskState = TimerSlice & {
  attempts: Record<string, Attempt>;
  hydrated: boolean;
  hydrate: (saved: Partial<SavedDesk> | null) => void;
  record: (id: string, choice: string, correct: boolean) => void;
  clearAttempt: (id: string) => void;
  clearProgress: () => void;
  setPreset: (mode: TimerMode, baseMs: number) => void;
  toggleTimer: () => void;
  resetTimer: () => void;
  syncTimer: (now: number) => void;
};

export type SavedDesk = {
  attempts: Record<string, Attempt>;
  mode: TimerMode;
  running: boolean;
  baseMs: number;
  presetMs: number;
  stamp: number | null;
};

export const STORAGE_KEY = "house-of-life-v1";

const idleTimer: TimerSlice = {
  mode: "up",
  running: false,
  baseMs: 0,
  presetMs: 0,
  stamp: null,
};

export function readTimerMs(timer: TimerSlice, now = Date.now()): number {
  if (!timer.running || timer.stamp == null) return timer.baseMs;
  const delta = now - timer.stamp;
  if (timer.mode === "up") return timer.baseMs + delta;
  return Math.max(0, timer.baseMs - delta);
}

export const useDesk = create<DeskState>((set, get) => ({
  attempts: {},
  hydrated: false,
  ...idleTimer,
  hydrate: (saved) => {
    if (!saved) {
      set({ hydrated: true });
      return;
    }
    const timer: TimerSlice = {
      mode: saved.mode === "down" ? "down" : "up",
      running: Boolean(saved.running),
      baseMs: typeof saved.baseMs === "number" ? saved.baseMs : 0,
      presetMs: typeof saved.presetMs === "number" ? saved.presetMs : 0,
      stamp: typeof saved.stamp === "number" ? saved.stamp : null,
    };
    const shown = readTimerMs(timer);
    const expired = timer.mode === "down" && timer.running && shown <= 0;
    set({
      attempts: saved.attempts ?? {},
      hydrated: true,
      mode: timer.mode,
      running: expired ? false : timer.running,
      baseMs: expired ? 0 : timer.running ? shown : timer.baseMs,
      presetMs: timer.presetMs,
      stamp: expired ? null : timer.running ? Date.now() : null,
    });
  },
  record: (id, choice, correct) =>
    set((state) => ({
      attempts: { ...state.attempts, [id]: { choice, correct, tries: (state.attempts[id]?.tries ?? (state.attempts[id] ? 1 : 0)) + 1 } },
    })),
  clearAttempt: (id) =>
    set((state) => {
      const attempts = { ...state.attempts };
      delete attempts[id];
      return { attempts };
    }),
  clearProgress: () => set({ attempts: {} }),
  setPreset: (mode, baseMs) =>
    set({ mode, presetMs: baseMs, baseMs, running: false, stamp: null }),
  toggleTimer: () => {
    const state = get();
    const now = Date.now();
    if (state.running) {
      set({ running: false, baseMs: readTimerMs(state, now), stamp: null });
      return;
    }
    if (state.mode === "down" && state.baseMs <= 0) return;
    set({ running: true, stamp: now });
  },
  resetTimer: () => {
    const { mode, presetMs } = get();
    set({
      running: false,
      stamp: null,
      baseMs: mode === "down" ? presetMs : 0,
    });
  },
  syncTimer: (now) => {
    const state = get();
    if (!state.running || state.mode !== "down") return;
    if (readTimerMs(state, now) > 0) return;
    set({ running: false, baseMs: 0, stamp: null });
  },
}));

export function snapshotDesk(state: DeskState): SavedDesk {
  const now = Date.now();
  const running = state.running && !(state.mode === "down" && readTimerMs(state, now) <= 0);
  return {
    attempts: state.attempts,
    mode: state.mode,
    running,
    baseMs: running ? readTimerMs(state, now) : state.baseMs,
    presetMs: state.presetMs,
    stamp: running ? now : null,
  };
}
