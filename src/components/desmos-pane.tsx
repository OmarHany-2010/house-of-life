import { useEffect, useRef, useState } from "react";

const CALCULATOR = "https://www.desmos.com/testing/collegeboard/graphing";
const DESMOS_API_KEY = import.meta.env.VITE_DESMOS_API_KEY?.trim();

type ExpressionState =
  | { id: string; latex: string }
  | { id: string; type: "text"; text: string };
type DesmosCalculator = {
  setExpressions: (expressions: ExpressionState[]) => void;
  removeExpressions: (expressions: { id: string }[]) => void;
  destroy?: () => void;
};

declare global {
  interface Window {
    Desmos?: {
      GraphingCalculator: (
        element: HTMLElement,
        options?: Record<string, unknown>,
      ) => DesmosCalculator;
    };
  }
}

let apiScriptPromise: Promise<void> | null = null;

function loadDesmosApi(apiKey: string): Promise<void> {
  if (window.Desmos) return Promise.resolve();
  if (apiScriptPromise) return apiScriptPromise;

  apiScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src =
      "https://www.desmos.com/api/v1.12/calculator.js?apiKey=" + encodeURIComponent(apiKey);
    script.async = true;
    script.dataset.houseOfLifeDesmos = "true";
    script.onload = () => {
      if (window.Desmos) resolve();
      else reject(new Error("The Desmos API loaded without its calculator object."));
    };
    script.onerror = () => reject(new Error("The Desmos API could not be loaded."));
    document.head.appendChild(script);
  }).catch((error: unknown) => {
    apiScriptPromise = null;
    throw error;
  });

  return apiScriptPromise;
}

type Props = {
  questionId: string;
  solutionExpressions?: string[];
  solutionSteps?: string[];
};

export function DesmosPane({ questionId, solutionExpressions, solutionSteps }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const calculatorRef = useRef<DesmosCalculator | null>(null);
  const previousSolutionIds = useRef<string[]>([]);
  const [mode, setMode] = useState<"loading" | "api" | "fallback">(
    DESMOS_API_KEY ? "loading" : "fallback",
  );

  useEffect(() => {
    if (!DESMOS_API_KEY || !mountRef.current) {
      setMode("fallback");
      return;
    }

    let cancelled = false;
    let instance: DesmosCalculator | null = null;

    loadDesmosApi(DESMOS_API_KEY)
      .then(() => {
        if (cancelled || !mountRef.current || !window.Desmos) return;
        instance = window.Desmos.GraphingCalculator(mountRef.current, {
          expressions: true,
          keypad: true,
          settingsMenu: true,
          zoomButtons: true,
        });
        calculatorRef.current = instance;
        setMode("api");
      })
      .catch(() => {
        if (!cancelled) setMode("fallback");
      });

    return () => {
      cancelled = true;
      calculatorRef.current = null;
      previousSolutionIds.current = [];
      instance?.destroy?.();
    };
  }, []);

  useEffect(() => {
    const calculator = calculatorRef.current;
    if (!calculator) return;

    if (previousSolutionIds.current.length) {
      calculator.removeExpressions(previousSolutionIds.current.map((id) => ({ id })));
      previousSolutionIds.current = [];
    }

    if (!solutionExpressions?.length && !solutionSteps?.length) return;

    const expressions: ExpressionState[] = (solutionExpressions ?? []).map((latex, index) => ({
      id: "house_of_life_solution_" + (index + 1),
      latex,
    }));

    if (solutionSteps?.length) {
      expressions.push({
        id: "house_of_life_solution_walkthrough",
        type: "text",
        text: solutionSteps.map((step, index) => (index + 1) + ". " + step).join("\n"),
      });
    }

    calculator.setExpressions(expressions);
    previousSolutionIds.current = expressions.map((expression) => expression.id);
  }, [mode, questionId, solutionExpressions, solutionSteps]);

  return (
    <section className="flex h-96 flex-col overflow-hidden rounded-card border border-line bg-sheet lg:h-[calc(100dvh-10rem)] lg:min-h-96">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="min-w-0">
          <h2 className="font-display text-base tracking-wide text-ink">Graphing calculator</h2>
          <p className="text-sm text-muted">
            {mode === "api"
              ? "Desmos is connected. Revealed solution expressions appear automatically."
              : mode === "loading"
                ? "Connecting to Desmos…"
                : "Exam-style Desmos calculator."}
          </p>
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

      {mode === "api" || mode === "loading" ? (
        <div
          ref={mountRef}
          className="h-full min-h-72 w-full flex-1 bg-white"
          aria-label="Desmos graphing calculator"
        />
      ) : (
        <iframe
          title="Desmos graphing calculator"
          src={CALCULATOR}
          className="h-full min-h-72 w-full flex-1 border-0 bg-sheet"
          allow="fullscreen"
        />
      )}

      {solutionExpressions?.length && mode === "fallback" ? (
        <p className="border-t border-line bg-papyrus px-4 py-2 text-xs leading-relaxed text-muted">
          {DESMOS_API_KEY
            ? "The Desmos API did not connect. The exam-style calculator is still available, and the worked expressions remain shown beside the question."
            : "The calculator is still available. Automatic expression entry needs a Desmos API key configured as VITE_DESMOS_API_KEY; the worked expressions are shown beside the question."}
        </p>
      ) : null}
    </section>
  );
}
