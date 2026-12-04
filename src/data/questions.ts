import { longVideoQuestions } from "./long-video-bank.js";
import { desmosTechniqueQuestions } from "./desmos-technique-bank.js";
import { frameworkPracticeQuestions } from "./framework-practice-bank.js";
import { extremeQuestions } from "./extreme-questions.js";
export type DomainId = "algebra" | "advanced" | "problem-solving" | "geometry" | "extreme";

export type Difficulty = "easy" | "medium" | "hard" | "extreme";

export type Choice = {
  id: "A" | "B" | "C" | "D";
  text: string;
};

export type Question = {
  id: string;
  domain: DomainId;
  difficulty: Difficulty;
  skill: string;
  stem: string;
  lines?: string[];
  choices: Choice[];
  answer: string;
  answerText?: string;
  responseType?: "choice" | "numeric";
  desmos: string[];
  desmosExpressions?: string[];
  why: string;
};

export type Domain = {
  id: DomainId;
  title: string;
  blurb: string;
  focus: string;
};

export const domains: Domain[] = [
  {
    id: "algebra",
    title: "Algebra",
    blurb: "Lines, systems, inequalities, and equivalent linear forms.",
    focus: "Graph both sides, drag a slider, or read an intersection.",
  },
  {
    id: "advanced",
    title: "Advanced Math",
    blurb: "Quadratics, functions, exponents, and nonlinear equivalents.",
    focus: "Define a function, regress a constant, or overlay graphs.",
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    blurb: "Percents, ratios, averages, and models from data.",
    focus: "Use a table, mean, median, or a straight-line fit.",
  },
  {
    id: "geometry",
    title: "Geometry",
    blurb: "Circles, distance, midpoint, slope, and area on the plane.",
    focus: "Plot points, then use distance and midpoint.",
  },
  {
    id: "extreme",
    title: "Extreme Questions",
    blurb: "100 high-difficulty SAT Math challenges from Omar’s source collection.",
    focus: "Work through a mixed-domain set with detailed reasoning and Desmos walkthroughs.",
  },
];

