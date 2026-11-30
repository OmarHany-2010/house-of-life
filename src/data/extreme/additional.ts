import type { ExtremeQuestion } from "./types";

const letters = ["A", "B", "C", "D"] as const;
function make(
  id: string,
  category: ExtremeQuestion["category"],
  skill: string,
  stem: string,
  answerText: string,
  distractors: string[],
  solution: string[],
  expressions: string[],
  desmosSteps: string[],
): ExtremeQuestion {
  const texts = [answerText, ...distractors].slice(0, 4);
  const shift = (Number(id.match(/(\d+)$/)?.[1] ?? 1) * 7) % 4;
  const ordered = [...texts.slice(1)];
  ordered.splice(shift, 0, texts[0]);
  const deeperReasoning: Record<ExtremeQuestion["category"], string[]> = {
    "Algebra": [
      "Why this method works: an equation states that two expressions have the same value. Applying the same operation to both sides preserves that equality.",
      "Keep the variable terms together and the constant terms together; this makes the coefficient of the variable visible and prevents sign errors.",
      "Verification: substitute the proposed value into the original, unexpanded equation—not just the rearranged line—and compare the two sides."
    ],
    "Advanced Math": [
      "Key structure: the coefficients of a monic quadratic encode the sum and product of its roots. This is often faster and more reliable than calculating the roots individually.",
      "The identity (r + s)² = r² + 2rs + s² can be rearranged to isolate the requested sum of squares.",
      "Check the arithmetic independently: square the root-sum first, then subtract twice the root-product. Do not confuse (r + s)² with r² + s²."
    ],
    "Problem Solving & Data Analysis": [
      "Interpretation: a group mean represents that group's total divided by its group size. Therefore, recover each group's total before combining the groups.",
      "Why a simple average is wrong: the two groups may contain different numbers of observations, so their means do not have equal influence on the combined result.",
      "Reasonableness check: the combined mean must lie between the two group means, and it should be closer to the mean of the larger group."
    ],
    "Geometry & Trigonometry": [
      "Geometric meaning: the horizontal and vertical changes form perpendicular legs of a right triangle whose hypotenuse is the segment joining the points.",
      "The Pythagorean theorem adds the squares of those perpendicular changes; take one square root only after adding them.",
      "Exact-answer check: simplify the radical when possible. A decimal approximation is useful for checking, but it does not replace an exact radical when the question asks for exact length."
    ]
  };
  return {
    id, category, skill, stem,
    choices: ordered.map((text, i) => ({ id: letters[i], text })),
    answer: letters[shift],
    solution: [...solution, ...deeperReasoning[category]],
    desmosExpressions: expressions,
    desmosSteps: [
      ...desmosSteps,
      "Use the graph as an independent check of the algebraic result; a visual intersection or decimal readout is confirmation, not a substitute for exact reasoning."
    ],
  };
}

const algebra: ExtremeQuestion[] = Array.from({ length: 25 }, (_, i) => {
  const n = i + 1;
  const x = n % 9 + 3;
  const a = n % 5 + 2;
  const b = 1;
  const d = n % 3 + 1;
  const e = 1;
  const p = n % 7 + 1;
  const qv = n % 6 + 2;
  const c = n % 8 + 4;
  const k = a * (x - p) / b + c - d * (x + qv) / e;
  const rhsK = k;
  const fmt = (v: number) => Number(v.toFixed(4)).toString();
  return make(
    `ea${String(n + 25).padStart(2, "0")}`, "Algebra", "Multi-step rational linear equation",
    `Solve for x: (${a}/${b})(x − ${p}) + ${c} = (${d}/${e})(x + ${qv}) + ${fmt(rhsK)}.`,
    String(x), [String(x + 1), String(x - 1), String(x + 2)],
    [
      `Distribute each coefficient: (${a}/${b})x − ${fmt(a*p/b)} + ${c} = (${d}/${e})x + ${fmt(d*qv/e)} + ${fmt(rhsK)}.`,
      `Collect the x-terms on the left and constants on the right: (${fmt(a/b-d/e)})x = ${fmt((d*qv/e)+rhsK+a*p/b-c)}.`,
      `Divide by the coefficient of x to isolate the variable.`,
      `Substitution of x = ${x} makes both sides equal, so the solution is x = ${x}.`
    ],
    [`y=(${a}/${b})(x-${p})+${c}`, `z=(${d}/${e})(x+${qv})+${rhsK}`, `y=z`],
    ["Graph both sides as separate functions of x.", "Use the intersection point; its x-coordinate is the solution.", "Check the result by evaluating both expressions at that x-value."]
  );
});

