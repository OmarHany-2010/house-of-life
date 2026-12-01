import type { ExtremeQuestion } from "./types";

const letters = ["A", "B", "C", "D"] as const;
const fmt = (value: number) => Number(value.toFixed(4)).toString();
const gcd = (a: number, b: number): number => b === 0 ? Math.abs(a) : gcd(b, a % b);
const fraction = (numerator: number, denominator: number) => {
  const d = gcd(numerator, denominator);
  return denominator / d === 1 ? String(numerator / d) : String(numerator / d) + "/" + String(denominator / d);
};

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
  const raw = [answerText, ...distractors];
  if (new Set(raw).size !== 4) throw new Error("Duplicate choices in " + id);
  const shift = (Number(id.match(/(\d+)$/)?.[1] ?? 1) * 7) % 4;
  const ordered = [...raw.slice(1)];
  ordered.splice(shift, 0, raw[0]);
  return {
    id, category, skill, stem,
    choices: ordered.map((text, index) => ({ id: letters[index], text })),
    answer: letters[shift],
    solution,
    desmosExpressions: expressions,
    desmosSteps,
  };
}

/*
 * These are original practice questions, informed by the skills Aniko
 * identifies in its public Super-Hard SAT sets: multi-step percentages,
 * probability and data interpretation; nonlinear equations and systems;
 * and geometry problems that combine multiple relationships and formulas.
 * No Aniko question wording or answer set is reproduced.
 */

