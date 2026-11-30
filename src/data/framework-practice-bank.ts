import type { Question } from "./questions";

/**
 * 100 additional, independently written SAT-style practice questions.
 * The skill labels follow the public College Board SAT Math framework.
 * These are not copied from the College Board Student Question Bank.
 */
export const frameworkPracticeQuestions: Question[] = [
  // ALGEBRA — 25 questions across the five published Algebra skill areas
  {
    id: "fp-a01", domain: "algebra", difficulty: "easy",
    skill: "Linear equations in one variable",
    stem: "What is the solution to 5x − 7 = 28?",
    choices: [{ id: "A", text: "5" }, { id: "B", text: "6" }, { id: "C", text: "7" }, { id: "D", text: "8" }],
    answer: "C",
    desmos: ["Enter 5x − 7 = 28 in Desmos, or solve by isolating x.", "Add 7 to both sides, then divide by 5."],
    why: "Add 7 to both sides to get 5x = 35. Divide by 5, so x = 7."
  },
  {
    id: "fp-a02", domain: "algebra", difficulty: "easy",
    skill: "Linear equations in one variable",
    stem: "What value of x satisfies 3(2x − 1) = 4x + 9?",
    choices: [{ id: "A", text: "4" }, { id: "B", text: "5" }, { id: "C", text: "6" }, { id: "D", text: "7" }],
    answer: "C",
    desmos: ["Graph y = 3(2x − 1) and y = 4x + 9.", "The x-coordinate of their intersection is 6."],
    why: "Distribute to get 6x − 3 = 4x + 9. Subtract 4x and add 3: 2x = 12, so x = 6."
  },
  {
    id: "fp-a03", domain: "algebra", difficulty: "medium",
    skill: "Linear equations in one variable",
    stem: "What is the solution to 4(x − 2) + 3 = 2x + 11?",
    choices: [{ id: "A", text: "6" }, { id: "B", text: "7" }, { id: "C", text: "8" }, { id: "D", text: "9" }],
    answer: "C",
    desmos: ["Graph y = 4(x − 2) + 3 and y = 2x + 11.", "Read the x-coordinate where the two graphs meet."],
    why: "Simplify the left side: 4x − 8 + 3 = 4x − 5. Then 4x − 5 = 2x + 11, so 2x = 16 and x = 8."
  },
  {
    id: "fp-a04", domain: "algebra", difficulty: "easy",
    skill: "Linear functions in one variable",
    stem: "A function is defined by f(x) = 2x + 5. What is the value of f(7)?",
    choices: [{ id: "A", text: "15" }, { id: "B", text: "17" }, { id: "C", text: "19" }, { id: "D", text: "21" }],
    answer: "C",
    desmos: ["Enter f(x) = 2x + 5.", "Then enter f(7) to evaluate the function."],
    why: "Substitute 7 for x: f(7) = 2(7) + 5 = 14 + 5 = 19."
  },
  {
    id: "fp-a05", domain: "algebra", difficulty: "easy",
    skill: "Linear functions in one variable",
    stem: "A line passes through (2, 7) and (6, 19). What is its slope?",
    choices: [{ id: "A", text: "2" }, { id: "B", text: "3" }, { id: "C", text: "4" }, { id: "D", text: "5" }],
    answer: "B",
    desmos: ["Plot (2, 7) and (6, 19) in a table.", "The line through the points rises 12 units while running 4 units."],
    why: "Slope is change in y divided by change in x: (19 − 7) / (6 − 2) = 12/4 = 3."
  },
  {
    id: "fp-a06", domain: "algebra", difficulty: "easy",
    skill: "Linear equations in two variables",
    stem: "If 2x + 3y = 18 and x = 3, what is the value of y?",
    choices: [{ id: "A", text: "2" }, { id: "B", text: "3" }, { id: "C", text: "4" }, { id: "D", text: "5" }],
    answer: "C",
    desmos: ["Enter 2(3) + 3y = 18.", "Solve the resulting equation for y."],
    why: "Substitute x = 3: 6 + 3y = 18. Subtract 6 to get 3y = 12, so y = 4."
  },
  {
    id: "fp-a07", domain: "algebra", difficulty: "medium",
    skill: "Linear equations in two variables",
    stem: "The line y = −2x + k passes through (3, 1). What is the value of k?",
    choices: [{ id: "A", text: "3" }, { id: "B", text: "5" }, { id: "C", text: "7" }, { id: "D", text: "9" }],
    answer: "C",
    desmos: ["Enter y = −2x + k and add the point (3, 1).", "Adjust the slider k until the line passes through the point."],
    why: "Substitute x = 3 and y = 1: 1 = −2(3) + k. Thus 1 = −6 + k, so k = 7."
  },
  {
    id: "fp-a08", domain: "algebra", difficulty: "easy",
    skill: "Linear equations in two variables",
    stem: "Which line is parallel to y = (3/4)x − 2?",
    choices: [{ id: "A", text: "y = (4/3)x + 1" }, { id: "B", text: "y = (3/4)x + 5" }, { id: "C", text: "y = −(3/4)x + 2" }, { id: "D", text: "y = −(4/3)x − 1" }],
    answer: "B",
    desmos: ["Graph the given line and each choice.", "Parallel, distinct lines have equal slopes and different y-intercepts."],
    why: "The given line has slope 3/4. Choice B also has slope 3/4, so the lines are parallel."
  },
  {
    id: "fp-a09", domain: "algebra", difficulty: "medium",
    skill: "Linear equations in two variables",
    stem: "If 5x + 2y = 20 and y = 5, what is x?",
    choices: [{ id: "A", text: "1" }, { id: "B", text: "2" }, { id: "C", text: "3" }, { id: "D", text: "4" }],
    answer: "B",
    desmos: ["Substitute y = 5 into 5x + 2y = 20.", "You can graph the equation with y = 5 and read the intersection."],
    why: "Substitute y = 5: 5x + 10 = 20. Therefore 5x = 10 and x = 2."
  },
  {
    id: "fp-a10", domain: "algebra", difficulty: "medium",
    skill: "Systems of two linear equations in two variables",
    stem: "The system x + y = 11 and 2x − y = 7 has solution (x, y). What is x − y?",
    lines: ["x + y = 11", "2x − y = 7"],
    choices: [{ id: "A", text: "−1" }, { id: "B", text: "0" }, { id: "C", text: "1" }, { id: "D", text: "2" }],
    answer: "C",
    desmos: ["Graph x + y = 11 and 2x − y = 7.", "The intersection is (6, 5). Then calculate 6 − 5."],
    why: "Add the equations to eliminate y: 3x = 18, so x = 6. Then y = 5. Therefore x − y = 1."
  },
  {
    id: "fp-a11", domain: "algebra", difficulty: "medium",
    skill: "Systems of two linear equations in two variables",
    stem: "How many solutions does the system have?",
    lines: ["3x + 2y = 10", "6x + 4y = 20"],
    choices: [{ id: "A", text: "No solutions" }, { id: "B", text: "Exactly one solution" }, { id: "C", text: "Exactly two solutions" }, { id: "D", text: "Infinitely many solutions" }],
    answer: "D",
    desmos: ["Graph both equations.", "The second equation is exactly twice the first, so both graphs are the same line."],
    why: "Multiplying 3x + 2y = 10 by 2 gives 6x + 4y = 20. The equations describe the same line, so every point on that line is a solution."
  },
  {
    id: "fp-a12", domain: "algebra", difficulty: "medium",
    skill: "Systems of two linear equations in two variables",
    stem: "How many solutions does the system have?",
    lines: ["2x + 4y = 7", "x + 2y = 5"],
    choices: [{ id: "A", text: "No solutions" }, { id: "B", text: "Exactly one solution" }, { id: "C", text: "Exactly two solutions" }, { id: "D", text: "Infinitely many solutions" }],
    answer: "A",
    desmos: ["Graph both equations.", "They have the same slope but different intercepts, so the lines are parallel and never intersect."],
    why: "Multiplying x + 2y = 5 by 2 gives 2x + 4y = 10, not 7. The equations have the same left-hand side but conflicting constants, so no ordered pair satisfies both."
  },
  {
    id: "fp-a13", domain: "algebra", difficulty: "easy",
    skill: "Systems of two linear equations in two variables",
    stem: "What is the x-coordinate of the intersection of y = 2x + 1 and y = −x + 7?",
    choices: [{ id: "A", text: "1" }, { id: "B", text: "2" }, { id: "C", text: "3" }, { id: "D", text: "4" }],
    answer: "B",
    desmos: ["Graph y = 2x + 1 and y = −x + 7.", "Read the x-coordinate of their intersection."],
    why: "At the intersection, 2x + 1 = −x + 7. Thus 3x = 6 and x = 2."
  },
  {
    id: "fp-a14", domain: "algebra", difficulty: "easy",
    skill: "Linear functions in one variable",
    stem: "A service charges C = 12 + 5h dollars for h hours of work. What does 12 represent?",
    choices: [{ id: "A", text: "The cost added for each hour" }, { id: "B", text: "The starting fee before any hours are worked" }, { id: "C", text: "The number of hours worked" }, { id: "D", text: "The total cost for 12 hours" }],
    answer: "B",
    desmos: ["Enter C(h) = 12 + 5h.", "Evaluate C(0). The result is 12, the cost before any hourly work."],
    why: "When h = 0, the cost is C = 12. The constant term is the starting fee; 5 is the added cost per hour."
  },
  {
    id: "fp-a15", domain: "algebra", difficulty: "easy",
    skill: "Linear inequalities in one or two variables",
    stem: "Which interval is the solution set of 4x − 3 > 13?",
    choices: [{ id: "A", text: "x > 4" }, { id: "B", text: "x ≥ 4" }, { id: "C", text: "x < 4" }, { id: "D", text: "x ≤ 4" }],
    answer: "A",
    desmos: ["Graph y = 4x − 3 and y = 13.", "The first expression is greater to the right of their intersection; the boundary is not included."],
    why: "Add 3 to get 4x > 16. Divide by 4 to get x > 4. The strict inequality excludes x = 4."
  },
  {
    id: "fp-a16", domain: "algebra", difficulty: "medium",
    skill: "Linear inequalities in one or two variables",
    stem: "Which interval gives the complete solution set of −3 < 2x + 1 ≤ 9?",
    choices: [{ id: "A", text: "−2 < x ≤ 4" }, { id: "B", text: "−2 ≤ x < 4" }, { id: "C", text: "−4 < x ≤ 8" }, { id: "D", text: "−2 < x < 4" }],
    answer: "A",
    desmos: ["Subtract 1 from all three parts of the compound inequality.", "Divide all three parts by 2; the inequality directions stay the same because 2 is positive."],
    why: "Subtract 1: −4 < 2x ≤ 8. Divide by 2: −2 < x ≤ 4. The left endpoint is excluded and the right endpoint is included."
  },
  {
    id: "fp-a17", domain: "algebra", difficulty: "medium",
    skill: "Linear inequalities in one or two variables",
    stem: "Which ordered pair satisfies both inequalities x + y ≤ 6 and y ≥ 2?",
    choices: [{ id: "A", text: "(1, 2)" }, { id: "B", text: "(5, 2)" }, { id: "C", text: "(3, 1)" }, { id: "D", text: "(2, 5)" }],
    answer: "A",
    desmos: ["Graph x + y ≤ 6 and y ≥ 2.", "The solution region is the overlap of the two shaded regions. Test each listed point."],
    why: "(1, 2) gives 1 + 2 = 3 ≤ 6 and 2 ≥ 2. Each other choice violates at least one inequality."
  },
  {
    id: "fp-a18", domain: "algebra", difficulty: "medium",
    skill: "Linear functions in one variable",
    stem: "A line passes through (0, 4) and (3, 13). What is the value of y when x = 7?",
    choices: [{ id: "A", text: "21" }, { id: "B", text: "23" }, { id: "C", text: "25" }, { id: "D", text: "27" }],
    answer: "C",
    desmos: ["Enter the points in a table.", "Use a linear regression or graph the line y = 3x + 4, then evaluate it at x = 7."],
    why: "The slope is (13 − 4)/(3 − 0) = 3 and the y-intercept is 4. The equation is y = 3x + 4. At x = 7, y = 25."
  },
  {
    id: "fp-a19", domain: "algebra", difficulty: "easy",
    skill: "Linear equations in one variable",
    stem: "What is the solution to 7x − 14 = 0?",
    choices: [{ id: "A", text: "−2" }, { id: "B", text: "0" }, { id: "C", text: "2" }, { id: "D", text: "7" }],
    answer: "C",
    desmos: ["Enter 7x − 14 = 0.", "The x-intercept is 2."],
    why: "Add 14 to both sides: 7x = 14. Divide by 7 to get x = 2."
  },
  {
    id: "fp-a20", domain: "algebra", difficulty: "medium",
    skill: "Systems of two linear equations in two variables",
    stem: "If the system 2x + y = 9 and x − y = 0 has solution (x, y), what is x + y?",
    lines: ["2x + y = 9", "x − y = 0"],
    choices: [{ id: "A", text: "3" }, { id: "B", text: "4" }, { id: "C", text: "6" }, { id: "D", text: "9" }],
    answer: "C",
    desmos: ["Graph the two equations.", "Their intersection is (3, 3). Add the coordinates."],
    why: "The second equation gives x = y. Substitute into the first: 3x = 9, so x = y = 3. Thus x + y = 6."
  },
  {
    id: "fp-a21", domain: "algebra", difficulty: "medium",
    skill: "Linear equations in two variables",
    stem: "What is the slope of the line 3x − 2y = 12?",
    choices: [{ id: "A", text: "−3/2" }, { id: "B", text: "3/2" }, { id: "C", text: "2/3" }, { id: "D", text: "−2/3" }],
    answer: "B",
    desmos: ["Solve for y to write the equation in slope-intercept form.", "The coefficient of x is the slope."],
    why: "Rearrange: −2y = −3x + 12. Divide by −2: y = (3/2)x − 6. The slope is 3/2."
  },
  {
    id: "fp-a22", domain: "algebra", difficulty: "medium",
    skill: "Linear equations in two variables",
    stem: "What is the x-intercept of the line y = −5x + 2?",
    choices: [{ id: "A", text: "2/5" }, { id: "B", text: "5/2" }, { id: "C", text: "−2/5" }, { id: "D", text: "−5/2" }],
    answer: "A",
    desmos: ["Graph y = −5x + 2.", "The x-intercept is where y = 0; read the x-coordinate."],
    why: "At the x-intercept, y = 0. Solve 0 = −5x + 2, so 5x = 2 and x = 2/5."
  },
  {
    id: "fp-a23", domain: "algebra", difficulty: "easy",
    skill: "Linear functions in one variable",
    stem: "Which ordered pair lies on the line y = −2x + 9?",
    choices: [{ id: "A", text: "(1, 4)" }, { id: "B", text: "(4, 1)" }, { id: "C", text: "(2, 7)" }, { id: "D", text: "(5, 1)" }],
    answer: "B",
    desmos: ["Graph y = −2x + 9 and plot the four answer choices.", "The point on the line is the one that lies on the graph."],
    why: "For x = 4, y = −2(4) + 9 = 1. Therefore (4, 1) lies on the line."
  },
  {
    id: "fp-a24", domain: "algebra", difficulty: "easy",
    skill: "Linear equations in two variables",
    stem: "If 5x + 2y = 20 and x = 2, what is y?",
    choices: [{ id: "A", text: "3" }, { id: "B", text: "4" }, { id: "C", text: "5" }, { id: "D", text: "6" }],
    answer: "C",
    desmos: ["Substitute x = 2 into the equation.", "Solve the remaining one-variable equation."],
    why: "Substitute: 5(2) + 2y = 20. Thus 10 + 2y = 20, so y = 5."
  },
  {
    id: "fp-a25", domain: "algebra", difficulty: "medium",
    skill: "Systems of two linear equations in two variables",
    stem: "What is the x-coordinate of the solution to the system?",
    lines: ["3x + y = 10", "x + y = 6"],
    choices: [{ id: "A", text: "1" }, { id: "B", text: "2" }, { id: "C", text: "3" }, { id: "D", text: "4" }],
    answer: "B",
    desmos: ["Graph both equations.", "Read the x-coordinate at their intersection."],
    why: "Subtract the second equation from the first: 2x = 4. Therefore x = 2."
  },

  // ADVANCED MATH — 25 questions across equivalent expressions, nonlinear equations, and nonlinear functions
  {
    id: "fp-v01", domain: "advanced", difficulty: "easy",
    skill: "Equivalent expressions",
    stem: "Which expression is equivalent to (x + 3)(x − 3)?",
    choices: [{ id: "A", text: "x² + 9" }, { id: "B", text: "x² − 6x + 9" }, { id: "C", text: "x² − 9" }, { id: "D", text: "x² + 6x − 9" }],
    answer: "C",
    desmos: ["Graph y = (x + 3)(x − 3).", "Graph y = x² − 9. The graphs overlap for every x."],
    why: "This is a difference of squares: (x + 3)(x − 3) = x² − 9."
  },
  {
    id: "fp-v02", domain: "advanced", difficulty: "easy",
    skill: "Equivalent expressions",
    stem: "Which expression is equivalent to 2(x − 4) + 3x?",
    choices: [{ id: "A", text: "5x − 8" }, { id: "B", text: "5x − 4" }, { id: "C", text: "x − 8" }, { id: "D", text: "6x − 8" }],
    answer: "A",
    desmos: ["Expand the expression using the distributive property.", "Combine like terms and compare with the choices."],
    why: "Distribute 2: 2x − 8 + 3x. Combine like terms to get 5x − 8."
  },
  {
    id: "fp-v03", domain: "advanced", difficulty: "medium",
    skill: "Equivalent expressions",
    stem: "Which expression is equivalent to (x − 2)² − 4?",
    choices: [{ id: "A", text: "x² − 4x" }, { id: "B", text: "x² − 4x + 8" }, { id: "C", text: "x² − 8" }, { id: "D", text: "x² + 4x" }],
    answer: "A",
    desmos: ["Graph y = (x − 2)² − 4.", "Graph each choice as a separate function and identify the one with the same graph."],
    why: "Expand: (x − 2)² − 4 = x² − 4x + 4 − 4 = x² − 4x."
  },
  {
    id: "fp-v04", domain: "advanced", difficulty: "medium",
    skill: "Equivalent expressions · factor theorem",
    stem: "For what value of k is (x − 3) a factor of x² + (k − 1)x − 6?",
    choices: [{ id: "A", text: "−2" }, { id: "B", text: "−1" }, { id: "C", text: "0" }, { id: "D", text: "1" }],
    answer: "C",
    desmos: ["If (x − 3) is a factor, the polynomial must equal zero at x = 3.", "Enter 3² + (k − 1)(3) − 6 = 0 and solve for k."],
    why: "Substitute x = 3: 9 + 3k − 3 − 6 = 0. This simplifies to 3k = 0, so k = 0."
  },
  {
    id: "fp-v05", domain: "advanced", difficulty: "easy",
    skill: "Nonlinear equations in one variable",
    stem: "What is the greater solution to 2x² − 8x = 0?",
    choices: [{ id: "A", text: "0" }, { id: "B", text: "2" }, { id: "C", text: "4" }, { id: "D", text: "8" }],
    answer: "C",
    desmos: ["Graph y = 2x² − 8x.", "The x-intercepts are the solutions. Choose the greater one."],
    why: "Factor: 2x(x − 4) = 0. The solutions are x = 0 and x = 4, so the greater solution is 4."
  },
  {
    id: "fp-v06", domain: "advanced", difficulty: "easy",
    skill: "Nonlinear equations in one variable",
    stem: "The solutions of x² − 5x + 6 = 0 are r and s. What is r + s?",
    choices: [{ id: "A", text: "2" }, { id: "B", text: "3" }, { id: "C", text: "5" }, { id: "D", text: "6" }],
    answer: "C",
    desmos: ["Graph y = x² − 5x + 6 and read its two x-intercepts.", "Add the two solutions."],
    why: "Factor the quadratic: (x − 2)(x − 3) = 0. The roots are 2 and 3, and their sum is 5."
  },
  {
    id: "fp-v07", domain: "advanced", difficulty: "medium",
    skill: "Nonlinear equations in one variable",
    stem: "The equation x² − 6x + c = 0 has exactly one real solution. What is c?",
    choices: [{ id: "A", text: "6" }, { id: "B", text: "8" }, { id: "C", text: "9" }, { id: "D", text: "12" }],
    answer: "C",
    desmos: ["Graph y = x² − 6x + c and use a slider for c.", "The parabola has exactly one x-intercept when it just touches the x-axis."],
    why: "Exactly one real root means the discriminant is zero: (−6)² − 4(1)(c) = 0. Thus 36 − 4c = 0 and c = 9."
  },
  {
    id: "fp-v08", domain: "advanced", difficulty: "easy",
    skill: "Nonlinear equations in one variable · absolute value",
    stem: "The equation |x − 5| = 3 has two solutions. What is their sum?",
    choices: [{ id: "A", text: "5" }, { id: "B", text: "8" }, { id: "C", text: "10" }, { id: "D", text: "13" }],
    answer: "C",
    desmos: ["Graph y = |x − 5| and y = 3.", "The two intersection x-values are 2 and 8."],
    why: "The absolute value equation gives x − 5 = 3 or x − 5 = −3. Thus x = 8 or x = 2, and their sum is 10."
  },
  {
    id: "fp-v09", domain: "advanced", difficulty: "easy",
    skill: "Nonlinear equations in one variable · radical equations",
    stem: "What is the solution to √(x + 5) = 4?",
    choices: [{ id: "A", text: "9" }, { id: "B", text: "11" }, { id: "C", text: "16" }, { id: "D", text: "21" }],
    answer: "B",
    desmos: ["Graph y = √(x + 5) and y = 4.", "Read the x-coordinate of their intersection."],
    why: "Square both sides: x + 5 = 16. Subtract 5 to get x = 11. This value also satisfies the original equation."
  },
  {
    id: "fp-v10", domain: "advanced", difficulty: "medium",
    skill: "Nonlinear equations in one variable · rational equations",
    stem: "What is the solution to (x + 1)/(x − 2) = 2?",
    choices: [{ id: "A", text: "2" }, { id: "B", text: "3" }, { id: "C", text: "5" }, { id: "D", text: "7" }],
    answer: "C",
    desmos: ["Graph y = (x + 1)/(x − 2) and y = 2.", "The intersection occurs at x = 5. Check that x is not the excluded value 2."],
    why: "Multiply both sides by x − 2, with x ≠ 2: x + 1 = 2x − 4. Therefore x = 5, which is allowed."
  },
  {
    id: "fp-v11", domain: "advanced", difficulty: "easy",
    skill: "Nonlinear equations · systems of equations",
    stem: "How many real solutions does the system have?",
    lines: ["y = x²", "y = 4"],
    choices: [{ id: "A", text: "0" }, { id: "B", text: "1" }, { id: "C", text: "2" }, { id: "D", text: "4" }],
    answer: "C",
    desmos: ["Graph y = x² and y = 4.", "Count the points where the graphs intersect."],
    why: "At an intersection, x² = 4, so x = −2 or x = 2. There are two real intersection points."
  },
  {
    id: "fp-v12", domain: "advanced", difficulty: "medium",
    skill: "Nonlinear functions · quadratic functions",
    stem: "What is the minimum value of f(x) = (x − 3)² + 2?",
    choices: [{ id: "A", text: "−3" }, { id: "B", text: "0" }, { id: "C", text: "2" }, { id: "D", text: "3" }],
    answer: "C",
    desmos: ["Graph f(x) = (x − 3)² + 2.", "The vertex is (3, 2), and the parabola opens upward."],
    why: "A square cannot be negative. Its smallest possible value is 0, which occurs at x = 3. The minimum of f is therefore 2."
  },
  {
    id: "fp-v13", domain: "advanced", difficulty: "medium",
    skill: "Nonlinear functions · exponential functions",
    stem: "Let g(x) = 3 · 2^x. What is g(5)/g(3)?",
    choices: [{ id: "A", text: "2" }, { id: "B", text: "3" }, { id: "C", text: "4" }, { id: "D", text: "8" }],
    answer: "C",
    desmos: ["Enter g(x) = 3 * 2^x.", "Then evaluate g(5)/g(3)."],
    why: "The common factor 3 cancels: 2⁵/2³ = 2² = 4."
  },
  {
    id: "fp-v14", domain: "advanced", difficulty: "easy",
    skill: "Nonlinear functions · exponential functions",
    stem: "A function is defined by f(x) = 4 · 3^(x − 1). What is f(3)?",
    choices: [{ id: "A", text: "12" }, { id: "B", text: "24" }, { id: "C", text: "36" }, { id: "D", text: "48" }],
    answer: "C",
    desmos: ["Enter f(x) = 4 * 3^(x − 1).", "Evaluate f(3) in the expression line."],
    why: "Substitute x = 3: f(3) = 4 · 3² = 4 · 9 = 36."
  },
  {
    id: "fp-v15", domain: "advanced", difficulty: "easy",
    skill: "Nonlinear functions · zeros of a quadratic",
    stem: "What are the x-intercepts of y = x² − 9?",
    choices: [{ id: "A", text: "−9 and 9" }, { id: "B", text: "−3 and 3" }, { id: "C", text: "0 and 9" }, { id: "D", text: "3 only" }],
    answer: "B",
    desmos: ["Graph y = x² − 9.", "The x-intercepts occur where y = 0."],
    why: "Set x² − 9 = 0. Then x² = 9, so x = −3 or x = 3."
  },
  {
    id: "fp-v16", domain: "advanced", difficulty: "medium",
    skill: "Equivalent expressions · polynomial expansion",
    stem: "Which expression is equivalent to (2x + 1)(x − 4)?",
    choices: [{ id: "A", text: "2x² − 7x − 4" }, { id: "B", text: "2x² − 8x + 1" }, { id: "C", text: "2x² − 3x − 4" }, { id: "D", text: "2x² + 7x − 4" }],
    answer: "A",
    desmos: ["Graph y = (2x + 1)(x − 4).", "Compare it with y = 2x² − 7x − 4; the graphs overlap."],
    why: "Multiply each term: 2x² − 8x + x − 4. Combine −8x + x to get 2x² − 7x − 4."
  },
  {
    id: "fp-v17", domain: "advanced", difficulty: "medium",
    skill: "Equivalent expressions · rational exponents",
    stem: "What is the value of 27^(2/3)?",
    choices: [{ id: "A", text: "3" }, { id: "B", text: "6" }, { id: "C", text: "9" }, { id: "D", text: "18" }],
    answer: "C",
    desmos: ["Enter 27^(2/3).", "You can also take the cube root first, then square the result."],
    why: "The denominator 3 means take the cube root: ³√27 = 3. Then square: 3² = 9."
  },
  {
    id: "fp-v18", domain: "advanced", difficulty: "medium",
    skill: "Nonlinear equations in one variable · polynomial equations",
    stem: "How many distinct real solutions does x³ − 4x = 0 have?",
    choices: [{ id: "A", text: "1" }, { id: "B", text: "2" }, { id: "C", text: "3" }, { id: "D", text: "4" }],
    answer: "C",
    desmos: ["Graph y = x³ − 4x.", "Count the distinct x-intercepts."],
    why: "Factor: x(x² − 4) = x(x − 2)(x + 2). The distinct real roots are −2, 0, and 2, so there are 3."
  },
  {
    id: "fp-v19", domain: "advanced", difficulty: "easy",
    skill: "Nonlinear functions · rational functions",
    stem: "For which value of x is the expression (x + 1)/(x + 4) undefined?",
    choices: [{ id: "A", text: "−4" }, { id: "B", text: "−1" }, { id: "C", text: "1" }, { id: "D", text: "4" }],
    answer: "A",
    desmos: ["Enter y = (x + 1)/(x + 4) in Desmos.", "The graph has a vertical asymptote at x = −4, where the denominator is zero."],
    why: "A rational expression is undefined when its denominator is zero. Solve x + 4 = 0 to get x = −4."
  },
  {
    id: "fp-v20", domain: "advanced", difficulty: "medium",
    skill: "Nonlinear functions · quadratic vertex",
    stem: "What is the vertex of y = −2(x + 1)² + 8?",
    choices: [{ id: "A", text: "(1, 8)" }, { id: "B", text: "(−1, 8)" }, { id: "C", text: "(−1, −8)" }, { id: "D", text: "(2, 8)" }],
    answer: "B",
    desmos: ["Graph y = −2(x + 1)² + 8.", "The vertex is the highest point because the coefficient −2 is negative."],
    why: "Vertex form is a(x − h)² + k. Here x + 1 = x − (−1), so h = −1 and k = 8."
  },
  {
    id: "fp-v21", domain: "advanced", difficulty: "medium",
    skill: "Nonlinear equations in one variable · exponential equations",
    stem: "What is the solution to 4^(x + 1) = 64?",
    choices: [{ id: "A", text: "1" }, { id: "B", text: "2" }, { id: "C", text: "3" }, { id: "D", text: "4" }],
    answer: "B",
    desmos: ["Graph y = 4^(x + 1) and y = 64.", "Read the x-coordinate of their intersection."],
    why: "Since 64 = 4³, the exponents must match: x + 1 = 3. Therefore x = 2."
  },
  {
    id: "fp-v22", domain: "advanced", difficulty: "easy",
    skill: "Nonlinear equations in one variable · quadratic equations",
    stem: "What is the greater solution to (x − 2)² = 25?",
    choices: [{ id: "A", text: "−3" }, { id: "B", text: "2" }, { id: "C", text: "5" }, { id: "D", text: "7" }],
    answer: "D",
    desmos: ["Graph y = (x − 2)² and y = 25.", "There are two intersections; select the greater x-coordinate."],
    why: "Take the square root of both sides: x − 2 = 5 or x − 2 = −5. Thus x = 7 or x = −3; the greater solution is 7."
  },
  {
    id: "fp-v23", domain: "advanced", difficulty: "medium",
    skill: "Nonlinear equations in one variable · repeated roots",
    stem: "How many distinct real solutions does x² + 4x + 4 = 0 have?",
    choices: [{ id: "A", text: "0" }, { id: "B", text: "1" }, { id: "C", text: "2" }, { id: "D", text: "4" }],
    answer: "B",
    desmos: ["Graph y = x² + 4x + 4.", "The parabola touches the x-axis at exactly one point."],
    why: "Factor: (x + 2)² = 0. The only distinct real solution is x = −2, so there is one."
  },
  {
    id: "fp-v24", domain: "advanced", difficulty: "medium",
    skill: "Nonlinear functions · rational expressions",
    stem: "For x = 5, what is the value of (x² − 9)/(x − 3)?",
    choices: [{ id: "A", text: "5" }, { id: "B", text: "6" }, { id: "C", text: "8" }, { id: "D", text: "16" }],
    answer: "C",
    desmos: ["Substitute x = 5 into the original expression.", "You can also factor x² − 9 as (x − 3)(x + 3), then simplify for x ≠ 3."],
    why: "At x = 5, the expression is (25 − 9)/(5 − 3) = 16/2 = 8. Factoring gives x + 3 for x ≠ 3, which also gives 8."
  },
  {
    id: "fp-v25", domain: "advanced", difficulty: "medium",
    skill: "Nonlinear equations · systems of equations",
    stem: "How many real intersection points are there between y = x² and y = x + 2?",
    choices: [{ id: "A", text: "0" }, { id: "B", text: "1" }, { id: "C", text: "2" }, { id: "D", text: "3" }],
    answer: "C",
    desmos: ["Graph y = x² and y = x + 2.", "Count the two points where the parabola and line cross."],
    why: "Set x² = x + 2, so x² − x − 2 = 0. Factor as (x − 2)(x + 1) = 0. There are two real x-values, so there are two intersections."
  },

  // PROBLEM-SOLVING AND DATA ANALYSIS — 25 questions across the published skills
  {
    id: "fp-p01", domain: "problem-solving", difficulty: "easy",
    skill: "Ratios, rates, proportional relationships, and units",
    stem: "A notebook costs $16 for 4 identical notebooks. At the same rate, how much do 5 notebooks cost?",
    choices: [{ id: "A", text: "$16" }, { id: "B", text: "$18" }, { id: "C", text: "$20" }, { id: "D", text: "$24" }],
    answer: "C",
    desmos: ["Find the unit price: 16/4.", "Multiply the unit price by 5."],
    why: "Each notebook costs 16/4 = $4. Five notebooks cost 5 × 4 = $20."
  },
  {
    id: "fp-p02", domain: "problem-solving", difficulty: "easy",
    skill: "Ratios, rates, proportional relationships, and units",
    stem: "The ratio of red tiles to blue tiles is 3:5. If there are 64 tiles in total, how many are red?",
    choices: [{ id: "A", text: "18" }, { id: "B", text: "24" }, { id: "C", text: "32" }, { id: "D", text: "40" }],
    answer: "B",
    desmos: ["Add the ratio parts: 3 + 5 = 8.", "Divide 64 by 8 to find one part, then multiply by 3."],
    why: "There are 8 total parts. Each part represents 64/8 = 8 tiles. Red tiles are 3 × 8 = 24."
  },
  {
    id: "fp-p03", domain: "problem-solving", difficulty: "easy",
    skill: "Percentages",
    stem: "A school has 240 students. If 15% of the students participate in a science club, how many students participate?",
    choices: [{ id: "A", text: "24" }, { id: "B", text: "30" }, { id: "C", text: "36" }, { id: "D", text: "42" }],
    answer: "C",
    desmos: ["Enter 0.15 * 240.", "The result is the number of students in the club."],
    why: "Convert 15% to 0.15 and multiply: 0.15 × 240 = 36 students."
  },
  {
    id: "fp-p04", domain: "problem-solving", difficulty: "easy",
    skill: "Percentages",
    stem: "A jacket originally costs $80. It is discounted by 25%. What is the sale price?",
    choices: [{ id: "A", text: "$55" }, { id: "B", text: "$60" }, { id: "C", text: "$65" }, { id: "D", text: "$70" }],
    answer: "B",
    desmos: ["Calculate the discount: 0.25 * 80.", "Subtract the discount from the original price, or multiply 80 by 0.75."],
    why: "The discount is 25% of $80, or $20. The sale price is $80 − $20 = $60."
  },
  {
    id: "fp-p05", domain: "problem-solving", difficulty: "medium",
    skill: "Percentages",
    stem: "A meal costs $45 before a 10% tax is added. What is the total cost after tax?",
    choices: [{ id: "A", text: "$45.10" }, { id: "B", text: "$47.50" }, { id: "C", text: "$49.50" }, { id: "D", text: "$54.00" }],
    answer: "C",
    desmos: ["Multiply the original cost by 1.10.", "Enter 45 * 1.10 to include the original amount and the 10% tax."],
    why: "A 10% tax means paying 110% of the original cost. 45 × 1.10 = $49.50."
  },
  {
    id: "fp-p06", domain: "problem-solving", difficulty: "medium",
    skill: "Ratios, rates, proportional relationships, and units",
    stem: "A vehicle travels at 72 kilometers per hour. What is this speed in meters per second?",
    choices: [{ id: "A", text: "12 m/s" }, { id: "B", text: "18 m/s" }, { id: "C", text: "20 m/s" }, { id: "D", text: "24 m/s" }],
    answer: "C",
    desmos: ["Convert kilometers to meters and hours to seconds: 72 * 1000 / 3600.", "Simplify the units to meters per second."],
    why: "72 km/h = 72,000 meters per 3,600 seconds. Dividing gives 20 m/s."
  },
  {
    id: "fp-p07", domain: "problem-solving", difficulty: "medium",
    skill: "Ratios, rates, proportional relationships, and units",
    stem: "On a map, 2 centimeters represent 15 kilometers. At this scale, what real distance is represented by 7 centimeters?",
    choices: [{ id: "A", text: "45 km" }, { id: "B", text: "48 km" }, { id: "C", text: "52.5 km" }, { id: "D", text: "60 km" }],
    answer: "C",
    desmos: ["Find the scale rate: 15/2 kilometers per centimeter.", "Multiply that rate by 7 centimeters."],
    why: "Each centimeter represents 15/2 = 7.5 km. Therefore 7 cm represents 7 × 7.5 = 52.5 km."
  },
  {
    id: "fp-p08", domain: "problem-solving", difficulty: "easy",
    skill: "Percentages",
    stem: "What is 40% of 75?",
    choices: [{ id: "A", text: "25" }, { id: "B", text: "30" }, { id: "C", text: "35" }, { id: "D", text: "40" }],
    answer: "B",
    desmos: ["Enter 0.40 * 75.", "The product is the requested percentage of 75."],
    why: "40% = 0.40. Multiplying gives 0.40 × 75 = 30."
  },
  {
    id: "fp-p09", domain: "problem-solving", difficulty: "easy",
    skill: "One-variable data — distributions and measures of center and spread",
    stem: "What is the mean of the data set 4, 7, 9, 10, 10?",
    choices: [{ id: "A", text: "7" }, { id: "B", text: "8" }, { id: "C", text: "9" }, { id: "D", text: "10" }],
    answer: "B",
    desmos: ["Enter mean(4, 7, 9, 10, 10).", "Desmos returns 8."],
    why: "Add the values: 4 + 7 + 9 + 10 + 10 = 40. Divide by 5 values to get a mean of 8."
  },
  {
    id: "fp-p10", domain: "problem-solving", difficulty: "medium",
    skill: "One-variable data — distributions and measures of center and spread",
    stem: "What is the median of the data set 3, 6, 8, 11, 14, 18?",
    choices: [{ id: "A", text: "8" }, { id: "B", text: "9" }, { id: "C", text: "9.5" }, { id: "D", text: "11" }],
    answer: "C",
    desmos: ["Enter median(3, 6, 8, 11, 14, 18).", "Because there are six values, the median is the average of the two middle values."],
    why: "The two middle values are 8 and 11. Their average is (8 + 11)/2 = 9.5."
  },
  {
    id: "fp-p11", domain: "problem-solving", difficulty: "easy",
    skill: "One-variable data — distributions and measures of center and spread",
    stem: "Every value in a data set is increased by 5. How does the mean change?",
    choices: [{ id: "A", text: "It increases by 5" }, { id: "B", text: "It decreases by 5" }, { id: "C", text: "It stays the same" }, { id: "D", text: "It doubles" }],
    answer: "A",
    desmos: ["Enter an example list, such as L = [2, 4, 6].", "Compare mean(L) with mean(L + 5) to see the effect of adding 5 to every value."],
    why: "Adding 5 to every data value shifts the entire distribution up by 5. The mean therefore also increases by 5."
  },
  {
    id: "fp-p12", domain: "problem-solving", difficulty: "medium",
    skill: "One-variable data — distributions and measures of center and spread",
    stem: "A data set is 4, 5, 6, 6, 7, 20. Which measure of center is generally less affected by the unusually large value 20?",
    choices: [{ id: "A", text: "Mean" }, { id: "B", text: "Median" }, { id: "C", text: "Range" }, { id: "D", text: "Maximum" }],
    answer: "B",
    desmos: ["Enter the list and compare mean(4, 5, 6, 6, 7, 20) with median(4, 5, 6, 6, 7, 20).", "The median is less sensitive to an extreme value."],
    why: "The median depends on the middle position of the ordered data, not the size of every value. The mean is pulled upward by a very large outlier."
  },
  {
    id: "fp-p13", domain: "problem-solving", difficulty: "easy",
    skill: "Probability and conditional probability",
    stem: "A bag contains 3 red marbles and 5 blue marbles. If one marble is selected at random, what is the probability that it is red?",
    choices: [{ id: "A", text: "3/5" }, { id: "B", text: "3/8" }, { id: "C", text: "5/8" }, { id: "D", text: "1/3" }],
    answer: "B",
    desmos: ["Enter 3/(3 + 5).", "Probability is favorable outcomes divided by all equally likely outcomes."],
    why: "There are 8 marbles in total and 3 are red. The probability is 3/8."
  },
  {
    id: "fp-p14", domain: "problem-solving", difficulty: "medium",
    skill: "Probability and conditional probability",
    stem: "In a survey, 15 students both play a sport and participate in robotics. Another 12 play a sport but do not participate in robotics. If a student is selected from those who play a sport, what is the probability that the student participates in robotics?",
    choices: [{ id: "A", text: "5/9" }, { id: "B", text: "5/12" }, { id: "C", text: "1/4" }, { id: "D", text: "15/60" }],
    answer: "A",
    desmos: ["The condition restricts the sample to students who play a sport: 15 + 12 = 27.", "Divide the 15 favorable students by 27, then simplify."],
    why: "Among the 27 students who play a sport, 15 participate in robotics. The conditional probability is 15/27 = 5/9."
  },
  {
    id: "fp-p15", domain: "problem-solving", difficulty: "easy",
    skill: "Probability and conditional probability",
    stem: "The probability that a bus arrives late is 0.35. What is the probability that it does not arrive late?",
    choices: [{ id: "A", text: "0.35" }, { id: "B", text: "0.55" }, { id: "C", text: "0.65" }, { id: "D", text: "1.35" }],
    answer: "C",
    desmos: ["Use the complement rule: 1 − P(late).", "Enter 1 − 0.35."],
    why: "An event and its complement have probabilities that sum to 1. Thus 1 − 0.35 = 0.65."
  },
  {
    id: "fp-p16", domain: "problem-solving", difficulty: "medium",
    skill: "One-variable data — weighted mean",
    stem: "Ten students scored 80 on a quiz and 20 students scored 90. What was the mean score for all 30 students?",
    choices: [{ id: "A", text: "83⅓" }, { id: "B", text: "85" }, { id: "C", text: "86⅔" }, { id: "D", text: "88" }],
    answer: "C",
    desmos: ["Enter (10 * 80 + 20 * 90)/30.", "Use the number of students in each group as the weight."],
    why: "The total points are 10(80) + 20(90) = 2,600. Divide by 30 students: 2,600/30 = 86⅔."
  },
  {
    id: "fp-p17", domain: "problem-solving", difficulty: "medium",
    skill: "Inference from sample statistics and margin of error",
    stem: "A survey has a margin of error of about 6 percentage points. If the sample size is increased by a factor of 4 under the same conditions, which margin of error is expected approximately?",
    choices: [{ id: "A", text: "1.5 percentage points" }, { id: "B", text: "3 percentage points" }, { id: "C", text: "6 percentage points" }, { id: "D", text: "12 percentage points" }],
    answer: "B",
    desmos: ["For the same confidence level and population conditions, margin of error is roughly inversely proportional to the square root of sample size.", "Increasing the sample size by 4 makes the margin of error about half as large."],
    why: "The square root of 4 is 2. A sample four times as large gives an approximate margin of error half as large: 6/2 = 3 percentage points."
  },
  {
    id: "fp-p18", domain: "problem-solving", difficulty: "easy",
    skill: "Evaluating statistical claims — observational studies and experiments",
    stem: "A researcher wants to estimate the average number of hours students at a school sleep each night. Which method is most likely to produce a representative sample?",
    choices: [{ id: "A", text: "Survey only students in the researcher's math class" }, { id: "B", text: "Survey the first 20 students entering the cafeteria" }, { id: "C", text: "Select students at random from the school's full enrollment list" }, { id: "D", text: "Ask only students who volunteer online" }],
    answer: "C",
    desmos: ["No graph is needed for this question.", "Look for a method that gives members of the target population a fair chance of selection."],
    why: "A random sample drawn from the full enrollment list is less likely to overrepresent one class, location, or self-selected group."
  },
  {
    id: "fp-p19", domain: "problem-solving", difficulty: "medium",
    skill: "Evaluating statistical claims — observational studies and experiments",
    stem: "A school wants to test whether a new review routine causes higher quiz scores. Which study design provides the strongest evidence of a causal relationship?",
    choices: [{ id: "A", text: "Let students choose whether to use the routine and compare their scores" }, { id: "B", text: "Randomly assign students to use the routine or the usual method, then compare scores" }, { id: "C", text: "Ask students whether they think the routine works" }, { id: "D", text: "Compare this year's scores with scores from a different school" }],
    answer: "B",
    desmos: ["No graph is needed.", "Identify the design that uses random assignment to create comparable groups."],
    why: "Random assignment helps balance other factors between the groups. If the groups are treated alike except for the review routine, differences in outcomes provide stronger evidence of a causal effect."
  },
  {
    id: "fp-p20", domain: "problem-solving", difficulty: "easy",
    skill: "Evaluating statistical claims — observational studies and experiments",
    stem: "A survey finds that students who spend more time reading tend to have higher vocabulary scores. Which conclusion is justified by this observational study?",
    choices: [{ id: "A", text: "Reading more definitely causes higher vocabulary scores" }, { id: "B", text: "Higher vocabulary scores cause students to read more" }, { id: "C", text: "Reading time and vocabulary scores are associated" }, { id: "D", text: "There is no relationship between the variables" }],
    answer: "C",
    desmos: ["No graph is needed.", "An observational study can identify an association, but it does not by itself establish causation."],
    why: "The survey shows that the variables are related. Other factors could explain the association, so it does not prove that reading time causes higher scores."
  },
  {
    id: "fp-p21", domain: "problem-solving", difficulty: "easy",
    skill: "Two-variable data — models and scatterplots",
    stem: "A linear model is y = 3.5x + 12. What does the number 3.5 represent?",
    choices: [{ id: "A", text: "The predicted value of y when x = 0" }, { id: "B", text: "The amount y increases for each 1-unit increase in x" }, { id: "C", text: "The value of x when y = 0" }, { id: "D", text: "The total number of data points" }],
    answer: "B",
    desmos: ["Graph y = 3.5x + 12.", "Compare the y-values when x increases by 1; the change is 3.5."],
    why: "In slope-intercept form y = mx + b, m is the slope or rate of change. Here y increases by 3.5 for each 1-unit increase in x."
  },
  {
    id: "fp-p22", domain: "problem-solving", difficulty: "medium",
    skill: "Two-variable data — models and scatterplots",
    stem: "A linear model for a data set is y = 3x + 2. According to the model, what is the predicted value of y when x = 6?",
    choices: [{ id: "A", text: "18" }, { id: "B", text: "20" }, { id: "C", text: "21" }, { id: "D", text: "24" }],
    answer: "B",
    desmos: ["Enter y = 3x + 2.", "Evaluate the function at x = 6."],
    why: "Substitute x = 6: y = 3(6) + 2 = 18 + 2 = 20."
  },
  {
    id: "fp-p23", domain: "problem-solving", difficulty: "easy",
    skill: "Two-variable data — models and scatterplots",
    stem: "A scatterplot shows that as the number of hours spent practicing increases, the time needed to complete a task generally decreases. What type of association does this describe?",
    choices: [{ id: "A", text: "Positive association" }, { id: "B", text: "Negative association" }, { id: "C", text: "No association" }, { id: "D", text: "A constant relationship" }],
    answer: "B",
    desmos: ["Plot a simple example where y decreases as x increases.", "A downward trend from left to right represents a negative association."],
    why: "The variables move in opposite directions: more practice is associated with less completion time. This is a negative association."
  },
  {
    id: "fp-p24", domain: "problem-solving", difficulty: "medium",
    skill: "Two-variable data — exponential models",
    stem: "A collection begins with 80 items and doubles every period. How many items are there after 4 periods?",
    choices: [{ id: "A", text: "320" }, { id: "B", text: "640" }, { id: "C", text: "1,280" }, { id: "D", text: "2,560" }],
    answer: "C",
    desmos: ["Enter P(t) = 80 * 2^t.", "Evaluate P(4)."],
    why: "The model is P(t) = 80(2^t). After 4 periods, P(4) = 80 × 16 = 1,280."
  },
  {
    id: "fp-p25", domain: "problem-solving", difficulty: "medium",
    skill: "Probability and conditional probability · two-way tables",
    stem: "In a group of students, 12 passed a test and belong to Group A, while 6 passed and belong to Group B. If a student is selected from those who passed, what is the probability that the student belongs to Group A?",
    choices: [{ id: "A", text: "1/3" }, { id: "B", text: "1/2" }, { id: "C", text: "2/3" }, { id: "D", text: "3/4" }],
    answer: "C",
    desmos: ["The condition restricts the group to students who passed: 12 + 6 = 18.", "Divide the 12 Group A students by 18 total passing students."],
    why: "Among the 18 students who passed, 12 are in Group A. The conditional probability is 12/18 = 2/3."
  },

  // GEOMETRY AND TRIGONOMETRY — 25 questions across the published skill areas
  {
    id: "fp-g01", domain: "geometry", difficulty: "easy",
    skill: "Lines, angles, and triangles",
    stem: "Two angles of a triangle measure 50° and 60°. What is the measure of the third angle?",
    choices: [{ id: "A", text: "60°" }, { id: "B", text: "70°" }, { id: "C", text: "80°" }, { id: "D", text: "90°" }],
    answer: "B",
    desmos: ["Use the triangle angle-sum theorem: all three interior angles total 180°.", "Calculate 180 − 50 − 60."],
    why: "The angles of a triangle sum to 180°. The third angle is 180 − 50 − 60 = 70°."
  },
  {
    id: "fp-g02", domain: "geometry", difficulty: "easy",
    skill: "Lines, angles, and triangles · vertical angles",
    stem: "Two lines intersect. If one of the angles measures 124°, what is the measure of its vertical angle?",
    choices: [{ id: "A", text: "56°" }, { id: "B", text: "62°" }, { id: "C", text: "124°" }, { id: "D", text: "180°" }],
    answer: "C",
    desmos: ["Vertical angles are opposite angles formed by intersecting lines.", "Opposite angles are congruent."],
    why: "Vertical angles always have equal measures. Therefore the opposite angle also measures 124°."
  },
  {
    id: "fp-g03", domain: "geometry", difficulty: "easy",
    skill: "Lines, angles, and triangles · parallel lines",
    stem: "Two parallel lines are cut by a transversal. One alternate interior angle measures 68°. What is the measure of the other alternate interior angle?",
    choices: [{ id: "A", text: "22°" }, { id: "B", text: "68°" }, { id: "C", text: "112°" }, { id: "D", text: "136°" }],
    answer: "B",
    desmos: ["Draw two parallel lines and a transversal.", "Alternate interior angles are congruent when the lines are parallel."],
    why: "Alternate interior angles formed by a transversal of parallel lines have equal measures, so the angle is 68°."
  },
  {
    id: "fp-g04", domain: "geometry", difficulty: "medium",
    skill: "Lines, angles, and triangles · similarity",
    stem: "Two similar triangles have corresponding side lengths in the ratio larger:smaller = 3:2. If a side of the smaller triangle is 8, what is the corresponding side of the larger triangle?",
    choices: [{ id: "A", text: "10" }, { id: "B", text: "12" }, { id: "C", text: "14" }, { id: "D", text: "16" }],
    answer: "B",
    desmos: ["The scale factor from smaller to larger is 3/2.", "Multiply 8 by 3/2."],
    why: "Corresponding side lengths are multiplied by 3/2. The larger side is 8 × 3/2 = 12."
  },
  {
    id: "fp-g05", domain: "geometry", difficulty: "easy",
    skill: "Area and volume",
    stem: "A triangle has a base of 12 units and a height of 7 units. What is its area?",
    choices: [{ id: "A", text: "19 square units" }, { id: "B", text: "42 square units" }, { id: "C", text: "84 square units" }, { id: "D", text: "96 square units" }],
    answer: "B",
    desmos: ["Use A = (1/2)bh.", "Enter 0.5 * 12 * 7."],
    why: "The area is one-half times the base times the height: (1/2)(12)(7) = 42 square units."
  },
  {
    id: "fp-g06", domain: "geometry", difficulty: "easy",
    skill: "Area and volume",
    stem: "A rectangle has a length of 9 units and a width of 4 units. What is its area?",
    choices: [{ id: "A", text: "13 square units" }, { id: "B", text: "26 square units" }, { id: "C", text: "36 square units" }, { id: "D", text: "40 square units" }],
    answer: "C",
    desmos: ["Use A = length × width.", "Calculate 9 * 4."],
    why: "The area of a rectangle is length times width: 9 × 4 = 36 square units."
  },
  {
    id: "fp-g07", domain: "geometry", difficulty: "medium",
    skill: "Area and volume · cylinder volume",
    stem: "A cylinder has a radius of 3 units and a height of 5 units. What is its volume?",
    choices: [{ id: "A", text: "15π cubic units" }, { id: "B", text: "30π cubic units" }, { id: "C", text: "45π cubic units" }, { id: "D", text: "90π cubic units" }],
    answer: "C",
    desmos: ["Use V = πr²h.", "Enter π * 3^2 * 5."],
    why: "The volume is π(3²)(5) = π(9)(5) = 45π cubic units."
  },
  {
    id: "fp-g08", domain: "geometry", difficulty: "medium",
    skill: "Area and volume · scale factors",
    stem: "Every length of a solid is multiplied by 2. If the original volume is 10 cubic units, what is the new volume?",
    choices: [{ id: "A", text: "20 cubic units" }, { id: "B", text: "40 cubic units" }, { id: "C", text: "60 cubic units" }, { id: "D", text: "80 cubic units" }],
    answer: "D",
    desmos: ["Volume changes by the cube of the length scale factor.", "Calculate 10 * 2^3."],
    why: "The volume scale factor is 2³ = 8. The new volume is 10 × 8 = 80 cubic units."
  },
  {
    id: "fp-g09", domain: "geometry", difficulty: "easy",
    skill: "Right triangles and trigonometry · Pythagorean theorem",
    stem: "A right triangle has legs of lengths 6 and 8. What is the length of the hypotenuse?",
    choices: [{ id: "A", text: "9" }, { id: "B", text: "10" }, { id: "C", text: "12" }, { id: "D", text: "14" }],
    answer: "B",
    desmos: ["Use the Pythagorean theorem: c = √(6² + 8²).", "Enter sqrt(6^2 + 8^2)."],
    why: "The hypotenuse is √(36 + 64) = √100 = 10."
  },
  {
    id: "fp-g10", domain: "geometry", difficulty: "medium",
    skill: "Right triangles and trigonometry · special right triangles",
    stem: "A 45°-45°-90° triangle has a leg of length 6. What is the hypotenuse?",
    choices: [{ id: "A", text: "6" }, { id: "B", text: "6√2" }, { id: "C", text: "12" }, { id: "D", text: "12√2" }],
    answer: "B",
    desmos: ["In a 45°-45°-90° triangle, the hypotenuse equals a leg multiplied by √2.", "Calculate 6 * sqrt(2)."],
    why: "The side ratio is 1:1:√2. With a leg of 6, the hypotenuse is 6√2."
  },
  {
    id: "fp-g11", domain: "geometry", difficulty: "medium",
    skill: "Right triangles and trigonometry · special right triangles",
    stem: "A 30°-60°-90° triangle has a shorter leg of length 4. What is the longer leg?",
    choices: [{ id: "A", text: "4" }, { id: "B", text: "4√2" }, { id: "C", text: "4√3" }, { id: "D", text: "8" }],
    answer: "C",
    desmos: ["The side ratio in a 30°-60°-90° triangle is 1:√3:2.", "Multiply the shorter leg by √3 to get the longer leg."],
    why: "The longer leg is √3 times the shorter leg. Thus it is 4√3."
  },
  {
    id: "fp-g12", domain: "geometry", difficulty: "easy",
    skill: "Right triangles and trigonometry · sine",
    stem: "In a right triangle, the side opposite angle θ is 5 and the hypotenuse is 13. What is sin(θ)?",
    choices: [{ id: "A", text: "5/12" }, { id: "B", text: "5/13" }, { id: "C", text: "12/13" }, { id: "D", text: "13/5" }],
    answer: "B",
    desmos: ["Use the sine ratio: opposite/hypotenuse.", "Enter 5/13 if you want a decimal check."],
    why: "Sine is opposite divided by hypotenuse. Therefore sin(θ) = 5/13."
  },
  {
    id: "fp-g13", domain: "geometry", difficulty: "easy",
    skill: "Right triangles and trigonometry · cosine",
    stem: "In a right triangle, the side adjacent to angle θ is 12 and the hypotenuse is 13. What is cos(θ)?",
    choices: [{ id: "A", text: "5/13" }, { id: "B", text: "12/13" }, { id: "C", text: "12/5" }, { id: "D", text: "13/12" }],
    answer: "B",
    desmos: ["Use cos(θ) = adjacent/hypotenuse.", "Enter 12/13 to check the decimal value."],
    why: "Cosine is adjacent divided by hypotenuse, so cos(θ) = 12/13."
  },
  {
    id: "fp-g14", domain: "geometry", difficulty: "medium",
    skill: "Right triangles and trigonometry · tangent",
    stem: "In a right triangle, the side opposite angle θ is 8 and the adjacent side is 15. What is tan(θ)?",
    choices: [{ id: "A", text: "8/17" }, { id: "B", text: "15/17" }, { id: "C", text: "8/15" }, { id: "D", text: "15/8" }],
    answer: "C",
    desmos: ["Use tan(θ) = opposite/adjacent.", "Enter 8/15."],
    why: "Tangent is opposite divided by adjacent. Therefore tan(θ) = 8/15."
  },
  {
    id: "fp-g15", domain: "geometry", difficulty: "easy",
    skill: "Circles · equations and radius",
    stem: "What is the radius of the circle (x − 3)² + (y + 2)² = 25?",
    choices: [{ id: "A", text: "3" }, { id: "B", text: "5" }, { id: "C", text: "10" }, { id: "D", text: "25" }],
    answer: "B",
    desmos: ["Compare the equation with (x − h)² + (y − k)² = r².", "The right side is r², so take its positive square root."],
    why: "The equation is in standard circle form with r² = 25. The radius is √25 = 5."
  },
  {
    id: "fp-g16", domain: "geometry", difficulty: "easy",
    skill: "Circles · equations and center",
    stem: "What is the center of the circle (x + 4)² + (y − 1)² = 36?",
    choices: [{ id: "A", text: "(4, −1)" }, { id: "B", text: "(−4, 1)" }, { id: "C", text: "(4, 1)" }, { id: "D", text: "(−4, −1)" }],
    answer: "B",
    desmos: ["Compare with (x − h)² + (y − k)² = r².", "Rewrite x + 4 as x − (−4) to identify the center."],
    why: "The center is (h, k). Since x + 4 = x − (−4) and y − 1 is unchanged, the center is (−4, 1)."
  },
  {
    id: "fp-g17", domain: "geometry", difficulty: "easy",
    skill: "Circles · circumference",
    stem: "What is the circumference of a circle with radius 7?",
    choices: [{ id: "A", text: "7π" }, { id: "B", text: "14π" }, { id: "C", text: "28π" }, { id: "D", text: "49π" }],
    answer: "B",
    desmos: ["Use C = 2πr.", "Enter 2 * π * 7."],
    why: "The circumference is 2π(7) = 14π units."
  },
  {
    id: "fp-g18", domain: "geometry", difficulty: "medium",
    skill: "Circles · arc length",
    stem: "A circle has radius 8. What is the length of the arc intercepted by a 90° central angle?",
    choices: [{ id: "A", text: "2π" }, { id: "B", text: "4π" }, { id: "C", text: "8π" }, { id: "D", text: "16π" }],
    answer: "B",
    desmos: ["A 90° arc is one-fourth of a full circle.", "Multiply one-fourth by the circumference 2π(8)."],
    why: "The arc is 90/360 = 1/4 of the circumference. Its length is (1/4)(16π) = 4π."
  },
  {
    id: "fp-g19", domain: "geometry", difficulty: "medium",
    skill: "Circles · sector area",
    stem: "A sector has radius 6 and central angle 60°. What is its area?",
    choices: [{ id: "A", text: "3π" }, { id: "B", text: "6π" }, { id: "C", text: "9π" }, { id: "D", text: "12π" }],
    answer: "B",
    desmos: ["A 60° sector is 60/360 = 1/6 of the circle.", "Multiply 1/6 by the circle's area π(6²)."],
    why: "The full circle area is 36π. The sector is one-sixth of that, so its area is 6π square units."
  },
  {
    id: "fp-g20", domain: "geometry", difficulty: "easy",
    skill: "Circles and coordinate geometry · distance",
    stem: "What is the distance between (1, 2) and (7, 10)?",
    choices: [{ id: "A", text: "8" }, { id: "B", text: "9" }, { id: "C", text: "10" }, { id: "D", text: "12" }],
    answer: "C",
    desmos: ["Enter distance((1, 2), (7, 10)) in Desmos.", "The formula uses the horizontal and vertical differences between the points."],
    why: "The changes are 6 and 8. The distance is √(6² + 8²) = √100 = 10."
  },
  {
    id: "fp-g21", domain: "geometry", difficulty: "easy",
    skill: "Circles and coordinate geometry · midpoint",
    stem: "What is the midpoint of the segment with endpoints (−2, 4) and (6, 8)?",
    choices: [{ id: "A", text: "(2, 6)" }, { id: "B", text: "(4, 6)" }, { id: "C", text: "(2, 4)" }, { id: "D", text: "(−4, −4)" }],
    answer: "A",
    desmos: ["Enter midpoint((−2, 4), (6, 8)) in Desmos.", "The midpoint is the average of the x-coordinates and the average of the y-coordinates."],
    why: "Average the x-values: (−2 + 6)/2 = 2. Average the y-values: (4 + 8)/2 = 6. The midpoint is (2, 6)."
  },
  {
    id: "fp-g22", domain: "geometry", difficulty: "medium",
    skill: "Lines, angles, and triangles · perpendicular lines",
    stem: "A line has slope −2/3. What is the slope of a line perpendicular to it?",
    choices: [{ id: "A", text: "−3/2" }, { id: "B", text: "−2/3" }, { id: "C", text: "2/3" }, { id: "D", text: "3/2" }],
    answer: "D",
    desmos: ["The product of the slopes of two nonvertical perpendicular lines is −1.", "Take the negative reciprocal of −2/3."],
    why: "The negative reciprocal of −2/3 is 3/2. Their product is (−2/3)(3/2) = −1."
  },
  {
    id: "fp-g23", domain: "geometry", difficulty: "medium",
    skill: "Circles · tangent lines and radius",
    stem: "A radius of a circle has slope 2 at the point of tangency. What is the slope of the tangent line at that point?",
    choices: [{ id: "A", text: "2" }, { id: "B", text: "−2" }, { id: "C", text: "1/2" }, { id: "D", text: "−1/2" }],
    answer: "D",
    desmos: ["A tangent line is perpendicular to the radius at the point of tangency.", "Take the negative reciprocal of 2."],
    why: "Perpendicular nonvertical lines have slopes whose product is −1. The negative reciprocal of 2 is −1/2."
  },
  {
    id: "fp-g24", domain: "geometry", difficulty: "medium",
    skill: "Circles · inscribed angles",
    stem: "An inscribed angle intercepts an arc measuring 120°. What is the measure of the inscribed angle?",
    choices: [{ id: "A", text: "30°" }, { id: "B", text: "60°" }, { id: "C", text: "90°" }, { id: "D", text: "120°" }],
    answer: "B",
    desmos: ["An inscribed angle is half the measure of its intercepted arc.", "Calculate 120/2."],
    why: "The inscribed angle measures half its intercepted arc: 120°/2 = 60°."
  },
  {
    id: "fp-g25", domain: "geometry", difficulty: "medium",
    skill: "Lines, angles, and triangles · similarity and area",
    stem: "Two similar triangles have a side-length scale factor of 2 from the smaller triangle to the larger triangle. If the smaller triangle has an area of 15 square units, what is the area of the larger triangle?",
    choices: [{ id: "A", text: "30 square units" }, { id: "B", text: "45 square units" }, { id: "C", text: "60 square units" }, { id: "D", text: "75 square units" }],
    answer: "C",
    desmos: ["Area scales by the square of the side-length scale factor.", "Multiply 15 by 2²."],
    why: "The area scale factor is 2² = 4. The larger area is 15 × 4 = 60 square units."
  },
];