const advanced: ExtremeQuestion[] = Array.from({ length: 25 }, (_, i) => {
  const n = i + 1;
  const r1 = n % 11 + 2;
  const r2 = n % 7 + 5;
  const sum = r1 + r2;
  const product = r1 * r2;
  const value = r1*r1 + r2*r2;
  return make(
    `ex${String(n + 25).padStart(2, "0")}`, "Advanced Math", "Quadratic structure · Vieta's formulas",
    `The roots of x² − ${sum}x + ${product} = 0 are r and s. What is the value of r² + s²?`,
    String(value), [String(value + 2), String(value - sum), String(sum*sum)],
    [
      `By Vieta's formulas, r + s = ${sum} and rs = ${product}.`,
      `Use r² + s² = (r + s)² − 2rs.`,
      `Substitute: ${sum}² − 2(${product}) = ${sum*sum} − ${2*product}.`,
      `The value is ${value}.`
    ],
    [`r+s=${sum}`, `r*s=${product}`, `(${sum})^2-2(${product})`],
    ["Enter the sum and product from the quadratic coefficients.", "Evaluate (r+s)^2 − 2rs without solving for either root.", "The expression returns the required value."]
  );
});

const data: ExtremeQuestion[] = Array.from({ length: 25 }, (_, i) => {
  const n = i + 1;
  const n1 = 18 + (n % 8) * 3;
  const n2 = 24 + (n % 6) * 4;
  const m1 = 68 + (n % 9) * 3;
  const m2 = 82 + (n % 7) * 2;
  const mean = (n1*m1 + n2*m2)/(n1+n2);
  const answer = Number(mean.toFixed(2));
  const f = (v: number) => Number(v.toFixed(2)).toString();
  return make(
    `ep${String(n + 25).padStart(2, "0")}`, "Problem Solving & Data Analysis", "Weighted mean · combined populations",
    `A group of ${n1} observations has mean ${m1}. A second group of ${n2} observations has mean ${m2}. What is the mean of all ${n1+n2} observations?`,
    f(answer), [f(answer+2), f(answer-2), f(answer+4)],
    [
      `The first group's total is ${n1} × ${m1} = ${n1*m1}.`,
      `The second group's total is ${n2} × ${m2} = ${n2*m2}.`,
      `Combine the totals and divide by the combined number of observations: (${n1*m1} + ${n2*m2}) / (${n1} + ${n2}).`,
      `The weighted mean is ${f(answer)}. A simple average of the two group means would be incorrect because the group sizes differ.`
    ],
    [`(${n1}*${m1}+${n2}*${m2})/(${n1}+${n2})`],
    ["Enter the weighted-mean expression exactly as shown.", "Notice that each group's mean is weighted by its number of observations.", "Desmos evaluates the combined mean."]
  );
});

const geometry: ExtremeQuestion[] = Array.from({ length: 25 }, (_, i) => {
  const n = i + 1;
  const a = 3 + (n % 7);
  const b = 4 + (n % 5);
  const dx = a * (n % 2 ? 1 : -1);
  const dy = b;
  const distance = Math.sqrt(dx*dx + dy*dy);
  const exact = Number.isInteger(distance) ? String(distance) : `√${dx*dx+dy*dy}`;
  const decimal = Number(distance.toFixed(2));
  return make(
    `eg${String(n + 25).padStart(2, "0")}`, "Geometry & Trigonometry", "Coordinate geometry · distance formula",
    `Points P(${n%4-2}, ${n%5-2}) and Q(${n%4-2+dx}, ${n%5-2+dy}) are endpoints of a segment. What is the exact length of PQ?`,
    exact, [String(Math.abs(dx)+Math.abs(dy)), String(Math.abs(dx*dy)), String(Number((distance+1).toFixed(2)))],
    [
      `The horizontal change is Δx = ${dx} and the vertical change is Δy = ${dy}.`,
      `Apply the distance formula: PQ = √((Δx)² + (Δy)²).`,
      `Substitute: PQ = √(${dx*dx} + ${dy*dy}) = √(${dx*dx+dy*dy}).`,
      `The exact distance is ${exact} units (approximately ${decimal}).`
    ],
    [`sqrt((${dx})^2+(${dy})^2)`],
    ["Enter the horizontal and vertical changes in the distance formula.", "Desmos evaluates the square root; retain the radical for an exact answer.", "Compare the decimal approximation only as a check."]
  );
});

export const additionalExtremeQuestions: ExtremeQuestion[] = [
  ...algebra,
  ...advanced,
  ...data,
  ...geometry,
];