const algebra: ExtremeQuestion[] = Array.from({ length: 25 }, (_, index) => {
  const family = Math.floor(index / 5);
  const n = index % 5 + 1;
  const id = "ea" + String(index + 51).padStart(2, "0");

  if (family === 0) {
    const nScale = n;
    const centerX = 1;
    const centerY = -2 * nScale;
    const radiusA = 13 * nScale;
    const lineConstant = 5 + 41 * nScale;
    const distanceA = 5 * nScale;
    const halfChord = 12 * nScale;
    const distanceB = 9 * nScale;
    const centerBX = fraction(146 * nScale + 5, 29);
    const radiusB = 15 * nScale;
    const answerNumerator = 581 * nScale + 5;
    const answer = fraction(answerNumerator, 29);
    const wrongs = [
      fraction(347 * nScale + 5, 29),
      fraction(523 * nScale + 5, 29),
      fraction(348 * nScale + 5, 29)
    ];
    return make(
      id, "Geometry & Trigonometry", "Coordinate geometry · common chords and point-to-line distance",
      "Circle A has center (" + centerX + ", " + centerY + ") and radius " + radiusA + ". A common chord of circles A and B lies on the line 5x + 12y = " + lineConstant + ". The center of circle B lies on y = 2x + " + nScale + ", has a positive x-coordinate, and is " + distanceB + " units from the chord. What is the sum of the radius of circle B and the x-coordinate of its center?",
      answer, wrongs,
      [
        "First find the perpendicular distance from the center of circle A to the common chord line. Use the point-to-line formula: |5(" + centerX + ") + 12(" + centerY + ") − " + lineConstant + "|/√(5² + 12²) = " + distanceA + ".",
        "The radius of circle A is " + radiusA + ", so the half-length of the common chord is √(" + radiusA + "² − " + distanceA + "²) = " + halfChord + ".",
        "The center of circle B is " + distanceB + " units from the same chord. Its radius is therefore √(" + halfChord + "² + " + distanceB + "²) = " + radiusB + ".",
        "Write the center of B as (x, 2x + " + nScale + "). Its perpendicular distance from the chord is |5x + 12(2x + " + nScale + ") − " + lineConstant + "|/13 = " + distanceB + ".",
        "This gives |29x − 29(" + nScale + ") − 5| = " + (117 * nScale) + ". Solving the two linear cases gives x = " + centerBX + " or x = " + fraction(5 - 88 * nScale, 29) + ".",
        "The second value is negative, so the positive-coordinate condition selects x = " + centerBX + ".",
        "The requested sum is " + radiusB + " + " + centerBX + " = " + answer + "."
      ],
      [
        "(x-" + centerX + ")^2+(y-(" + centerY + "))^2=" + (radiusA * radiusA),
        "5x+12y=" + lineConstant,
        "distance=abs(5*x+12*y-" + lineConstant + ")/13",
        "y=2x+" + nScale,
        "distance=" + distanceB,
        "x=" + centerBX,
        "rB=sqrt(" + halfChord + "^2+" + distanceB + "^2)"
      ],
      [
        "Graph circle A and the common chord line; use the center-to-line distance to find the chord's half-length.",
        "Use the line-to-center distance for circle B to calculate its radius with the Pythagorean theorem.",
        "Substitute y = 2x + " + nScale + " into the point-to-line distance equation and solve both absolute-value cases.",
        "Discard the negative x-coordinate, then add the remaining x-coordinate to circle B's radius."
      ]
    );
  }

  if (family === 1) {
    const u = 8 + n;
    const slopeF = 2 + (n % 3);
    const v = u + slopeF * (u - 2);
    const p = n + 1;
    const q = 10 + 2 * n;
    const slopeG = 3 + (n % 2);
    const r = q + slopeG * (q - p);
    const t = p + 3;
    const interceptF = u - 2 * slopeF;
    const interceptG = q - slopeG * p;
    const gAtT = slopeG * t + interceptG;
    const answer = slopeF * gAtT + interceptF;
    const fAtT = slopeF * t + interceptF;
    return make(
      id, "Algebra", "Function composition · reconstructing two linear functions",
      "Two linear functions f and g satisfy f(2) = " + u + ", f(" + u + ") = " + v + ", g(" + p + ") = " + q + ", and g(" + q + ") = " + r + ". What is f(g(" + t + "))?",
      String(answer), [String(answer + slopeF), String(answer - slopeG), String(fAtT)],
      [
        "Use f(2) = " + u + " and f(" + u + ") = " + v + " as two points on the graph of f.",
        "The slope of f is (" + v + " − " + u + ")/(" + u + " − 2) = " + slopeF + ". Its intercept is " + u + " − " + slopeF + "·2 = " + interceptF + ", so f(z) = " + slopeF + "z + " + interceptF + ".",
        "Use g(" + p + ") = " + q + " and g(" + q + ") = " + r + " as two points on the graph of g.",
        "The slope of g is (" + r + " − " + q + ")/(" + q + " − " + p + ") = " + slopeG + ". Its intercept is " + q + " − " + slopeG + "·" + p + " = " + interceptG + ", so g(x) = " + slopeG + "x + " + interceptG + ".",
        "Evaluate the inside function first: g(" + t + ") = " + slopeG + "·" + t + " + " + interceptG + " = " + gAtT + ".",
        "Now use that output as the input to f: f(" + gAtT + ") = " + slopeF + "·" + gAtT + " + " + interceptF + " = " + answer + ".",
        "The order matters: f(g(t)) means apply g first and then f."
      ],
      ["f(x)=" + slopeF + "x+" + interceptF, "g(x)=" + slopeG + "x+" + interceptG, "g(" + t + ")=" + gAtT, "f(" + gAtT + ")"],
      ["Enter the two points for f and use them to define its line.", "Repeat for g; keep the two function definitions separate.", "Evaluate g(" + t + ") first, then substitute that value into f."]
    );
  }

  if (family === 2) {
    const x0 = n + 3;
    const y0 = 2 * n + 1;
    const a = n + 2;
    const b = 2 + (n % 3);
    const c = 4 + (n % 2);
    const d = n + 5;
    const r1 = a * x0 + b * y0;
    const r2 = c * x0 + d * y0;
    const answer = 3 * x0 - 2 * y0;
    const det = a * d - b * c;
    return make(
      id, "Algebra", "Systems · elimination with a target expression",
      "The system " + a + "x + " + b + "y = " + r1 + " and " + c + "x + " + d + "y = " + r2 + " has solution (x, y). What is 3x − 2y?",
      String(answer), [String(answer + 2), String(answer - 3), String(3 * x0 + 2 * y0)],
      [
        "The determinant is " + a + "·" + d + " − " + b + "·" + c + " = " + det + ", so the system has a unique solution.",
        "Eliminate y: multiply the first equation by " + d + " and the second by " + b + "; subtract to isolate x.",
        "The resulting equation is " + det + "x = " + (det * x0) + ", so x = " + x0 + ".",
        "Substitute into the first equation: " + a + "(" + x0 + ") + " + b + "y = " + r1 + ", which gives y = " + y0 + ".",
        "Finally, 3x − 2y = 3(" + x0 + ") − 2(" + y0 + ") = " + answer + ".",
        "A useful final check is to substitute both coordinates into the second equation too; this catches an elimination sign error."
      ],
      [a + "x+" + b + "y=" + r1, c + "x+" + d + "y=" + r2, "3x-2y"],
      [
        "Enter both equations in Desmos to display their intersection.",
        "Use the intersection coordinates to verify x and y independently.",
        "Evaluate 3x − 2y at the intersection; it equals " + answer + "."
      ]
    );
  }

  if (family === 3) {
    const A = 17 + 2 * n;
    const L = 31 + n;
    const U = 43 + 2 * n;
    const lower1 = (A - L) / 6;
    const upper1 = (A + U) / 6;
    const lower2 = (n + 7) / 4;
    const lo = Math.max(Math.ceil(lower1 - 1e-9), Math.floor(lower2 + 1e-9) + 1);
    const hi = Math.ceil(upper1 - 1e-9) - 1;
    const count = hi >= lo ? hi - lo + 1 : 0;
    return make(
      id, "Algebra", "Compound inequalities · integer-solution counting",
      "How many integers x satisfy both −" + L + " ≤ 6x − " + A + " < " + U + " and 4x − " + (n + 7) + " > 0?",
      String(count), [String(count + 1), String(count - 1), String(count + 2)],
      [
        "Solve the compound inequality as one chain: −" + L + " ≤ 6x − " + A + " < " + U + ".",
        "Add " + A + ": " + (A - L) + " ≤ 6x < " + (A + U) + ". Divide by 6: " + fmt(lower1) + " ≤ x < " + fmt(upper1) + ".",
        "The second inequality gives x > " + fmt(lower2) + ". Intersect this with the first interval.",
        "The integer values run from " + lo + " through " + hi + ", inclusive.",
        "Count inclusively: " + hi + " − " + lo + " + 1 = " + count + ".",
        "Be careful with strict endpoints: an integer equal to a strict lower or upper boundary is not included."
      ],
      ["y=6x-" + A, "y=-" + L, "y=" + U, "x>(" + (n + 7) + ")/4"],
      [
        "Graph the linear expression and the two horizontal boundaries to visualize the first interval.",
        "Mark the strict lower bound from the second inequality.",
        "Count the integers in the overlap, from " + lo + " through " + hi + "."
      ]
    );
  }

  const m1 = n + 2;
  const b1 = 3 * n + 1;
  const m2 = 2 * n + 1;
  const x0 = n + 3;
  const b2 = (2 * m1 - m2) * x0 - m1 - 3 * m2 + b1;
  const answer = x0;
  const fPoints = "(0, " + b1 + ") and (2, " + (2 * m1 + b1) + ")";
  const gPoints = "(1, " + (m2 + b2) + ") and (4, " + (4 * m2 + b2) + ")";
  return make(
    id, "Algebra", "Linear functions · composed inputs and an intersection condition",
    "Linear functions f and g pass through " + fPoints + " and " + gPoints + ", respectively. What value of x satisfies f(2x − 1) = g(x + 3)?",
    String(answer), [String(answer - 1), String(answer + 1), String(2 * answer)],
    [
      "First reconstruct each function from its two points.",
      "For f, the slope is [" + (2 * m1 + b1) + " − " + b1 + "]/(2 − 0) = " + m1 + ", so f(x) = " + m1 + "x + " + b1 + ".",
      "For g, the slope is [" + (4 * m2 + b2) + " − (" + (m2 + b2) + ")]/(4 − 1) = " + m2 + ", so g(x) = " + m2 + "x + " + b2 + ".",
      "Substitute the composite inputs: f(2x − 1) = " + (2 * m1) + "x − " + m1 + " + " + b1 + "; g(x + 3) = " + m2 + "x + " + (3 * m2) + " + " + b2 + ".",
      "Set the expressions equal and collect the x-terms. The resulting linear equation is [" + (2 * m1 - m2) + "]x = " + ((2 * m1 - m2) * x0) + ".",
      "Divide by the coefficient to obtain x = " + x0 + ".",
      "Substitution into the two original function expressions confirms that the outputs match."
    ],
    ["f(x)=" + m1 + "x+" + b1, "g(x)=" + m2 + "x+" + b2, "f(2x-1)", "g(x+3)", "x=" + x0],
    ["Plot both reconstructed lines.", "Enter f(2x − 1) and g(x + 3) as separate expressions.", "The x-coordinate where the expressions agree is " + x0 + "."]
  );
});

