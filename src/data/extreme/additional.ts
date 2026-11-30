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
    const k0 = n + 4;
    const t = n + 2;
    const A = (2 * k0 + 5) * t;
    const B = (k0 + 3) * t;
    return make(
      id, "Algebra", "Parameterized systems · proportional solution constraint",
      "The system (k + 4)x − 3y = " + A + " and 2x + (k − 1)y = " + B + " has a solution satisfying x = 2y. What is the value of k?",
      String(k0), [String(k0 - 1), String(k0 + 1), String(k0 + 2)],
      [
        "Use the condition x = 2y before solving the entire system. It reduces each equation to one variable.",
        "Substitute x = 2y into the first equation: [2(k + 4) − 3]y = " + A + ", so (2k + 5)y = " + A + ".",
        "Substitute into the second equation: [4 + (k − 1)]y = " + B + ", so (k + 3)y = " + B + ".",
        "Because the same nonzero y must satisfy both equations, equate the two expressions for y and cross-multiply.",
        "This gives " + A + "(k + 3) = " + B + "(2k + 5). Simplifying leaves k = " + k0 + ".",
        "Check: with k = " + k0 + ", the equations give y = " + t + " and x = " + (2 * t) + "; the condition x = 2y is satisfied."
      ],
      ["y=" + A + "/(2k+5)", "y=" + B + "/(k+3)", "x=2y", "k=" + k0],
      [
        "Enter each expression for y as a function of k.",
        "Set the expressions equal and solve for the intersection of the two rational functions.",
        "The valid parameter is k = " + k0 + "; substitute it back into both original equations."
      ]
    );
  }

  if (family === 1) {
    const p = n + 2;
    const u = 11 + 2 * n;
    const slope = 2 + (n % 3);
    const v = u + slope * (u - p);
    const q = p + n + 4;
    const answer = u + slope * (q - p);
    return make(
      id, "Algebra", "Linear functions · nested function values",
      "A linear function f satisfies f(" + p + ") = " + u + " and f(f(" + p + ")) = " + v + ". What is f(" + q + ")?",
      String(answer), [String(answer + slope), String(answer - (q - p)), String(v + q)],
      [
        "The first condition gives f(" + p + ") = " + u + ". Therefore the second condition is f(" + u + ") = " + v + ".",
        "The two points on the graph are (" + p + ", " + u + ") and (" + u + ", " + v + "). The slope is (" + v + " − " + u + ")/(" + u + " − " + p + ") = " + slope + ".",
        "Write f(x) = " + slope + "x + b. Substituting (" + p + ", " + u + ") gives b = " + u + " − " + slope + "·" + p + " = " + (u - slope * p) + ".",
        "Now evaluate f(" + q + ") = " + slope + "·" + q + " + " + (u - slope * p) + " = " + answer + ".",
        "The nested notation matters: f(f(p)) is not f(p) + p. First evaluate the inside function, then use that output as the next input."
      ],
      ["A=(" + p + "," + u + ")", "B=(" + u + "," + v + ")", "m=(" + v + "-" + u + ")/(" + u + "-" + p + ")", "y=" + slope + "x+" + (u - slope * p), "f(" + q + ")"],
      [
        "Plot the two points determined by the nested function values.",
        "Use the line through those points to define f(x).",
        "Evaluate the line at x = " + q + "; the y-value is " + answer + "."
      ]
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

  const x1 = n + 2;
  const y1 = 3 * n + 1;
  const x2 = x1 + n + 3;
  const y2 = y1 + 2 * n + 5;
  const m = (y2 - y1) / (x2 - x1);
  const b = y1 - m * x1;
  const targetX = x2 + n + 2;
  const answer = m * targetX + b;
  return make(
    id, "Algebra", "Linear models · reconstructing a function from constraints",
    "A linear function g passes through (" + x1 + ", " + y1 + ") and (" + x2 + ", " + y2 + "). What is g(" + targetX + ")?",
    fmt(answer), [fmt(answer + m), fmt(answer - 2), fmt(answer + 3 * m)],
    [
      "Find the slope from the two data points: m = (" + y2 + " − " + y1 + ")/(" + x2 + " − " + x1 + ") = " + fmt(m) + ".",
      "Use y = mx + b and substitute (" + x1 + ", " + y1 + ") to get b = " + fmt(b) + ".",
      "The model is g(x) = " + fmt(m) + "x " + (b < 0 ? "− " : "+ ") + fmt(Math.abs(b)) + ".",
      "Evaluate at the requested input: g(" + targetX + ") = " + fmt(m) + "(" + targetX + ") " + (b < 0 ? "− " : "+ ") + fmt(Math.abs(b)) + " = " + fmt(answer) + ".",
      "Check the model against the second supplied point before evaluating the new input."
    ],
    ["(" + x1 + "," + y1 + ")", "(" + x2 + "," + y2 + ")", "y=" + fmt(m) + "x+" + fmt(b), "g(" + targetX + ")"],
    ["Enter both known points in a Desmos table.", "Fit a linear model and verify that it passes through both points.", "Evaluate the fitted function at x = " + targetX + "."]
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
  const k = n + 5;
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
}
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
    const ratio = n + 2;
    const scale = n + 1;
    const smallPerimeter = 12 * scale;
    const smallArea = 6 * scale * scale;
    const largePerimeter = smallPerimeter * ratio;
    const largeArea = smallArea * ratio * ratio;
    const answer = largePerimeter + smallArea;
    return make(
      id, "Geometry & Trigonometry", "Similar figures · scale factors, area, and perimeter",
      "Two similar triangles have corresponding side lengths in the ratio 1:" + ratio + ". The smaller triangle has perimeter " + smallPerimeter + " units and area " + smallArea + " square units. What is the sum of the larger triangle's perimeter and the smaller triangle's area?",
      String(answer), [String(largePerimeter + largeArea), String(smallPerimeter * ratio * ratio + smallArea), String(largePerimeter + smallArea / ratio)],
      [
        "The linear scale factor from the smaller triangle to the larger triangle is " + ratio + ".",
        "Perimeter scales linearly, so the larger perimeter is " + smallPerimeter + " × " + ratio + " = " + largePerimeter + ".",
        "Area scales by the square of the linear factor, so the larger area would be " + smallArea + " × " + ratio + "² = " + largeArea + "; however, the question asks for the larger perimeter plus the smaller area.",
        "The requested sum is " + largePerimeter + " + " + smallArea + " = " + answer + ".",
        "Keep the scale rules separate: lengths and perimeters use the first power of the scale factor, while areas use its square."
      ],
      ["scale=" + ratio, "Psmall=" + smallPerimeter, "Asmall=" + smallArea, "Plarge=Psmall*scale", "Plarge+Asmall"],
      ["Enter the linear scale factor.", "Multiply the small perimeter by the factor once.", "Add the original small-triangle area to obtain " + answer + "."]
    );
  }

  const p = 9 * n;
  const q = 16 * n;
  const hypotenuse = p + q;
  const altitude = Math.sqrt(p * q);
  const leg1 = Math.sqrt(p * hypotenuse);
  const leg2 = Math.sqrt(q * hypotenuse);
  const area = hypotenuse * altitude / 2;
  const answer = fmt(leg1) + " and " + fmt(leg2);
  return make(
    id, "Geometry & Trigonometry", "Right triangles · altitude to the hypotenuse and geometric means",
    "In a right triangle, the altitude to the hypotenuse divides the hypotenuse into segments of " + p + " and " + q + " units. What are the lengths of the two legs?",
    answer, [fmt(Math.sqrt(p * p + q * q)) + " and " + fmt(hypotenuse), fmt(p + q) + " and " + fmt(altitude), fmt(Math.sqrt(p * hypotenuse)) + " and " + fmt(Math.sqrt(p * q))],
    [
      "The whole hypotenuse is the sum of the two segments: " + p + " + " + q + " = " + hypotenuse + ".",
      "By the right-triangle altitude theorem, each leg is the geometric mean of the hypotenuse and the adjacent hypotenuse segment.",
      "The leg adjacent to the " + p + "-unit segment has length √(" + p + " × " + hypotenuse + ") = " + fmt(leg1) + ".",
      "The other leg has length √(" + q + " × " + hypotenuse + ") = " + fmt(leg2) + ".",
      "The altitude itself is √(" + p + " × " + q + ") = " + fmt(altitude) + ", which provides an independent check through the area formula.",
      "Do not mistake the altitude for either leg; each leg uses the full hypotenuse multiplied by its adjacent segment."
    ],
    ["c=" + p + "+" + q, "leg1=sqrt(" + p + "*c)", "leg2=sqrt(" + q + "*c)", "altitude=sqrt(" + p + "*" + q + ")", "area=c*altitude/2"],
    ["Enter the two hypotenuse segments and add them to get the full hypotenuse.", "Use the geometric-mean relationship for each leg.", "Check the result with the Pythagorean theorem."]
  );
});

export const additionalExtremeQuestions: ExtremeQuestion[] = [
  ...algebra,
  ...advanced,
  ...data,
  ...geometry,
];
