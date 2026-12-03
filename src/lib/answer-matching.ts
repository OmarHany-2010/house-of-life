export type AnswerRule = {
  answer: string;
  responseType?: "choice" | "numeric";
};

function parseNumericAnswer(value: string): number | null {
  const normalized = value.trim().replace(/[−–]/g, "-").replace(/,/g, "");
  const fraction = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(normalized);
  if (fraction) {
    const denominator = Number(fraction[2]);
    return denominator === 0 ? null : Number(fraction[1]) / denominator;
  }
  const number = Number(normalized);
  return normalized && Number.isFinite(number) ? number : null;
}

export function answerMatches(input: string, question: AnswerRule): boolean {
  if (question.responseType !== "numeric") {
    return input.trim() === question.answer;
  }
  const actual = parseNumericAnswer(input);
  const expected = parseNumericAnswer(question.answer);
  return actual !== null && expected !== null
    && Math.abs(actual - expected) <= 1e-8 * Math.max(1, Math.abs(expected));
}
