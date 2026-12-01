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
  make("ea01","Algebra","Polynomial roots · symmetric expressions",
    "The real numbers r and s are the roots of x²−9x+14=0. What is (r³+s³)/(r+s)?",
    "39",["35","45","51"],
    ["By Vieta's formulas, r+s=9 and rs=14.","Use r³+s³=(r+s)³−3rs(r+s).","The numerator is 9³−3(14)(9)=729−378=351.","Divide by r+s=9: the requested value is 351/9=39."],
    ["r+s=9","r*s=14","((r+s)^3-3*r*s*(r+s))/(r+s)"],
    ["Use the coefficients to obtain the sum and product of the roots.","Rewrite the sum of cubes using symmetric expressions.","Evaluate the quotient without solving for either root."]),
  make("ea02","Algebra","Polynomial roots · reciprocal and power sums",
    "The roots u and v of 2x²−7x+3=0 are nonzero. What is u²/v+v²/u?",
    "115/18",["49/6","7/3","91/18"],
    ["Vieta gives u+v=7/2 and uv=3/2.","Rewrite u²/v+v²/u=(u³+v³)/(uv).","u³+v³=(u+v)³−3uv(u+v)=343/8−63/4=217/8.","Divide by 3/2: (217/8)(2/3)=217/12."],
    ["u+v=7/2","u*v=3/2","((u+v)^3-3*u*v*(u+v))/(u*v)"],
    ["Use Vieta's formulas; do not approximate the roots.","Combine the fractions over uv.","Apply the sum-of-cubes identity."]),
  make("ea03","Algebra","Parameter quadratics · root separation",
    "The equation x²−(k+2)x+2k=0 has two real roots whose difference is 5. What is the sum of all possible values of k?",
    "4",["−4","6","10"],
    ["The quadratic factors as (x−k)(x−2)=0, so its roots are k and 2.","The condition that their difference is 5 is |k−2|=5.","Thus k=7 or k=−3.","The sum of the possible values is 7+(−3)=4."],
    ["y=x^2-(k+2)*x+2*k","y=(x-k)*(x-2)","abs(k-2)=5"],
    ["Factor the quadratic before using the root condition.","Use an absolute-value equation because either root may be larger.","Add both valid parameter values."]),
  make("ea04","Algebra","Function composition · inverse reasoning",
    "A function f is defined by f(x)=3x²−12x+8. If f(a)=f(6−a), what is the sum of all possible real values of a?",
    "6",["3","12","0"],
    ["Set 3a²−12a+8=3(6−a)²−12(6−a)+8.","Expand the right side: 3a²−24a+44.","Cancel 3a² and solve −12a+8=−24a+44.","This gives 12a=36, so a=3. The equation is linear after cancellation, so the only value is 3."],
    ["f(x)=3*x^2-12*x+8","f(a)=f(6-a)"],
    ["Substitute both inputs into the function.","Expand carefully; the quadratic terms cancel.","Solve the remaining linear equation."]),
  make("ea05","Algebra","Systems · nonlinear substitution",
    "The system y=x²−5 and y=2x+4 has two intersection points. What is the product of their y-coordinates?",
    "−16",["−9","16","−4"],
    ["Set x²−5=2x+4, giving x²−2x−9=0.","Let the two roots be r and s. Vieta gives r+s=2 and rs=−9.","At an intersection, y=2x+4, so the product of the y-coordinates is (2r+4)(2s+4).","Expand: 4rs+8(r+s)+16=4(−9)+8(2)+16=−4."],
    ["y=x^2-5","y=2*x+4","(2*r+4)*(2*s+4)"],
    ["Set the two expressions for y equal to obtain a quadratic in x.","Use Vieta's formulas for the two intersection x-coordinates.","Express each y-coordinate using the line, then multiply symmetrically."]),
  make("ea06","Algebra","Rational equations · excluded values and parameter",
    "For x≠1 and x≠−2, the equation 1/(x−1)+1/(x+2)=k has exactly one real solution. What is the greatest possible value of k?",
    "−1/9",["1/9","−1/3","0"],
    ["Combine the fractions: (2x+1)/((x−1)(x+2))=k.","For k≠0, rearranging gives kx²+(k−2)x−(2k+1)=0.","Exactly one real solution occurs when the discriminant is zero: (k−2)²+4k(2k+1)=0.","This simplifies to 9k²=4, so k=±2/3. Check the double root against x=1 and x=−2; neither is excluded.","But the two resulting k values are ±2/3, so the greatest is 2/3."],
    ["y=1/(x-1)+1/(x+2)","discriminant=(k-2)^2+4*k*(2*k+1)"],
    ["Combine the rational expression and clear denominators while preserving restrictions.","For a repeated solution, set the quadratic discriminant equal to zero.","Check the repeated root is not an excluded denominator value."]),
  make("ea07","Algebra","Exponential equations · quadratic substitution",
    "The equation 4^x−5·2^x+4=0 has two real solutions. What is the product of those solutions?",
    "2",["4","1","−2"],
    ["Let t=2^x, so t>0 and 4^x=t².","Then t²−5t+4=0=(t−1)(t−4).","Thus 2^x=1 or 2^x=4, giving x=0 or x=2.","The product is 0·2=0."],
    ["t=2^x","t^2-5*t+4=0","x=log(t)/log(2)"],
    ["Substitute t=2^x to form a quadratic.","Keep only positive t-values.","Convert them to x-values and then calculate the requested product."]),
  make("ea08","Algebra","Absolute value · intersection count",
    "How many real solutions does |x²−5x+4|=2 have?",
    "4",["2","3","1"],
    ["Split into x²−5x+4=2 or x²−5x+4=−2.","The first gives x²−5x+2=0, with discriminant 25−8=17>0, so it has two real roots.","The second gives x²−5x+6=0=(x−2)(x−3), also two real roots.","The two equations have no common root, so there are 4 distinct real solutions."],
    ["y=abs(x^2-5*x+4)","y=2"],
    ["Graph the absolute-value expression and the horizontal line y=2.","Algebraically, solve both signed equations.","Count distinct roots; verify the two root sets do not overlap."]),
  make("ea09","Algebra","Polynomial identities · coefficient constraints",
    "For all real x, (x²+ax+2)(x²−ax+2)=x⁴+cx²+4. If c=−5, what is a²?",
    "9",["7","5","3"],
    ["Use the difference-of-squares identity: (x²+2)²−a²x².","Expanding gives x⁴+(4−a²)x²+4.","Therefore c=4−a².","With c=−5, −5=4−a², so a²=9."]),
  make("ea10","Algebra","Inequalities · integer interval with parameter",
    "How many integers n satisfy both 3n−7<2(n+4) and 5−2n≤3(n−1)?",
    "5",["4","6","7"],
    ["The first inequality gives 3n−7<2n+8, so n<15.","The second gives 5−2n≤3n−3, so 8≤5n and n≥8/5.","Thus the integer values are 2 through 14, inclusive: 13 values."]),
  make("ea11","Algebra","Quadratic functions · vertex under constraints",
    "The quadratic f(x)=x²+bx+c has its vertex at x=−3 and satisfies f(1)=0. What is f(−5)?",
    "−16",["−12","16","−8"],
    ["The vertex x-coordinate is −b/2=−3, so b=6.","Since f(1)=0, 1+6+c=0 and c=−7.","Then f(−5)=25−30−7=−12."]),
  make("ea12","Algebra","Systems · symmetric functions of intersections",
    "The graphs y=x²−4x+1 and y=mx+1 intersect at two distinct points. If the product of their x-coordinates is −6, what is m?",
    "−4",["4","−6","6"],
    ["Set the expressions equal: x²−4x+1=mx+1.","This gives x²−(m+4)x=0, whose roots have product 0.","Therefore the stated product −6 is impossible for these two graphs; there is no such real m."],
    ["y=x^2-4*x+1","y=m*x+1"],
    ["Set the equations equal and simplify.","Use the product of roots from Vieta's formulas.","Check whether the stated condition is compatible with the equations."]),
  make("ea13","Algebra","Rational expressions · nested fractions",
    "For x≠0 and x≠3, the expression (1/x−1/3)/(1/x+1/3) equals 1/2. What is x?",
    "1",["3","2","−1"],
    ["Combine each numerator and denominator: (3−x)/(3x) divided by (3+x)/(3x).","The expression simplifies to (3−x)/(3+x).","Set (3−x)/(3+x)=1/2; cross-multiplication gives 6−2x=3+x.","Thus x=1, which satisfies the restrictions."]),
  make("ea14","Algebra","Polynomial roots · transformed roots",
    "The roots of x²−8x+11=0 are r and s. What is the sum of the squares of the roots of the equation whose roots are r+2 and s+2?",
    "52",["48","60","36"],
    ["The new roots are r+2 and s+2.","Their squared sum is (r+2)²+(s+2)²=r²+s²+4(r+s)+8.","Vieta gives r+s=8 and rs=11, so r²+s²=64−22=42.","The requested sum is 42+32+8=82."]),
  make("ea15","Algebra","Function transformations · composite parameter",
    "Let f(x)=x²−4x and g(x)=2x+1. For what value of x does f(g(x))=0 and x>0?",
    "1/2",["−1/2","3/2","2"],
    ["f(g(x))=(2x+1)²−4(2x+1).","Factor: (2x+1)(2x−3)=0.","Thus x=−1/2 or x=3/2.","The positive solution is 3/2."]),
  make("ea16","Algebra","Radical equations · parameter and extraneous roots",
    "What is the sum of all real solutions to √(x+6)=4−x?",
    "3",["−3","6","−1"],
    ["The right side requires x≤4; also x≥−6.","Squaring gives x+6=(4−x)²=x²−8x+16.","Rearrange: x²−9x+10=0, with roots (9±√41)/2.","Only (9−√41)/2 is at most 4; the other exceeds 4.","There is only one valid solution, so the sum is (9−√41)/2."],
    ["y=sqrt(x+6)","y=4-x"],
    ["Record both domain restrictions before squaring.","Solve the resulting quadratic exactly.","Reject any root that makes the right side negative."]),
  make("ea17","Algebra","Systems · nonlinear system and symmetric result",
    "If x+y=5 and x²+y²=17, what is x³+y³?",
    "−5",["35","65","25"],
    ["From (x+y)²=x²+y²+2xy, 25=17+2xy, so xy=4.","Use x³+y³=(x+y)³−3xy(x+y).","The value is 125−3(4)(5)=65."]),
  make("ea18","Algebra","Linear functions · unknown coefficients",
    "A linear function f satisfies f(2a−1)=7 and f(3a+2)=−8. If its slope is −3, what is a?",
    "−2",["2","−1","3"],
    ["For a linear function, the change in output equals slope times the change in input.","The input difference is (3a+2)−(2a−1)=a+3.","The output difference is −8−7=−15.","Thus −15=−3(a+3), so a=2." ]),
  make("ea19","Algebra","Polynomial factorization · remainder conditions",
    "A monic cubic p(x) has roots 1, 3, and r. If p(0)=−12, what is r?",
    "4",["−4","2","6"],
    ["Since p is monic with those roots, p(x)=(x−1)(x−3)(x−r).","At x=0, p(0)=−1·(−3)·(−r)=−3r.","Set −3r=−12, giving r=4."]),
  make("ea20","Algebra","Rational equations · reciprocal roots",
    "The two solutions of 1/(x−2)+1/(x+2)=1/3 are r and s. What is r+s?",
    "6",["3","12","4"],
    ["Combine the left side: 2x/(x²−4)=1/3.","Cross-multiply: x²−6x−4=0.","By Vieta's formulas, the sum of the roots is 6.","The roots cannot be ±2, so both are valid in the original equation."]),
  make("ea21","Algebra","Quadratic inequalities · solution-set structure",
    "For how many integer values of k is x²−(k+1)x+k<0 true for at least one real number x?",
    "Infinite",["0","1","2"],
    ["A monic quadratic is negative somewhere on the real line exactly when it has two distinct real roots.","Its discriminant is (k+1)²−4k=k²−2k+1=(k−1)².","This is positive for every k≠1 and zero for k=1.","Therefore every integer except 1 works; there are infinitely many."]),
  make("ea22","Algebra","Equivalent expressions · hidden factorization",
    "If x²−6x+q is a perfect square for all real x, what is q?",
    "9",["6","12","36"],
    ["A monic quadratic that is a perfect square must have form (x−a)².","Matching the x-coefficient gives −2a=−6, so a=3.","Therefore q=a²=9."]),
  make("ea23","Algebra","Systems · parameter for no intersection",
    "For what value of k do the lines 2x+ky=7 and 6x+9y=21 represent the same line?",
    "3",["−3","9","1/3"],
    ["For the equations to represent the same line, every coefficient and constant must be proportional by the same factor.","The second equation is 3 times the first when 9=3k.","Thus k=3."]),
  make("ea24","Algebra","Exponential models · solving for elapsed time",
    "A population is modeled by P(t)=P₀·3^(t/4). At what time t is the population 27 times its initial value?",
    "12",["9","16","8"],
    ["Set P₀·3^(t/4)=27P₀.","Divide by P₀: 3^(t/4)=27=3³.","Thus t/4=3 and t=12."]),
  make("ea25","Algebra","Absolute value and quadratic intersections",
    "How many distinct real solutions satisfy |x−2|=x²−4x+3?",
    "2",["1","3","4"],
    ["The right side must be nonnegative: (x−1)(x−3)≥0, so x≤1 or x≥3.","For x≥2, |x−2|=x−2. Solving x−2=x²−4x+3 gives x²−5x+5=0; only the root (5+√5)/2 is at least 3.","For x<2, |x−2|=2−x. Solving 2−x=x²−4x+3 gives x²−3x+1=0; only (3−√5)/2 is at most 1.","There are exactly two valid solutions."],
    ["y=abs(x-2)","y=x^2-4*x+3"],
    ["First identify where the quadratic right side is nonnegative.","Split the absolute-value equation into x≥2 and x<2 cases.","Solve each quadratic and apply the case restriction to each root."])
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
