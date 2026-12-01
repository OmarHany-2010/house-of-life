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
  expressions: string[] = [],
  desmosSteps: string[] = [],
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

const algebra: ExtremeQuestion[] = [
  make("ea01","Algebra","Polynomial identities · symmetric sums",
    "The roots r and s of x² − 7x + 10 = 0 are distinct. What is r³ + s³?",
    "133",["163","223","343"],
    ["By Vieta's formulas, r + s = 7 and rs = 10.","Use r³+s³=(r+s)³−3rs(r+s).","Substitute: 7³−3(10)(7)=343−210=133."],
    ["r+s=7","r*s=10","(r+s)^3-3*r*s*(r+s)"],
    ["Enter r+s=7 and rs=10 from the coefficients.","Evaluate (r+s)^3−3rs(r+s)."]),
  make("ea02","Algebra","Quadratics · discriminant and tangency",
    "For what value of k does x² − 6x + k = 0 have exactly one real solution?",
    "9",["6","−9","36"],
    ["A quadratic has exactly one real solution when its discriminant is zero.","Set (−6)²−4(1)(k)=0.","36−4k=0, so k=9."],
    ["y=x^2-6*x+k","discriminant=36-4*k"],
    ["Use the discriminant b²−4ac.","Set it equal to zero and solve for k."]),
  make("ea03","Algebra","Absolute value · piecewise equations",
    "What is the sum of all real solutions to |2x−5|=x+1?",
    "22/3",["6","10/3","4"],
    ["The right side requires x≥−1.","Case 1: 2x−5=x+1 gives x=6.","Case 2: −(2x−5)=x+1 gives 3x=4, so x=4/3.","Both satisfy the original equation; their sum is 6+4/3=22/3."],
    ["y=abs(2*x-5)","y=x+1"],
    ["Graph both sides and find both intersections.","Check each intersection in the original equation."]),
  make("ea04","Algebra","Systems · symmetric expressions",
    "A system has x+y=8 and xy=12. What is x²+y²?",
    "40",["52","64","28"],
    ["Square the sum: (x+y)²=x²+2xy+y².","Therefore x²+y²=(x+y)²−2xy.","Substitute 8²−2(12)=64−24=40."],
    ["x+y=8","x*y=12","(x+y)^2-2*x*y"],
    ["Use the identity (x+y)²=x²+2xy+y².","Substitute the given sum and product."]),
  make("ea05","Algebra","Function composition · nested transformations",
    "Let f(x)=2x²−3 and g(x)=x+4. What is f(g(−2))−g(f(−2))?",
    "−4",["−13","29","−5"],
    ["First, g(−2)=2, so f(g(−2))=f(2)=5.","Next, f(−2)=5, so g(f(−2))=g(5)=9.","The requested difference is 5−9=−4."],
    ["f(x)=2*x^2-3","g(x)=x+4","f(g(-2))-g(f(-2))"],
    ["Evaluate the inner function first in each composition.","Keep the order of composition; f(g(x)) and g(f(x)) are generally different."]),
  make("ea06","Algebra","Exponential equations · substitution",
    "If 3^(2x)−10·3^x+9=0, what is the sum of the real solutions?",
    "2",["1","3","4"],
    ["Let t=3^x, where t>0. Then t²−10t+9=0.","Factor: (t−1)(t−9)=0, so t=1 or t=9.","Thus x=0 or x=2, and the sum is 2."],
    ["t=3^x","t^2-10*t+9=0","x=log(1)/log(3)","x=log(9)/log(3)"],
    ["Substitute t=3^x to obtain a quadratic.","Discard nonpositive t-roots if any appear.","Convert each positive t-root back to x."]),
  make("ea07","Algebra","Rational equations · domain restrictions",
    "For x≠2, solve x/(x−2)=3/(x−2)+2. What is x?",
    "1",["−1","2","3"],
    ["The restriction is x≠2.","Multiply both sides by x−2: x=3+2(x−2).","Simplify x=2x−1, giving x=1."]),
  make("ea08","Algebra","Linear models · rate of change and intercept",
    "A linear function f satisfies f(a)=17 and f(a+4)=−3. What is f(a+10)−f(a−2)?",
    "−60",["−30","−50","60"],
    ["The slope is (−3−17)/4=−5.","The two inputs a+10 and a−2 differ by 12.","For a linear function, the output difference is slope × input difference = −5(12)=−60."],
    ["m=(-3-17)/4","difference=m*((a+10)-(a-2))"],
    ["Find the constant rate of change from the two function values.","Multiply it by the difference between the requested inputs."]),
  make("ea09","Algebra","Polynomial remainder theorem · nested conditions",
    "A polynomial p satisfies p(x)=(x−4)(x+2)+7. What is p(4)+p(−2)?",
    "14",["7","−2","0"],
    ["At x=4, the product (x−4)(x+2) is zero, so p(4)=7.","At x=−2, that same product is zero, so p(−2)=7.","The sum is 14."],
    ["p(x)=(x-4)*(x+2)+7","p(4)+p(-2)"],
    ["Substitute each input directly.","Notice each input makes one factor zero."]),
  make("ea10","Algebra","Inequalities · parameter intervals",
    "For how many integer values of n is the inequality −3 < (2n−1)/5 ≤ 4 true?",
    "17",["16","18","15"],
    ["Multiply by 5: −15 < 2n−1 ≤ 20.","Add 1: −14 < 2n ≤ 21.","Divide by 2: −7 < n ≤ 10.5.","The integers are −6 through 10, giving 17 values."]),
  make("ea11","Algebra","Quadratic functions · vertex and transformed values",
    "The function f(x)=a(x−3)²−8 has f(1)=0. What is f(7)?",
    "24",["16","32","−8"],
    ["Use f(1)=0: 4a−8=0, so a=2.","Then f(7)=2(7−3)²−8=2(16)−8=24."]),
  make("ea12","Algebra","Systems · elimination with parameter",
    "The system 3x+2y=19 and 5x−2y=13 has solution (x,y). What is x²−y²?",
    "15/4",["5","25","−13"],
    ["Add the equations to eliminate y: 8x=32, so x=4.","Substitute: 12+2y=19, so y=7/2.","Then x²−y²=16−49/4=15/4."]),
  make("ea13","Algebra","Equivalent expressions · completing the square",
    "For what value of c is x²+10x+c a perfect-square trinomial?",
    "25",["10","20","100"],
    ["A perfect square with x² and 10x must be (x+5)².","Expanding gives x²+10x+25.","Therefore c=25."]),
  make("ea14","Algebra","Function inverses · domain and range",
    "A one-to-one function is f(x)=5−2x. What is f⁻¹(−7)?",
    "6",["−6","1","−1"],
    ["To find f⁻¹(−7), solve f(x)=−7.","5−2x=−7 gives −2x=−12 and x=6.","Therefore f⁻¹(−7)=6."]),
  make("ea15","Algebra","Nonlinear equations · factorization and constraints",
    "If x and y are positive and x+y=11 and x²+y²=65, what is xy?",
    "28",["26","32","46"],
    ["Use (x+y)²=x²+y²+2xy.","121=65+2xy, so 2xy=56.","Thus xy=28."]),
  make("ea16","Algebra","Radical equations · checking extraneous solutions",
    "What is the solution to √(3x+4)=x?",
    "4",["−1","1","−4"],
    ["The right side requires x≥0.","Squaring gives 3x+4=x², or (x−4)(x+1)=0.","The candidates are 4 and −1, but only 4 satisfies x≥0 and the original equation."]),
  make("ea17","Algebra","Exponential growth · comparing equivalent forms",
    "A quantity is multiplied by 1.2 each hour. By what factor has it changed after 5 hours?",
    "2.48832",["2.4","1.2⁵−1","6"],
    ["Repeated multiplication gives a factor of 1.2⁵.","Evaluating gives 2.48832.","The total increase is 148.832%, but the question asks for the final multiplicative factor."]),
  make("ea18","Algebra","Linear inequalities · compound constraints",
    "How many integers satisfy 2(3x−5)≤4x+7 and 5x−1>2x+11?",
    "4",["5","6","7"],
    ["The first inequality gives 6x−10≤4x+7, so x≤17/2.","The second gives 3x>12, so x>4.","The integers are 5, 6, 7, and 8: there are 4." ]),
  make("ea19","Algebra","Polynomial identities · coefficient comparison",
    "If (x+2)(x²+ax+b)=x³+5x²+8x+4 for all x, what is a+b?",
    "5",["4","7","8"],
    ["Expand the left side: x³+(a+2)x²+(b+2a)x+2b.","Compare coefficients: a+2=5, so a=3; 2b=4, so b=2.","Thus a+b=5." ]),
  make("ea20","Algebra","Function transformations · horizontal shifts",
    "If f(x)=x²−6x+11, what is the minimum value of f(x+2)?",
    "2",["−2","1","3"],
    ["Complete the square: f(x)=(x−3)²+2.","Then f(x+2)=(x−1)²+2.","Its minimum is 2." ]),
  make("ea21","Algebra","Rational expressions · simplifying under restrictions",
    "For x≠−3, simplify [(x²−9)/(x+3)]−(x−1).",
    "−2",["−1","x+2","2x−2"],
    ["Factor x²−9=(x−3)(x+3).","For x≠−3, the fraction simplifies to x−3.","Subtract x−1: (x−3)−(x−1)=−2." ]),
  make("ea22","Algebra","Systems · intersection and target expression",
    "The lines y=4x−9 and y=−2x+15 intersect at (x,y). What is 3x+y?",
    "19",["12","18","21"],
    ["Set the expressions equal: 4x−9=−2x+15.","Then 6x=24, so x=4; substituting gives y=7.","Thus 3x+y=12+7=19." ]),
  make("ea23","Algebra","Quadratic roots · reciprocal relationships",
    "If r and s are the roots of 2x²−5x+1=0, what is 1/r+1/s?",
    "5",["2","1/2","10"],
    ["By Vieta, r+s=5/2 and rs=1/2.","Then 1/r+1/s=(r+s)/(rs).","The value is (5/2)/(1/2)=5." ]),
  make("ea24","Algebra","Absolute value inequalities · interval length",
    "What is the length of the solution interval to |3x−6|<12?",
    "8",["4","6","12"],
    ["Rewrite as −12<3x−6<12.","Add 6 and divide by 3: −2<x<6.","The interval length is 6−(−2)=8." ]),
  make("ea25","Algebra","Nonlinear systems · substitution",
    "If y=x²−5 and y=3x+3, what is the sum of the x-coordinates of the intersection points?",
    "3",["−3","5","8"],
    ["Set the equations equal: x²−5=3x+3.","Rearrange to x²−3x−8=0.","By Vieta, the sum of the roots is 3."])
];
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
