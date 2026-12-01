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

function isGraphableExpression(source: string): boolean {
  const expression = source.trim();
  if (!expression || /\b(?:solve|expand|minimum|maximum)\s*\(/i.test(expression)) return false;
  if (/\.\.\./.test(expression)) return false;

  const point = /^\s*[A-Za-z]?\s*=\s*\(?\s*-?\d+(?:\/\d+|(?:\.\d+)?)\s*,\s*-?\d+(?:\/\d+|(?:\.\d+)?)\s*\)?\s*$/.test(expression)
    || /^\s*\(?\s*-?\d+(?:\/\d+|(?:\.\d+)?)\s*,\s*-?\d+(?:\/\d+|(?:\.\d+)?)\s*\)?\s*$/.test(expression);
  const hasCoordinateVariable = /[xy]/i.test(expression);
  const hasGraphRelation = /(?:=|<=|>=|<|>)/.test(expression);
  return point || (hasCoordinateVariable && hasGraphRelation);
}

function replaceSqrtCalls(source: string): string {
  const call = /sqrt\(/gi;
  let result = "";
  let copiedThrough = 0;
  let match: RegExpExecArray | null;

  while ((match = call.exec(source))) {
    let depth = 1;
    let end = call.lastIndex;
    for (; end < source.length && depth > 0; end += 1) {
      if (source[end] === "(") depth += 1;
      if (source[end] === ")") depth -= 1;
    }
    if (depth !== 0) return source;

    const inner = source.slice(call.lastIndex, end - 1);
    result += source.slice(copiedThrough, match.index) + `\\sqrt{${replaceSqrtCalls(inner)}}`;
    copiedThrough = end;
    call.lastIndex = end;
  }

  return result + source.slice(copiedThrough);
}

function toDesmosLatex(source: string, graphableOnly: boolean): string | null {
  let expression = source.trim().replace(/\\\{/g, "{").replace(/\\\}/g, "}");
  if ((graphableOnly && !isGraphableExpression(expression))
    || /\b(?:solve|expand|minimum|maximum)\s*\(/i.test(expression)) return null;

  const restriction = /^(.*?)(?:\{)([^{}]*)\}$/.exec(expression);
  if (restriction) {
    const base = restriction[1].trim();
    const condition = restriction[2].trim();
    if (condition.includes("...") || !condition) return null;
    expression = base
      ? `${base}\\left\\{${condition}\\right\\}`
      : `\\left[${condition}\\right]`;
  }

  return replaceSqrtCalls(expression)
    .replace(/>=/g, "\\geq ")
    .replace(/<=/g, "\\leq ")
    .replace(/!=/g, "\\ne ");
}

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

  const pending = new Promise<void>((resolve, reject) => {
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

  apiScriptPromise = pending;
  return pending;
}

type Props = {
  questionId: string;
  solutionExpressions?: string[];
  solutionSteps?: string[];
  solutionAnswer?: string;
};

export function DesmosPane({ questionId, solutionExpressions, solutionSteps, solutionAnswer }: Props) {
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

    const graphableOnly = questionId.startsWith("extreme-");
    const expressions: ExpressionState[] = (solutionExpressions ?? []).flatMap((source, index) => {
      const latex = toDesmosLatex(source, graphableOnly);
      return latex ? [{ id: "house_of_life_solution_" + (index + 1), latex }] : [];
    });

    if (solutionSteps?.length) {
      expressions.push({
        id: "house_of_life_solution_walkthrough",
        type: "text",
        text: [
          solutionSteps.map((step, index) => (index + 1) + ". " + step).join("\n"),
          solutionAnswer ? `Correct answer: ${solutionAnswer}` : "",
        ].filter(Boolean).join("\n\n"),
      });
    }

    calculator.setExpressions(expressions);
    previousSolutionIds.current = expressions.map((expression) => expression.id);
  }, [mode, questionId, solutionExpressions, solutionSteps, solutionAnswer]);

  return (
    <section className="desmos-shell flex h-96 flex-col overflow-hidden rounded-2xl lg:h-[calc(100dvh-10rem)] lg:min-h-96">
      <div className="desmos-heading flex items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <h2 className="font-display text-base tracking-wide">Graphing calculator</h2>
          <p className="text-sm opacity-70">
            {mode === "api"
              ? solutionExpressions?.length || solutionSteps?.length
                ? "Your revealed equations and walkthrough are shown here."
                : "Choose an answer, then reveal the walkthrough to load its graph setup."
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
