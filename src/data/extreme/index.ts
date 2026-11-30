import type { ExtremeQuestion } from "./types";
import { algebraExtreme } from "./algebra";
import { advancedExtreme } from "./advanced";
import { dataExtreme } from "./data";
import { geometryExtreme } from "./geometry";
import { additionalExtremeQuestions } from "./additional";

export const extremeQuestions: ExtremeQuestion[] = [
  ...algebraExtreme,
  ...advancedExtreme,
  ...dataExtreme,
  ...geometryExtreme,
  ...additionalExtremeQuestions,
];

export type { ExtremeQuestion, ExtremeCategory } from "./types";
