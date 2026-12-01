import type { ExtremeQuestion } from "./types";
import { algebraExtreme } from "./algebra";
import { advancedExtreme } from "./advanced";
import { dataExtreme } from "./data";
import { geometryExtreme } from "./geometry";

// Keep the Extreme Challenge as one continuous sequence, alternating domains.
const questionSets = [algebraExtreme, advancedExtreme, dataExtreme, geometryExtreme];

export const extremeQuestions: ExtremeQuestion[] = Array.from(
  { length: Math.max(...questionSets.map((set) => set.length)) },
  (_, index) => questionSets.flatMap((set) => set[index] ? [set[index]] : []),
).flat();

export type { ExtremeQuestion, ExtremeCategory } from "./types";