export const questions: Question[] = [
  {
    id: "a1",
    domain: "algebra",
    difficulty: "easy",
    skill: "Slider",
    stem: "The line y = 3x + b passes through the point (2, 11). What is the value of b?",
    choices: [
      { id: "A", text: "3" },
      { id: "B", text: "5" },
      { id: "C", text: "8" },
      { id: "D", text: "11" },
    ],
    answer: "B",
    desmos: [
      "Add a table row for the point (2, 11).",
      "Type y = 3x + b and press enter. A slider for b appears.",
      "Drag b until the line passes through the point. It lands on 5.",
    ],
    why: "Substitute the point: 11 = 3(2) + b, so 11 = 6 + b and b = 5.",
  },
  {
    id: "a2",
    domain: "algebra",
    difficulty: "medium",
    skill: "System",
    stem: "What is the value of x in the system below?",
    lines: ["2x + y = 11", "x − y = 1"],
    choices: [
      { id: "A", text: "2" },
      { id: "B", text: "3" },
      { id: "C", text: "4" },
      { id: "D", text: "5" },
    ],
    answer: "C",
    desmos: [
      "Graph 2x + y = 11.",
      "Graph x − y = 1 on the next line.",
      "Click the intersection. The point is (4, 3), so x = 4.",
    ],
    why: "Add the equations: 3x = 12, so x = 4. Then 4 − y = 1 gives y = 3.",
  },
  {
    id: "a3",
    domain: "algebra",
    difficulty: "medium",
    skill: "Infinite solutions",
    stem: "The equation kx + 6 = 4x + 6 has infinitely many solutions. What is k?",
    choices: [
      { id: "A", text: "0" },
      { id: "B", text: "2" },
      { id: "C", text: "4" },
      { id: "D", text: "6" },
    ],
    answer: "C",
    desmos: [
      "Type y = kx + 6 and y = 4x + 6.",
      "Move the slider for k. The lines overlap for every x only when k = 4.",
    ],
    why: "Infinitely many solutions means the two sides are the same line. The slopes match only when k = 4, and the intercepts already match.",
  },
  {
    id: "a4",
    domain: "algebra",
    difficulty: "medium",
    skill: "No solution",
    stem: "Which equation has no solution?",
    choices: [
      { id: "A", text: "2x + 1 = 2x + 1" },
      { id: "B", text: "2x + 1 = 2x + 4" },
      { id: "C", text: "2x + 1 = x + 4" },
      { id: "D", text: "2x + 1 = 4x + 1" },
    ],
    answer: "B",
    desmos: [
      "Graph the left side and the right side of each choice as two equations in y.",
      "No solution means the graphs never meet. Choice B is two parallel lines.",
    ],
    why: "Subtract 2x from both sides of choice B and you get 1 = 4, which is never true. Choice A is true for every x. Choices C and D each have one solution.",
  },
  {
    id: "a5",
    domain: "algebra",
    difficulty: "medium",
    skill: "Equivalent form",
    stem: "Which expression is equivalent to 3(2x − 5) − 4x?",
    choices: [
      { id: "A", text: "2x − 15" },
      { id: "B", text: "2x − 5" },
      { id: "C", text: "10x − 15" },
      { id: "D", text: "−2x − 15" },
    ],
    answer: "A",
    desmos: [
      "Graph y = 3(2x − 5) − 4x.",
      "Graph y = 2x − 15.",
      "The graphs lie on top of each other, so the expressions are equivalent.",
    ],
    why: "Distribute: 6x − 15 − 4x = 2x − 15.",
  },
  {
    id: "a6",
    domain: "algebra",
    difficulty: "easy",
    skill: "Linear model",
    stem: "A reading room charges 8 coins to enter and 3 coins for each scroll checked out. The cost of n scrolls is C = 8 + 3n. What is the cost of 7 scrolls?",
    choices: [
      { id: "A", text: "24" },
      { id: "B", text: "29" },
      { id: "C", text: "32" },
      { id: "D", text: "56" },
    ],
    answer: "B",
    desmos: [
      "Type C(n) = 8 + 3n.",
      "On the next line type C(7). Desmos reports 29.",
    ],
    why: "C(7) = 8 + 3(7) = 8 + 21 = 29.",
  },
  {
    id: "a7",
    domain: "algebra",
    difficulty: "hard",
    skill: "Inequality",
    stem: "Which value is a solution of −2x + 5 > 11?",
    choices: [
      { id: "A", text: "0" },
      { id: "B", text: "−2" },
      { id: "C", text: "−3" },
      { id: "D", text: "−4" },
    ],
    answer: "D",
    desmos: [
      "Graph y = −2x + 5 and y = 11.",
      "The strict inequality holds where the slanted line is above y = 11, which is left of x = −3.",
      "Among the choices, only x = −4 sits in that region.",
    ],
    why: "−2x > 6. Dividing by −2 reverses the sign, so x < −3. Of the choices, only −4 is less than −3. At x = −3 the two sides are equal, which does not satisfy a strict inequality.",
  },
  {
    id: "a8",
    domain: "algebra",
    difficulty: "hard",
    skill: "Number of solutions",
    stem: "For which value of k does the system have infinitely many solutions?",
    lines: ["y = 2x + 1", "y = 2x + k"],
    choices: [
      { id: "A", text: "−1" },
      { id: "B", text: "0" },
      { id: "C", text: "1" },
      { id: "D", text: "2" },
    ],
    answer: "C",
    desmos: [
      "Graph both equations and open the slider for k.",
      "Parallel lines never meet when k is not 1. They become the same line when k = 1.",
    ],
    why: "Same slope already. The intercepts match, and the lines coincide, only when k = 1.",
  },
  {
    id: "a9",
    domain: "algebra",
    difficulty: "medium",
    skill: "Table",
    stem: "A line passes through (1, 4) and (4, 13). What is the value of y when x = 7?",
    choices: [
      { id: "A", text: "19" },
      { id: "B", text: "22" },
      { id: "C", text: "25" },
      { id: "D", text: "28" },
    ],
    answer: "B",
    desmos: [
      "Open a table and enter (1, 4) and (4, 13).",
      "Type y_1 ~ m x_1 + b. Desmos fits m = 3 and b = 1.",
      "Type y = 3x + 1, then look up x = 7. The height is 22.",
    ],
    why: "The slope is (13 − 4) / (4 − 1) = 3. The line is y − 4 = 3(x − 1), or y = 3x + 1. At x = 7, y = 22.",
  },
  {
    id: "v1",
    domain: "advanced",
    difficulty: "medium",
    skill: "Vertex form",
    stem: "A fountain’s height in meters is h(t) = a(t − 3)² + 18, and h(0) = 0. What is h(4)?",
    choices: [
      { id: "A", text: "12" },
      { id: "B", text: "14" },
      { id: "C", text: "16" },
      { id: "D", text: "18" },
    ],
    answer: "C",
    desmos: [
      "Type h(t) = a(t - 3)^2 + 18.",
      "Type h(0) = 0. Desmos gives a = -2.",
      "Type h(4). The value is 16.",
    ],
    why: "h(0) = 9a + 18 = 0, so a = −2. Then h(4) = −2(1)² + 18 = 16.",
  },
  {
    id: "v2",
    domain: "advanced",
    difficulty: "medium",
    skill: "Constant identity",
    stem: "The expression (x + 4)(x − 4) − x² equals the same number for every value of x. What is that number?",
    choices: [
      { id: "A", text: "−16" },
      { id: "B", text: "−8" },
      { id: "C", text: "0" },
      { id: "D", text: "16" },
    ],
    answer: "A",
    desmos: [
      "Type x_1 = [1...10].",
      "Type (x_1 + 4)(x_1 - 4) - x_1^2 ~ c.",
      "Desmos returns c = −16, the same for every x in the list.",
    ],
    why: "Difference of squares: (x + 4)(x − 4) = x² − 16. Subtract x² and the expression is −16.",
  },
  {
    id: "v3",
    domain: "advanced",
    difficulty: "medium",
    skill: "Factor",
    stem: "For which value of n is (x − 3) a factor of 2x² + nx − 15?",
    choices: [
      { id: "A", text: "−5" },
      { id: "B", text: "−1" },
      { id: "C", text: "1" },
      { id: "D", text: "5" },
    ],
    answer: "B",
    desmos: [
      "Graph y = 2x^2 + nx - 15 and turn on the slider for n.",
      "Also graph y = x − 3, or simply watch the x-intercepts of the parabola.",
      "Drag n until one intercept sits on x = 3. That happens at n = −1.",
    ],
    why: "If (x − 3) is a factor, the polynomial is 0 at x = 3: 2(9) + 3n − 15 = 0, so 3 + 3n = 0 and n = −1.",
  },
  {
    id: "v4",
    domain: "advanced",
    difficulty: "hard",
    skill: "One solution",
    stem: "The equation x² + kx + 9 = 0 has exactly one real solution, and k > 0. What is k?",
    choices: [
      { id: "A", text: "3" },
      { id: "B", text: "6" },
      { id: "C", text: "9" },
      { id: "D", text: "18" },
    ],
    answer: "B",
    desmos: [
      "Graph y = x^2 + kx + 9.",
      "Slide k until the parabola touches the x-axis at exactly one point.",
      "The positive touch is k = 6, at the point (−3, 0).",
    ],
    why: "One real solution means discriminant zero: k² − 36 = 0. Since k > 0, k = 6.",
  },
  {
    id: "v5",
    domain: "advanced",
    difficulty: "medium",
    skill: "Intersections",
    stem: "How many solutions does the system have?",
    lines: ["y = x² − 4", "y = x − 2"],
    choices: [
      { id: "A", text: "0" },
      { id: "B", text: "1" },
      { id: "C", text: "2" },
      { id: "D", text: "4" },
    ],
    answer: "C",
    desmos: [
      "Graph both equations.",
      "Count the intersection points. There are two: (−1, −3) and (2, 0).",
    ],
    why: "Set x² − 4 = x − 2, so x² − x − 2 = 0, which factors as (x − 2)(x + 1) = 0. Two x-values, two solutions.",
  },
  {
    id: "v6",
    domain: "advanced",
    difficulty: "hard",
    skill: "Absolute value",
    stem: "For every x ≥ 5, the expression |x − 5| + |x + 1| is equivalent to which of the following?",
    choices: [
      { id: "A", text: "2x − 4" },
      { id: "B", text: "6" },
      { id: "C", text: "4" },
      { id: "D", text: "x − 6" },
    ],
    answer: "A",
    desmos: [
      "Graph y = |x − 5| + |x + 1|.",
      "Graph y = 2x − 4.",
      "To the right of x = 5 the two graphs match. They do not match on the whole plane, which is why the condition x ≥ 5 matters.",
    ],
    why: "When x ≥ 5, both expressions inside the absolute values are nonnegative, so the sum is (x − 5) + (x + 1) = 2x − 4.",
  },
  {
    id: "v7",
    domain: "advanced",
    difficulty: "medium",
    skill: "Exponent",
    stem: "Let f(x) = 5 · 2ˣ. What is the value of f(6) / f(3)?",
    choices: [
      { id: "A", text: "2" },
      { id: "B", text: "4" },
      { id: "C", text: "8" },
      { id: "D", text: "40" },
    ],
    answer: "C",
    desmos: [
      "Type f(x) = 5 * 2^x.",
      "Type f(6) / f(3). Desmos returns 8.",
    ],
    why: "The factor 5 cancels. f(6) / f(3) = 2⁶ / 2³ = 2³ = 8.",
  },
  {
    id: "v8",
    domain: "advanced",
    difficulty: "hard",
    skill: "Equivalent form",
    stem: "Which expression is equivalent to (x − 2)² − 9?",
    choices: [
      { id: "A", text: "x² − 4x − 5" },
      { id: "B", text: "x² − 4x + 5" },
      { id: "C", text: "x² − 13" },
      { id: "D", text: "x² − 4x − 13" },
    ],
    answer: "A",
    desmos: [
      "Graph y = (x - 2)^2 - 9.",
      "Graph each answer choice as y = that expression.",
      "Only y = x^2 - 4x - 5 traces the same curve.",
    ],
    why: "(x − 2)² − 9 = x² − 4x + 4 − 9 = x² − 4x − 5.",
  },
  {
    id: "v9",
    domain: "advanced",
    difficulty: "easy",
    skill: "Function value",
    stem: "If f(x) = x² − 3x, what is f(5) − f(2)?",
    choices: [
      { id: "A", text: "6" },
      { id: "B", text: "10" },
      { id: "C", text: "12" },
      { id: "D", text: "18" },
    ],
    answer: "C",
    desmos: [
      "Type f(x) = x^2 - 3x.",
      "Type f(5) − f(2). The value is 12.",
    ],
    why: "f(5) = 25 − 15 = 10 and f(2) = 4 − 6 = −2. Then 10 − (−2) = 12.",
  },
  {
    id: "p1",
    domain: "problem-solving",
    difficulty: "easy",
    skill: "Mean",
    stem: "Five reed pens measure 6, 9, 9, 12, and 14 centimeters. What is the mean length, in centimeters?",
    choices: [
      { id: "A", text: "9" },
      { id: "B", text: "10" },
      { id: "C", text: "11" },
      { id: "D", text: "12" },
    ],
    answer: "B",
    desmos: [
      "Type mean(6, 9, 9, 12, 14).",
      "Desmos returns 10.",
    ],
    why: "The sum is 50. The mean is 50 / 5 = 10.",
  },
  {
    id: "p2",
    domain: "problem-solving",
    difficulty: "easy",
    skill: "Median",
    stem: "A scribe records the scores 5, 8, 8, 13, and 16. What is the median?",
    choices: [
      { id: "A", text: "5" },
      { id: "B", text: "8" },
      { id: "C", text: "10" },
      { id: "D", text: "13" },
    ],
    answer: "B",
    desmos: [
      "Type median(5, 8, 8, 13, 16).",
      "Desmos returns 8.",
    ],
    why: "The list is already in order and has five values. The middle value is 8.",
  },
  {
    id: "p3",
    domain: "problem-solving",
    difficulty: "medium",
    skill: "Percent",
    stem: "A shipment holds 160 clay tablets. Of them, 15% are cracked, and 1/4 of the cracked tablets are repaired the same day. How many tablets are repaired the same day?",
    choices: [
      { id: "A", text: "4" },
      { id: "B", text: "6" },
      { id: "C", text: "24" },
      { id: "D", text: "40" },
    ],
    answer: "B",
    desmos: [
      "Type 0.15 * 160 to get the cracked count, 24.",
      "Type 24 / 4. The repaired count is 6.",
    ],
    why: "15% of 160 is 24 cracked tablets. One fourth of 24 is 6.",
  },
  {
    id: "p4",
    domain: "problem-solving",
    difficulty: "medium",
    skill: "Successive percent",
    stem: "A bronze bowl is marked up 25%, then discounted 20% from the marked-up price. The final price is what percent of the original price?",
    choices: [
      { id: "A", text: "95%" },
      { id: "B", text: "100%" },
      { id: "C", text: "105%" },
      { id: "D", text: "145%" },
    ],
    answer: "B",
    desmos: [
      "Let the original price be 100. Type 100 * 1.25 * 0.80.",
      "The result is 100, so the final price is 100% of the original.",
    ],
    why: "The multipliers are 1.25 and 0.80. Their product is 1, so the price returns to the original amount.",
  },
  {
    id: "p5",
    domain: "problem-solving",
    difficulty: "medium",
    skill: "Interpret a model",
    stem: "A workshop’s weekly cost, in coins, is C = 120 + 18h, where h is the number of hours a lamp burns. What does 18 represent?",
    choices: [
      { id: "A", text: "The cost of the workshop before any lamp hours" },
      { id: "B", text: "The added cost for each hour the lamp burns" },
      { id: "C", text: "The number of hours the lamp burns in a week" },
      { id: "D", text: "The total cost when the lamp burns for 18 hours" },
    ],
    answer: "B",
    desmos: [
      "Graph C = 120 + 18h, using x for h if you prefer.",
      "The line rises by 18 coins each time h increases by 1. The 120 is the cost at h = 0.",
    ],
    why: "In C = 120 + 18h, 120 is the starting cost and 18 is the rate of change per hour.",
  },
  {
    id: "p6",
    domain: "problem-solving",
    difficulty: "hard",
    skill: "Linear fit",
    stem: "Visitors to a courtyard were 40 on day 1, 70 on day 3, and 100 on day 5. If the same linear pattern continues, how many visitors are predicted on day 9?",
    choices: [
      { id: "A", text: "145" },
      { id: "B", text: "160" },
      { id: "C", text: "175" },
      { id: "D", text: "190" },
    ],
    answer: "B",
    desmos: [
      "Enter the points (1, 40), (3, 70), and (5, 100) in a table.",
      "Regress y_1 ~ m x_1 + b. You should see m = 15 and b = 25.",
      "Evaluate 15(9) + 25, which is 160.",
    ],
    why: "From day 1 to day 3 the count rises by 30, so the slope is 15 visitors per day. The model is y = 15x + 25. At x = 9, y = 160.",
  },
  {
    id: "p7",
    domain: "problem-solving",
    difficulty: "medium",
    skill: "Rate",
    stem: "A copyist finishes 18 lines in 12 minutes at a steady rate. How many lines will the copyist finish in 40 minutes?",
    choices: [
      { id: "A", text: "36" },
      { id: "B", text: "48" },
      { id: "C", text: "54" },
      { id: "D", text: "60" },
    ],
    answer: "D",
    desmos: [
      "Type 18 / 12 * 40.",
      "The value is 60.",
    ],
    why: "The rate is 18/12 = 1.5 lines per minute. In 40 minutes that is 60 lines.",
  },
  {
    id: "p8",
    domain: "problem-solving",
    difficulty: "hard",
    skill: "Spread",
    stem: "Set P is 10, 10, 10, 10. Set Q is 2, 6, 14, 18. Which statement is true?",
    choices: [
      { id: "A", text: "P has the greater mean." },
      { id: "B", text: "Q has the greater mean." },
      { id: "C", text: "The means are equal, and Q is more spread out." },
      { id: "D", text: "The means are equal, and P is more spread out." },
    ],
    answer: "C",
    desmos: [
      "Type mean(10, 10, 10, 10) and mean(2, 6, 14, 18). Both are 10.",
      "Type stdev(10, 10, 10, 10) and stdev(2, 6, 14, 18). The second is larger.",
    ],
    why: "Each set sums to 40, so each mean is 10. Every value in P equals the mean, while Q runs from 2 to 18, so Q has the greater spread.",
  },
  {
    id: "p9",
    domain: "problem-solving",
    difficulty: "medium",
    skill: "Weighted mean",
    stem: "On a drill, 25 students scored 80 and 15 students scored 100. What is the mean score of all 40 students?",
    choices: [
      { id: "A", text: "85" },
      { id: "B", text: "87.5" },
      { id: "C", text: "90" },
      { id: "D", text: "92" },
    ],
    answer: "B",
    desmos: [
      "Type (25 * 80 + 15 * 100) / 40.",
      "Desmos returns 87.5.",
    ],
    why: "Total points are 2,000 + 1,500 = 3,500. Divide by 40 students: 87.5.",
  },
  {
    id: "g1",
    domain: "geometry",
    difficulty: "hard",
    skill: "Circle through points",
    stem: "A circle passes through (2, 0), (0, 4), and (0, −4). It crosses the x-axis again at (k, 0). What is k?",
    choices: [
      { id: "A", text: "−8" },
      { id: "B", text: "−4" },
      { id: "C", text: "−2" },
      { id: "D", text: "4" },
    ],
    answer: "A",
    desmos: [
      "Put (2, 0), (0, 4), and (0, −4) in a table.",
      "Regress (x_1 - h)^2 + (y_1 - k)^2 ~ r^2. The center is (-3, 0) and r^2 = 25.",
      "Graph (x + 3)^2 + y^2 = 25. The other x-intercept is (-8, 0).",
    ],
    why: "The chord from (0, 4) to (0, −4) is vertical, so the center lies on the x-axis, say (h, 0). Matching distances gives h = −3 and r² = 25. Then (x + 3)² = 25, so x = 2 or x = −8.",
  },
  {
    id: "g2",
    domain: "geometry",
    difficulty: "easy",
    skill: "Radius",
    stem: "What is the radius of the circle (x − 2)² + (y + 5)² = 49?",
    choices: [
      { id: "A", text: "5" },
      { id: "B", text: "7" },
      { id: "C", text: "24.5" },
      { id: "D", text: "49" },
    ],
    answer: "B",
    desmos: [
      "Graph (x - 2)^2 + (y + 5)^2 = 49.",
      "Click the top and bottom points of the circle. The distance between them is the diameter, 14, so the radius is 7.",
    ],
    why: "The equation is (x − h)² + (y − k)² = r² with r² = 49, so r = 7.",
  },
  {
    id: "g3",
    domain: "geometry",
    difficulty: "easy",
    skill: "Center",
    stem: "For the circle (x − 2)² + (y + 5)² = 49, what is the y-coordinate of the center?",
    choices: [
      { id: "A", text: "−5" },
      { id: "B", text: "2" },
      { id: "C", text: "5" },
      { id: "D", text: "7" },
    ],
    answer: "A",
    desmos: [
      "Graph the circle.",
      "Click the highest and lowest points and type midpoint of those two points. The center is (2, −5).",
    ],
    why: "(y + 5)² is (y − (−5))², so the center’s y-coordinate is −5.",
  },
  {
    id: "g4",
    domain: "geometry",
    difficulty: "medium",
    skill: "Distance",
    stem: "What is the distance between the points (−1, 2) and (5, 10)?",
    choices: [
      { id: "A", text: "8" },
      { id: "B", text: "10" },
      { id: "C", text: "12" },
      { id: "D", text: "14" },
    ],
    answer: "B",
    desmos: [
      "Plot the two points in a table, or type them as ( −1, 2) and (5, 10).",
      "Type distance((-1, 2), (5, 10)). Desmos returns 10.",
    ],
    why: "The horizontal change is 6 and the vertical change is 8. Then √(6² + 8²) = √100 = 10.",
  },
  {
    id: "g5",
    domain: "geometry",
    difficulty: "medium",
    skill: "Midpoint",
    stem: "What is the midpoint of the segment joining (−6, 3) and (2, −5)?",
    choices: [
      { id: "A", text: "(−2, −1)" },
      { id: "B", text: "(−4, −2)" },
      { id: "C", text: "(−2, 1)" },
      { id: "D", text: "(4, −1)" },
    ],
    answer: "A",
    desmos: [
      "Type midpoint((-6, 3), (2, −5)).",
      "Desmos returns (−2, −1).",
    ],
    why: "Average the coordinates: ((−6 + 2) / 2, (3 + (−5)) / 2) = (−2, −1).",
  },
  {
    id: "g6",
    domain: "geometry",
    difficulty: "medium",
    skill: "Diameter",
    stem: "A circle has a diameter with endpoints (1, 1) and (7, 9). What is the radius?",
    choices: [
      { id: "A", text: "5" },
      { id: "B", text: "8" },
      { id: "C", text: "10" },
      { id: "D", text: "14" },
    ],
    answer: "A",
    desmos: [
      "Type distance((1, 1), (7, 9)) to get the diameter, 10.",
      "The radius is half of that: 5. The center is midpoint((1, 1), (7, 9)) = (4, 5).",
    ],
    why: "The changes are 6 and 8, so the diameter is 10 and the radius is 5.",
  },
  {
    id: "g7",
    domain: "geometry",
    difficulty: "hard",
    skill: "Perpendicular slope",
    stem: "A line passes through (0, 0) and (8, 6). A second line is perpendicular to it and passes through (8, 6). What is the slope of the second line?",
    choices: [
      { id: "A", text: "3/4" },
      { id: "B", text: "−3/4" },
      { id: "C", text: "4/3" },
      { id: "D", text: "−4/3" },
    ],
    answer: "D",
    desmos: [
      "Graph the first line as y = (6/8)x, which simplifies to y = (3/4)x.",
      "A perpendicular slope is the negative reciprocal, −4/3.",
      "Check by graphing y - 6 = (-4/3)(x - 8). The lines meet at a right angle.",
    ],
    why: "The first slope is 6/8 = 3/4. Perpendicular slopes multiply to −1, so the second slope is −4/3.",
  },
  {
    id: "g8",
    domain: "geometry",
    difficulty: "medium",
    skill: "Area",
    stem: "A triangle has vertices (0, 0), (10, 0), and (0, 7). What is its area?",
    choices: [
      { id: "A", text: "17" },
      { id: "B", text: "35" },
      { id: "C", text: "70" },
      { id: "D", text: "85" },
    ],
    answer: "B",
    desmos: [
      "Plot the three points and connect them with polygon((0, 0), (10, 0), (0, 7)), if you want the picture.",
      "The base along the x-axis is 10 and the height is 7. Half of 70 is 35.",
    ],
    why: "This is a right triangle with legs 10 and 7. Area = (1/2) · 10 · 7 = 35.",
  },
  {
    id: "g9",
    domain: "geometry",
    difficulty: "medium",
    skill: "Squared radius",
    stem: "A circle is centered at (4, −1) and passes through (4, 5). What is r² in (x − h)² + (y − k)² = r²?",
    choices: [
      { id: "A", text: "6" },
      { id: "B", text: "12" },
      { id: "C", text: "36" },
      { id: "D", text: "48" },
    ],
    answer: "C",
    desmos: [
      "Type distance((4, −1), (4, 5)). The radius is 6.",
      "Square it, or type distance((4, −1), (4, 5))². The result is 36.",
    ],
    why: "The points share an x-coordinate, so the distance is |5 − (−1)| = 6. Then r² = 36.",
  },
  ...longVideoQuestions,
  ...desmosTechniqueQuestions,
  ...frameworkPracticeQuestions,
  ...extremeQuestions,
];

export function domainById(id: string): Domain | undefined {
  return domains.find((domain) => domain.id === id);
}

export function questionsIn(domain: DomainId): Question[] {
  return questions.filter((question) => question.domain === domain);
}

export function questionById(id: string): Question | undefined {
  return questions.find((question) => question.id === id);
}
