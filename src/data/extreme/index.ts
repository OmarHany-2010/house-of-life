import type { ExtremeQuestion } from "./types";
import { additionalExtremeQuestions } from "./additional";

// Keep only the 100-question highest-difficulty collection:
// 25 original questions in each SAT Math domain.
export const extremeQuestions: ExtremeQuestion[] = [...additionalExtremeQuestions];

export type { ExtremeQuestion, ExtremeCategory } from "./types";