const advanced: ExtremeQuestion[] = Array.from({ length: 25 }, (_, index) => {
  const family = Math.floor(index / 5);
  const n = index % 5 + 1;
  const id = "ex" + String(index + 51).padStart(2, "0");

  if (family === 0) {
    const r = n + 3;
    const s = n + 8;
    const sum = r + s;
    const product = r * s;
    const squareSum = sum * sum - 2 * product;
    const answer = squareSum * squareSum - 2 * product * product;
    return make(
      id, "Advanced Math", "Quadratics · symmetric expressions in polynomial roots",
      "The roots of x² − " + sum + "x + " + product + " = 0 are r and s. What is r⁴ + s⁴?",
      String(answer), [String(answer + 2 * product), String(squareSum * squareSum), String(answer - 2 * sum)],
      [
        "By Vieta's formulas, r + s = " + sum + " and rs = " + product + ".",
        "First find r² + s²: (r + s)² − 2rs = " + sum + "² − 2(" + product + ") = " + squareSum + ".",
        "Now use (r² + s²)² = r⁴ + 2r²s² + s⁴.",
        "Rearrange: r⁴ + s⁴ = (r² + s²)² − 2(rs)².",
        "Substitute: " + squareSum + "² − 2(" + product + ")² = " + answer + ".",
        "The key is to apply the identity twice; squaring the root sum only once would leave the middle term unaccounted for."
      ],
      ["r+s=" + sum, "r*s=" + product, "u=(" + sum + ")^2-2(" + product + ")", "u^2-2*(" + product + ")^2"],
      ["Enter the root sum and product from the coefficients.", "Calculate the sum of squares first, then square that result and subtract twice the square of the product.", "The required value is " + answer + "."]
    );
  }

  if (family === 1) {
    const b = n + 2;
    const root = b + n + 3;
    const a = (root - b) * (root - b) - root;
    const other = 2 * b + 1 - root;
    return make(
      id, "Advanced Math", "Radical equations · domain restrictions and extraneous roots",
      "Solve √(x " + (a < 0 ? "− " : "+ ") + Math.abs(a) + ") = x − " + b + ".",
      String(root), [String(other), String(root + 1), String(root - 1)],
      [
        "The right side must be nonnegative, so x − " + b + " ≥ 0 and x ≥ " + b + ".",
        "Square both sides only after recording that restriction: x " + (a < 0 ? "− " : "+ ") + Math.abs(a) + " = (x − " + b + ")².",
        "Expand and collect: x² − " + (2 * b + 1) + "x + " + (b * b - a) + " = 0.",
        "The quadratic factors as (x − " + root + ")(x − " + other + ") = 0, so the candidates are " + root + " and " + other + ".",
        "The restriction x ≥ " + b + " eliminates " + other + ". Substituting x = " + root + " into the original radical equation confirms both sides equal " + (root - b) + ".",
        "A solution of the squared equation is not automatically a solution of the original equation; the unsquared domain condition must be checked."
      ],
      ["y=sqrt(x" + (a < 0 ? "-" : "+") + Math.abs(a) + ")", "y=x-" + b, "x=" + root, "x=" + other],
      ["Graph the square-root function and the line on the same axes.", "Observe the intersection(s), then compare with the candidates produced by squaring.", "Only x = " + root + " satisfies the original domain restriction."]
    );
  }

  if (family === 2) {
    const v1 = n + 1;
    const v2 = n + 4;
    const coeff = Math.pow(2, v1) + Math.pow(2, v2);
    const constant = Math.pow(2, v1 + v2);
    const answer = v1 + v2;
    return make(
      id, "Advanced Math", "Exponential equations · quadratic substitution",
      "The equation 2^(2x) − " + coeff + "·2^x + " + constant + " = 0 has two real solutions. What is the sum of those solutions?",
      String(answer), [String(answer + 2), String(v1 * v2 + 1), String(2 * answer)],
      [
        "The expression 2^(2x) is (2^x)². Set t = 2^x to turn the equation into a quadratic.",
        "The equation becomes t² − " + coeff + "t + " + constant + " = 0.",
        "This factors as (t − " + Math.pow(2, v1) + ")(t − " + Math.pow(2, v2) + ") = 0.",
        "Thus t = " + Math.pow(2, v1) + " or t = " + Math.pow(2, v2) + ". Since t = 2^x, the corresponding x-values are " + v1 + " and " + v2 + ".",
        "Their sum is " + v1 + " + " + v2 + " = " + answer + ".",
        "The substitution is valid because 2^x is always positive; no zero or negative t-value can be a solution."
      ],
      ["y=2^(2x)-" + coeff + "*2^x+" + constant, "t=2^x", "t^2-" + coeff + "t+" + constant + "=0", "x=" + v1, "x=" + v2],
      ["Graph the original exponential expression and y = 0.", "Alternatively, graph the quadratic in t and keep only positive roots.", "Convert the positive roots back to x-values; their sum is " + answer + "."]
    );
  }

  if (family === 3) {
    const p = n + 2;
    const q = n + 7;
    const m = n + 1;
    const c = 2 * n + 3;
    const A = m - p - q;
    const B = c + p * q;
    const yp = m * p + c;
    const yq = m * q + c;
    const answer = yp * yq;
    return make(
      id, "Advanced Math", "Nonlinear systems · line–parabola intersections",
      "A parabola is y = x² + (" + A + ")x + " + B + ", and a line is y = " + m + "x + " + c + ". What is the product of the y-coordinates of their intersection points?",
      String(answer), [String((yp + yq) ** 2), String(yp * yq + p + q), String((p * q) * (m + c))],
      [
        "At an intersection, set the two expressions for y equal.",
        "x² + (" + A + ")x + " + B + " = " + m + "x + " + c + ".",
        "Move everything to one side: x² + (" + (A - m) + ")x + " + (B - c) + " = 0, which factors as (x − " + p + ")(x − " + q + ") = 0.",
        "The intersection x-coordinates are " + p + " and " + q + ". Substitute each into the line, not the parabola, to obtain y-values " + yp + " and " + yq + ".",
        "The requested product is " + yp + "·" + yq + " = " + answer + ".",
        "Using the line for both substitutions is efficient, because both graphs have the same y-value at an intersection."
      ],
      ["y=x^2+(" + A + ")x+" + B, "y=" + m + "x+" + c, "x=" + p, "x=" + q, "(" + m + "*" + p + "+" + c + ")*(" + m + "*" + q + "+" + c + ")"],
      ["Graph the parabola and line together.", "Use the intersection tool to read both x-coordinates.", "Substitute each x-coordinate into the line and multiply the resulting y-coordinates."]
    );
  }

  const h = n + 1;
  const k = n + 6;
  const answer = h + k + 2;
  return make(
    id, "Advanced Math", "Rational equations · denominator restrictions and Vieta's formulas",
    "The equation 1/(x − " + h + ") + 1/(x − " + k + ") = 1 has two real solutions. What is the sum of the solutions?",
    String(answer), [String(answer - 2), String(answer + 3), String(2 * (h + k))],
    [
      "First record the restrictions: x cannot equal " + h + " or " + k + ", because either value would make a denominator zero.",
      "Multiply both sides by (x − " + h + ")(x − " + k + "): (x − " + k + ") + (x − " + h + ") = (x − " + h + ")(x − " + k + ").",
      "Expand and rearrange: x² − (" + (h + k + 2) + ")x + (" + (h * k + h + k) + ") = 0.",
      "The discriminant is (" + h + " − " + k + ")² + 4, which is positive, so there are two distinct real roots.",
      "By Vieta's formulas, the sum of the roots is the opposite of the x-coefficient: " + answer + ".",
      "Neither excluded value is a root: substituting x = " + h + " or x = " + k + " into the quadratic gives a nonzero result because h and k are different."
    ],
    ["1/(x-" + h + ")+1/(x-" + k + ")=1", "x^2-(" + (h + k + 2) + ")x+(" + (h * k + h + k) + ")=0", "x!=" + h, "x!=" + k],
    [
      "Graph the left side and y = 1, while keeping the vertical asymptotes x = " + h + " and x = " + k + " in mind.",
      "Read the two intersection x-coordinates; neither can lie on a vertical asymptote.",
      "Use the quadratic form to verify their sum without needing their individual radical forms."
    ]
  );
});

