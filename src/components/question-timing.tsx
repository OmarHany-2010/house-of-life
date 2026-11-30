import { useEffect, useState } from "react";
import { Pause, Play, Timer } from "lucide-react";
import { useDesk } from "@/lib/desk";

export function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  if (hours > 0) {
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

type QuestionTimingProps = {
  questionId: string;
  domainId: string;
  questionNumber: number;
  questionCount: number;
  questionIds: string[];
};

export function QuestionTiming({
  questionId,
  domainId,
  questionNumber,
  questionCount,
  questionIds,
}: QuestionTimingProps) {
  const questionTimes = useDesk((state) => state.questionTimes);
  const quizTimes = useDesk((state) => state.quizTimes);
  const completedQuestions = useDesk((state) => state.completedQuestions);
  const activeQuestion = useDesk((state) => state.activeQuestion);
  const startQuestion = useDesk((state) => state.startQuestion);
  const pauseQuestion = useDesk((state) => state.pauseQuestion);
  const [now, setNow] = useState(() => Date.now());

  const isActive = activeQuestion?.id === questionId;
  const isRunning = activeQuestion?.id === questionId && activeQuestion.startedAt !== null;
  const isComplete = completedQuestions.includes(questionId);

  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(interval);
  }, [isRunning]);

  const liveSegment = activeQuestion?.id === questionId && activeQuestion.startedAt !== null
    ? Math.max(0, now - activeQuestion.startedAt)
    : 0;
  const questionElapsed = (questionTimes[questionId] ?? 0) + liveSegment;
  const quizElapsed = (quizTimes[domainId] ?? 0) + liveSegment;
  const completedCount = questionIds.filter((id) => completedQuestions.includes(id)).length;
  const progress = questionCount > 0 ? (questionNumber / questionCount) * 100 : 0;

  function toggleClock() {
    if (isRunning) pauseQuestion(questionId);
    else startQuestion(questionId, domainId);
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-[#21485e] bg-[#132f42] text-[#fffaf0] shadow-panel" aria-label="Quiz timing">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="inline-flex size-9 items-center justify-center rounded-full border border-[#d2ad69]/45 bg-white/5 text-[#e4c17e]">
            <Timer className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#d8bd86]">Practice session</p>
            <p className="text-sm text-white/70">{completedCount} of {questionCount} questions completed</p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleClock}
          disabled={isComplete}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-55"
          aria-label={isRunning ? "Pause question timer" : "Resume question timer"}
        >
          {isRunning ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
          {isComplete ? "Completed" : isRunning ? "Pause" : "Resume"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3">
        <div className="timer-card rounded-none border-0 bg-[#17384d]">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/60">Current question</p>
          <p className="mt-1 font-display text-2xl tabular-nums text-white" role="timer" aria-label={`Current question elapsed time ${formatElapsed(questionElapsed)}`} aria-live="off">
            {formatElapsed(questionElapsed)}
          </p>
        </div>
        <div className="timer-card rounded-none border-0 bg-[#17384d]">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/60">Total time</p>
          <p className="mt-1 font-display text-2xl tabular-nums text-white" role="timer" aria-label={`Quiz total elapsed time ${formatElapsed(quizElapsed)}`} aria-live="off">
            {formatElapsed(quizElapsed)}
          </p>
        </div>
        <div className="timer-card col-span-2 rounded-none border-0 bg-[#17384d] sm:col-span-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/60">Question</p>
          <p className="mt-1 font-display text-2xl tabular-nums text-white">{questionNumber} <span className="text-lg text-white/50">/ {questionCount}</span></p>
        </div>
      </div>

      <div className="h-1.5 bg-white/10" aria-hidden="true">
        <div className="h-full bg-gradient-to-r from-[#4e9a93] via-[#d6b36e] to-[#e5c982] transition-[width] duration-500" style={{ width: `${progress}%` }} />
      </div>
    </section>
  );
}
