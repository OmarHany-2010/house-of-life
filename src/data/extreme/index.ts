import type { ExtremeQuestion } from "./types";
import { algebraExtreme } from "./algebra";
import { advancedExtreme } from "./advanced";
import { dataExtreme } from "./data";
import { geometryExtreme } from "./geometry";

export const extremeQuestions: ExtremeQuestion[] = [
  ...algebraExtreme,
  ...advancedExtreme,
  ...dataExtreme,
  ...geometryExtreme,
];

export type { ExtremeQuestion, ExtremeCategory } from "./types";