const data: ExtremeQuestion[] = Array.from({ length: 25 }, (_, index) => {
  const family = Math.floor(index / 5);
  const n = index % 5 + 1;
  const id = "ep" + String(index + 51).padStart(2, "0");

  if (family === 0) {
    const sets = [
      { p: 50, a: 20, g: 2 },
      { p: 50, a: 24, g: 2 },
      { p: 60, a: 20, g: 4 },
      { p: 50, a: 28, g: 4 },
      { p: 40, a: 20, g: 2 },
    ];
    const values = sets[n - 1];
    const p = values.p;
    const a = values.a;
    const g = values.g;
    const decrease = (p * a - 100 * g) / (100 - p);
    return make(
      id, "Problem Solving & Data Analysis", "Percent change · linked budget allocations",
      "A company's entire budget is split between marketing and manufacturing. In the first year, " + p + "% is allocated to marketing. In the next year, the total budget increases by " + g + "%, and the marketing allocation increases by " + a + "% relative to its original amount. If manufacturing receives the remainder, by what percent does its allocation decrease?",
      fmt(decrease) + "%", [fmt(decrease + 5) + "%", fmt(decrease - 5) + "%", fmt(a - g) + "%"],
      [
        "Choose a convenient original total of 100 budget units. The initial marketing allocation is then p units and manufacturing receives the remaining 100 − p.",
        "The new total is 100(1 + " + g + "/100) = " + (100 + g) + " units.",
        "Marketing becomes p(1 + " + a + "/100) = " + (p * (1 + a / 100)) + " units. Therefore manufacturing receives " + (100 + g - p * (1 + a / 100)) + " units.",
        "Compare this with its original allocation of " + (100 - p) + ": the percent decrease is [(original manufacturing − new manufacturing)/(original manufacturing)] × 100.",
        "This simplifies to " + fmt(decrease) + "%.",
        "The two percentages use different bases: marketing's increase is based on its old allocation, while manufacturing's decrease is based on its own old allocation."
      ],
      ["M=" + p, "F=100-" + p, "T=100+" + g, "Mnew=" + p + "*(1+" + a + "/100)", "100*(F-(T-Mnew))/F"],
      ["Enter the original total as 100 so every allocation is a percentage of a convenient base.", "Calculate the new marketing allocation before calculating manufacturing's remainder.", "Compare the manufacturing amounts using the original manufacturing allocation as the denominator."]
    );
  }

  if (family === 1) {
    const red = 7 + n;
    const blue = 4 + 2 * n;
    const total = red + blue;
    const probability = fraction(red - 1, red - 1 + 2 * blue);
    const numerator = red * (red - 1);
    const denominator = total * (total - 1) - blue * (blue - 1);
    return make(
      id, "Problem Solving & Data Analysis", "Conditional probability · sampling without replacement",
      "An urn contains " + red + " red tokens and " + blue + " blue tokens. Two tokens are drawn at random without replacement. Given that at least one token is red, what is the probability that both tokens are red?",
      probability, [fraction(numerator, total * (total - 1)), fraction(red, total), fraction(red - 1, red + blue)],
      [
        "Count the outcomes with two red tokens: there are C(" + red + ", 2) = " + (numerator / 2) + " such unordered pairs.",
        "Count all pairs that contain at least one red token. There are C(" + total + ", 2) total pairs and C(" + blue + ", 2) all-blue pairs.",
        "The conditional sample space therefore has C(" + total + ", 2) − C(" + blue + ", 2) = " + (denominator / 2) + " pairs.",
        "The required conditional probability is [C(" + red + ", 2)]/[C(" + total + ", 2) − C(" + blue + ", 2)] = " + (numerator / 2) + "/" + (denominator / 2) + ".",
        "After simplification, the probability is " + probability + ".",
        "The condition changes the sample space. Dividing the two-red count by all possible pairs would answer a different question."
      ],
      ["red=" + red, "blue=" + blue, "nCr(" + red + ",2)", "nCr(" + total + ",2)-nCr(" + blue + ",2)", "nCr(" + red + ",2)/(nCr(" + total + ",2)-nCr(" + blue + ",2))"],
      ["Use combinations because the order of the two drawn tokens does not matter.", "Count the favorable red-red pairs.", "Restrict the denominator to pairs with at least one red token, then divide."]
    );
  }

  if (family === 2) {
    const n1 = 24 + 3 * n;
    const m1 = 62 + 2 * n;
    const n2 = 18 + 2 * n;
    const m2 = 80 + 3 * n;
    const correction = 12 + 2 * n;
    const totalN = n1 + n2;
    const reportedTotal = n1 * m1 + n2 * m2;
    const correctedMean = (reportedTotal - correction) / totalN;
    return make(
      id, "Problem Solving & Data Analysis", "Weighted means · correcting a combined data set",
      "Class A has " + n1 + " scores with mean " + m1 + ". Class B has " + n2 + " scores with mean " + m2 + ". One score in Class B was recorded " + correction + " points too high. What is the mean of all scores after the recording error is corrected?",
      fmt(correctedMean), [fmt((reportedTotal + correction) / totalN), fmt((n1 * m1 + n2 * m2 - correction) / n1), fmt((m1 + m2) / 2)],
      [
        "Recover Class A's total: " + n1 + " × " + m1 + " = " + (n1 * m1) + ".",
        "Recover Class B's reported total: " + n2 + " × " + m2 + " = " + (n2 * m2) + ".",
        "The recorded combined total is " + reportedTotal + ". Because one value was too high by " + correction + ", subtract " + correction + " once to obtain " + (reportedTotal - correction) + ".",
        "There are " + totalN + " scores altogether, so the corrected mean is (" + reportedTotal + " − " + correction + ")/" + totalN + " = " + fmt(correctedMean) + ".",
        "Do not average the two class means directly: the groups contain different numbers of scores.",
        "A useful check is that the corrected mean must remain between the two class means, and the correction must lower the reported mean."
      ],
      ["nA=" + n1, "meanA=" + m1, "nB=" + n2, "meanB=" + m2, "(nA*meanA+nB*meanB-" + correction + ")/(nA+nB)"],
      ["Multiply each class mean by its class size to reconstruct the class total.", "Correct the one erroneous observation at the total level.", "Divide by the combined number of observations, not by the number of classes."]
    );
  }

  if (family === 3) {
    const aTotal = 120 + 20 * n;
    const aSuccess = 18 + 3 * n;
    const bTotal = 180 + 20 * n;
    const bSuccess = 36 + 4 * n;
    const totalSuccess = aSuccess + bSuccess;
    const probability = fraction(aSuccess, totalSuccess);
    return make(
      id, "Problem Solving & Data Analysis", "Two-way tables · reverse conditional probability",
      "A survey records whether respondents support a proposal. Group A has " + aSuccess + " supporters among " + aTotal + " respondents, and Group B has " + bSuccess + " supporters among " + bTotal + " respondents. One respondent is selected at random from all supporters. What is the probability that the respondent is from Group A?",
      probability, [fraction(aSuccess, aTotal + bTotal), fraction(aTotal, aTotal + bTotal), fraction(totalSuccess, aTotal + bTotal)],
      [
        "The selection is made from supporters only, so the relevant total is " + aSuccess + " + " + bSuccess + " = " + totalSuccess + ", not all " + (aTotal + bTotal) + " respondents.",
        "Of those supporters, " + aSuccess + " belong to Group A.",
        "Thus P(Group A | supporter) = " + aSuccess + "/" + totalSuccess + " = " + probability + ".",
        "The requested probability is based on counts of supporters, not a simple average of the two groups' support rates.",
        "Conditional probability changes the denominator to the group named after the vertical bar. Here, that is the set of all supporters."
      ],
      ["A_support=" + aSuccess, "B_support=" + bSuccess, "P(A|support)=A_support/(A_support+B_support)"],
      ["Build a two-way table with group as one variable and support status as the other.", "Restrict attention to the supporter column.", "Divide the Group A supporter count by the total supporter count."]
    );
  }

  const originalN = 400 * n;
  const originalMoE = 6;
  const targetMoE = 6 / (n + 1);
  const multiplier = (originalMoE / targetMoE) ** 2;
  const requiredN = originalN * multiplier;
  return make(
    id, "Problem Solving & Data Analysis", "Sampling · margin of error and sample-size scaling",
    "A random sample of " + originalN + " people produces a margin of error of 6 percentage points. Assuming the same confidence level and sampling method, approximately how large must a new sample be for the margin of error to be " + fmt(targetMoE) + " percentage points?",
    String(requiredN), [String(requiredN / 2), String(originalN * (n + 1) + 100 * n), String(requiredN * 2)],
    [
      "For a fixed confidence level and sampling method, the margin of error is proportional to 1/√n.",
      "The margin must shrink from 6 to " + fmt(targetMoE) + ", a factor of " + fmt(originalMoE / targetMoE) + ".",
      "Because sample size is proportional to the square of the inverse margin of error, multiply the original sample size by [6/" + fmt(targetMoE) + "]².",
      "The required size is " + originalN + " × " + multiplier + " = " + requiredN + ".",
      "The sample size grows quadratically with the desired improvement in precision; cutting the margin of error in half requires four times as many observations.",
      "This estimate assumes the same confidence level and sampling design. It does not correct for bias from a nonrandom sample."
    ],
    ["E1=6", "E2=" + fmt(targetMoE), "n1=" + originalN, "n2=n1*(E1/E2)^2"],
    ["Enter the two margins of error and the original sample size.", "Square the ratio of old margin to new margin.", "Multiply the original sample size by that factor to get " + requiredN + "."]
  );
});

