export type ExtremeCategory = "Algebra" | "Advanced Math" | "Problem Solving & Data Analysis" | "Geometry & Trigonometry";

export type ExtremeChoice = { id: "A" | "B" | "C" | "D"; text: string };

export type ExtremeQuestion = {
  id: string;
  category: ExtremeCategory;
  skill: string;
  stem: string;
  choices: ExtremeChoice[];
  answer: ExtremeChoice["id"];
  solution: string[];
  desmosExpressions: string[];
  desmosSteps: string[];
};
