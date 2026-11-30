import type { Question } from "./questions";

/**
 * Original high-difficulty companion practice.
 * Organized using the published SAT Math domain/skill framework.
 * These are newly written questions, not reproductions of any video or official item.
 */
export const longVideoQuestions: Question[] = [
  // ALGEBRA — original hard challenge set
  {
    id: "lv-a01", domain: "algebra", difficulty: "hard",
    skill: "Linear systems · parameter conditions",
    stem: "For what value of k does the system have no solution?",
    lines: ["3x + 4y = 8", "6x + ky = 15"],
    choices: [{ id: "A", text: "4" }, { id: "B", text: "6" }, { id: "C", text: "8" }, { id: "D", text: "12" }],
    answer: "C",
    desmos: ["Graph 3x + 4y = 8.", "Graph 6x + ky = 15 and create a slider for k.", "At k = 8 the lines have the same slope but different intercepts, so they never meet."],
    why: "For parallel lines, the x- and y-coefficients must be proportional: 6/3 = k/4, so k = 8. The constants are not proportional because 15 is not 2(8) = 16. The system is inconsistent."
  },
  {
    id: "lv-a02", domain: "algebra", difficulty: "hard",
    skill: "Linear systems · infinitely many solutions",
    stem: "The system below has infinitely many solutions. What is the value of a?",
    lines: ["2x + 3y = 7", "ax + 6y = 14"],
    choices: [{ id: "A", text: "2" }, { id: "B", text: "3" }, { id: "C", text: "4" }, { id: "D", text: "6" }],
    answer: "C",
    desmos: ["Graph both equations and add a slider for a.", "The two lines must overlap completely, not merely intersect once.", "The overlap occurs when the second equation is twice the first."],
    why: "Multiplying 2x + 3y = 7 by 2 gives 4x + 6y = 14. Therefore a = 4."
  },
  {
    id: "lv-a03", domain: "algebra", difficulty: "hard",
    skill: "Linear equations · zero or no solutions",
    stem: "For what value of m does the equation have no solution?",
    lines: ["5x − 2 = (m + 1)x + 6"],
    choices: [{ id: "A", text: "−6" }, { id: "B", text: "−2" }, { id: "C", text: "4" }, { id: "D", text: "6" }],
    answer: "C",
    desmos: ["Graph y = 5x − 2.", "Graph y = (m + 1)x + 6 and create a slider for m.", "Make the slopes equal while keeping the vertical intercepts different."],
    why: "The slopes match when m + 1 = 5, so m = 4. The intercepts remain −2 and 6, so the two lines are distinct and parallel. No value of x can satisfy the equation."
  },
  {
    id: "lv-a04", domain: "algebra", difficulty: "hard",
    skill: "Linear equations in two variables · perpendicular lines",
    stem: "A line is perpendicular to 4x − 7y = 21. What is the slope of the perpendicular line?",
    choices: [{ id: "A", text: "4/7" }, { id: "B", text: "−4/7" }, { id: "C", text: "7/4" }, { id: "D", text: "−7/4" }],
    answer: "D",
    desmos: ["Rewrite the given equation as y = (4/7)x − 3.", "Its slope is 4/7.", "A perpendicular line has the negative reciprocal slope, −7/4."],
    why: "Solving for y gives y = (4/7)x − 3, so the slope is 4/7. The negative reciprocal is −7/4."
  },
  {
    id: "lv-a05", domain: "algebra", difficulty: "hard",
    skill: "Linear inequalities · interpreting solution regions",
    stem: "Which ordered pair satisfies BOTH inequalities?",
    lines: ["2x − 3y < 6", "x + y ≥ 1"],
    choices: [{ id: "A", text: "(0, 2)" }, { id: "B", text: "(2, −1)" }, { id: "C", text: "(−2, 0)" }, { id: "D", text: "(3, −1)" }],
    answer: "A",
    desmos: ["Graph y > (2x − 6)/3.", "Graph y ≥ 1 − x.", "The solution is the overlap of the two shaded regions; test each listed point if needed."],
    why: "For (0, 2), the first inequality is 0 − 6 < 6, which is true, and the second is 0 + 2 ≥ 1, also true. Each other choice fails at least one inequality."
  },
  {
    id: "lv-a06", domain: "algebra", difficulty: "hard",
    skill: "Linear systems · equivalent equations",
    stem: "For what value of k does the system represent the same line?",
    lines: ["kx + 6y = 12", "4x + 8y = 16"],
    choices: [{ id: "A", text: "2" }, { id: "B", text: "3" }, { id: "C", text: "4" }, { id: "D", text: "6" }],
    answer: "B",
    desmos: ["Divide the second equation by 2 to get 2x + 4y = 8.", "The first equation must be 1.5 times that equation.", "Compare the coefficient of x to identify k."],
    why: "Multiplying 2x + 4y = 8 by 3/2 gives 3x + 6y = 12. Thus k = 3, and the equations describe the same line."
  },
  {
    id: "lv-a07", domain: "algebra", difficulty: "hard",
    skill: "Linear functions · interpreting a model",
    stem: "A linear function f satisfies f(2) = 7 and f(6) = 19. What is f(15)?",
    choices: [{ id: "A", text: "40" }, { id: "B", text: "43" }, { id: "C", text: "46" }, { id: "D", text: "49" }],
    answer: "C",
    desmos: ["Enter the points (2, 7) and (6, 19) in a Desmos table.", "Use a linear regression or graph the line through the two points.", "Evaluate the resulting function at x = 15."],
    why: "The slope is (19 − 7)/(6 − 2) = 3. Using f(2) = 7 gives an intercept of 1, so f(x) = 3x + 1 and f(15) = 46."
  },
  {
    id: "lv-a08", domain: "algebra", difficulty: "hard",
    skill: "Linear equations · equivalent forms",
    stem: "If the equation is true for every real value of x, what is the value of c?",
    lines: ["5(2x − 3) − 4(x + 1) = 3(2x + c)"],
    choices: [{ id: "A", text: "−19/3" }, { id: "B", text: "−7/3" }, { id: "C", text: "7/3" }, { id: "D", text: "19/3" }],
    answer: "A",
    desmos: ["Expand and simplify the left side.", "Compare the constant terms after the x-terms cancel.", "You can also graph each side and use a slider for c; the graphs overlap for the required value."],
    why: "The left side simplifies to 6x − 19. The right side is 6x + 3c. Matching constants gives 3c = −19, so c = −19/3."
  },
  {
    id: "lv-a09", domain: "algebra", difficulty: "hard",
    skill: "Systems of linear equations · solving",
    stem: "What is the value of x in the system?",
    lines: ["2x − 3y = 1", "x + y = 4"],
    choices: [{ id: "A", text: "2" }, { id: "B", text: "13/5" }, { id: "C", text: "3" }, { id: "D", text: "17/5" }],
    answer: "B",
    desmos: ["Graph 2x − 3y = 1.", "Graph x + y = 4.", "Click the intersection and read its x-coordinate."],
    why: "From x + y = 4, y = 4 − x. Substitute: 2x − 3(4 − x) = 1, so 5x = 13 and x = 13/5."
  },
  {
    id: "lv-a10", domain: "algebra", difficulty: "hard",
    skill: "Linear functions · slope and intercepts",
    stem: "A line passes through (2, 5) and (8, −4). What is its x-intercept?",
    choices: [{ id: "A", text: "4" }, { id: "B", text: "16/3" }, { id: "C", text: "6" }, { id: "D", text: "8" }],
    answer: "B",
    desmos: ["Enter (2, 5) and (8, −4) in a table.", "Fit a line through the points.", "Find where the graph crosses the x-axis, where y = 0."],
    why: "The slope is (−4 − 5)/(8 − 2) = −3/2. Using (2, 5), the equation is y = −(3/2)x + 8. Setting y = 0 gives x = 16/3."
  },
  {
    id: "lv-a11", domain: "algebra", difficulty: "hard",
    skill: "Linear inequalities · compound inequalities",
    stem: "Which interval gives the complete solution set?",
    lines: ["−5 < 2x + 1 ≤ 9"],
    choices: [{ id: "A", text: "−3 ≤ x < 4" }, { id: "B", text: "−3 < x ≤ 4" }, { id: "C", text: "−2 < x ≤ 5" }, { id: "D", text: "−3 < x < 4" }],
    answer: "B",
    desmos: ["Enter y = 2x + 1 and inspect where its values are above −5 and at or below 9.", "Algebraically, subtract 1 from all three parts.", "Divide all three parts by 2 without reversing the inequality signs."],
    why: "Subtracting 1 gives −6 < 2x ≤ 8. Dividing by 2 gives −3 < x ≤ 4. The left endpoint is excluded and the right endpoint is included."
  },
  {
    id: "lv-a12", domain: "algebra", difficulty: "hard",
    skill: "Systems of linear equations · parameter for infinitely many solutions",
    stem: "For what value of k does the system have infinitely many solutions?",
    lines: ["(k + 2)x − 3y = 8", "6x − 9y = 24"],
    choices: [{ id: "A", text: "−2" }, { id: "B", text: "0" }, { id: "C", text: "2" }, { id: "D", text: "4" }],
    answer: "B",
    desmos: ["Divide the second equation by 3.", "Compare the resulting equation with the first.", "The coefficients and constant terms must all match."],
    why: "Dividing the second equation by 3 gives 2x − 3y = 8. Thus k + 2 = 2, so k = 0. The two equations are then identical."
  },

  // ADVANCED MATH — original hard challenge set
  {
    id: "lv-v01", domain: "advanced", difficulty: "hard",
    skill: "Nonlinear equations · discriminant",
    stem: "The equation x² − 10x + c = 0 has exactly one real solution. What is c?",
    choices: [{ id: "A", text: "10" }, { id: "B", text: "20" }, { id: "C", text: "25" }, { id: "D", text: "50" }],
    answer: "C",
    desmos: ["Graph y = x² − 10x + c.", "Create a slider for c.", "The parabola touches the x-axis at exactly one point when c = 25."],
    why: "Exactly one real solution means the discriminant is zero: (−10)² − 4(1)(c) = 0. Therefore 100 − 4c = 0 and c = 25."
  },
  {
    id: "lv-v02", domain: "advanced", difficulty: "hard",
    skill: "Equivalent expressions · polynomial roots",
    stem: "The two solutions of x² − 5x − 6 = 0 are r and s. What is 1/r + 1/s?",
    choices: [{ id: "A", text: "−5/6" }, { id: "B", text: "−1/6" }, { id: "C", text: "1/6" }, { id: "D", text: "5/6" }],
    answer: "A",
    desmos: ["Graph y = x² − 5x − 6 and identify its two x-intercepts.", "Alternatively, factor the polynomial.", "Add the reciprocals of the two roots."],
    why: "The polynomial factors as (x − 6)(x + 1), so the roots are 6 and −1. Their reciprocal sum is 1/6 − 1 = −5/6."
  },
  {
    id: "lv-v03", domain: "advanced", difficulty: "hard",
    skill: "Polynomial structure · factor theorem",
    stem: "If (x − 2) is a factor of x³ + ax² − 5x + 6, what is the value of a?",
    choices: [{ id: "A", text: "−3" }, { id: "B", text: "−1" }, { id: "C", text: "1" }, { id: "D", text: "3" }],
    answer: "B",
    desmos: ["Define P(x) = x^3 + a*x^2 − 5*x + 6.", "Use the factor condition P(2) = 0.", "Solve the resulting linear equation for a."],
    why: "If x − 2 is a factor, P(2) = 0. Thus 8 + 4a − 10 + 6 = 0, so 4 + 4a = 0 and a = −1."
  },
  {
    id: "lv-v04", domain: "advanced", difficulty: "hard",
    skill: "Rational equations · excluded values",
    stem: "What is the solution to the equation?",
    lines: ["(x + 1)/(x − 2) = 3"],
    choices: [{ id: "A", text: "2" }, { id: "B", text: "3" }, { id: "C", text: "7/2" }, { id: "D", text: "4" }],
    answer: "C",
    desmos: ["Graph y = (x + 1)/(x − 2) and y = 3.", "Find the x-coordinate of their intersection.", "Remember that x = 2 is excluded from the original expression."],
    why: "Multiplying by x − 2 gives x + 1 = 3x − 6. Therefore 7 = 2x and x = 7/2, which is not the excluded value 2."
  },
  {
    id: "lv-v05", domain: "advanced", difficulty: "hard",
    skill: "Quadratic functions · vertex and zeros",
    stem: "The function f(x) = 2(x − 3)² − 8 has two x-intercepts. What is the greater x-intercept?",
    choices: [{ id: "A", text: "1" }, { id: "B", text: "3" }, { id: "C", text: "5" }, { id: "D", text: "7" }],
    answer: "C",
    desmos: ["Graph y = 2(x − 3)^2 − 8.", "Use the intersections with y = 0.", "The two x-intercepts are 1 and 5; select the greater one."],
    why: "Set f(x) = 0: 2(x − 3)² = 8, so (x − 3)² = 4. Thus x = 1 or x = 5, and the greater intercept is 5."
  },
  {
    id: "lv-v06", domain: "advanced", difficulty: "hard",
    skill: "Exponential functions · ratios",
    stem: "A function is defined by f(t) = A · 3^(t/2), where A is a positive constant. What is f(6)/f(2)?",
    choices: [{ id: "A", text: "3" }, { id: "B", text: "6" }, { id: "C", text: "9" }, { id: "D", text: "27" }],
    answer: "C",
    desmos: ["Define f(t) = A*3^(t/2) with any positive value for A.", "Evaluate f(6)/f(2).", "Notice that the constant A cancels."],
    why: "The ratio is [A·3³]/[A·3¹] = 3² = 9. The result does not depend on A."
  },
  {
    id: "lv-v07", domain: "advanced", difficulty: "hard",
    skill: "Equivalent expressions · polynomial expansion",
    stem: "Which expression is equivalent to (2x − 3)² − (x + 4)(x − 4)?",
    choices: [
      { id: "A", text: "3x² − 12x + 25" },
      { id: "B", text: "3x² − 12x − 7" },
      { id: "C", text: "5x² − 12x + 25" },
      { id: "D", text: "5x² − 12x − 7" }
    ],
    answer: "A",
    desmos: ["Graph the original expression.", "Graph each answer choice as a separate function.", "The equivalent expression overlays the original graph at every x-value."],
    why: "(2x − 3)² = 4x² − 12x + 9 and (x + 4)(x − 4) = x² − 16. Subtracting gives 3x² − 12x + 25."
  },
  {
    id: "lv-v08", domain: "advanced", difficulty: "hard",
    skill: "Equivalent expressions · rational exponents",
    stem: "What is the value of 16^(3/4) · 8^(2/3)?",
    choices: [{ id: "A", text: "12" }, { id: "B", text: "24" }, { id: "C", text: "32" }, { id: "D", text: "64" }],
    answer: "C",
    desmos: ["Enter 16^(3/4) * 8^(2/3) in Desmos.", "You can also rewrite each power using roots.", "Check that the calculator evaluates both exponents before multiplying."],
    why: "16^(3/4) = (fourth root of 16)³ = 2³ = 8. Also, 8^(2/3) = (cube root of 8)² = 2² = 4. Their product is 32."
  },
  {
    id: "lv-v09", domain: "advanced", difficulty: "hard",
    skill: "Nonlinear systems · intersections",
    stem: "How many real solutions does the system have?",
    lines: ["y = x² − 6x + 10", "y = 2"],
    choices: [{ id: "A", text: "0" }, { id: "B", text: "1" }, { id: "C", text: "2" }, { id: "D", text: "3" }],
    answer: "C",
    desmos: ["Graph y = x^2 − 6x + 10.", "Graph y = 2 on the same axes.", "Count the intersection points."],
    why: "Set the expressions equal: x² − 6x + 10 = 2, so x² − 6x + 8 = 0. This factors into (x − 2)(x − 4) = 0, giving two real intersections."
  },
  {
    id: "lv-v10", domain: "advanced", difficulty: "hard",
    skill: "Absolute value equations · multiple solutions",
    stem: "The equation |2x − 5| = 7 has two real solutions. What is their sum?",
    choices: [{ id: "A", text: "−5" }, { id: "B", text: "0" }, { id: "C", text: "5" }, { id: "D", text: "7" }],
    answer: "C",
    desmos: ["Graph y = |2x − 5|.", "Graph y = 7.", "Read the two x-coordinates where the graphs intersect and add them."],
    why: "The two cases are 2x − 5 = 7, giving x = 6, and 2x − 5 = −7, giving x = −1. Their sum is 5."
  },
  {
    id: "lv-v11", domain: "advanced", difficulty: "hard",
    skill: "Quadratic equations · parameter and repeated roots",
    stem: "The equation x² + (k − 2)x + 9 = 0 has exactly one real solution. If k is positive, what is k?",
    choices: [{ id: "A", text: "−4" }, { id: "B", text: "4" }, { id: "C", text: "6" }, { id: "D", text: "8" }],
    answer: "D",
    desmos: ["Graph y = x^2 + (k − 2)x + 9.", "Create a slider for k.", "Find when the parabola is tangent to the x-axis; the positive value is 8."],
    why: "A repeated real root requires a zero discriminant: (k − 2)² − 36 = 0. Thus k − 2 = ±6, so k = 8 or −4. The positive value is 8."
  },
  {
    id: "lv-v12", domain: "advanced", difficulty: "hard",
    skill: "Rational functions · removable discontinuity",
    stem: "What is the value of the limit as x approaches 3 of (x² − 9)/(x − 3)?",
    choices: [{ id: "A", text: "3" }, { id: "B", text: "6" }, { id: "C", text: "9" }, { id: "D", text: "Does not exist" }],
    answer: "B",
    desmos: ["Graph y = (x^2 − 9)/(x − 3).", "Zoom close to x = 3 and observe the open point.", "For x not equal to 3, simplify the expression to x + 3, then evaluate near 3."],
    why: "Factor the numerator: (x² − 9)/(x − 3) = (x − 3)(x + 3)/(x − 3) = x + 3 for x ≠ 3. As x approaches 3, the expression approaches 6."
  },

  // PROBLEM-SOLVING & DATA ANALYSIS — original hard challenge set
  {
    id: "lv-p01", domain: "problem-solving", difficulty: "hard",
    skill: "Ratios, rates, proportional relationships, and units",
    stem: "On a map, 1.5 centimeters represents 12 kilometers. At this scale, what real distance is represented by 6.25 centimeters?",
    choices: [{ id: "A", text: "37.5 km" }, { id: "B", text: "45 km" }, { id: "C", text: "50 km" }, { id: "D", text: "60 km" }],
    answer: "C",
    desmos: ["Enter 12/1.5 to find the number of kilometers per centimeter.", "Multiply that rate by 6.25.", "Keep the units attached to each step."],
    why: "The scale is 12 ÷ 1.5 = 8 kilometers per centimeter. Therefore 6.25 centimeters represents 6.25 × 8 = 50 kilometers."
  },
  {
    id: "lv-p02", domain: "problem-solving", difficulty: "hard",
    skill: "Percentages · successive changes",
    stem: "A value increases by 40%. By what percent must the increased value then decrease to return to the original value?",
    choices: [{ id: "A", text: "20%" }, { id: "B", text: "25%" }, { id: "C", text: "28 4/7%" }, { id: "D", text: "40%" }],
    answer: "C",
    desmos: ["Use 100 as the original value.", "Calculate 100 × 1.4 to get the increased value.", "Solve 140(1 − p) = 100 for the decrease rate p."],
    why: "After the increase, the value is 140. The required decrease is 40/140 = 2/7, which is 28 4/7% of the increased value."
  },
  {
    id: "lv-p03", domain: "problem-solving", difficulty: "hard",
    skill: "Probability · conditional probability from a table",
    stem: "A group contains the following results. Among students who passed, what fraction belong to Group A?",
    lines: ["                 Passed     Did not pass", "Group A            28             12", "Group B            21             19"],
    choices: [{ id: "A", text: "4/7" }, { id: "B", text: "7/12" }, { id: "C", text: "2/5" }, { id: "D", text: "3/5" }],
    answer: "A",
    desmos: ["Add the two passed counts to find the total number who passed.", "Use Group A's passed count as the favorable count.", "Calculate 28/(28 + 21)."],
    why: "There are 28 + 21 = 49 students who passed. Of those, 28 are in Group A, so the conditional probability is 28/49 = 4/7."
  },
  {
    id: "lv-p04", domain: "problem-solving", difficulty: "hard",
    skill: "Inference from sample statistics · margin of error",
    stem: "A survey of 400 randomly selected people has a margin of error of approximately 3 percentage points. If the sample size is increased to 1,600 under the same conditions, which margin of error is expected?",
    choices: [{ id: "A", text: "0.75 percentage point" }, { id: "B", text: "1.5 percentage points" }, { id: "C", text: "3 percentage points" }, { id: "D", text: "6 percentage points" }],
    answer: "B",
    desmos: ["Compare the square roots of the two sample sizes.", "The new sample is four times as large.", "For the same survey design, the margin of error scales approximately with 1/√n."],
    why: "The sample size increases by a factor of 4. Since margin of error is approximately inversely proportional to the square root of sample size, it is divided by √4 = 2. The new margin is about 1.5 percentage points."
  },
  {
    id: "lv-p05", domain: "problem-solving", difficulty: "hard",
    skill: "Evaluating statistical claims · experiments and causation",
    stem: "A researcher wants to determine whether a new study routine causes an improvement in quiz scores. Which design provides the strongest evidence of a causal relationship?",
    choices: [
      { id: "A", text: "Ask students who already use the routine to report their scores." },
      { id: "B", text: "Randomly assign participating students to use either the new routine or the usual routine, then compare their scores." },
      { id: "C", text: "Compare the highest-scoring class with the lowest-scoring class." },
      { id: "D", text: "Ask students whether they believe the routine helped them." }
    ],
    answer: "B",
    desmos: ["This is a study-design question, so a graphing calculator is not needed.", "Look for random assignment to treatment groups.", "Separate evidence for cause from whether the results generalize to every student."],
    why: "Random assignment helps balance other factors between the groups, making a causal comparison stronger. The result supports a causal conclusion for the study participants; generalizing to a wider population depends on how participants were selected."
  },
  {
    id: "lv-p06", domain: "problem-solving", difficulty: "hard",
    skill: "One-variable data · measures of center and spread",
    stem: "Set A contains 14, 16, 18, 20, and 22. Set B contains 10, 15, 18, 21, and 26. Which statement is true?",
    choices: [
      { id: "A", text: "Set A has a greater mean and a greater standard deviation." },
      { id: "B", text: "Set B has a greater mean but the same standard deviation." },
      { id: "C", text: "The means are equal, and Set B has the greater spread." },
      { id: "D", text: "The means and standard deviations are equal." }
    ],
    answer: "C",
    desmos: ["Enter each set as a list.", "Compare mean(A) and mean(B).", "Compare stdev(A) and stdev(B) to evaluate spread."],
    why: "Both sets sum to 90, so both means are 18. Set B's values lie farther from 18 overall, so its standard deviation is greater."
  },
  {
    id: "lv-p07", domain: "problem-solving", difficulty: "hard",
    skill: "Two-variable data · linear models and predictions",
    stem: "A linear model for a data set is y = 4x + 3. According to this model, what is the predicted value of y when x = 9?",
    choices: [{ id: "A", text: "36" }, { id: "B", text: "37" }, { id: "C", text: "39" }, { id: "D", text: "43" }],
    answer: "C",
    desmos: ["Enter y = 4x + 3.", "Evaluate the function at x = 9.", "Distinguish a model prediction from a value that must be exactly observed."],
    why: "Substituting x = 9 gives y = 4(9) + 3 = 39."
  },
  {
    id: "lv-p08", domain: "problem-solving", difficulty: "hard",
    skill: "Two-variable data · exponential models",
    stem: "A population follows the model P(t) = a · b^t. It is 72 when t = 2 and 576 when t = 5. According to the model, what is P(7)?",
    choices: [{ id: "A", text: "1,152" }, { id: "B", text: "1,728" }, { id: "C", text: "2,304" }, { id: "D", text: "4,608" }],
    answer: "C",
    desmos: ["Use the points (2, 72) and (5, 576) in an exponential regression.", "The ratio over three time units is 576/72 = 8, so the hourly factor is 2.", "Continue the model two additional time units beyond t = 5."],
    why: "Over three units, the population is multiplied by 8, so b³ = 8 and b = 2. Since P(2) = 72, a = 18. Thus P(7) = 18 × 2⁷ = 2,304."
  },
  {
    id: "lv-p09", domain: "problem-solving", difficulty: "hard",
    skill: "Ratios, rates, proportional relationships, and units",
    stem: "A pump moves water at a constant rate of 4.2 liters per minute. What is this rate in cubic meters per hour?",
    choices: [{ id: "A", text: "0.0252 m³/h" }, { id: "B", text: "0.252 m³/h" }, { id: "C", text: "2.52 m³/h" }, { id: "D", text: "25.2 m³/h" }],
    answer: "B",
    desmos: ["Convert minutes to hours by multiplying by 60.", "Convert liters to cubic meters using 1,000 liters = 1 cubic meter.", "Keep track of both unit conversions."],
    why: "4.2 L/min × 60 = 252 L/h. Dividing by 1,000 gives 0.252 m³/h."
  },
  {
    id: "lv-p10", domain: "problem-solving", difficulty: "hard",
    skill: "One-variable data · weighted mean and proportions",
    stem: "In one group of 80 students, 62.5% meet a target. In another group of 120 students, 70% meet the target. What percent of all 200 students meet the target?",
    choices: [{ id: "A", text: "65%" }, { id: "B", text: "66%" }, { id: "C", text: "67%" }, { id: "D", text: "68%" }],
    answer: "C",
    desmos: ["Calculate 0.625 × 80 for the first group's count.", "Calculate 0.70 × 120 for the second group's count.", "Divide the combined count by 200 and convert to a percent."],
    why: "The first group contributes 50 students and the second contributes 84. The combined proportion is (50 + 84)/200 = 0.67, or 67%."
  },
  {
    id: "lv-p11", domain: "problem-solving", difficulty: "hard",
    skill: "Probability · conditional probability",
    stem: "In a school, 60% of students take calculus, 40% take physics, and 25% take both. What is the probability that a randomly selected physics student also takes calculus?",
    choices: [{ id: "A", text: "5/12" }, { id: "B", text: "5/8" }, { id: "C", text: "2/3" }, { id: "D", text: "3/4" }],
    answer: "B",
    desmos: ["Use the conditional probability formula P(Calculus | Physics).", "Divide the proportion in both groups by the proportion taking physics.", "Calculate 0.25/0.40."],
    why: "P(Calculus | Physics) = P(Calculus and Physics)/P(Physics) = 0.25/0.40 = 5/8."
  },
  {
    id: "lv-p12", domain: "problem-solving", difficulty: "hard",
    skill: "Inference from sample statistics · estimating a population proportion",
    stem: "A random sample of 250 plants from a large greenhouse contains 45% with a particular trait. Which conclusion is best supported?",
    choices: [
      { id: "A", text: "Exactly 45% of every plant population has the trait." },
      { id: "B", text: "The sample proves that the trait causes plants to grow faster." },
      { id: "C", text: "The sample proportion is an estimate of the greenhouse proportion, with sampling uncertainty." },
      { id: "D", text: "A sample of 250 guarantees that the population proportion is between 44% and 46%." }
    ],
    answer: "C",
    desmos: ["No graph is needed for this inference question.", "A random sample can be used to estimate a population proportion.", "Remember that an estimate has sampling uncertainty; it is not an exact census."],
    why: "A random sample can provide an estimate of the population proportion. It does not prove an exact value, establish causation, or guarantee an arbitrarily narrow interval."
  },

  // GEOMETRY & TRIGONOMETRY — original hard challenge set
  {
    id: "lv-g01", domain: "geometry", difficulty: "hard",
    skill: "Circles · tangent lines and radius",
    stem: "A circle has center (2, −1) and passes through (8, 7). What is the y-intercept of the tangent line at (8, 7)?",
    choices: [{ id: "A", text: "7" }, { id: "B", text: "10" }, { id: "C", text: "12" }, { id: "D", text: "13" }],
    answer: "D",
    desmos: ["Graph (x − 2)^2 + (y + 1)^2 = 100.", "The radius from (2, −1) to (8, 7) has slope 8/6 = 4/3.", "The tangent is perpendicular to the radius, so use slope −3/4 through (8, 7) and find its y-intercept."],
    why: "The tangent slope is −3/4. Using y − 7 = −(3/4)(x − 8) gives y = −(3/4)x + 13. Its y-intercept is 13."
  },
  {
    id: "lv-g02", domain: "geometry", difficulty: "hard",
    skill: "Circles · arc length",
    stem: "A circle has radius 9. What is the length of the minor arc intercepted by a central angle of 80 degrees?",
    choices: [{ id: "A", text: "2π" }, { id: "B", text: "4π" }, { id: "C", text: "8π" }, { id: "D", text: "12π" }],
    answer: "B",
    desmos: ["Use the arc-length fraction 80/360 of the full circumference.", "The circumference is 2π(9).", "Multiply the fraction by the circumference."],
    why: "The arc is 80/360 = 2/9 of the circumference. Its length is (2/9)(18π) = 4π."
  },
  {
    id: "lv-g03", domain: "geometry", difficulty: "hard",
    skill: "Lines, angles, and triangles · similarity and area",
    stem: "Two triangles are similar. The ratio of a corresponding side in the larger triangle to the smaller triangle is 5:3. If the smaller triangle has area 27, what is the area of the larger triangle?",
    choices: [{ id: "A", text: "45" }, { id: "B", text: "60" }, { id: "C", text: "75" }, { id: "D", text: "90" }],
    answer: "C",
    desmos: ["The linear scale factor is 5/3.", "Area scales by the square of the side scale factor.", "Calculate 27 × (5/3)^2."],
    why: "The area scale factor is (5/3)² = 25/9. The larger area is 27 × 25/9 = 75."
  },
  {
    id: "lv-g04", domain: "geometry", difficulty: "hard",
    skill: "Right triangles and trigonometry · trigonometric ratios",
    stem: "Angle θ is acute and sin θ = 5/13. What is tan θ?",
    choices: [{ id: "A", text: "5/13" }, { id: "B", text: "12/13" }, { id: "C", text: "5/12" }, { id: "D", text: "12/5" }],
    answer: "C",
    desmos: ["Use a right triangle with opposite side 5 and hypotenuse 13.", "Apply the Pythagorean theorem to find the adjacent side: 12.", "Tangent is opposite divided by adjacent."],
    why: "Since sin θ = opposite/hypotenuse = 5/13, the adjacent side is √(13² − 5²) = 12. Therefore tan θ = 5/12."
  },
  {
    id: "lv-g05", domain: "geometry", difficulty: "hard",
    skill: "Lines, angles, and triangles · triangle angle sum",
    stem: "The angles of a triangle measure (2x + 15) degrees, (3x − 5) degrees, and 70 degrees. What is x?",
    choices: [{ id: "A", text: "15" }, { id: "B", text: "18" }, { id: "C", text: "20" }, { id: "D", text: "25" }],
    answer: "C",
    desmos: ["Use the triangle angle sum: the three angles total 180 degrees.", "Enter (2x + 15) + (3x − 5) + 70 = 180.", "Solve for x."],
    why: "Combining the angles gives 5x + 80 = 180. Thus 5x = 100 and x = 20."
  },
  {
    id: "lv-g06", domain: "geometry", difficulty: "hard",
    skill: "Area and volume · scale factors",
    stem: "A solid is enlarged so that every length is multiplied by 3/2. Its original volume is 64 cubic units. What is its new volume?",
    choices: [{ id: "A", text: "96" }, { id: "B", text: "128" }, { id: "C", text: "192" }, { id: "D", text: "216" }],
    answer: "D",
    desmos: ["Volume scales by the cube of a linear scale factor.", "Calculate 64 × (3/2)^3.", "Check that the result is larger than the original volume."],
    why: "The volume scale factor is (3/2)³ = 27/8. The new volume is 64 × 27/8 = 8 × 27 = 216 cubic units."
  },
  {
    id: "lv-g07", domain: "geometry", difficulty: "hard",
    skill: "Circles · sector area in radians",
    stem: "A sector of a circle has radius 6 and central angle 5π/6 radians. What is its area?",
    choices: [{ id: "A", text: "5π" }, { id: "B", text: "10π" }, { id: "C", text: "15π" }, { id: "D", text: "30π" }],
    answer: "C",
    desmos: ["Use the radian sector-area formula A = (1/2)r²θ.", "Substitute r = 6 and θ = 5π/6.", "Simplify the expression."],
    why: "A = (1/2)(6²)(5π/6) = 18 × 5π/6 = 15π square units."
  },
  {
    id: "lv-g08", domain: "geometry", difficulty: "hard",
    skill: "Right triangles and trigonometry · special right triangles",
    stem: "A 30-60-90 triangle has a shorter leg of length 7. What is its area?",
    choices: [
      { id: "A", text: "49/2" },
      { id: "B", text: "49√3/2" },
      { id: "C", text: "49√3" },
      { id: "D", text: "98√3" }
    ],
    answer: "B",
    desmos: ["In a 30-60-90 triangle, the longer leg is the shorter leg times √3.", "The two perpendicular legs are 7 and 7√3.", "Use one-half base times height."],
    why: "The longer leg is 7√3. The area is (1/2)(7)(7√3) = 49√3/2."
  },
  {
    id: "lv-g09", domain: "geometry", difficulty: "hard",
    skill: "Circles · coordinate equations and intercepts",
    stem: "A circle has center (−3, 4) and radius 5. What is its lesser x-intercept?",
    choices: [{ id: "A", text: "−8" }, { id: "B", text: "−6" }, { id: "C", text: "0" }, { id: "D", text: "3" }],
    answer: "B",
    desmos: ["Graph (x + 3)^2 + (y − 4)^2 = 25.", "Set y = 0 to find the x-intercepts.", "Read the two solutions and choose the lesser one."],
    why: "At y = 0, (x + 3)² + 16 = 25, so (x + 3)² = 9. Therefore x = 0 or x = −6, and the lesser intercept is −6."
  },
  {
    id: "lv-g10", domain: "geometry", difficulty: "hard",
    skill: "Lines, angles, and triangles · similarity",
    stem: "A triangle similar to a smaller triangle has a base of 30 units. The corresponding base of the smaller triangle is 12 units, and the smaller triangle's height is 5 units. What is the height of the larger triangle?",
    choices: [{ id: "A", text: "10" }, { id: "B", text: "12.5" }, { id: "C", text: "15" }, { id: "D", text: "17.5" }],
    answer: "B",
    desmos: ["Find the side scale factor: 30/12.", "Corresponding heights use the same linear scale factor.", "Multiply the smaller height by 2.5."],
    why: "The scale factor is 30/12 = 2.5. The larger height is 5 × 2.5 = 12.5 units."
  },
  {
    id: "lv-g11", domain: "geometry", difficulty: "hard",
    skill: "Area and volume · composite solids",
    stem: "A solid consists of a cylinder of radius 3 and height 5 with a hemisphere of the same radius attached to one end. What is the total volume?",
    choices: [{ id: "A", text: "45π" }, { id: "B", text: "54π" }, { id: "C", text: "63π" }, { id: "D", text: "72π" }],
    answer: "C",
    desmos: ["Cylinder volume: πr²h.", "Hemisphere volume: (2/3)πr³.", "Substitute r = 3 and h = 5, then add the two volumes."],
    why: "The cylinder volume is π(3²)(5) = 45π. The hemisphere volume is (2/3)π(3³) = 18π. The total is 63π cubic units."
  },
  {
    id: "lv-g12", domain: "geometry", difficulty: "hard",
    skill: "Area and volume · coordinate geometry",
    stem: "A triangle has vertices A(−2, 1), B(4, 1), and C(1, 9). What is the area of the triangle?",
    choices: [{ id: "A", text: "18" }, { id: "B", text: "21" }, { id: "C", text: "24" }, { id: "D", text: "30" }],
    answer: "C",
    desmos: ["Plot the three vertices.", "The segment from A to B is horizontal, so it can be used as the base.", "Use the vertical distance from C to the line y = 1 as the height."],
    why: "The base AB has length 4 − (−2) = 6. The height is 9 − 1 = 8. The area is (1/2)(6)(8) = 24 square units."
  }
];
