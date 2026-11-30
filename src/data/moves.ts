export type Move = {
  id: string;
  title: string;
  when: string;
  steps: string[];
  watch: string;
};

export const moves: Move[] = [
  {
    id: "graph",
    title: "Graph both sides",
    when: "An equation in one variable, or a question that asks how many solutions.",
    steps: [
      "Type the left side as y = (left side).",
      "Type the right side as a second equation.",
      "Every intersection is a solution. Parallel lines mean none. The same line means infinitely many.",
    ],
    watch: "Zoom out before you decide two curves never meet. A crossing can sit far from the origin.",
  },
  {
    id: "slider",
    title: "Make a slider",
    when: "A constant such as a, b, or k is unknown and you can see the condition it must meet.",
    steps: [
      "Type the equation using the letter. Desmos offers a slider.",
      "Do not test only 0 and 1. Slide through positives and negatives.",
      "Stop when the graph satisfies the condition in the question: a point, a vertex, or a number of intersections.",
    ],
    watch: "A slider shows one possible value. If the question asks for every possible value, check the ends of the motion, not just one landing spot.",
  },
  {
    id: "function",
    title: "Define a function",
    when: "The problem uses f(x), h(t), or asks for f(a) − f(b).",
    steps: [
      "Type f(x) = … exactly once.",
      "On later lines, type f(5) or f(6) / f(3).",
      "Transformations are new calls, such as f(x − 2), not a rewritten formula unless you need one.",
    ],
    watch: "Use a multiplication sign when a number sits against a function name. Type 5 * f(x), not 5f(x).",
  },
  {
    id: "table",
    title: "Plot a table",
    when: "The question gives points, a data table, or a line through two ordered pairs.",
    steps: [
      "Use the add button and choose table.",
      "Enter x in the first column and y in the second.",
      "Use zoom-fit if a point sits off the screen.",
    ],
    watch: "A blank cell breaks the fit. Fill every row you intend to use.",
  },
  {
    id: "regression",
    title: "Regress a constant",
    when: "An equation must be true for the given points, or an expression is constant for every x.",
    steps: [
      "Replace x and y with x_1 and y_1 when they come from a table or a list.",
      "Change the equals sign to a tilde: y_1 ~ m x_1 + b.",
      "Read the values Desmos gives for the letters. A residual of essentially 0, or R² = 1, means the form fits.",
    ],
    watch: "You need at least as many distinct points as unknown letters. If a fit looks almost right but fails, check that every varying quantity is a list or a table column, not a single slider.",
  },
  {
    id: "list",
    title: "Pin a constant with a list",
    when: "Two expressions are supposed to be equal for all x, and you are solving for the constants.",
    steps: [
      "Type x_1 = [1...10], or any list longer than the number of unknown constants.",
      "Write (left side with x_1) ~ (right side with x_1).",
      "The letters that do not change across the list are your constants.",
    ],
    watch: "If a letter you expected to be constant comes back depending on x, the two sides are not identities. Re-read the algebra.",
  },
  {
    id: "brackets",
    title: "Regress a system",
    when: "Several equations must hold at once and the unknowns are constants.",
    steps: [
      "Put the left sides in one list and the right sides in another.",
      "Example shape: [2x_1 + y_1, x_1 - y_1] ~ [11, 1].",
      "Desmos solves the list as one regression.",
    ],
    watch: "A standard form like ax + by = c can fit in more than one way if every letter is free. Fix the structure the question already gave you.",
  },
  {
    id: "circle",
    title: "Read a circle from the graph",
    when: "You need a center, a radius, or a second intercept.",
    steps: [
      "Graph the circle, or regress (x_1 - h)^2 + (y_1 - k)^2 ~ r^2 through the given points.",
      "The radius is half the distance from the highest point to the lowest point.",
      "The center is the midpoint of those same two points. On the exam calculator, distance() and midpoint() are built in.",
    ],
    watch: "The standard form hides the center with a sign. (y + 5)² means the center’s y-coordinate is −5, not 5.",
  },
  {
    id: "match",
    title: "Match equivalent expressions",
    when: "The question says “equivalent” or asks which choice is the rewritten form.",
    steps: [
      "Graph y = the original expression.",
      "Graph y = each answer choice.",
      "The matching graph is the equivalent expression. Shared x-intercepts are a quick check that two polynomials share a factor.",
    ],
    watch: "Two graphs can look close when you are zoomed out. Click an intercept or a sample point and compare the coordinates.",
  },
  {
    id: "stats",
    title: "Call the statistics functions",
    when: "A question asks for a mean, a median, a spread, a distance, or a midpoint.",
    steps: [
      "mean(4, 7, 7, 10) and median(4, 7, 7, 10) take lists directly.",
      "stdev() compares spread when two sets have the same mean.",
      "distance((x1, y1), (x2, y2)) and midpoint((x1, y1), (x2, y2)) skip the formula arithmetic.",
    ],
    watch: "Mean and median answer different questions. A single extreme value moves the mean and can leave the median alone.",
  },
];