const geometry: ExtremeQuestion[] = Array.from({ length: 25 }, (_, index) => {
  const family = Math.floor(index / 5);
  const n = index % 5 + 1;
  const id = "eg" + String(index + 51).padStart(2, "0");

  if (family === 0) {
    const x0 = n + 7;
    const shorterBase = 3 * x0 + 4;
    const longerBase = 5 * x0 + 2;
    const areaRatio = fraction(shorterBase, longerBase);
    const heightCoefficient = 3;
    const slantedSide = (x0 - 1) * Math.sqrt(13);
    return make(
      id, "Geometry & Trigonometry", "Trapezoids · diagonal area ratios and the Pythagorean theorem",
      "A right trapezoid has parallel bases 3x + 4 and 5x + 2. A diagonal divides it into two triangles whose areas (shorter-base triangle : longer-base triangle) are " + areaRatio + ". The trapezoid's height is 3(x − 1). What is the exact length of its slanted leg?",
      "(" + (x0 - 1) + ")√13", [String(x0) + "√13", "(" + (x0 - 1) + ")√12", String(2 * (x0 - 1))],
      [
        "The two triangles formed by a diagonal have bases equal to the parallel bases of the trapezoid and share the same altitude. Therefore their area ratio equals the ratio of their bases.",
        "Set (3x + 4)/(5x + 2) = " + areaRatio + ". Cross-multiplication gives a linear equation.",
        "Solving that equation gives x = " + x0 + ". The shorter base is " + shorterBase + " and the longer base is " + longerBase + ".",
        "The horizontal difference between the bases is " + longerBase + " − " + shorterBase + " = " + (2 * (x0 - 1)) + ".",
        "The vertical height is 3(x − 1) = " + (heightCoefficient * (x0 - 1)) + ". These are the perpendicular legs of the right triangle formed by the slanted side.",
        "By the Pythagorean theorem, the slanted side is √[(2(x − 1))² + (3(x − 1))²] = (x − 1)√13 = (" + (x0 - 1) + ")√13."
      ],
      ["y=(3x+4)/(5x+2)", "y=" + areaRatio, "x=" + x0, "sqrt((2*(x-1))^2+(3*(x-1))^2)"],
      [
        "Graph the ratio of the two base expressions and the given area ratio to find x.",
        "Use the solved x-value to calculate the difference between the bases and the height.",
        "Enter the two perpendicular lengths in the Pythagorean theorem to obtain the slanted side."
      ]
    );
  }

  if (family === 1) {
    const external = n + 4;
    const firstInternal = external + 2;
    const secondExternal = external + 1;
    const secondWhole = 2 * external;
    const secondInternal = secondWhole - secondExternal;
    return make(
      id, "Geometry & Trigonometry", "Circle theorems · secant-secant power and extraneous roots",
      "Two secants are drawn from an external point P. On the first secant, PA = x and AB = " + firstInternal + ". On the second secant, PC = " + secondExternal + " and CD = " + secondInternal + ". What is the length of PA?",
      String(external), [String(external + 1), String(firstInternal), String(secondWhole)],
      [
        "Use the secant-secant power theorem: (external part) × (whole secant) is equal for both secants.",
        "For the first secant, PA = x and PB = x + " + firstInternal + ", so its product is x(x + " + firstInternal + ").",
        "For the second secant, PD = PC + CD = " + secondExternal + " + " + secondInternal + " = " + secondWhole + ". Its product is " + secondExternal + " × " + secondWhole + " = " + (secondExternal * secondWhole) + ".",
        "Set the products equal: x(x + " + firstInternal + ") = " + (secondExternal * secondWhole) + ".",
        "Move everything to one side and factor: (x − " + external + ")(x + " + (2 * external + 2) + ") = 0.",
        "The algebraic roots are " + external + " and −" + (2 * external + 2) + ". A segment length must be positive, so PA = " + external + "."
      ],
      ["x*(x+" + firstInternal + ")=" + (secondExternal * secondWhole), "(x-" + external + ")*(x+" + (2 * external + 2) + ")=0", "x=" + external],
      [
        "Enter the two secant products and set them equal.",
        "Solve the resulting quadratic and inspect both roots.",
        "Reject the negative root because it cannot represent a segment length."
      ]
    );
  }

  if (family === 2) {
    const r = n + 3;
    const h = n + 2;
    const surfaceCoefficient = 2 * h + 3;
    const volumeNumerator = (3 * h + 2) * r ** 3;
    const area = surfaceCoefficient * r ** 2;
    return make(
      id, "Geometry & Trigonometry", "Composite solids · volume to exterior surface area",
      "A solid consists of a right cylinder and a hemisphere attached to its top. Both have radius r, and the cylinder's height is " + h + "r. If the total volume is (" + fraction(volumeNumerator, 3) + ")π cm³, what is the total exterior surface area, in terms of π?",
      fmt(area) + "π", [fmt(area + r * r) + "π", fmt(area - r * r) + "π", fmt((surfaceCoefficient + 2) * r * r) + "π"],
      [
        "The hemisphere and cylinder share a circular face, so that face is internal and must not be counted in exterior surface area.",
        "The total volume is cylinder plus hemisphere: πr²(" + h + "r) + (2/3)πr³ = πr³(" + h + " + 2/3).",
        "Using the given volume, πr³(" + h + " + 2/3) = (" + fraction(volumeNumerator, 3) + ")π. Solving gives r = " + r + " cm.",
        "The exterior area consists of the cylinder's curved area 2πrh, its bottom base πr², and the hemisphere's curved area 2πr².",
        "Thus A = πr²(2h + 3) = π(" + r + "²)(" + surfaceCoefficient + ") = " + fmt(area) + "π cm².",
        "Do not include the circular interface between the cylinder and hemisphere; it is not exposed."
      ],
      ["V=pi*r^2*(" + h + "*r)+(2/3)*pi*r^3", "r=" + r, "A=2*pi*r*(" + h + "*r)+pi*r^2+2*pi*r^2"],
      ["Enter the combined volume expression and solve for the radius.", "Keep the shared circular face out of the surface-area calculation.", "Add the cylinder's lateral area, one exposed base, and the hemisphere's curved area."]
    );
  }

  if (family === 3) {
    const scale = n + 1;
    const areaRatioNumerator = 4;
    const areaRatioDenominator = (n + 3) * (n + 3);
    const linearScale = (n + 3) / 2;
    const smallPerimeter = 12 * scale;
    const smallArea = 6 * scale * scale;
    const largePerimeter = smallPerimeter * linearScale;
    const largeArea = smallArea * linearScale * linearScale;
    const answer = largePerimeter + smallArea;
    return make(
      id, "Geometry & Trigonometry", "Similar figures · converting area scale to linear scale",
      "Two similar right triangles have an area ratio (smaller : larger) of " + areaRatioNumerator + ":" + areaRatioDenominator + ". The smaller triangle has perimeter " + smallPerimeter + " units and area " + smallArea + " square units. What is the sum of the larger triangle's perimeter and the smaller triangle's area?",
      String(answer), [String(largePerimeter + largeArea), String(smallPerimeter * areaRatioDenominator / areaRatioNumerator + smallArea), String(largePerimeter + smallArea / linearScale)],
      [
        "For similar figures, the ratio of areas is the square of the ratio of corresponding lengths.",
        "The linear scale factor is therefore √(" + areaRatioDenominator + "/" + areaRatioNumerator + ") = " + linearScale + ".",
        "Perimeter scales linearly, so the larger perimeter is " + smallPerimeter + " × " + linearScale + " = " + largePerimeter + ".",
        "Area scales by the square of the linear factor. The larger area would be " + smallArea + " × " + linearScale + "² = " + largeArea + " square units.",
        "The question asks for the larger perimeter plus the smaller area, not the larger area. The requested sum is " + largePerimeter + " + " + smallArea + " = " + answer + ".",
        "The common trap is to use the area scale factor as if it were a length scale factor. Take the square root first when converting area ratio to side ratio."
      ],
      ["areaRatio=" + areaRatioNumerator + "/" + areaRatioDenominator, "linearScale=sqrt(" + areaRatioDenominator + "/" + areaRatioNumerator + ")", "Plarger=" + smallPerimeter + "*linearScale", "Asmaller=" + smallArea, "Plarger+Asmaller"],
      ["Enter the area ratio and take its square root to find the corresponding length ratio.", "Multiply the smaller perimeter by the linear scale factor.", "Add the original smaller area, as requested."]
    );
  }

  const p = 9 * n;
  const q = 16 * n;
  const hypotenuse = p + q;
  const leg1 = Math.sqrt(p * hypotenuse);
  const leg2 = Math.sqrt(q * hypotenuse);
  const inradius = (leg1 + leg2 - hypotenuse) / 2;
  const answer = 2 * inradius;
  return make(
    id, "Geometry & Trigonometry", "Right triangles · altitude theorem and incircle radius",
    "In a right triangle, the altitude to the hypotenuse divides it into segments of " + p + " and " + q + " units. A circle is inscribed in the triangle. What is the circumference of the circle, in terms of π?",
    String(answer) + "π", [String(5 * n) + "π", String(12 * n) + "π", String(25 * n) + "π"],
    [
      "The full hypotenuse is the sum of the two segments: " + p + " + " + q + " = " + hypotenuse + ".",
      "By the right-triangle altitude theorem, the two legs are geometric means: √(" + p + " × " + hypotenuse + ") = " + fmt(leg1) + " and √(" + q + " × " + hypotenuse + ") = " + fmt(leg2) + ".",
      "For a right triangle with legs a and b and hypotenuse c, the inradius is (a + b − c)/2.",
      "Substitute: r = (" + fmt(leg1) + " + " + fmt(leg2) + " − " + hypotenuse + ")/2 = " + fmt(inradius) + ".",
      "The circle's circumference is 2πr = " + answer + "π.",
      "Do not confuse the altitude to the hypotenuse with the inradius; they are different lengths determined by different relationships."
    ],
    ["c=" + p + "+" + q, "a=sqrt(" + p + "*c)", "b=sqrt(" + q + "*c)", "r=(a+b-c)/2", "C=2*pi*r"],
    ["Find the full hypotenuse by adding the two segments.", "Use the geometric-mean theorem to calculate both legs.", "Calculate the inradius and then the circumference."]
  );

});

export const additionalExtremeQuestions: ExtremeQuestion[] = [
  ...algebra,
  ...advanced,
  ...data,
  ...geometry,
];
