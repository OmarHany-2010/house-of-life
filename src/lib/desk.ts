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

export type ActiveQuestion = {
  id: string;
  domain: string;
  startedAt: number | null;
};

type DeskState = TimerSlice & {
  attempts: Record<string, Attempt>;
  hydrated: boolean;
  questionTimes: Record<string, number>;
  quizTimes: Record<string, number>;
  completedQuestions: string[];
  activeQuestion: ActiveQuestion | null;
  hydrate: (saved: Partial<SavedDesk> | null) => void;
  record: (id: string, choice: string, correct: boolean) => void;
  clearAttempt: (id: string) => void;
  clearProgress: () => void;
  resetQuiz: (domain: string, questionIds: string[]) => void;
  markQuestionCompleted: (id: string) => void;
  startQuestion: (id: string, domain: string) => void;
  pauseQuestion: (id: string) => void;
  stopQuestion: (id?: string) => void;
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
  questionTimes?: Record<string, number>;
  quizTimes?: Record<string, number>;
  completedQuestions?: string[];
  activeQuestion?: ActiveQuestion | null;
};

export const STORAGE_KEY = "house-of-life-v1";

const idleTimer: TimerSlice = {
  mode: "up",
  running: false,
  baseMs: 0,
  presetMs: 0,
  stamp: null,
};

function flushQuestionSegment(
  state: Pick<DeskState, "activeQuestion" | "questionTimes" | "quizTimes">,
  now: number,
  keepPaused: boolean,
) {
  const active = state.activeQuestion;
  if (!active) return { activeQuestion: null };
  if (active.startedAt === null) {
    return { activeQuestion: keepPaused ? active : null };
  }

  const elapsed = Math.max(0, now - active.startedAt);
  return {
    questionTimes: {
      ...state.questionTimes,
      [active.id]: (state.questionTimes[active.id] ?? 0) + elapsed,
    },
    quizTimes: {
      ...state.quizTimes,
      [active.domain]: (state.quizTimes[active.domain] ?? 0) + elapsed,
    },
    activeQuestion: keepPaused ? { ...active, startedAt: null } : null,
  };
}

export function readTimerMs(timer: TimerSlice, now = Date.now()): number {
  if (!timer.running || timer.stamp == null) return timer.baseMs;
  const delta = now - timer.stamp;
  if (timer.mode === "up") return timer.baseMs + delta;
  return Math.max(0, timer.baseMs - delta);
}

export const useDesk = create<DeskState>((set, get) => ({
  attempts: {},
  hydrated: false,
  questionTimes: {},
  quizTimes: {},
  completedQuestions: [],
  activeQuestion: null,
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
      questionTimes: saved.questionTimes ?? {},
      quizTimes: saved.quizTimes ?? {},
      completedQuestions: saved.completedQuestions ?? Object.entries(saved.attempts ?? {})
        .filter(([, attempt]) => attempt.correct || (attempt.tries ?? 1) >= 2)
        .map(([id]) => id),
      activeQuestion: saved.activeQuestion
        ? { id: saved.activeQuestion.id, domain: saved.activeQuestion.domain, startedAt: null }
        : null,
    });
  },
  record: (id, choice, correct) =>
    set((state) => ({
      attempts: {
        ...state.attempts,
        [id]: {
          choice,
          correct,
          tries: (state.attempts[id]?.tries ?? (state.attempts[id] ? 1 : 0)) + 1,
        },
      },
    })),
  clearAttempt: (id) =>
    set((state) => {
      const attempts = { ...state.attempts };
      delete attempts[id];
      return {
        attempts,
        completedQuestions: state.completedQuestions.filter((questionId) => questionId !== id),
      };
    }),
  clearProgress: () => set({
    attempts: {},
    questionTimes: {},
    quizTimes: {},
    completedQuestions: [],
    activeQuestion: null,
    ...idleTimer,
  }),
  resetQuiz: (domain, questionIds) =>
    set((state) => {
      const ids = new Set(questionIds);
      const attempts = { ...state.attempts };
      const questionTimes = { ...state.questionTimes };
      for (const id of ids) {
        delete attempts[id];
        delete questionTimes[id];
      }
      return {
        attempts,
        questionTimes,
        quizTimes: { ...state.quizTimes, [domain]: 0 },
        completedQuestions: state.completedQuestions.filter((id) => !ids.has(id)),
        activeQuestion: state.activeQuestion?.domain === domain ? null : state.activeQuestion,
      };
    }),
  markQuestionCompleted: (id) =>
    set((state) => ({
      completedQuestions: state.completedQuestions.includes(id)
        ? state.completedQuestions
        : [...state.completedQuestions, id],
    })),
  startQuestion: (id, domain) => {
    const now = Date.now();
    const current = get().activeQuestion;
    if (current?.id === id && current.startedAt !== null) return;
    if (current?.id === id && current.startedAt === null) {
      set({ activeQuestion: { ...current, startedAt: now } });
      return;
    }
    set((state) => ({
      ...flushQuestionSegment(state, now, false),
      activeQuestion: { id, domain, startedAt: now },
    }));
  },
  pauseQuestion: (id) =>
    set((state) => {
      if (state.activeQuestion?.id !== id) return {};
      return flushQuestionSegment(state, Date.now(), true);
    }),
  stopQuestion: (id) =>
    set((state) => {
      if (!state.activeQuestion || (id && state.activeQuestion.id !== id)) return {};
      return flushQuestionSegment(state, Date.now(), false);
    }),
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
  const active = state.activeQuestion;
  const segment = active?.startedAt !== null && active?.startedAt !== undefined
    ? Math.max(0, now - active.startedAt)
    : 0;
  const questionTimes = segment && active
    ? { ...state.questionTimes, [active.id]: (state.questionTimes[active.id] ?? 0) + segment }
    : state.questionTimes;
  const quizTimes = segment && active
    ? { ...state.quizTimes, [active.domain]: (state.quizTimes[active.domain] ?? 0) + segment }
    : state.quizTimes;

  return {
    attempts: state.attempts,
    mode: state.mode,
    running,
    baseMs: running ? readTimerMs(state, now) : state.baseMs,
    presetMs: state.presetMs,
    stamp: running ? now : null,
    questionTimes,
    quizTimes,
    completedQuestions: state.completedQuestions,
    activeQuestion: active ? { ...active, startedAt: null } : null,
  };
}
