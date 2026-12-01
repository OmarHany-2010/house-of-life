import type { Question } from "./questions";

/** 100 SAT Math questions supplied in the user's Drive folder, with verified worked solutions. */
export const extremeQuestions: Question[] = [
  {
    "id": "extreme-sat2-01",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Equations in One Variable",
    "stem": "√(x + k) = 2x − 3. In the given equation, k is a constant. The equation has exactly one real solution. Which choice is the minimum possible value of 16k?",
    "choices": [
      {
        "id": "A",
        "text": "−25"
      },
      {
        "id": "B",
        "text": "−24"
      },
      {
        "id": "C",
        "text": "0"
      },
      {
        "id": "D",
        "text": "25"
      }
    ],
    "answer": "A",
    "answerText": "−25",
    "responseType": "choice",
    "desmos": [
      "Enter the quadratic expression for k as a function of x, restricting the domain to x ≥ 3/2 as required by 2x − 3 ≥ 0.",
      "Find the parabola's vertex; it is the minimum point and lies in the restricted domain.",
      "Use the vertex's y-value as the minimum k, then multiply it by 16 to obtain the requested quantity.",
      "Substitute the vertex x-value and k-value into the original equation to confirm the radical equation and the single repeated solution."
    ],
    "desmosExpressions": [
      "y=4x^2-13x+9 {x>=3/2}",
      "(13/8, -25/16)",
      "16*(-25/16)",
      "sqrt(13/8-25/16)=2*(13/8)-3"
    ],
    "why": "The radical covers x + k. Since √(x + k) is nonnegative, the right side must satisfy 2x − 3 ≥ 0, so x ≥ 3/2. Squaring gives x + k = (2x − 3)², hence k = 4x² − 13x + 9. This upward-opening quadratic has its minimum at x = −(−13)/(2·4) = 13/8, which is in the allowed domain. There k = 4(13/8)² − 13(13/8) + 9 = −25/16, so the minimum of 16k is −25 (A). The repeated quadratic root at this vertex gives exactly one x; checking in the original equation, √(13/8 − 25/16) = √(1/16) = 1/4 = 2(13/8) − 3, so it is valid. Independent check: completing the square gives k = 4(x − 13/8)² − 25/16, which is never below −25/16 and reaches that bound at the same allowed x. Choice B (−24) is the value at the domain boundary x = 3/2, but it is not the minimum; C is larger than the attainable negative value; D has the wrong sign for the minimum."
  },
  {
    "id": "extreme-sat2-02",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in One Variable",
    "stem": "If (x − 1)/5 − (x + 2)/6 + (2x − 3)/8 = x/10, the value of 2x − 10 is between which pair of values?",
    "choices": [
      {
        "id": "A",
        "text": "−4 and −2"
      },
      {
        "id": "B",
        "text": "−1 and 0"
      },
      {
        "id": "C",
        "text": "0 and 1"
      },
      {
        "id": "D",
        "text": "3 and 5"
      }
    ],
    "answer": "B",
    "answerText": "−1 and 0",
    "responseType": "choice",
    "desmos": [
      "Enter the equation with parentheses around each numerator: (x-1)/5-(x+2)/6+(2x-3)/8=x/10.",
      "Use the intersection or solve view to find the x-value; it should be about 4.954545, or 109/22.",
      "Evaluate the target expression 2x-10 at that x-value; it is about -0.090909, or -1/11.",
      "Compare the result with the answer intervals; -1/11 is strictly between -1 and 0, so select B."
    ],
    "desmosExpressions": [
      "(x-1)/5-(x+2)/6+(2x-3)/8=x/10",
      "x=109/22",
      "2*(109/22)-10",
      "-1 < -1/11 < 0"
    ],
    "why": "Multiply every term in the equation by 120, the least common multiple of 5, 6, 8, and 10: 24(x − 1) − 20(x + 2) + 15(2x − 3) = 12x. Expand and collect terms: 24x − 24 − 20x − 40 + 30x − 45 = 12x, so 34x − 109 = 12x and 22x = 109. Thus x = 109/22. The requested value is 2x − 10 = 109/11 − 110/11 = −1/11, which lies between −1 and 0: choice B. Check by substitution: at x = 109/22, the left side after combining over 120 has numerator 34x − 109, while the right side has numerator 12x. These are equal because 22x = 109, confirming the equation; and −1 < −1/11 < 0. Choices A, C, and D do not contain this value."
  },
  {
    "id": "extreme-sat2-03",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "The graph of the quadratic function y = f(x) intersects the x-axis at x = 112 and x = k, where k is a constant. The graph also passes through (18, 47) and (64, 48). What is the value of k?",
    "choices": [
      {
        "id": "A",
        "text": "−28"
      },
      {
        "id": "B",
        "text": "−120"
      },
      {
        "id": "C",
        "text": "110"
      },
      {
        "id": "D",
        "text": "−30"
      }
    ],
    "answer": "A",
    "answerText": "−28",
    "responseType": "choice",
    "desmos": [
      "Let x represent the unknown root k and form the ratio f(18)/f(64), using f(x) = a(x − 112)(x − k); the factor a cancels.",
      "In Desmos, graph the ratio expression as a function of x and graph the horizontal line y = 47/48.",
      "Find the x-coordinate of the intersection; it is x = −28.",
      "Substitute k = −28 into the ratio expression to confirm it equals 47/48, then select choice A."
    ],
    "desmosExpressions": [
      "y=(-94*(18-x))/(-48*(64-x))",
      "y=47/48",
      "(-94*(18-(-28)))/(-48*(64-(-28)))"
    ],
    "why": "A quadratic with roots 112 and k can be written f(x) = a(x − 112)(x − k). Since both given y-values are nonzero, the common factor a cancels in their ratio: f(18)/f(64) = 47/48. Therefore [(18 − 112)(18 − k)]/[(64 − 112)(64 − k)] = 47/48. Substituting the known differences gives [−94(18 − k)]/[−48(64 − k)] = 47/48, or 94(18 − k) = 47(64 − k). Divide by 47: 2(18 − k) = 64 − k, so 36 − 2k = 64 − k and k = −28. Thus choice A. Check by substitution: for k = −28, the ratio of the factored values at 18 and 64 is [(-94)(46)]/[(-48)(92)] = 47/48, matching 47/48; the unknown scale factor a can then fit both given points. The other choices do not satisfy the required ratio equation."
  },
  {
    "id": "extreme-sat2-04",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in One Variable",
    "stem": "A metalworker mixes a 30%-aluminum alloy and a 60%-aluminum alloy to make 180 grams of alloy. The 180-gram mixture is then combined with 20 grams of an 80%-aluminum alloy to make 200 grams of alloy that is 50% aluminum. What is the mass, in grams, of the 60%-aluminum alloy used in the 180-gram mixture?",
    "choices": [
      {
        "id": "A",
        "text": "60"
      },
      {
        "id": "B",
        "text": "80"
      },
      {
        "id": "C",
        "text": "100"
      },
      {
        "id": "D",
        "text": "120"
      }
    ],
    "answer": "C",
    "answerText": "100 grams",
    "responseType": "choice",
    "desmos": [
      "Let x represent the grams of 60% alloy and graph the aluminum amount in the initial mixture: y = 0.6x + 0.3(180 − x).",
      "Enter the required aluminum amount for the first mixture, including the 16 grams from the third alloy: y = 100 − 0.8(20).",
      "Find where the two expressions are equal; their intersection has x-coordinate 100.",
      "Substitute x = 100 into the initial-mixture expression and add the third alloy's aluminum to confirm the total is 100 grams."
    ],
    "desmosExpressions": [
      "y=0.6x+0.3(180-x)",
      "y=100-0.8(20)",
      "0.6(100)+0.3(180-100)+0.8(20)"
    ],
    "why": "Let x be the grams of the 60%-aluminum alloy, so 180 − x grams of the first alloy are 30% aluminum. The final alloy contains 0.50(200) = 100 grams of aluminum, of which the 20 grams of 80% alloy contribute 0.80(20) = 16 grams. Thus the original 180-gram mixture must contain 100 − 16 = 84 grams of aluminum. Set up the mixture equation: 0.60x + 0.30(180 − x) = 84. Simplifying gives 0.30x + 54 = 84, so 0.30x = 30 and x = 100. Check: the 100 grams of 60% alloy contribute 60 grams of aluminum, while the remaining 80 grams at 30% contribute 24 grams; with the third alloy's 16 grams, the total is 60 + 24 + 16 = 100 grams in 200 grams, exactly 50%. Therefore choice C is correct. The other choices fail the mixture equation; in particular, 80 grams would give 78 grams of aluminum in the first mixture, not 84, and 120 grams would give 90 grams."
  },
  {
    "id": "extreme-sat2-05",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Ratios, Rates, Proportional Relationships, and Units",
    "stem": "A city planning map uses the scale 1 inch = 3 miles. On the map, a rectangular nature preserve measures 6.35 cm by 4.57 cm. Which choice is closest to the preserve's actual area in square kilometers, rounded to the nearest tenth? Use 1 inch = 2.54 cm and 1 mile = 1.609 km.",
    "choices": [
      {
        "id": "A",
        "text": "34.9"
      },
      {
        "id": "B",
        "text": "65.2"
      },
      {
        "id": "C",
        "text": "104.8"
      },
      {
        "id": "D",
        "text": "168.7"
      }
    ],
    "answer": "C",
    "answerText": "104.8 square kilometers",
    "responseType": "choice",
    "desmos": [
      "Enter the map-to-ground linear scale in kilometers per centimeter: (3*1.609)/2.54.",
      "Enter the converted first side: 6.35*((3*1.609)/2.54).",
      "Enter the converted second side: 4.57*((3*1.609)/2.54).",
      "Multiply the two converted side lengths, or enter the direct area-scale expression, and round the result to the nearest tenth."
    ],
    "desmosExpressions": [
      "(3*1.609)/2.54",
      "6.35*((3*1.609)/2.54)",
      "4.57*((3*1.609)/2.54)",
      "(6.35*((3*1.609)/2.54))*(4.57*((3*1.609)/2.54))",
      "(6.35*4.57)*((3*1.609)/2.54)^2"
    ],
    "why": "Convert each map dimension to its actual length. Since 1 inch represents 3 miles and 1 mile = 1.609 km, each map centimeter represents (3 × 1.609)/2.54 = 1.9003937 km. Thus the preserve's sides are 6.35 × 1.9003937 = 12.0675 km and 4.57 × 1.9003937 ≈ 8.6848 km. Its area is 12.0675 × 8.6848 ≈ 104.8038 km², which rounds to 104.8 km² (choice C). Check by scaling area directly: (6.35 × 4.57) × [(3 × 1.609)/2.54]² ≈ 104.8038 km², the same result. The other choices are not close to this converted product; in particular, 65.2 is approximately the map area itself (29.0195) multiplied by only one linear scale factor, rather than the square of the scale factor."
  },
  {
    "id": "extreme-sat2-06",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Lines, Angles, and Triangles",
    "stem": "Two lines intersect at exactly one point, forming two acute angles and two obtuse angles. One acute angle measures (9x − 60)°. Here x is a real number. The ratio of the measure of an obtuse angle to the measure of an acute angle is 5:4. Which choice could NOT be the sum of the measures of any two of the four angles formed by the intersecting lines?",
    "choices": [
      {
        "id": "A",
        "text": "160°"
      },
      {
        "id": "B",
        "text": "180°"
      },
      {
        "id": "C",
        "text": "140°"
      },
      {
        "id": "D",
        "text": "200°"
      }
    ],
    "answer": "C",
    "answerText": "140°",
    "responseType": "choice",
    "desmos": [
      "Define a as an acute angle and graph the ratio equation (180−a)/a = 5/4 for a > 0.",
      "Find the intersection with y=0, which yields a=80; alternatively graph both sides and click their intersection.",
      "Calculate the obtuse angle as 180−a=100°.",
      "Check the possible pair sums: 2a=160, a+(180−a)=180, and 2(180−a)=200. Compare these with the choices; 140 is the only value not obtained."
    ],
    "desmosExpressions": [
      "y=(180-x)/x {x>0}",
      "y=5/4",
      "a=80",
      "2a",
      "a+(180-a)",
      "2(180-a)",
      "x=(80+60)/9"
    ],
    "why": "The source shows the obtuse-to-acute angle ratio as 5/4 (5:4). Let an acute angle be a and an obtuse angle be o. Intersecting lines give a + o = 180°, and the ratio gives o/a = 5/4. Thus o = (5/4)a, so (9/4)a = 180 and a = 80°. Then o = 100°. The four angles are therefore 80°, 100°, 80°, and 100°. Any pair sums to 160° if both are acute, 200° if both are obtuse, or 180° if one is acute and one is obtuse (adjacent pairs are supplementary). Thus 140° is not possible, choice C. Check: the given acute-angle expression can equal 80° for x = (80 + 60)/9 = 140/9, which is real, so the computed acute measure is consistent with the stem. The only distinct pair sums are 160°, 180°, and 200°; 140° is absent."
  },
  {
    "id": "extreme-sat2-07",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Equivalent Expressions",
    "stem": "Two positive numbers r and s satisfy ⁴√r = ⁷√s and r²s³ = 2²⁹. Which choice is equal to ¹⁴√(r⁵s⁴)?",
    "choices": [
      {
        "id": "A",
        "text": "2^(24/7)"
      },
      {
        "id": "B",
        "text": "2^(12/7)"
      },
      {
        "id": "C",
        "text": "2^(48/7)"
      },
      {
        "id": "D",
        "text": "2^(24/29)"
      }
    ],
    "answer": "A",
    "answerText": "2^(24/7)",
    "responseType": "choice",
    "desmos": [
      "Define a common positive base a for the two radicals: r = a^4 and s = a^7.",
      "Enter the given product equation in terms of a and solve for its positive value.",
      "Substitute a into the target exponent, then compare the result with the answer choices.",
      "Check by evaluating the original product and target exponents after substituting a = 2."
    ],
    "desmosExpressions": [
      "a^29=2^29",
      "a=2",
      "(a^4)^5*(a^7)^4",
      "((a^4)^5*(a^7)^4)^(1/14)",
      "2^(24/7)"
    ],
    "why": "Let a = ⁴√r = ⁷√s. Since r and s are positive, a > 0, r = a⁴, and s = a⁷. Then r²s³ = (a⁴)²(a⁷)³ = a²⁹ = 2²⁹, so a = 2. The target is ¹⁴√(r⁵s⁴) = ¹⁴√((a⁴)⁵(a⁷)⁴) = ¹⁴√(a⁴⁸) = a^(24/7) = 2^(24/7), choice A. Check by substitution: r = 2⁴ and s = 2⁷ give r²s³ = 2⁸·2²¹ = 2²⁹ and ¹⁴√(r⁵s⁴) = ¹⁴√(2²⁰·2²⁸) = 2^(48/14) = 2^(24/7). B halves the correct exponent, C is double it, and D incorrectly uses 29 (the exponent in the given product) as the root index instead of 14."
  },
  {
    "id": "extreme-sat2-08",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Lines, Angles, and Triangles",
    "stem": "In triangle ABC, point D lies on segment BC. Segment AD bisects ∠BAC. If AB = AD and m∠ACB = t°, which choice gives m∠ABC?",
    "choices": [
      {
        "id": "A",
        "text": "(60 + t/3)°"
      },
      {
        "id": "B",
        "text": "(60 − t/3)°"
      },
      {
        "id": "C",
        "text": "((180 − t)/2)°"
      },
      {
        "id": "D",
        "text": "(90 + t/2)°"
      }
    ],
    "answer": "A",
    "answerText": "(60 + t/3)°",
    "responseType": "choice",
    "desmos": [
      "Use x as the variable for t (the measure of ∠ACB) and y for the predicted measure of ∠ABC.",
      "Enter the angle-sum result y=(180+x)/3 to graph the derived answer as a line.",
      "Enter the four answer-choice expressions as y=(60+x/3), y=(60-x/3), y=((180-x)/2), and y=(90+x/2).",
      "Compare the graphs: choice A lies exactly on the derived line for every x; the other three have different slopes or intercepts.",
      "Optionally use a valid test value such as x=60: the derived line and choice A both give y=80, while choices B, C, and D give 40, 60, and 120."
    ],
    "desmosExpressions": [
      "y=(180+x)/3",
      "y=(60+x/3)",
      "y=(60-x/3)",
      "y=((180-x)/2)",
      "y=(90+x/2)",
      "(180+60)/3",
      "60+60/3",
      "60-60/3",
      "(180-60)/2",
      "90+60/2"
    ],
    "why": "Let x° be each half of ∠BAC, so ∠BAC = 2x°. Because AB = AD, triangle ABD is isosceles; its base angles ∠ABD and ∠ADB are equal. Since D lies on BC, ∠ABD = ∠ABC; call this angle y°. Thus triangle ABD gives x + 2y = 180. The angle sum in triangle ABC gives 2x + y + t = 180. Substituting x = 180 − 2y into the second equation yields 360 − 3y + t = 180, so y = (180 + t)/3 = 60 + t/3. Therefore choice A is correct. As an independent check, the first equation gives x = 180 − 2y; substituting y = (180 + t)/3 gives x = (180 − 2t)/3. Then 2x + y + t = 2(180 − 2t)/3 + (180 + t)/3 + t = 180, confirming the triangle angle sum, and x + 2y = 180 as required for isosceles triangle ABD. The other choices do not match the derived expression: B has the wrong sign on the t term, C has slope −1/2 rather than +1/3, and D has the wrong constant and coefficient."
  },
  {
    "id": "extreme-sat2-09",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "The function g is defined by g(t) = 500b^(t/3), where b > 1. If g(3) is 72.8% greater than g(0), then when t increases by 1, g(t) increases by p%. Which choice gives the value of p?",
    "choices": [
      {
        "id": "A",
        "text": "10%"
      },
      {
        "id": "B",
        "text": "20%"
      },
      {
        "id": "C",
        "text": "25%"
      },
      {
        "id": "D",
        "text": "30%"
      }
    ],
    "answer": "B",
    "answerText": "20%",
    "responseType": "choice",
    "desmos": [
      "Enter y = 500(1.728)^(x/3) to graph the function using the condition g(3)/g(0) = 1.728.",
      "Evaluate the function at consecutive inputs, such as x = 0 and x = 1, to compare g(1) with g(0).",
      "Enter the ratio g(1)/g(0), or use the expression (500(1.728)^(1/3)/500 - 1)*100, to obtain the percent increase.",
      "Confirm by checking that the ratio from x = 0 to x = 3 is 1.728, equivalent to a 72.8% increase."
    ],
    "desmosExpressions": [
      "y=500(1.728)^(x/3)",
      "(500(1.728)^(1/3)/500-1)*100",
      "1.2^3"
    ],
    "why": "Since g(0) = 500 and g(3) = 500b, the ratio g(3)/g(0) is b. Being 72.8% greater means this ratio is 1 + 0.728 = 1.728, so b = 1.728. Increasing t by 1 multiplies g(t) by b^(1/3), because the exponent t/3 increases by 1/3. Since 1.2^3 = 1.728, the one-unit multiplier is 1.2, which corresponds to a 20% increase. Therefore choice B is correct. Check: applying a 20% increase three times multiplies the value by 1.2^3 = 1.728, a 72.8% total increase over three units, matching the condition. The 10%, 25%, and 30% options would give one-unit factors whose cubes are not 1.728."
  },
  {
    "id": "extreme-sat2-10",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Right Triangles and Trigonometry",
    "stem": "In right triangle ABC, ∠C = 90° and ∠A = 30°. A circle is inscribed in triangle ABC (tangent to all three sides) and has radius 4. What is the length of hypotenuse AB?",
    "choices": [
      {
        "id": "A",
        "text": "8(√3 − 1)"
      },
      {
        "id": "B",
        "text": "16(√3 + 1)"
      },
      {
        "id": "C",
        "text": "8(3 + √3)"
      },
      {
        "id": "D",
        "text": "8(√3 + 1)"
      }
    ],
    "answer": "D",
    "answerText": "8(√3 + 1)",
    "responseType": "choice",
    "desmos": [
      "Enter the 30°–60°–90° side lengths in terms of the short leg x: x, x√3, and 2x.",
      "Graph the inradius relation r(x) = (x + x√3 − 2x)/2 and the horizontal line y = 4.",
      "Use the intersection to get x = 4(√3 + 1), the short leg.",
      "Double the short leg to get the hypotenuse and evaluate the exact expression; it matches choice D."
    ],
    "desmosExpressions": [
      "y=(x+x*sqrt(3)-2*x)/2",
      "y=4",
      "x=8/(sqrt(3)-1)",
      "2*(8/(sqrt(3)-1))",
      "8*(sqrt(3)+1)"
    ],
    "why": "Let the shorter leg BC, opposite the 30° angle, be x. In a 30°–60°–90° triangle, the other leg is x√3 and the hypotenuse AB is 2x. For a right triangle, the inradius is half the sum of the legs minus the hypotenuse: r = (x + x√3 − 2x)/2 = x(√3 − 1)/2. Setting r = 4 gives x = 8/(√3 − 1) = 4(√3 + 1), after rationalizing. Thus AB = 2x = 8(√3 + 1), choice D. Check independently using r = area/semiperimeter: area = x²√3/2 and semiperimeter = x(3 + √3)/2, so r = x√3/(3 + √3) = x(√3 − 1)/2 = 4 for x = 4(√3 + 1). The other choices do not equal the hypotenuse implied by the 30°–60°–90° side ratio and inradius."
  },
  {
    "id": "extreme-sat2-11",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Equivalent Expressions",
    "stem": "Consider the quadratic expression ax² + 226x + c, where a and c are positive integers. Suppose it can be factored as (7x + k)(mx + n), where k, m, and n are positive integers. What is the greatest possible value of ac?",
    "choices": [
      {
        "id": "A",
        "text": "12733"
      },
      {
        "id": "B",
        "text": "12768"
      },
      {
        "id": "C",
        "text": "12769"
      },
      {
        "id": "D",
        "text": "12432"
      }
    ],
    "answer": "B",
    "answerText": "12768",
    "responseType": "choice",
    "desmos": [
      "Let u = 7n and v = km; the coefficient condition makes u + v = 226, so graph the product in terms of u.",
      "Enter the product function and restrict u to positive multiples of 7 using an integer parameter n with u = 7n.",
      "Inspect the maximum near the vertex u = 113; compare neighboring multiples 112 and 119.",
      "Evaluate the product at u = 112 (equivalently n = 16); its paired value is v = 114.",
      "Confirm attainability with the factorization (7x + 1)(114x + 16) and verify the coefficient and ac."
    ],
    "desmosExpressions": [
      "f(u)=u(226-u)",
      "f(7n) {n=1,2,...,32}",
      "f(112)",
      "f(119)",
      "(7x+1)(114x+16)",
      "(7*114)*(1*16)"
    ],
    "why": "Expanding (7x + k)(mx + n) gives a = 7m, the x-coefficient 7n + km = 226, and c = kn. Therefore ac = (7m)(kn) = (7n)(km). Let u = 7n and v = km. Then u + v = 226, u is a positive multiple of 7, and v is a positive integer. Thus ac = uv. To maximize a product with fixed sum, the factors should be as close as possible: uv = [226² − (u − v)²]/4. Since u is a multiple of 7, the closest allowed choice to 113 is u = 112 (with v = 114); the next multiple, 119, is farther away. The maximum is 112·114 = 12768. It is attainable: n = 16, k = 1, m = 114 gives (7x + 1)(114x + 16), with x-coefficient 112 + 114 = 226 and ac = 798·16 = 12768. Second check: any integer pair summing to 226 has product at most 113² = 12769, but equality requires u = 113, which is not divisible by 7; the nearest allowed u is 112, yielding 12768. So 12769 is an unattainable upper bound, and choice B is the greatest possible value."
  },
  {
    "id": "extreme-sat2-12",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Equations in One Variable",
    "stem": "In the xy-plane, a circle has equation (x − 1)^2 + (y + 2)^2 = 25. Point P(7, −2) is outside the circle. Exactly two distinct lines through P are tangent to the circle. If the slopes of these two tangent lines are m₁ and m₂, which choice is the value of m₁m₂?",
    "choices": [
      {
        "id": "A",
        "text": "25/11"
      },
      {
        "id": "B",
        "text": "11/−25 (equivalently, −11/25)"
      },
      {
        "id": "C",
        "text": "−25/11"
      },
      {
        "id": "D",
        "text": "11/25"
      }
    ],
    "answer": "C",
    "answerText": "−25/11",
    "responseType": "choice",
    "desmos": [
      "Let m be a tangent line's slope and enter the center-to-line distance condition in Desmos; solve the equation for m.",
      "Use the resulting squared slope to identify the two symmetric tangent slopes, which have opposite signs.",
      "Multiply the two slopes, then compare the result with the listed choices."
    ],
    "desmosExpressions": [
      "abs(6m)/sqrt(m^2+1)=5",
      "solve(36m^2=25(m^2+1),m)",
      "(-5/sqrt(11))*(5/sqrt(11))"
    ],
    "why": "The circle has center (1, −2) and radius 5. A line of slope m through P(7, −2) is y + 2 = m(x − 7), or mx − y − 7m − 2 = 0. The perpendicular distance from the center to this line must equal the radius for tangency: |m(1) − (−2) − 7m − 2|/√(m² + 1) = 5, so 6|m|/√(m² + 1) = 5. Squaring gives 36m² = 25(m² + 1), hence 11m² = 25 and m² = 25/11. The two tangent slopes are opposites (the center and P share the same y-coordinate), so their product is −m² = −25/11, choice C. Check: substituting either slope with m² = 25/11 into the distance formula gives 6|m|/√(m² + 1) = 5, confirming both lines are tangent; the opposite signs give a negative product. The positive choice A has the right magnitude but wrong sign; B and D do not equal the derived product."
  },
  {
    "id": "extreme-sat2-13",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Equations in One Variable",
    "stem": "In the xy-plane, the graphs of y = x² − 4x + 7 and y = kx + 1 intersect at exactly one point. If k is a positive constant, what is the value of k?",
    "choices": [
      {
        "id": "A",
        "text": "−4 − 2√6"
      },
      {
        "id": "B",
        "text": "−4 + √6"
      },
      {
        "id": "C",
        "text": "−4 + 2√6"
      },
      {
        "id": "D",
        "text": "4 − 2√6"
      }
    ],
    "answer": "C",
    "answerText": "−4 + 2√6",
    "responseType": "choice",
    "desmos": [
      "Enter the two expressions as y₁ = x² − 4x + 7 and y₂ = kx + 1, using a slider for k.",
      "To impose one intersection, use the tangent condition: graph k = 2x − 4 together with x² − 6 = 0, since the repeated root must also satisfy the product-of-roots relation x² = 6.",
      "Select the positive x-value, x = √6; read k = 2√6 − 4, which is positive.",
      "Check by graphing y = x² − 2√6x + 6; it touches the x-axis once at (√6, 0), confirming the original graphs intersect once."
    ],
    "desmosExpressions": [
      "y_1=x^2-4x+7",
      "y_2=kx+1",
      "k=2x-4",
      "x^2=6",
      "y=x^2-2sqrt(6)x+6"
    ],
    "why": "At an intersection, x² − 4x + 7 = kx + 1, so x² − (k + 4)x + 6 = 0. Exactly one intersection means this quadratic has a repeated real root, hence its discriminant is zero: (k + 4)² − 24 = 0. Thus k + 4 = ±2√6, so k = −4 ± 2√6. Since k is positive, choose k = −4 + 2√6 (choice C); the other value is negative. Check by substitution: with k = −4 + 2√6, the intersection equation is x² − 2√6x + 6 = 0 = (x − √6)², giving exactly one real x and thus exactly one intersection. Independently, tangency requires the line's slope k to equal the parabola's derivative 2x − 4 at the contact point. The repeated root is x = √6, yielding k = 2√6 − 4, which agrees. The distractors do not satisfy both the zero-discriminant condition and positivity: A is the negative branch, while B and D are not either required value."
  },
  {
    "id": "extreme-sat2-14",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Equivalent Expressions",
    "stem": "A manufacturer is comparing the areas (in square centimeters) of two square metal plates. The side lengths (in centimeters) are modeled by Plate A: x² + 5x + m and Plate B: x² − x + 2, where x is a variable adjustment and m is a constant. The difference in their areas is D(x) = (x² + 5x + m)² − (x² − x + 2)². For a particular design, when D(x) is expanded and simplified, the coefficient of x² is 0. Which choice is the value of m?",
    "choices": [
      {
        "id": "A",
        "text": "−18"
      },
      {
        "id": "B",
        "text": "−10"
      },
      {
        "id": "C",
        "text": "2"
      },
      {
        "id": "D",
        "text": "10"
      }
    ],
    "answer": "B",
    "answerText": "−10",
    "responseType": "choice",
    "desmos": [
      "Define the difference of squared side lengths as D(x) = (x^2+5x+m)^2-(x^2-x+2)^2, using m as a slider or parameter.",
      "Use the expansion shown by Desmos, or enter the coefficient expression (25+2m)-5 as a function of m.",
      "Graph y=(25+2m)-5 and y=0; locate their intersection on the m-axis.",
      "Desmos gives m=−10. Substitute it into the original expression and compare the x^2 coefficients to confirm both are 5, so their difference is 0."
    ],
    "desmosExpressions": [
      "D(x)=(x^2+5x+m)^2-(x^2-x+2)^2",
      "y=(25+2m)-5",
      "y=0",
      "(25+2(-10))-5",
      "1+2(2)"
    ],
    "why": "For any quadratic trinomial (x² + ax + c)², the x² coefficient is a² + 2c: the x² terms come from (ax)² and the cross-product 2(x²)c. Thus, in (x² + 5x + m)² the coefficient is 25 + 2m. In (x² − x + 2)² it is 1 + 4 = 5. Subtracting the second square gives D(x)'s x² coefficient (25 + 2m) − 5 = 20 + 2m. Set it equal to zero: 20 + 2m = 0, so m = −10, choice B. Check by substitution: with m = −10 the two x² coefficients are 25 − 20 = 5 and 5, so their difference is 0 as required. The other choices give nonzero coefficients (−16 for −18, 24 for 2, and 40 for 10)."
  },
  {
    "id": "extreme-sat2-15",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Equivalent Expressions",
    "stem": "Which equation correctly gives p in terms of q and r? m/p = m/q + m/r − m/(q + r). Assume m ≠ 0 and all denominators are nonzero.",
    "choices": [
      {
        "id": "A",
        "text": "p = qr(q + r)/(q² + qr + r²)"
      },
      {
        "id": "B",
        "text": "p = qr(q + r)/(q² + r²)"
      },
      {
        "id": "C",
        "text": "p = (q² + qr + r²)/[qr(q + r)]"
      },
      {
        "id": "D",
        "text": "p = q + r"
      }
    ],
    "answer": "A",
    "answerText": "A. p = qr(q + r)/(q² + qr + r²)",
    "responseType": "choice",
    "desmos": [
      "Open Desmos Graphing Calculator and enter the left- and right-hand sides of the equation as separate expressions, using nonzero values such as q = 2, r = 3, m = 6.",
      "To derive the reciprocal of p, enter the combined expression (q+r)/(q*r) - 1/(q+r).",
      "Expand and combine by entering ((q+r)^2-q*r)/(q*r*(q+r)); compare it with the previous expression to confirm they are equivalent.",
      "Enter p = q*r*(q+r)/(q^2+q*r+r^2) and evaluate at q=2, r=3; it returns 30/19.",
      "Check the original equation numerically by evaluating 6/(30/19) and 6/2+6/3-6/5; both sides equal 19/5."
    ],
    "desmosExpressions": [
      "(q+r)/(q*r)-1/(q+r)",
      "((q+r)^2-q*r)/(q*r*(q+r))",
      "q*r*(q+r)/(q^2+q*r+r^2)",
      "6/(30/19)",
      "6/2+6/3-6/5"
    ],
    "why": "Since m ≠ 0, divide both sides by m: 1/p = 1/q + 1/r − 1/(q + r). Combine the first two fractions: 1/q + 1/r = (q + r)/(qr). Then subtract using the common denominator qr(q + r): 1/p = [(q + r)² − qr]/[qr(q + r)] = (q² + qr + r²)/[qr(q + r)]. Taking reciprocals gives p = qr(q + r)/(q² + qr + r²), choice A. Choice B omits the middle term qr when expanding (q + r)² − qr. Choice C gives 1/p rather than p, and D does not generally satisfy the relation. Check by substitution with q = 2, r = 3, m = 6: the original equation gives 6/p = 6/2 + 6/3 − 6/5 = 19/5, so p = 30/19; choice A also gives 2·3·5/(4 + 6 + 9) = 30/19. The independent direct substitution agrees."
  },
  {
    "id": "extreme-sat2-16",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Circles",
    "stem": "In the xy-plane, a circle passes through the points (1, 1), (5, 1), and (3, 5). Which choice is the area of the circle?",
    "choices": [
      {
        "id": "A",
        "text": "\\frac{9\\pi}{2}"
      },
      {
        "id": "B",
        "text": "\\frac{25\\pi}{4}"
      },
      {
        "id": "C",
        "text": "9\\pi"
      },
      {
        "id": "D",
        "text": "\\frac{49\\pi}{4}"
      }
    ],
    "answer": "B",
    "answerText": "\\frac{25\\pi}{4}",
    "responseType": "choice",
    "desmos": [
      "Let the center be (3, k): enter the squared distance equation between the center and (1, 1), and between the center and (3, 5).",
      "Graph both sides as functions of k; their intersection gives the center's y-coordinate.",
      "Evaluate the squared radius using that center and one given point.",
      "Multiply the squared radius by π and compare the result with the listed choices."
    ],
    "desmosExpressions": [
      "y=4+(x-1)^2",
      "y=(x-5)^2",
      "x=2.5",
      "\\pi*(4+(2.5-1)^2)"
    ],
    "why": "The points (1, 1) and (5, 1) form a horizontal chord, whose perpendicular bisector is x = 3. Thus the circle's center has the form (3, k). Its distances to (1, 1) and (3, 5) must match: 4 + (k - 1)^2 = (k - 5)^2. Expanding gives 4 + k^2 - 2k + 1 = k^2 - 10k + 25, so 8k = 20 and k = 5/2. The radius squared is the distance squared from (3, 5/2) to (1, 1): 4 + (3/2)^2 = 25/4. Therefore the area is πr^2 = 25π/4, choice B. Check: the squared distance from (3, 5/2) to (5, 1) is also 4 + 9/4 = 25/4, and to (3, 5) is (5/2)^2 = 25/4, so all three points lie on this circle. The other choices have incorrect radius-squared factors: the actual area factor is 25/4."
  },
  {
    "id": "extreme-sat2-17",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Area and Volume",
    "stem": "A rectangular region is completely covered by 6,664 identical square tiles. Each tile has area k. The length of the rectangular region is 2.125 times its width. The width is x√k. Which choice is the value of x?",
    "choices": [
      {
        "id": "A",
        "text": "119"
      },
      {
        "id": "B",
        "text": "392"
      },
      {
        "id": "C",
        "text": "3136"
      },
      {
        "id": "D",
        "text": "56"
      }
    ],
    "answer": "D",
    "answerText": "56",
    "responseType": "choice",
    "desmos": [
      "Enter the area equation using a symbolic x: 2.125x^2=6664.",
      "Solve for x by graphing the two sides as functions of x: y=2.125x^2 and y=6664.",
      "Read the positive x-coordinate of their intersection; it is 56. The negative intersection is excluded because x is a length factor.",
      "Verify the result by evaluating the rectangle area expression at x=56 and confirming it equals 6,664 tile areas."
    ],
    "desmosExpressions": [
      "y=2.125x^2",
      "y=6664",
      "x=56",
      "2.125*56^2",
      "6664*1"
    ],
    "why": "The total area of the tiles is 6,664k, so the rectangular region has area 6,664k. Its width is x√k and its length is 2.125x√k, so its area is 2.125(x√k)² = 2.125x²k. Equating areas and dividing by k gives 2.125x² = 6,664. Since 2.125 = 17/8, x² = 6,664·8/17 = 392·8 = 3,136, so x = 56 (the positive value, since x represents a length factor). Check by substitution: width² = 3,136k and length = 2.125 times width, so the rectangle's area is 2.125·3,136k = 6,664k, matching the tile area. Choice D. The other options do not satisfy x² = 3,136; in particular 3,136 is x², not x."
  },
  {
    "id": "extreme-sat2-18",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in Two Variables",
    "stem": "A landscaper is spreading 34 pounds of two types of seed on a field. The recommended application rate for grass seed is 1.25 pounds per 16 square yards. The recommended application rate for clover seed is 13.6 ounces per 23 square feet. (Use 1 pound = 16 ounces and 1 square yard = 9 square feet.) Let g be the number of square yards planted with grass seed, and let c be the number of square yards planted with clover seed. If all 34 pounds of seed are used, which equation describes all possible values of g and c?",
    "choices": [
      {
        "id": "A",
        "text": "(64/5)g + (460/153)c = 34"
      },
      {
        "id": "B",
        "text": "(5/64)g + (17/460)c = 34"
      },
      {
        "id": "C",
        "text": "(5/64)g + (153/460)c = 34"
      },
      {
        "id": "D",
        "text": "(5/64)g + (612/115)c = 34"
      }
    ],
    "answer": "C",
    "answerText": "Choice C: (5/64)g + (153/460)c = 34",
    "responseType": "choice",
    "desmos": [
      "Open Desmos Graphing Calculator and enter the two unit-rate conversions separately.",
      "Check the grass rate in pounds per square yard using the given pounds divided by square yards.",
      "Convert the clover rate to pounds per square yard by multiplying by 9 square feet per square yard and dividing by 16 ounces per pound.",
      "Enter the total-mass equation with g and c as variables; confirm its coefficients match one of the answer choices.",
      "For a second check, substitute 16 square yards for grass and 23/9 square yards for clover and verify the respective pounds used equal 1.25 and 13.6/16."
    ],
    "desmosExpressions": [
      "1.25/16",
      "13.6*9/(16*23)",
      "(5/64)*g+(153/460)*c=34",
      "16*(5/64)",
      "(23/9)*(153/460)"
    ],
    "why": "Each coefficient must be the pounds of seed used per square yard. For grass, 1.25 pounds per 16 yd² gives (1.25/16)g = (5/64)g pounds. For clover, first convert the rate to pounds and square yards: (13.6 oz/23 ft²) × (1 lb/16 oz) × (9 ft²/1 yd²) = (13.6×9)/(16×23) = 153/460 pounds per yd². Therefore total seed mass is (5/64)g + (153/460)c, which must equal 34 pounds; choice C. Check independently by substituting one unit of each area: 16 yd² of grass uses 16×5/64 = 1.25 lb, and 23 ft² = 23/9 yd² of clover uses (23/9)×153/460 = 0.85 lb, equal to 13.6/16 lb. Both coefficients therefore match their stated rates and units. A reverses the grass conversion and clover factor; B uses the wrong clover conversion; D also has a clover coefficient inconsistent with converting ounces to pounds and square feet to square yards."
  },
  {
    "id": "extreme-sat2-19",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "The table gives three points on the quadratic function f: (-4, -3), (2, 0), and (6, 7). If g(x) = f(x - 3), what is the y-coordinate of the y-intercept of g?",
    "choices": [
      {
        "id": "A",
        "text": "-25/8"
      },
      {
        "id": "B",
        "text": "-23/8"
      },
      {
        "id": "C",
        "text": "-9/8"
      },
      {
        "id": "D",
        "text": "11/8"
      }
    ],
    "answer": "A",
    "answerText": "-25/8",
    "responseType": "choice",
    "desmos": [
      "Enter the three data points in a table using x₁ and y₁ columns.",
      "In a new expression, type y₁ ~ a x₁² + b x₁ + c to fit a quadratic to the points.",
      "Use the resulting coefficients to define f(x) = (1/8)x² + (3/4)x - 2.",
      "Evaluate f(-3), or graph y=f(x) and inspect the y-value at x=-3; this is g(0)."
    ],
    "desmosExpressions": [
      "x_1=[-4,2,6]",
      "y_1=[-3,0,7]",
      "y_1 ~ a x_1^2 + b x_1 + c",
      "f(x)=x^2/8+3x/4-2",
      "f(-3)"
    ],
    "why": "The y-intercept of g is g(0) = f(0 - 3) = f(-3). Write f(x) = ax² + bx + c. The secant slopes between the listed points are (0 - (-3))/(2 - (-4)) = 1/2 and (7 - 0)/(6 - 2) = 7/4. For ax² + bx + c, the secant slope from u to v is a(u + v) + b. Thus the slopes give -2a + b = 1/2 and 8a + b = 7/4. Subtracting yields 10a = 5/4, so a = 1/8; then b = 3/4. Substitution of (2,0) gives c = -2. Therefore f(x) = x²/8 + 3x/4 - 2, which reproduces all three table values. Now f(-3) = 9/8 - 9/4 - 2 = -25/8, so the answer is A. A second check is to substitute -3 into this interpolating polynomial directly; it again gives -25/8. The other choices do not equal g(0)."
  },
  {
    "id": "extreme-sat2-20",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in Two Variables",
    "stem": "A 46-pound dog eats two types of dry food, brand R and brand S. The recommended amount of brand R is 1.15 cups for every 16 pounds of body weight per day, and the recommended amount of brand S is 0.95 cups for every 14 pounds of body weight per day. The dog eats a total of 3.2 cups of dry food per day. If r and s are the cups of brands R and S eaten in a day, respectively, and the total amount matches the full recommended amount for a 46-pound dog, what is r?",
    "choices": [
      {
        "id": "A",
        "text": "323/180"
      },
      {
        "id": "B",
        "text": "253/360"
      },
      {
        "id": "C",
        "text": "23/180"
      },
      {
        "id": "D",
        "text": "253/180"
      }
    ],
    "answer": "D",
    "answerText": "253/180 cups of brand R",
    "responseType": "choice",
    "desmos": [
      "Open the Desmos Graphing Calculator and enter the total-cups equation: y=3.2-x.",
      "Enter the recommended-weight equation for the same x cups of R: y=(46-(16/1.15)x)/(14/0.95).",
      "Click the intersection of the two lines; its x-coordinate is the amount r of brand R.",
      "Confirm that the intersection is approximately (1.406, 1.794), then match the exact value 253/180 to choice D."
    ],
    "desmosExpressions": [
      "y=3.2-x",
      "y=(46-(16/1.15)x)/(14/0.95)",
      "x=253/180",
      "y=323/180"
    ],
    "why": "The daily total gives r+s=3.2=16/5, so s=16/5-r. At the stated recommendation rates, r cups of R correspond to r·(16/1.15)=r·320/23 pounds of recommended coverage, while s cups of S correspond to s·(14/0.95)=s·280/19 pounds. The full recommendation for the 46-pound dog therefore gives (320/23)r+(280/19)s=46. Substituting s=16/5-r and solving gives r=253/180 (about 1.406) and s=323/180. Thus choice D is correct. Check by substitution: r+s=(253+323)/180=16/5=3.2, and (320/23)(253/180)+(280/19)(323/180)=46. The tempting choice A is the amount of brand S, not brand R; B and C do not satisfy the two-equation system."
  },
  {
    "id": "extreme-sat2-21",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Equations in One Variable",
    "stem": "Given the equation √(a − x) = 30 − 2x, where a is a constant, the equation has exactly one real solution. Which choice is the minimum possible value of 16a?",
    "choices": [
      {
        "id": "A",
        "text": "238"
      },
      {
        "id": "B",
        "text": "239"
      },
      {
        "id": "C",
        "text": "240"
      },
      {
        "id": "D",
        "text": "256"
      }
    ],
    "answer": "B",
    "answerText": "239",
    "responseType": "choice",
    "desmos": [
      "Enter the expression for a as a function of x after squaring the equation.",
      "Restrict the graph to x ≤ 15, since the right side of the original equation must be nonnegative.",
      "Click the vertex to read the minimum value of a and its x-coordinate.",
      "Multiply the minimum a-value by 16, then substitute the vertex x and a into the original equation to verify."
    ],
    "desmosExpressions": [
      "y=4x^2-119x+900",
      "y=4x^2-119x+900\\{x<=15\\}",
      "16*(239/16)",
      "sqrt(239/16-119/8)",
      "30-2*(119/8)"
    ],
    "why": "The radical requires a − x ≥ 0, and since √(a − x) is nonnegative, the right side must also satisfy 30 − 2x ≥ 0, so x ≤ 15. Squaring while retaining this restriction gives a − x = (30 − 2x)², hence a = 4x² − 119x + 900. This upward-opening quadratic has its minimum at x = 119/8 = 14.875, which is within x ≤ 15. The minimum is a = 900 − 119²/16 = 239/16, so the minimum value of 16a is 239 (choice B). At this minimum the quadratic touches its vertex at only one x, so the original equation has exactly one solution. Check by substitution: for x = 119/8 and a = 239/16, a − x = 1/16, so √(a − x) = 1/4; also 30 − 2x = 30 − 119/4 = 1/4. Thus the original equation is satisfied and the required single solution is real. The answer 238 is below the true minimum, while 240 and 256 are larger than the minimum."
  },
  {
    "id": "extreme-sat2-22",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "The given function is f(t) = a · 3^((2t − 5)/6), where a is a positive constant. It models the amount of money in an investment account t years after the account is opened. How many months will it take for the amount in the account to increase by 700% from its initial value f(0)? Round to the nearest whole month.",
    "choices": [
      {
        "id": "A",
        "text": "66"
      },
      {
        "id": "B",
        "text": "68"
      },
      {
        "id": "C",
        "text": "72"
      },
      {
        "id": "D",
        "text": "75"
      }
    ],
    "answer": "B",
    "answerText": "68 months",
    "responseType": "choice",
    "desmos": [
      "Enter the growth ratio as a function of months m: y = 3^(m/36). The factor 36 comes from 12 months per year and the exponent t/3.",
      "Enter y = 8 as a horizontal line; an increase by 700% corresponds to eight times the initial amount.",
      "Select the intersection of the two graphs. Its x-coordinate is approximately 68.1404 months.",
      "Round the x-coordinate to the nearest whole month to obtain 68; compare with the listed choices and select B."
    ],
    "desmosExpressions": [
      "y=3^(x/36)",
      "y=8",
      "x=36*log(8)/log(3)",
      "round(36*log(8)/log(3))"
    ],
    "why": "An increase of 700% means the final amount is the initial amount plus seven times that amount, or 8f(0). Form the ratio to cancel the unknown positive constant a: f(t)/f(0) = 3^(((2t−5)/6)−((−5)/6)) = 3^(t/3). Set this ratio equal to 8: 3^(t/3) = 8, so t = 3 log₃(8) ≈ 5.6784 years. Converting to months gives 12t = 36 log₃(8) ≈ 68.1404 months, which rounds to 68 (choice B). Check: at 68 months, t = 68/12 years, and the ratio is 3^(68/36) ≈ 7.9658, slightly below 8; the exact 8-fold time is 68.1404 months, which rounds to 68. The nearby distractors do not match the logarithmic solution: 66 and 72 months are respectively below and above it, while 75 months is farther above."
  },
  {
    "id": "extreme-sat2-23",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "The function f is quadratic. If f(0) = 1 and f(1) = f(5) = 10, which choice is the value of f(10)?",
    "choices": [
      {
        "id": "A",
        "text": "−71"
      },
      {
        "id": "B",
        "text": "−69"
      },
      {
        "id": "C",
        "text": "1"
      },
      {
        "id": "D",
        "text": "71"
      }
    ],
    "answer": "A",
    "answerText": "−71",
    "responseType": "choice",
    "desmos": [
      "Enter the vertex-form model using the symmetry axis x = 3: f(x) = a(x − 3)^2 + c.",
      "Use the two known function values by entering 9a + c = 1 and 4a + c = 10; Desmos solves these equations for a and c.",
      "Enter the resulting function and evaluate it at x = 10; read the y-value.",
      "As a check, graph the standard-form model with the coefficients from the constraints and compare its value at x = 10."
    ],
    "desmosExpressions": [
      "9a+c=1",
      "4a+c=10",
      "f(x)=(-9/5)(x-3)^2+86/5",
      "f(10)",
      "g(x)=(-9/5)x^2+(54/5)x+1",
      "g(10)"
    ],
    "why": "Since f(1) = f(5), the axis of symmetry is halfway between 1 and 5, at x = 3. Write f(x) = a(x − 3)^2 + c. From f(0) = 1, 9a + c = 1; from f(1) = 10, 4a + c = 10. Subtracting gives 5a = −9, so a = −9/5, and then c = 86/5. Thus f(10) = 49a + c = 49(−9/5) + 86/5 = −355/5 = −71, choice A. A second check: let f(x) = ax² + bx + 1. The conditions give a + b = 9 and 25a + 5b = 9, yielding a = −9/5 and b = 54/5. Substitution gives f(10) = 100a + 10b + 1 = −71, agreeing with the first method. Choices −69 and 1 do not match the calculated value; 71 has the wrong sign. Verified by independent substitution."
  },
  {
    "id": "extreme-sat2-24",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Circles",
    "stem": "In the xy-plane, a circle passes through P(1, 4) and Q(7, 2). The center of the circle lies on the line y = 2x − 1. Which choice is the radius of the circle?",
    "choices": [
      {
        "id": "A",
        "text": "√10"
      },
      {
        "id": "B",
        "text": "√85"
      },
      {
        "id": "C",
        "text": "13"
      },
      {
        "id": "D",
        "text": "√170"
      }
    ],
    "answer": "D",
    "answerText": "√170",
    "responseType": "choice",
    "desmos": [
      "Let h be the center's x-coordinate; its y-coordinate is 2h − 1. Enter the squared-distance difference for P and Q and solve for its zero.",
      "Use the resulting h-value to evaluate the center coordinates.",
      "Evaluate the squared distance from the center to P, then take the positive square root for the radius.",
      "Confirm by evaluating the distance to Q; it must give the same radius."
    ],
    "desmosExpressions": [
      "(x-1)^2+(2x-5)^2-(x-7)^2-(2x-3)^2",
      "y=2x-1",
      "(8-1)^2+(15-4)^2",
      "sqrt((8-1)^2+(15-4)^2)",
      "sqrt((8-7)^2+(15-2)^2)"
    ],
    "why": "Let the center be (h, 2h − 1). Since the circle passes through P and Q, its distances to P(1, 4) and Q(7, 2) are equal. Equate the squared distances: (h − 1)² + (2h − 5)² = (h − 7)² + (2h − 3)². Expanding and canceling 5h² gives −22h + 26 = −26h + 58, so h = 8 and the center is (8, 15). The squared radius from P is (8 − 1)² + (15 − 4)² = 49 + 121 = 170, so the radius is √170 (D). Independent check: the midpoint of PQ is (4, 3), and the segment PQ has slope −1/3, so its perpendicular bisector has slope 3. The line through (4, 3) with slope 3 contains (8, 15), confirming that this center is equidistant from both points and lies on y = 2x − 1. The other choices do not equal the distance from this center to either point; in particular, 13 is the sum of coordinate differences 7 + 11, not the Euclidean distance √(7² + 11²)."
  },
  {
    "id": "extreme-sat2-25",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Equivalent Expressions",
    "stem": "The quadratic function a(x + 4.5)^2 − d is equivalent to 4(x + 1)(x + c). What is the value of d?",
    "choices": [
      {
        "id": "A",
        "text": "12.25"
      },
      {
        "id": "B",
        "text": "49"
      },
      {
        "id": "C",
        "text": "196"
      },
      {
        "id": "D",
        "text": "8"
      }
    ],
    "answer": "B",
    "answerText": "49",
    "responseType": "choice",
    "desmos": [
      "Enter the equivalent expression in factored form to visualize the quadratic.",
      "Use Desmos's minimum feature or click the vertex to read the minimum point.",
      "Compare the vertex's y-value with the vertex form: at x = −4.5, y = −d, so d is the opposite of that y-value.",
      "Optionally graph the vertex form with the resulting values to confirm the graphs overlap."
    ],
    "desmosExpressions": [
      "y=4(x+1)(x+8)",
      "minimum(y)",
      "y=4(x+4.5)^2-49"
    ],
    "why": "In vertex form, a(x + 4.5)^2 − d has its axis of symmetry at x = −4.5. The equivalent factored form 4(x + 1)(x + c) has roots −1 and −c, whose midpoint—and hence axis of symmetry—is −(1 + c)/2. Equate the axes: −(1 + c)/2 = −4.5, so c = 8. The coefficient of x² is therefore a = 4. Now evaluate the quadratic at its vertex x = −4.5. From the factored form, its value is 4(−4.5 + 1)(−4.5 + 8) = 4(−3.5)(3.5) = −49. From the vertex form, that value is −d, so −d = −49 and d = 49 (choice B). As a second check, expand 4(x + 1)(x + 8) = 4x² + 36x + 32; completing the square gives 4(x + 4.5)² − 49, confirming d = 49. The other choices do not equal the magnitude of the minimum/vertex value; 12.25 is 3.5² without the factor 4, 196 is 4·49, and 8 is the value of c, not d."
  },
  {
    "id": "extreme-sat2-26",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Area and Volume",
    "stem": "A raised garden bed is 18 feet long and 10 feet wide. The bottom is flat, and the soil depth increases uniformly from 1 foot at one end to 1.5 feet at the other. Topsoil costs $48 per cubic yard. Given 1 yard = 3 feet, what is the total cost, in dollars, to fill the bed to the sloped top surface?",
    "choices": [
      {
        "id": "A",
        "text": "$480"
      },
      {
        "id": "B",
        "text": "$800"
      },
      {
        "id": "C",
        "text": "$3,600"
      },
      {
        "id": "D",
        "text": "$400"
      }
    ],
    "answer": "D",
    "answerText": "$400",
    "responseType": "choice",
    "desmos": [
      "Enter the average depth formula to calculate the uniform average: (1+1.5)/2.",
      "Calculate the bed volume in cubic feet by multiplying its area by the average depth: 18*10*((1+1.5)/2).",
      "Convert cubic feet to cubic yards by dividing by 3^3: 18*10*((1+1.5)/2)/3^3.",
      "Multiply by the price per cubic yard; the result is 400 dollars: 48*18*10*((1+1.5)/2)/3^3."
    ],
    "desmosExpressions": [
      "(1+1.5)/2",
      "18*10*((1+1.5)/2)",
      "18*10*((1+1.5)/2)/3^3",
      "48*18*10*((1+1.5)/2)/3^3"
    ],
    "why": "Because the depth changes uniformly from 1 ft to 1.5 ft, its average is (1 + 1.5)/2 = 1.25 ft. The bed's horizontal area is 18 × 10 = 180 ft², so the soil volume is 180 × 1.25 = 225 ft³. Since 1 yd³ = 3³ = 27 ft³, this is 225/27 = 25/3 yd³. At $48 per yd³, the cost is (25/3) × 48 = $400, choice D. Check by viewing the bed as a triangular-wedge addition atop a 1-ft-deep rectangular prism: 18 × 10 × 1 = 180 ft³ plus (1/2)(18)(10)(0.5) = 45 ft³, totaling 225 ft³ again. The other costs do not match this volume at the stated unit price; for example, $480 would require 270 ft³, while $800 and $3,600 would require still more soil."
  },
  {
    "id": "extreme-sat2-27",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Lines, Angles, and Triangles",
    "stem": "In triangle ABC, point D lies on segment AB and point E lies on segment AC. Segment DE is drawn. The measure of ∠BAC is 40°. The measure of ∠ABC is (3x − 5)°, and the measure of ∠AED is (2x + 10)°. Which value of x makes DE parallel to BC? The figure is not drawn to scale.",
    "choices": [
      {
        "id": "A",
        "text": "15"
      },
      {
        "id": "B",
        "text": "25"
      },
      {
        "id": "C",
        "text": "27"
      },
      {
        "id": "D",
        "text": "35"
      }
    ],
    "answer": "C",
    "answerText": "27",
    "responseType": "choice",
    "desmos": [
      "Define the large triangle's third angle using its angle sum: enter y = 145 − 3x.",
      "Enter the small triangle angle y = 2x + 10; the intersection with the first line identifies the parallel condition.",
      "Click the intersection to see x = 27 (and y = 64).",
      "Check the angle sum independently by evaluating the three large-triangle angles at x = 27."
    ],
    "desmosExpressions": [
      "y=145-3x",
      "y=2x+10",
      "2x+10=145-3x",
      "3*27-5",
      "2*27+10",
      "180-40-(3*27-5)"
    ],
    "why": "If DE ∥ BC, then ∠AED and ∠ACB are corresponding angles, so they are equal. The triangle angle sum gives ∠ACB = 180° − 40° − (3x − 5)° = (145 − 3x)°. Set this equal to ∠AED: 2x + 10 = 145 − 3x, so 5x = 135 and x = 27. Check: ∠ABC = 3(27) − 5 = 76°, ∠AED = 2(27) + 10 = 64°, and ∠ACB = 180° − 40° − 76° = 64°. The equal corresponding angles confirm DE ∥ BC. Choice C. The nearby distractor 25 would give ∠AED = 60° but ∠ACB = 70°, so the lines would not be parallel."
  },
  {
    "id": "extreme-sat2-28",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Lines, Angles, and Triangles",
    "stem": "A regular polygon has interior angle measure (10x + 20)°. Let A, B, and C be three consecutive vertices, and draw diagonal AC, which skips exactly one vertex, B. The angle between AC and side AB is (2x − 18)°. How many sides does the polygon have?",
    "choices": [
      {
        "id": "A",
        "text": "12"
      },
      {
        "id": "B",
        "text": "14"
      },
      {
        "id": "C",
        "text": "16"
      },
      {
        "id": "D",
        "text": "18"
      }
    ],
    "answer": "D",
    "answerText": "18 sides",
    "responseType": "choice",
    "desmos": [
      "Enter the equation for the base angle from isosceles triangle ABC and intersect it with the given angle expression.",
      "Read the intersection's x-coordinate, which is 14.",
      "Evaluate the polygon's interior angle using that x-value.",
      "Set the regular n-gon interior-angle formula equal to 160° and solve for n.",
      "Check the result by evaluating the interior angle and triangle base angle for n = 18 and x = 14."
    ],
    "desmosExpressions": [
      "y=2x-18",
      "y=80-5x",
      "10*14+20",
      "180-360/n=160",
      "180-360/18",
      "(180-160)/2"
    ],
    "why": "The polygon's interior angle at B is ∠ABC = 10x + 20°. Triangle ABC is isosceles because AB and BC are sides of the same regular polygon, so its base angles at A and C are each (180° − (10x + 20)°)/2 = 80° − 5x. The angle at A is also given as 2x − 18, hence 2x − 18 = 80 − 5x, so 7x = 98 and x = 14. The interior angle is therefore 10(14) + 20 = 160°. For a regular n-gon, each interior angle is 180° − 360°/n, so 160 = 180 − 360/n, giving n = 18. Verification: for n = 18, the interior angle is 160° and each base angle of triangle ABC is (180° − 160°)/2 = 10°, which equals 2(14) − 18. Thus choice D is correct. The other choices would give interior angles 150°, 154 2/7° (not compatible with x=14), and 157.5° respectively, rather than the required 160°; specifically the solution fixes the angle at 160°, and the regular-polygon angle formula uniquely yields 18 sides."
  },
  {
    "id": "extreme-sat2-29",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Equivalent Expressions",
    "stem": "Rewrite (x² − 4x + 1)² − 25(x − 2)² in the form (x² + px + q)(x² + rx + s), where p, q, r, and s are integers and p < r. What is p + s?",
    "choices": [],
    "answer": "-18",
    "answerText": "−18",
    "responseType": "numeric",
    "desmos": [
      "Enter the original expression as f(x) = (x^2 - 4x + 1)^2 - 25(x - 2)^2.",
      "Enter the proposed factors as g(x) = (x^2 - 9x + 11)(x^2 + x - 9).",
      "Enter h(x) = f(x) - g(x); Desmos simplifies/graphs this as the zero function, confirming the factorization.",
      "Read the coefficients in the requested form: p = -9 and s = -9 (with p < r since -9 < 1).",
      "Evaluate -9 + (-9) to obtain the requested numeric response."
    ],
    "desmosExpressions": [
      "f(x)=(x^2-4x+1)^2-25(x-2)^2",
      "g(x)=(x^2-9x+11)(x^2+x-9)",
      "h(x)=f(x)-g(x)",
      "-9+(-9)"
    ],
    "why": "Recognize a difference of squares. Let A = x² − 4x + 1 and B = 5(x − 2). Then A² − B² = (A − B)(A + B). Expanding each factor gives A − B = x² − 4x + 1 − 5x + 10 = x² − 9x + 11, and A + B = x² − 4x + 1 + 5x − 10 = x² + x − 9. The required ordering p < r identifies p = −9, q = 11, r = 1, and s = −9. Therefore p + s = −9 + (−9) = −18. Check by substitution at x = 0: the original expression is 1 − 25(−2)² = −99, and the factors give 11(−9) = −99, in agreement."
  },
  {
    "id": "extreme-sat2-30",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Percentages",
    "stem": "A theater sells adult, student, and child tickets. From week 1 to week 2, adult tickets sold increased by 25%, student tickets sold decreased by 10%, and child tickets sold stayed the same. In week 1, child tickets were 20% of all tickets sold. The total number of tickets sold increased by 8% from week 1 to week 2. What percentage of all tickets sold in week 1 were adult tickets?",
    "choices": [
      {
        "id": "A",
        "text": "45 5/7%"
      },
      {
        "id": "B",
        "text": "51 3/7%"
      },
      {
        "id": "C",
        "text": "34 2/7%"
      },
      {
        "id": "D",
        "text": "57 1/7%"
      }
    ],
    "answer": "A",
    "answerText": "45 5/7%",
    "responseType": "choice",
    "desmos": [
      "Let x represent the fraction of week 1 tickets that were adult tickets; the student fraction is 0.8 − x.",
      "In Desmos, enter the week 2 total multiplier expression and set it equal to 1.08.",
      "Graph the two sides and find their intersection; the x-coordinate is the adult fraction.",
      "Convert that fraction to a percentage by multiplying by 100; match the result to the choices."
    ],
    "desmosExpressions": [
      "y=1.25x+0.9(0.8-x)+0.2",
      "y=1.08",
      "100(16/35)"
    ],
    "why": "Let x be the fraction of week 1 tickets that were adult tickets. Since children were 20%, the student fraction was 0.8 − x. The week 2 total, measured as a fraction of the week 1 total, is 1.25x + 0.90(0.8 − x) + 0.20. This must equal 1.08, so 1.25x + 0.72 − 0.90x + 0.20 = 1.08, giving 0.35x = 0.16 and x = 16/35. As a percentage, (16/35) × 100% = 45 5/7%, choice A. Check by change in total: adult growth adds 0.25x, student decline subtracts 0.10(0.8 − x), and children contribute no change. Substituting x = 16/35 gives 0.25(16/35) − 0.10(12/35) = 0.08, exactly the required 8% increase. The other options do not satisfy this total-change equation."
  },
  {
    "id": "extreme-sat2-31",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in Two Variables",
    "stem": "The line L has equation (k + 2)x + 3y = 2k − 1, where k is a positive constant. Its x-intercept is (a, 0) and its y-intercept is (0, b). The midpoint of the segment joining these intercepts lies on y = x + 1. Which choice gives b/a?",
    "choices": [
      {
        "id": "A",
        "text": "2/5"
      },
      {
        "id": "B",
        "text": "3/5"
      },
      {
        "id": "C",
        "text": "5/3"
      },
      {
        "id": "D",
        "text": "5/2"
      }
    ],
    "answer": "D",
    "answerText": "5/2",
    "responseType": "choice",
    "desmos": [
      "Graph the equation for b − a = 2 after substituting the intercept formulas; enter the expression in k and solve its zeros.",
      "Restrict attention to the positive root because the problem states k > 0.",
      "Evaluate (k + 2)/3 at the positive root to obtain b/a.",
      "As a check, calculate both intercepts at that k and verify that their midpoint lies on y = x + 1."
    ],
    "desmosExpressions": [
      "((2k-1)/3)-((2k-1)/(k+2))-2=0",
      "(2k-11)(k+1)=0",
      "(k+2)/3 {k=11/2}",
      "((2k-1)/(k+2))/2 {k=11/2}",
      "((2k-1)/3)/2 {k=11/2}"
    ],
    "why": "Set y = 0 to find the x-intercept: a = (2k − 1)/(k + 2). Set x = 0 to find the y-intercept: b = (2k − 1)/3. The midpoint is (a/2, b/2); because it lies on y = x + 1, b/2 = a/2 + 1, so b − a = 2. Substitute the intercept expressions: (2k − 1)/3 − (2k − 1)/(k + 2) = 2. Multiplying by 3(k + 2) gives (2k − 1)(k − 1) = 6(k + 2), or 2k² − 9k − 11 = 0. Factoring gives (2k − 11)(k + 1) = 0; since k is positive, k = 11/2. Thus b/a = [(2k − 1)/3] / [(2k − 1)/(k + 2)] = (k + 2)/3 = 5/2, choice D. Second check: with k = 11/2, a = 4/3 and b = 10/3. Their midpoint is (2/3, 5/3), which satisfies y = x + 1; also b/a = (10/3)/(4/3) = 5/2. The other listed ratios do not match this verified quotient."
  },
  {
    "id": "extreme-sat2-32",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Area and Volume",
    "stem": "The table gives the volumes and surface areas of two similar right circular cones: cone A has volume 100π cm³ and surface area kπ cm²; cone B has volume 12,500π cm³ and surface area jπ cm². If cone A has radius 5 cm, what is j − k? For a right circular cone, V = (1/3)πr²h, S = πr² + πrℓ, and ℓ = √(r² + h²).",
    "choices": [
      {
        "id": "A",
        "text": "360"
      },
      {
        "id": "B",
        "text": "1,560"
      },
      {
        "id": "C",
        "text": "2,160"
      },
      {
        "id": "D",
        "text": "11,160"
      }
    ],
    "answer": "C",
    "answerText": "2,160",
    "responseType": "choice",
    "desmos": [
      "Use cone A's volume equation to solve for height: enter the first expression below; it gives h = 12.",
      "Use the Pythagorean relation for the slant height: enter the second expression; it gives ℓ = 13.",
      "Compute cone A's surface-area coefficient k with the third expression; it gives 90.",
      "Find the volume ratio's cube root to get the linear scale factor, then square it for the surface-area scale factor; use the fourth expression.",
      "Calculate the requested difference using the last expression; it returns 2160."
    ],
    "desmosExpressions": [
      "h=3*100/5^2",
      "sqrt(5^2+h^2)",
      "5^2+5*sqrt(5^2+h^2)",
      "(12500/100)^(1/3); ((12500/100)^(1/3))^2",
      "90*25-90"
    ],
    "why": "For cone A, (1/3)π(5²)h = 100π, so h = 12 cm. Its slant height is ℓ = √(5² + 12²) = 13 cm, giving surface area π(5²) + π(5)(13) = 90π; therefore k = 90. The volume ratio B:A is 12,500:100 = 125:1. For similar cones, the linear scale factor is the cube root of 125, or 5, so surface areas scale by 5² = 25. Thus cone B's surface area is 25(90π) = 2,250π and j = 2,250. Therefore j − k = 2,250 − 90 = 2,160 (choice C). Independent check: cone B's radius and height are 25 cm and 60 cm, respectively, and its slant height is √(25² + 60²) = 65 cm. Its surface-area coefficient is 25² + 25(65) = 2,250, confirming the scale-factor result. The other choices do not match this difference."
  },
  {
    "id": "extreme-sat2-33",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in One Variable",
    "stem": "The equation (1/2)(a − 1)(2x + 8) + 2(b + 3) = (2a + b)x + 5b, where a and b are constants, has no solutions for x. Which choice must be true? I. a + b = −1; II. b ≠ −2/7; III. a < 0.",
    "choices": [
      {
        "id": "A",
        "text": "I only"
      },
      {
        "id": "B",
        "text": "II only"
      },
      {
        "id": "C",
        "text": "I and II only"
      },
      {
        "id": "D",
        "text": "I, II, and III"
      }
    ],
    "answer": "C",
    "answerText": "I and II only",
    "responseType": "choice",
    "desmos": [
      "Let the left-minus-right difference be D(x); for the equation to have no solution, D(x) must be a nonzero constant, so its x-coefficient must equal 0.",
      "Use sliders a and b in Desmos and simplify the difference to D(x) = (−a − b − 1)x + 4a − 3b + 2.",
      "Set the coefficient of x to 0: enter −a − b − 1 = 0. This gives a + b = −1.",
      "Substitute a = −1 − b into the constant part; enter −2 − 7b ≠ 0, which excludes b = −2/7.",
      "Test b = −2 and a = 1: both required conditions hold while a < 0 is false, confirming statement III is not necessary; select C."
    ],
    "desmosExpressions": [
      "D(x)=0.5(a-1)(2x+8)+2(b+3)-((2a+b)x+5b)",
      "-a-b-1=0",
      "a=-1-b",
      "-2-7b!=0",
      "a=1, b=-2"
    ],
    "why": "Expand and collect terms: the left side is (a − 1)x + 4a + 2b + 2, while the right side is (2a + b)x + 5b. A linear equation in x has no solution precisely when its x-coefficients match but its constant terms differ. Matching coefficients gives a − 1 = 2a + b, or a + b = −1, so I must be true. Under that condition, the difference between the left and right constants is 4a − 3b + 2. Substituting a = −1 − b gives −2 − 7b, which must be nonzero; hence b ≠ −2/7, so II must be true. III need not hold: for example, b = −2 and a = 1 satisfy a + b = −1 and b ≠ −2/7, but a is not less than 0. Thus the answer is C. Second check: after imposing a = −1 − b, the equation simplifies to (−1 − 2b)x − 2 − 7b = 0. When b ≠ −1/2, no solution requires −2 − 7b ≠ 0, exactly b ≠ −2/7; when b = −1/2, the x-coefficient is zero and the constant is 3/2, still giving no solution. This confirms I and II, and the counterexample confirms III is not required."
  },
  {
    "id": "extreme-sat2-34",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Systems of Two Linear Equations in Two Variables",
    "stem": "Consider the system of equations  a x + 18y = 54  and  7x + b y = 21, where a and b are positive integers and a > b. The system has no solution. Among all pairs (a, b) satisfying these conditions, a + b is minimized. What is the value of a?",
    "choices": [
      {
        "id": "A",
        "text": "18"
      },
      {
        "id": "B",
        "text": "21"
      },
      {
        "id": "C",
        "text": "42"
      },
      {
        "id": "D",
        "text": "14"
      }
    ],
    "answer": "D",
    "answerText": "14",
    "responseType": "choice",
    "desmos": [
      "Enter a*b=126 and restrict a and b to positive integers with a>b; this identifies the factor pairs that make the coefficient rows parallel.",
      "Inspect the factor pairs of 126 around √126≈11.225: (7,18) has sum 25, and the next pair (9,14) has sum 23; more distant pairs have larger sums.",
      "Check proportionality using (a,b)=(14,9): the coefficient ratios both equal 2, but the constant ratio does not.",
      "Graph the two equations with a=14 and b=9 to see distinct parallel lines; their lack of intersection verifies there is no solution."
    ],
    "desmosExpressions": [
      "a*b=126",
      "a=126/b",
      "a+b",
      "14x+18y=54",
      "7x+9y=21"
    ],
    "why": "For two linear equations to have no solution, their left-side coefficients must be proportional while their constants are not in the same proportion. Thus the determinant of the coefficient matrix is zero: ab − (18)(7) = 0, so ab = 126. With positive integers a > b, minimize a+b by choosing a factor pair of 126 as close together as possible. The factor pair nearest √126 is (9,14), giving the minimum sum 23; the closer-looking pair (7,18) has sum 25. For (a,b)=(14,9), the coefficient rows are proportional: 14/7 = 18/9 = 2, but the constants are not: 54/21 ≠ 2. Hence the lines are distinct and parallel, and the system has no solution. Therefore a=14 (choice D). As a substitution check, doubling 7x+9y=21 gives 14x+18y=42, which contradicts the first equation 14x+18y=54. This independently confirms inconsistency."
  },
  {
    "id": "extreme-sat2-35",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "For the exponential function f(x) = (5/12) · 96^((x + 1)/5), the value of f(9) is k, where k is a constant. Which choice gives an equivalent form of f that shows the value of k as the coefficient or the base?",
    "choices": [
      {
        "id": "A",
        "text": "f(x) = (5/12) · 96^((x + 1)/5)"
      },
      {
        "id": "B",
        "text": "f(x) = 1920 · 2^(x − 8) · 3^((x − 9)/5)"
      },
      {
        "id": "C",
        "text": "f(x) = 3840 · 2^(x − 9) · 3^((x + 1)/5)"
      },
      {
        "id": "D",
        "text": "f(x) = 3840 · 2^(x − 9) · 3^((x − 9)/5)"
      }
    ],
    "answer": "D",
    "answerText": "D: f(x) = 3840 · 2^(x − 9) · 3^((x − 9)/5)",
    "responseType": "choice",
    "desmos": [
      "Enter the original function to evaluate it at 9: f(x) = (5/12)·96^((x+1)/5).",
      "Type f(9) or substitute 9 into the expression; read k = 3840.",
      "Enter the factorization-based rewrite: g(x) = 3840·2^(x−9)·3^((x−9)/5).",
      "Check at x = 9: both powers are zero, so g(9) = 3840; the functions agree at the target input."
    ],
    "desmosExpressions": [
      "f(x)=(5/12)*96^((x+1)/5)",
      "f(9)",
      "g(x)=3840*2^(x-9)*3^((x-9)/5)",
      "g(9)"
    ],
    "why": "Evaluate at x = 9: k = f(9) = (5/12) · 96^2 = (5/12) · 9,216 = 3,840. To rewrite f, use 96 = 2^5 · 3, so f(x) = (5/12) · 2^(x+1) · 3^((x+1)/5). Separate the exponents around x = 9: 2^(x+1) = 2^10 · 2^(x−9), and 3^((x+1)/5) = 3^2 · 3^((x−9)/5). The resulting constant is (5/12) · 2^10 · 3^2 = 3,840, giving choice D. Check by substitution: at x = 9, both variable-power factors equal 1, so choice D gives 3,840. Choices B and C do not give 3,840 at x = 9 (B gives 1,920; C gives 3,840 · 3^2), and A leaves the original form rather than displaying k as the requested coefficient or base."
  },
  {
    "id": "extreme-sat2-36",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Equivalent Expressions",
    "stem": "Which choice has (x − 5a) as a factor for some positive integer value of a?",
    "choices": [
      {
        "id": "A",
        "text": "6x² − 39x + 35a + 15"
      },
      {
        "id": "B",
        "text": "6x² − 40x + 35a + 15"
      },
      {
        "id": "C",
        "text": "6x² − 41x + 35a + 15"
      },
      {
        "id": "D",
        "text": "6x² − 55x + 35a + 15"
      }
    ],
    "answer": "B",
    "answerText": "Choice B",
    "responseType": "choice",
    "desmos": [
      "Enter the substitution condition for choice B: 150a² − 165a + 15 = 0.",
      "Graph y = 150a² − 165a + 15 and y = 0; inspect the intersections at a = 1 and a = 0.1.",
      "Restrict attention to positive integer a-values: only a = 1 qualifies.",
      "For a check, enter the B expression with a = 1 and factor/compare it to its roots; it has roots x = 5 and x = 5/3, so x − 5 divides it."
    ],
    "desmosExpressions": [
      "y=150a^2-165a+15",
      "y=0",
      "y=150(1)^2-165(1)+15",
      "y=6x^2-40x+35(1)+15",
      "y=2(3x-5)(x-5)"
    ],
    "why": "By the Factor Theorem, x − 5a is a factor exactly when substituting x = 5a makes the expression zero. For a choice with x-coefficient −c, substitution gives 150a² + (35 − 5c)a + 15 = 0. For B, c = 40, so this becomes 150a² − 165a + 15 = 15(10a² − 11a + 1) = 15(10a − 1)(a − 1) = 0. Thus a = 1 is a positive integer (the other root, 1/10, is not an integer), so B works. Second check by direct factorization at a = 1: 6x² − 40x + 35 + 15 = 6x² − 40x + 50 = 2(3x − 5)(x − 5), which contains x − 5a = x − 5. The other choices do not give positive-integer roots upon the same substitution: A gives 30a² − 32a + 3 = 0, C gives 30a² − 34a + 3 = 0, and D gives 10a² − 16a + 1 = 0; none has a positive integer root. Therefore B is the unique answer."
  },
  {
    "id": "extreme-sat2-37",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Equations in One Variable",
    "stem": "p x^2 + 2(q - 3p)x + 4q = 0. If p and q are positive integers, pq = 36, and the quadratic equation has exactly one real solution x with x < 0, what is p + q?",
    "choices": [
      {
        "id": "A",
        "text": "12"
      },
      {
        "id": "B",
        "text": "20"
      },
      {
        "id": "C",
        "text": "24"
      },
      {
        "id": "D",
        "text": "36"
      }
    ],
    "answer": "B",
    "answerText": "20",
    "responseType": "choice",
    "desmos": [
      "Enter the discriminant equation after dividing by 4p^2, using r = q/p.",
      "Graph the two sides to find their intersections; the r-values are 1 and 9.",
      "Use the repeated-root formula x = 3 - r; retain only the r-value that makes x negative.",
      "Use q = 9p and pq = 36 to solve for the positive integers, then add p + q.",
      "Substitute p and q into the original quadratic and factor to verify the single negative root."
    ],
    "desmosExpressions": [
      "y_1=(r-3)^2",
      "y_2=4r",
      "y=3-r",
      "9p^2=36",
      "2x^2+24x+72",
      "2(x+6)^2"
    ],
    "why": "For a quadratic to have exactly one real solution, its discriminant must be 0. Here a = p, b = 2(q - 3p), and c = 4q, so [2(q - 3p)]^2 - 4(p)(4q) = 0. Divide by 4p^2 (valid since p > 0) and set r = q/p: (r - 3)^2 = 4r. Thus r^2 - 10r + 9 = 0, or (r - 1)(r - 9) = 0, giving q/p = 1 or 9. The repeated root is x = -b/(2a) = 3 - q/p. For q/p = 1 it is 2, which is not negative; for q/p = 9 it is -6, which fits. Therefore q = 9p, and pq = 9p^2 = 36 gives p = 2 (positive) and q = 18. Hence p + q = 20, choice B. Second check: substituting p = 2 and q = 18 gives 2x^2 + 24x + 72 = 2(x + 6)^2, which has exactly one real solution, x = -6 < 0. The distractors do not fit because the conditions uniquely determine p = 2 and q = 18, whose sum is 20."
  },
  {
    "id": "extreme-sat2-38",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "The exponential function f is defined by f(x) = (48 · 12^x)/(3^(2x−1)). The value of f(2) is k, where k is a constant. Which choice is an equivalent form of f that shows the value of k as the coefficient or the base?",
    "choices": [
      {
        "id": "A",
        "text": "f(x) = 256 · (4/3)^(x−2)"
      },
      {
        "id": "B",
        "text": "f(x) = 256 · (3/4)^(x−2)"
      },
      {
        "id": "C",
        "text": "f(x) = 144 · (4/3)^x"
      },
      {
        "id": "D",
        "text": "f(x) = 256 · (4/3)^(x+2)"
      }
    ],
    "answer": "A",
    "answerText": "Choice A: f(x) = 256 · (4/3)^(x−2). Here f(2) = k = 256, shown as the coefficient.",
    "responseType": "choice",
    "desmos": [
      "Enter the original function to make the numerator and denominator explicit.",
      "Enter the simplified form and verify its graph overlaps the original.",
      "Evaluate the original function at x=2 to read k.",
      "Enter choice A and evaluate it at x=2 to confirm it returns the same k."
    ],
    "desmosExpressions": [
      "y=(48*12^x)/(3^(2x-1))",
      "y=144*(4/3)^x",
      "(48*12^2)/(3^(2*2-1))",
      "256*(4/3)^(2-2)"
    ],
    "why": "Rewrite the denominator: 3^(2x−1) = 3^(2x)/3 = 9^x/3. Thus f(x) = 48 · 12^x · 3/9^x = 144 · (4/3)^x. At x=2, k=f(2)=144·(16/9)=256. To display this value as the coefficient, shift the exponent: 144·(4/3)^x = 144·(4/3)^2·(4/3)^(x−2) = 256·(4/3)^(x−2), so A is correct. Check by substitution: at x=2, A gives 256·(4/3)^0=256, agreeing with the original function. C is indeed another equivalent expression, but its coefficient is 144 and its base is 4/3, neither of which is k; B uses the reciprocal base and D does not equal the original (for example, at x=2 it gives 256·(4/3)^4, not 256)."
  },
  {
    "id": "extreme-sat2-39",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Percentages",
    "stem": "A jeweler mixes Alloy A, which is 35% gold by mass, and Alloy B, which is 80% gold by mass, to create 400 grams of an alloy. She then adds 50 grams of pure gold (100% gold) and 50 grams of pure silver (0% gold). The final 500-gram mixture is 56% gold by mass. What is the mass, in grams, of Alloy B used in the original 400-gram alloy?",
    "choices": [
      {
        "id": "A",
        "text": "160 grams"
      },
      {
        "id": "B",
        "text": "180 grams"
      },
      {
        "id": "C",
        "text": "200 grams"
      },
      {
        "id": "D",
        "text": "240 grams"
      }
    ],
    "answer": "C",
    "answerText": "200 grams",
    "responseType": "choice",
    "desmos": [
      "Let x represent the grams of Alloy B, so Alloy A has mass 400 − x.",
      "Enter the equation for final gold mass: 0.35(400−x)+0.80x+50=0.56(500).",
      "Use Desmos to find the intersection of the two sides (or solve the equivalent linear equation); the solution is x=200.",
      "Substitute x=200 into the gold-mass expression to confirm it gives 280 grams of gold in 500 grams total."
    ],
    "desmosExpressions": [
      "y=0.35(400-x)+0.80x+50",
      "y=0.56(500)",
      "0.35(400-200)+0.80(200)+50",
      "280/500"
    ],
    "why": "Let x be the grams of Alloy B. Then Alloy A contributes 400 − x grams, and the gold mass in the final 500-gram mixture is 0.56(500) = 280 grams. Gold contributed by all ingredients gives 0.35(400 − x) + 0.80x + 50 = 280, because the added 50 grams of pure silver contributes no gold. Simplifying, 140 + 0.45x + 50 = 280, so 0.45x = 90 and x = 200. Check: the original mixture has 200 grams of each alloy, yielding 70 + 160 = 230 grams of gold; adding 50 grams of pure gold gives 280 grams of gold out of 500 grams, or 56%. Therefore choice C is correct. The other listed values do not satisfy the gold-mass equation."
  },
  {
    "id": "extreme-sat2-40",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Equivalent Expressions",
    "stem": "The equation p = 6q · ∛((r/25)^(-4)) relates distinct positive real numbers p, q, and r. Which choice correctly expresses r in terms of p and q?",
    "choices": [
      {
        "id": "A",
        "text": "25(p/(6q))^(3/4)"
      },
      {
        "id": "B",
        "text": "25(6q/p)^(3/4)"
      },
      {
        "id": "C",
        "text": "25(6q/p)^(4/3)"
      },
      {
        "id": "D",
        "text": "(25/(6q)) · p^(3/4)"
      }
    ],
    "answer": "B",
    "answerText": "25(6q/p)^(3/4)",
    "responseType": "choice",
    "desmos": [
      "Enter the right-hand side of the original equation as a function of r, using a positive test pair such as p=12 and q=2.",
      "Solve p=6q·((r/25)^(-4))^(1/3) for r numerically; the positive solution should be 25.",
      "Enter each candidate expression for r with p=12 and q=2; choice B evaluates to 25 and matches the numerical solution.",
      "Check the general expression by comparing the original right-hand side after substituting r=25(6q/p)^(3/4) with p; the expressions agree for positive p and q."
    ],
    "desmosExpressions": [
      "p=12",
      "q=2",
      "y=6q*((x/25)^(-4))^(1/3)",
      "y=p",
      "25*(6q/p)^(3/4)",
      "6q*((25*(6q/p)^(3/4)/25)^(-4))^(1/3)"
    ],
    "why": "Divide the equation by 6q: p/(6q) = ((r/25)^(-4))^(1/3) = (r/25)^(-4/3), since p, q, and r are positive. Raise both sides to the power −3/4 to isolate r/25: r/25 = (p/(6q))^(−3/4) = (6q/p)^(3/4). Thus r = 25(6q/p)^(3/4), choice B. As a check, substituting this expression gives (r/25)^(−4/3) = ((6q/p)^(3/4))^(−4/3) = p/(6q); multiplying by 6q recovers p. Choice A reverses the ratio, and C uses the reciprocal exponent rather than the exponent needed to invert −4/3."
  },
  {
    "id": "extreme-sat2-41",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Functions",
    "stem": "Let f(x) = mx + b, and define g(x) = f(x) + 4. The point (2, 10) lies on the graph of y = f(x) − 4, and the point (6, −2) lies on the graph of y = f(x − 3) + 1. Which choice gives the equation of g(x)?",
    "choices": [
      {
        "id": "A",
        "text": "g(x) = −17x + 48"
      },
      {
        "id": "B",
        "text": "g(x) = −9x + 28"
      },
      {
        "id": "C",
        "text": "g(x) = −17x + 52"
      },
      {
        "id": "D",
        "text": "g(x) = −17x + 44"
      }
    ],
    "answer": "C",
    "answerText": "g(x) = −17x + 52",
    "responseType": "choice",
    "desmos": [
      "Enter the two linear equations from the point conditions as 2m + b = 14 and 3m + b = −3.",
      "Use the intersection of these equations in the (m, b) plane to read the values of m and b.",
      "Enter f(x) = mx + b using the resulting values, then define g(x) = f(x) + 4.",
      "Compare the displayed equation for g with the choices; verify the original shifted-function points by evaluating each expression."
    ],
    "desmosExpressions": [
      "2m+b=14",
      "3m+b=-3",
      "f(x)=-17x+48",
      "g(x)=f(x)+4",
      "f(2)-4",
      "f(6-3)+1"
    ],
    "why": "From (2, 10) on y = f(x) − 4, we have f(2) − 4 = 10, so 2m + b = 14. From (6, −2) on y = f(x − 3) + 1, we have f(6 − 3) + 1 = −2, so f(3) = −3 and 3m + b = −3. Subtracting the first equation from the second gives m = −17; then b = 48. Therefore f(x) = −17x + 48 and g(x) = f(x) + 4 = −17x + 52, choice C. Check by substitution: f(2) = 14, so f(2) − 4 = 10; also f(3) = −3, so f(6 − 3) + 1 = −2, matching both points. Choices A and D have the correct slope but adjust the intercept incorrectly; B uses the wrong slope. The defining equations require slope −17 and g-intercept b + 4 = 52."
  },
  {
    "id": "extreme-sat2-42",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Equations in One Variable",
    "stem": "In the xy-plane, the circle (x − 2)^2 + (y + 1)^2 = 20 has two distinct tangent lines that both pass through (6, 3). If their slopes are m₁ and m₂, what is m₁m₂?",
    "choices": [
      {
        "id": "A",
        "text": "1"
      },
      {
        "id": "B",
        "text": "−1"
      },
      {
        "id": "C",
        "text": "31"
      },
      {
        "id": "D",
        "text": "15"
      }
    ],
    "answer": "A",
    "answerText": "1",
    "responseType": "choice",
    "desmos": [
      "Enter the equation 16(m−1)^2=20(m^2+1) to display the slope condition for tangency.",
      "Find the two m-values where the sides are equal (their intersection points); there should be two distinct solutions.",
      "Enter m_1*m_2 using the two solutions, or use the quadratic m^2+8m+1=0 and its root product.",
      "Confirm that the product is 1 and select choice A."
    ],
    "desmosExpressions": [
      "16(m-1)^2=20(m^2+1)",
      "y=m^2+8m+1",
      "m_1*m_2"
    ],
    "why": "The circle has center (2, −1) and radius √20. A line through (6, 3) with slope m is y − 3 = m(x − 6), or mx − y + 3 − 6m = 0. For this line to be tangent, the distance from the center to the line must equal √20. Thus |2m + 1 + 3 − 6m|/√(m² + 1) = √20, so 16(m − 1)² = 20(m² + 1). Simplifying gives m² + 8m + 1 = 0. By Vieta’s formulas, the product of its roots—the two tangent-line slopes—is 1, so choice A is correct. Second check: the quadratic has discriminant 8² − 4 = 60 > 0, confirming two distinct real slopes, and its roots have product 1. The other choices do not match the product: −1 is the wrong sign, while 31 and 15 are not the product obtained from the tangent condition."
  },
  {
    "id": "extreme-sat2-43",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Ratios, Rates, Proportional Relationships, and Units",
    "stem": "A taxi fare consists of a fixed pickup fee plus an amount proportional to distance. Before midnight, a 3-mile ride costs $11 and an 8-mile ride costs $21. After midnight, the per-distance part increases by 15%, while the pickup fee stays the same. What is the fare for a 12-kilometer ride after midnight? Use 1 mile = 1.6 kilometers.",
    "choices": [
      {
        "id": "A",
        "text": "$17.25"
      },
      {
        "id": "B",
        "text": "$22.25"
      },
      {
        "id": "C",
        "text": "$23.00"
      },
      {
        "id": "D",
        "text": "$49.16"
      }
    ],
    "answer": "B",
    "answerText": "$22.25",
    "responseType": "choice",
    "desmos": [
      "Define the original linear fare from the two data points: enter y_1 = 2x + 5, using slope (21 - 11)/(8 - 3) = 2 and fixed fee 5.",
      "Increase only the slope by 15% while keeping the intercept fixed: enter y_2 = 2(1.15)x + 5.",
      "Convert the requested distance to miles by entering x = 12/1.6; this gives x = 7.5.",
      "Evaluate the after-midnight fare at that distance with y_2(12/1.6), which equals 22.25; select choice B."
    ],
    "desmosExpressions": [
      "y_1 = 2x + 5",
      "y_2 = 2(1.15)x + 5",
      "12/1.6",
      "y_2(12/1.6)"
    ],
    "why": "Let the original fare be F = b + rm, where b is the fixed pickup fee and r is the rate in dollars per mile. From the two rides, r = (21 - 11)/(8 - 3) = 2 dollars per mile. Substituting the 3-mile ride gives b = 11 - 2(3) = 5 dollars. After midnight, the rate becomes 2(1.15) = $2.30 per mile, with the $5 fee unchanged. Convert 12 kilometers to miles: 12/1.6 = 7.5 miles. Thus the fare is 5 + 2.30(7.5) = 5 + 17.25 = $22.25, choice B. Check: at 7.5 miles, the new distance charge is $17.25; adding the fixed $5 gives $22.25. Choice A omits the pickup fee. Choice C does not apply the 15% increase correctly to the per-mile rate. Choice D is far too large and is consistent with mishandling the distance-unit conversion or fare components."
  },
  {
    "id": "extreme-sat1-01",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Equations in One Variable",
    "stem": "If x is a real number and (x² − 4x + 1)² = 16(x − 2)², which choice gives the sum of all possible values of (x − 2)²?",
    "choices": [
      {
        "id": "A",
        "text": "11"
      },
      {
        "id": "B",
        "text": "18"
      },
      {
        "id": "C",
        "text": "22"
      },
      {
        "id": "D",
        "text": "44"
      }
    ],
    "answer": "C",
    "answerText": "22",
    "responseType": "choice",
    "desmos": [
      "Let the graph’s horizontal variable represent t = (x − 2)², which must be nonnegative.",
      "Enter the two sides of the transformed equation as y = (x − 3)² and y = 16x.",
      "Read the x-coordinates of the intersections; they are t = 11 − 4√7 and t = 11 + 4√7.",
      "Add the two intersection x-values; the radicals cancel, giving 22, which matches choice C."
    ],
    "desmosExpressions": [
      "y=(x-3)^2",
      "y=16x",
      "11-4sqrt(7)",
      "11+4sqrt(7)",
      "(11-4sqrt(7))+(11+4sqrt(7))"
    ],
    "why": "Set t = (x − 2)², so t ≥ 0. Since x² − 4x + 1 = (x − 2)² − 3 = t − 3, the given equation becomes (t − 3)² = 16t. Expanding gives t² − 22t + 9 = 0. The two possible values of t are 11 ± 4√7; both are positive, so each can equal (x − 2)² for some real x. Their sum is (11 + 4√7) + (11 − 4√7) = 22, choice C. Check: by Vieta’s formulas, the sum of the roots of t² − 22t + 9 = 0 is 22, agreeing with the direct calculation. Thus 11 is not the sum (it is half the sum), 18 is not the sum of the roots, and 44 double-counts the sum."
  },
  {
    "id": "extreme-sat1-02",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Inequalities in One or Two Variables",
    "stem": "A community center has a budget of $5,000 to buy meal kits. Standard kits cost $12.50 each and deluxe kits cost $22 each. The center must buy at least 280 kits total, and the number of standard kits must be at least twice the number of deluxe kits. What is the maximum number of deluxe kits the center can buy while meeting all requirements?",
    "choices": [
      {
        "id": "A",
        "text": "93"
      },
      {
        "id": "B",
        "text": "106"
      },
      {
        "id": "C",
        "text": "107"
      },
      {
        "id": "D",
        "text": "157"
      }
    ],
    "answer": "B",
    "answerText": "106 deluxe kits",
    "responseType": "choice",
    "desmos": [
      "Let x represent standard kits and y represent deluxe kits; graph the budget boundary and the ratio boundary.",
      "Enter the budget inequality and ratio inequality, then identify that for a fixed y the lowest-cost feasible point is on x = 2y.",
      "Substitute x = 2y into the budget limit and solve for the boundary value of y.",
      "Use the integer restriction to test y = 106 and y = 107; confirm the total-kit minimum for the feasible candidate."
    ],
    "desmosExpressions": [
      "12.5x+22y<=5000",
      "x>=2y",
      "x+y>=280",
      "12.5(2y)+22y=5000",
      "5000/47",
      "12.5(2*106)+22*106",
      "106+2*106",
      "12.5(2*107)+22*107"
    ],
    "why": "Let s be the number of standard kits and d the number of deluxe kits. The constraints are s + d ≥ 280, s ≥ 2d, and 12.5s + 22d ≤ 5000; both counts must be nonnegative integers. For any fixed d, the least-cost choice uses the smallest permitted s, namely s = 2d. Thus every feasible purchase must satisfy 12.5(2d) + 22d ≤ 5000, or 47d ≤ 5000, so d ≤ 5000/47 ≈ 106.38. Since d is an integer, d ≤ 106. This bound is attainable: with d = 106 and s = 212, the total is 318 kits and the cost is $4,982, satisfying all constraints. A second check at the next integer gives d = 107, s ≥ 214, and minimum cost $12.50(214) + $22(107) = $5,029, over budget. Therefore the maximum is 106 (choice B). The 93 distractor incorrectly treats the minimum total of 280 as an exact total; 157 fails the standard-to-deluxe ratio; and 107 exceeds the budget even with the fewest allowed standard kits."
  },
  {
    "id": "extreme-sat1-03",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in Two Variables",
    "stem": "A car-rental company charges a flat fee of $35 for a one-day rental. This fee includes up to 100 miles driven. For miles 101 through 150, the company charges $0.40 per mile. For each mile beyond 150, the company charges $0.60 per mile. An airport surcharge of 10% is applied only to the per-mile charges (not to the $35 flat fee). After the airport surcharge is applied, a local tax of 8% is applied to the entire amount (including the $35 flat fee and any surcharges). Which equation gives the total cost y, in dollars, for driving x miles, where x > 150?",
    "choices": [
      {
        "id": "A",
        "text": "y = (891/1250)x - 1134/25"
      },
      {
        "id": "B",
        "text": "y = (81/125)x - 189/5"
      },
      {
        "id": "C",
        "text": "y = (891/1250)x - 2079/50"
      },
      {
        "id": "D",
        "text": "y = (891/1250)x - 1204/25"
      }
    ],
    "answer": "A",
    "answerText": "A. y = (891/1250)x - 1134/25",
    "responseType": "choice",
    "desmos": [
      "Open the Desmos Graphing Calculator and enter `m(x)=0.4*50+0.6*(x-150)`. This represents the per-mile charges before the airport surcharge for x > 150; the 50 included miles do not add a charge.",
      "Enter `y=1.08*(35+1.10*m(x))` and restrict its domain by appending `{x>150}`. This applies the surcharge to mileage charges only, then taxes the flat fee and surcharged mileage total.",
      "To compare against the answer choices, enter `y=(891/1250)*x-1134/25` (also with `{x>150}`). It will overlap the modeled total-cost graph.",
      "Use the Desmos expression line as a calculator: enter `1.08*(35+1.10*(0.4*50+0.6*(200-150)))` to get 97.2. Then enter `(891/1250)*200-1134/25` to get the same value, $97.20."
    ],
    "desmosExpressions": [
      "m(x)=0.4*50+0.6*(x-150)",
      "y=1.08*(35+1.10*m(x)){x>150}",
      "y=(891/1250)*x-1134/25 {x>150}",
      "1.08*(35+1.10*(0.4*50+0.6*(200-150)))",
      "(891/1250)*200-1134/25"
    ],
    "why": "Because x > 150, the first 100 miles are included, the next 50 miles cost 50($0.40) = $20, and the remaining x - 150 miles cost $0.60 each. Thus, the per-mile charges before the airport surcharge are 20 + 0.60(x - 150) = 0.60x - 70 dollars. The 10% airport surcharge applies only to these per-mile charges, so they become 1.10(0.60x - 70). Add the $35 flat fee, then apply the 8% tax to the entire amount: y = 1.08[35 + 1.10(0.60x - 70)] = 1.08(0.66x - 42) = 0.7128x - 45.36. Since 0.7128 = 891/1250 and 45.36 = 1134/25, this is y = (891/1250)x - 1134/25, which is choice A. Check by substitution at x = 200: the per-mile charges are $20 + $30 = $50; after the airport surcharge, they are $55; the pretax total is $35 + $55 = $90; and with tax the cost is $90(1.08) = $97.20. Substituting x = 200 into choice A also gives (891/1250)(200) - 1134/25 = 142.56 - 45.36 = $97.20, confirming the equation."
  },
  {
    "id": "extreme-sat1-04",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Equivalent Expressions",
    "stem": "Consider the quadratic expression ax² + 130x + c, where a and c are positive constants. Suppose it can be written as (jx + k)(kx + j), where j and k are positive constants. Which choice gives the greatest possible value of ac?",
    "choices": [
      {
        "id": "A",
        "text": "16900"
      },
      {
        "id": "B",
        "text": "4356"
      },
      {
        "id": "C",
        "text": "4225"
      },
      {
        "id": "D",
        "text": "3600"
      }
    ],
    "answer": "C",
    "answerText": "4225",
    "responseType": "choice",
    "desmos": [
      "Let t represent jk. The coefficient condition is j² + k² = 130, and the identity j² + k² ≥ 2jk implies t ≤ 65.",
      "In Desmos, graph y = 130 − 2t. Its zero marks the largest possible t allowed by this inequality.",
      "Read the zero at t = 65, then calculate the target ac = t².",
      "Verify equality is possible by using j = k = √65; both are positive and satisfy j² + k² = 130."
    ],
    "desmosExpressions": [
      "y=130-2t",
      "y=0",
      "65^2",
      "j=sqrt(65)",
      "j^2+j^2"
    ],
    "why": "Expanding (jx + k)(kx + j) gives jkx² + (j² + k²)x + jk. Matching coefficients with ax² + 130x + c shows a = c = jk and j² + k² = 130. Thus ac = (jk)². Since (j − k)² ≥ 0, j² + k² ≥ 2jk, so 130 ≥ 2jk and jk ≤ 65. Therefore ac ≤ 65² = 4225. Equality is attainable when j = k = √65, which satisfies j² + k² = 130. Hence the greatest value is 4225, choice C. Check by substitution: these values give (√65x + √65)² = 65x² + 130x + 65, so ac = 65·65 = 4225. The other choices are smaller than this attainable maximum."
  },
  {
    "id": "extreme-sat1-05",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "Let p(x) = ax² + bx − 6, where a and b are constants and a ≠ 0. If p(2) = p(10) and p(6) = 5, the graph of y = p(x) has x-intercepts (r, 0) and (s, 0), where r < s. Which statements must be true? I. r + s = 12. II. b > 0. III. rs > 0.",
    "choices": [
      {
        "id": "A",
        "text": "I only"
      },
      {
        "id": "B",
        "text": "I and II only"
      },
      {
        "id": "C",
        "text": "I and III only"
      },
      {
        "id": "D",
        "text": "I, II, and III"
      }
    ],
    "answer": "D",
    "answerText": "D — I, II, and III",
    "responseType": "choice",
    "desmos": [
      "Open the Desmos Graphing Calculator and enter p(x) = ax^2 + bx - 6.",
      "Use the equality p(2)=p(10) to determine the parameter relation b = -12a; enter b=-12a.",
      "Enter p(6)=5 using the relation, or enter 36a+6b-6=5, and solve to obtain a=-11/36; then b=11/3.",
      "Graph the resulting quadratic and inspect its x-intercepts; they are symmetric around x=6, and their sum is 12.",
      "Check the root product from the coefficients: (-6)/a = 216/11, which is positive; together with b>0, all three statements hold."
    ],
    "desmosExpressions": [
      "4a+2b-6=100a+10b-6",
      "b=-12a",
      "36a+6b-6=5",
      "p(x)=(-11/36)x^2+(11/3)x-6",
      "(-6)/(-11/36)"
    ],
    "why": "Since p(2) = p(10), the parabola's axis of symmetry is halfway between 2 and 10, at x = 6. Its two roots are symmetric about this axis, so r + s = 12 (I). Algebraically, 4a + 2b − 6 = 100a + 10b − 6 gives b = −12a. Also, p(6) = 36a + 6b − 6 = 5; substituting b = −12a gives −36a − 6 = 5, so a = −11/36 and b = 11/3 > 0 (II). The product of the roots is c/a = (−6)/a = 216/11 > 0, so rs > 0 (III). The second check uses the axis and Viète's formulas directly: the axis gives r+s=2(6)=12, and the product is (−6)/(−11/36)=216/11>0; these agree with the coefficient calculations. Therefore all three statements are true, choice D."
  },
  {
    "id": "extreme-sat1-06",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "One-Variable Data Distributions",
    "stem": "Data set A has 12 values, mean m, and standard deviation s. Two values in A are 4 and 22. Data set B is formed by replacing 4 and 22 with 10 and 16. How do the mean and standard deviation of B compare with those of A?",
    "choices": [
      {
        "id": "A",
        "text": "The mean of data set B is greater than m, and the standard deviation of data set B is less than s."
      },
      {
        "id": "B",
        "text": "The mean of data set B is less than m, and the standard deviation of data set B is less than s."
      },
      {
        "id": "C",
        "text": "The mean of data set B is equal to m, and the standard deviation of data set B is less than s."
      },
      {
        "id": "D",
        "text": "The mean of data set B is equal to m, and the standard deviation of data set B cannot be determined from the information given."
      }
    ],
    "answer": "C",
    "answerText": "Choice C",
    "responseType": "choice",
    "desmos": [
      "Open Desmos Graphing Calculator and enter the two pair sums to check whether the replacement changes the total.",
      "Enter the two combined squared-deviation expressions, using m as a variable; create its slider when Desmos prompts you.",
      "Enter the difference of those expressions. It evaluates to 144 for any slider value m, showing the old pair contributes 144 more squared deviation.",
      "Conclude that the total stays fixed (so the mean stays m) and the sum of squared deviations falls; with the same 12 values and same standard-deviation divisor, the standard deviation decreases."
    ],
    "desmosExpressions": [
      "4+22",
      "10+16",
      "(4-m)^2+(22-m)^2",
      "(10-m)^2+(16-m)^2",
      "(4-m)^2+(22-m)^2-((10-m)^2+(16-m)^2)"
    ],
    "why": "The two replaced values have the same sum: 4 + 22 = 10 + 16 = 26. Therefore the total of the 12 values does not change, so the mean of B remains m. To compare spread, measure the replaced values' squared deviations from the unchanged mean m. In A their combined contribution is (4 − m)² + (22 − m)²; in B it is (10 − m)² + (16 − m)². Subtracting B's contribution from A's gives [(4 − m)² + (22 − m)²] − [(10 − m)² + (16 − m)²] = 144, regardless of m. Thus the sum of squared deviations decreases by 144, while the other ten values are unchanged. Standard deviation (whether computed with divisor 12 or 11) consequently decreases, so C is correct. Check by centering the four values at their own midpoint 13: the pair 4, 22 has squared deviations 81 + 81 = 162, whereas 10, 16 has 9 + 9 = 18; the reduction is again 144. Choices A and B are wrong because the mean is unchanged; D is wrong because the decrease in squared deviations is determined, not unknown."
  },
  {
    "id": "extreme-sat1-07",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Probability and Conditional Probability",
    "stem": "The table shows the distribution of 160 interns and their departments at a company. Each intern is categorized in exactly one department. Biology: 40; Chemistry: 32; Physics: 24; Engineering or Computer Science: 64. If one of the 160 interns is selected at random, the probability of selecting an intern who is categorized as Engineering, given that the intern is not categorized as Biology and not categorized as Physics, is 7/24. How many of these interns are categorized as Computer Science?",
    "choices": [
      {
        "id": "A",
        "text": "36"
      },
      {
        "id": "B",
        "text": "28"
      },
      {
        "id": "C",
        "text": "29"
      },
      {
        "id": "D",
        "text": "35"
      }
    ],
    "answer": "A",
    "answerText": "36",
    "responseType": "choice",
    "desmos": [
      "Let x represent the number of interns categorized as Engineering.",
      "Enter the conditional-probability equation using 32 Chemistry interns and 64 Engineering-or-Computer-Science interns.",
      "Solve the equation to find x, the Engineering count.",
      "Subtract the Engineering count from 64 to obtain the Computer Science count.",
      "Check that the Engineering fraction among the 96 eligible interns simplifies to 7/24."
    ],
    "desmosExpressions": [
      "x/(32+64)=7/24",
      "x=96*(7/24)",
      "64-x",
      "28/96"
    ],
    "why": "Not Biology and not Physics leaves the Chemistry interns and those in Engineering or Computer Science: 32 + 64 = 96 interns. Let E be the number categorized as Engineering. The given conditional probability means E/96 = 7/24, so E = 96(7/24) = 28. Since the combined Engineering-or-Computer-Science group has 64 interns, the number in Computer Science is 64 - 28 = 36 (choice A). Check: among the 96 eligible interns, 28 are Engineering, and 28/96 simplifies to 7/24; the remaining 64 - 28 = 36 are Computer Science. Choice B is the Engineering count, not the Computer Science count."
  },
  {
    "id": "extreme-sat1-08",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "The function f is defined by f(x) = 150(0.4)^x(2.5)^(1−x). For any positive integer n, f(n) is p% less than f(n−1). What is p?",
    "choices": [
      {
        "id": "A",
        "text": "84"
      },
      {
        "id": "B",
        "text": "60"
      },
      {
        "id": "C",
        "text": "40"
      },
      {
        "id": "D",
        "text": "16"
      }
    ],
    "answer": "A",
    "answerText": "84",
    "responseType": "choice",
    "desmos": [
      "Open Desmos Graphing Calculator and define the function f(x) using the expression below.",
      "Enter the consecutive-value ratio f(n)/f(n−1) as an expression; the n terms cancel to a constant.",
      "Evaluate 100(1−ratio) to convert the remaining fraction into the percent decrease.",
      "As a direct numerical check, compare f(1) and f(0) and compute their percentage decrease."
    ],
    "desmosExpressions": [
      "f(x)=150(0.4)^x(2.5)^(1-x)",
      "f(n)/f(n-1)",
      "100(1-f(n)/f(n-1))",
      "100(f(0)-f(1))/f(0)"
    ],
    "why": "Compare consecutive function values by taking their ratio: f(n)/f(n−1) = [(0.4)^n(2.5)^(1−n)]/[(0.4)^(n−1)(2.5)^(2−n)] = 0.4/2.5 = 0.16. Thus f(n) is 16% of f(n−1), so the percent decrease is 100% − 16% = 84%. Check with n=1: f(0)=150(2.5)=375 and f(1)=150(0.4)=60; the decrease is 315/375 = 0.84 = 84%. Choice A. The tempting 16% (D) is the remaining fraction of the previous value, not the percent less; 40% (C) overlooks the additional division by 2.5, while 60 (B) is f(1) itself rather than a percent decrease."
  },
  {
    "id": "extreme-sat1-09",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "One-Variable Data Distributions",
    "stem": "Data set A consists of 25 different values with minimum 20, maximum 80, mean 50, and standard deviation 12. Removing 20 and 80 creates data set B. Which statement is true?",
    "choices": [
      {
        "id": "A",
        "text": "Both the mean and standard deviation of data set B are less than those of data set A."
      },
      {
        "id": "B",
        "text": "The mean of data set B is greater than the mean of data set A, and the standard deviation of data set B is less than that of data set A."
      },
      {
        "id": "C",
        "text": "The mean of data set B is the same as the mean of data set A, and the standard deviation of data set B is less than that of data set A."
      },
      {
        "id": "D",
        "text": "The mean of data set B is the same as the mean of data set A, and the standard deviation of data set B is greater than that of data set A."
      }
    ],
    "answer": "C",
    "answerText": "Choice C",
    "responseType": "choice",
    "desmos": [
      "Open Desmos Graphing Calculator and enter the original total sum, 25*50, to represent the total of set A.",
      "Enter (25*50-20-80)/23 to calculate the mean after removing the endpoints; it returns 50.",
      "Enter (25*12^2-30^2-30^2)/23 to calculate set B's population variance from the squared deviations; it is about 78.26.",
      "Enter sqrt((25*12^2-30^2-30^2)/23) and compare the result, about 8.85, with the original standard deviation 12; this confirms the spread is smaller."
    ],
    "desmosExpressions": [
      "25*50",
      "(25*50-20-80)/23",
      "(25*12^2-30^2-30^2)/23",
      "sqrt((25*12^2-30^2-30^2)/23)"
    ],
    "why": "The sum of the 25 values in A is 25(50)=1,250. Removing 20 and 80 subtracts 100, leaving 1,150 across 23 values, so B's mean is 1,150/23=50, unchanged. For spread, both removed values are 30 units from the mean. With population standard deviation, A's total squared deviation is 25(12²)=3,600; removing the two endpoint contributions 30²+30²=1,800 leaves 1,800 among 23 values, for variance 1,800/23≈78.26, below A's variance 144. Thus B's standard deviation is smaller. (The conclusion also holds with the sample-standard-deviation convention: the remaining squared deviations are 24(12²)−1,800=1,656, giving sample variance 1,656/22≈75.27, also below 144.) A is wrong because the mean is not less; B is wrong because it is not greater; D is wrong because the spread decreases. Independent check: each value in B remains centered at 50, while the two values removed were the farthest possible values from 50 (the minimum and maximum); deleting these equal, extreme deviations preserves the center and reduces squared deviation. Verified: both the arithmetic and the deviation comparison agree."
  },
  {
    "id": "extreme-sat1-10",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Inference from Sample Statistics and Margin of Error",
    "stem": "A city conducted two independent random surveys of its residents to estimate the percentage who support converting a downtown street into a pedestrian-only area. At the time of the first survey, the city had 251,000 residents; the estimated support was 48.6%, with a margin of error of 2.3 percentage points. At the time of the second survey, the city had 253,000 residents; the estimated support was 52.1%, with a margin of error of 1.0 percentage point. Assuming both margins of error were calculated in the same way, what is the minimum possible increase in the number of residents who support the change?",
    "choices": [
      {
        "id": "A",
        "text": "At least 0 residents."
      },
      {
        "id": "B",
        "text": "At least 506 residents."
      },
      {
        "id": "C",
        "text": "At least 1,524 residents."
      },
      {
        "id": "D",
        "text": "No conclusion can be made about whether the number of residents who support the change increased."
      }
    ],
    "answer": "C",
    "answerText": "At least 1,524 residents.",
    "responseType": "choice",
    "desmos": [
      "Enter the first survey's upper-bound percentage, 48.6% + 2.3%, to get 50.9%.",
      "Enter the second survey's lower-bound percentage, 52.1% - 1.0%, to get 51.1%.",
      "Multiply each bound by its corresponding population to get the extreme possible support counts at the two survey dates.",
      "Subtract the first count from the second. Confirm the resulting minimum difference is positive and matches choice C."
    ],
    "desmosExpressions": [
      "48.6+2.3",
      "52.1-1.0",
      "251000*(0.486+0.023)",
      "253000*(0.521-0.010)",
      "253000*(0.521-0.010)-251000*(0.486+0.023)"
    ],
    "why": "A margin of error gives a range around each estimated percentage. To find the smallest possible increase, use the largest plausible support percentage in the first survey and the smallest plausible percentage in the second. First survey maximum: 48.6% + 2.3% = 50.9%, so at most 0.509(251,000) = 127,759 residents supported the change. Second survey minimum: 52.1% − 1.0% = 51.1%, so at least 0.511(253,000) = 129,283 residents supported it. The minimum increase is 129,283 − 127,759 = 1,524 residents, choice C. Check by directly comparing the extreme percentages and populations: 253,000(0.511) − 251,000(0.509) = 1,524. Choice A overlooks the non-overlapping percentage ranges; B does not use the resident counts at both dates; and D is ruled out because even the second survey's lower bound exceeds the first survey's upper bound, including the different population sizes."
  },
  {
    "id": "extreme-sat1-11",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Inequalities in One or Two Variables",
    "stem": "Which choice gives all possible values of k for which the equation (5/2) − 4| (3/5)x − 1/2 | = 9/8 − (2/3)k has no solution?",
    "choices": [
      {
        "id": "A",
        "text": "k > −33/16"
      },
      {
        "id": "B",
        "text": "k ≤ −33/16"
      },
      {
        "id": "C",
        "text": "k ≥ −33/16"
      },
      {
        "id": "D",
        "text": "k < −33/16"
      }
    ],
    "answer": "D",
    "answerText": "D: k < −33/16",
    "responseType": "choice",
    "desmos": [
      "Enter the left-side expression as a function of x and observe that its maximum is 2.5.",
      "Find the x-value where the absolute-value expression is zero by solving (3/5)x − 1/2 = 0; it is x = 5/6 and gives the maximum left-side value.",
      "Set the right side equal to this maximum to find the boundary value of k.",
      "Test one k below the boundary and the boundary itself to distinguish no-solution values from the included endpoint.",
      "Select the choice with k strictly less than the boundary."
    ],
    "desmosExpressions": [
      "y=2.5-4*abs((3/5)x-1/2)",
      "x=5/6",
      "9/8-(2/3)k=5/2",
      "k=-33/16",
      "9/8-(2/3)*(-2)>5/2",
      "9/8-(2/3)*(-33/16)=5/2"
    ],
    "why": "The absolute-value term is nonnegative, so the left side 5/2 − 4|(3/5)x − 1/2| can never exceed 5/2. It does attain 5/2 when the expression inside the absolute value is zero (x = 5/6), and it decreases without bound as the absolute value grows. Thus the equation has a solution precisely when its right side is at most 5/2; it has no solution when 9/8 − (2/3)k > 5/2. Subtract 9/8 to get −(2/3)k > 11/8. Dividing by the negative number −2/3 reverses the inequality, giving k < −33/16, choice D. Check at the boundary k = −33/16: the right side equals 5/2, and x = 5/6 satisfies the equation, so equality must not be included. For any k smaller than the boundary, the right side exceeds the absolute maximum possible left side, so no x works. The boundary check confirms the strict inequality and rules out choices B and C; A has the inequality direction reversed."
  },
  {
    "id": "extreme-sat1-12",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Probability and Conditional Probability",
    "stem": "A bag contains only red, blue, green, and black marbles. There are 18 black marbles and 12 green marbles. Given that a randomly selected marble is not black, the probability of selecting a red marble is 2/7. Given that a randomly selected marble is not green, the probability of selecting a blue marble is 3/8. Which choice is the number of blue marbles in the bag?",
    "choices": [
      {
        "id": "A",
        "text": "12"
      },
      {
        "id": "B",
        "text": "16"
      },
      {
        "id": "C",
        "text": "18"
      },
      {
        "id": "D",
        "text": "24"
      }
    ],
    "answer": "C",
    "answerText": "18",
    "responseType": "choice",
    "desmos": [
      "Define r as the number of red marbles and b as the number of blue marbles.",
      "Enter the equation 5r=2b+24, obtained from the first conditional probability.",
      "Enter the equation 5b=3r+54, obtained from the second conditional probability.",
      "Read the intersection of the two lines; it is (r,b)=(12,18), so the blue-marble count is 18.",
      "Substitute the intersection into the original probability ratios to verify both conditions."
    ],
    "desmosExpressions": [
      "5r=2b+24",
      "5b=3r+54",
      "(2,18)"
    ],
    "why": "Let r and b be the numbers of red and blue marbles. Since conditioning on not black leaves r + b + 12 marbles, r/(r+b+12)=2/7, so 7r=2r+2b+24 and therefore 5r=2b+24. Since conditioning on not green leaves r+b+18 marbles, b/(r+b+18)=3/8, so 8b=3r+3b+54 and therefore 5b=3r+54. Substitute r=(2b+24)/5 into the second equation: 5b=3(2b+24)/5+54. Multiplying by 5 gives 25b=6b+342, so 19b=342 and b=18. Thus choice C is correct. Check: r=(2(18)+24)/5=12. Then 12/(12+18+12)=12/42=2/7 and 18/(12+18+18)=18/48=3/8, confirming both conditions. The other listed counts fail the simultaneous equations."
  },
  {
    "id": "extreme-sat1-13",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "The functions f and g are defined by the equations below, where a and b are integers and a > b > 0. If y = f(x) and y = g(x) are graphed in the xy-plane, which equation displays, as a constant or coefficient, the maximum value of the corresponding function for x ≥ 0? I. f(x) = a − b(3/4)^x. II. g(x) = −bx² + 4(b − a)x + a − 4b.",
    "choices": [
      {
        "id": "A",
        "text": "I only"
      },
      {
        "id": "B",
        "text": "II only"
      },
      {
        "id": "C",
        "text": "I and II"
      },
      {
        "id": "D",
        "text": "Neither I nor II"
      }
    ],
    "answer": "B",
    "answerText": "II only",
    "responseType": "choice",
    "desmos": [
      "Enter positive sliders a and b, and constrain them so a > b > 0 (for example, try a = 5 and b = 2).",
      "Graph f(x)=a-b(3/4)^x and restrict its domain with {x>=0}; observe it rises toward y=a but does not reach that level.",
      "Graph g(x)=-b x^2+4(b-a)x+a-4b with {x>=0}; observe it decreases from its y-intercept.",
      "Evaluate g(0), or inspect the y-intercept, to see that the maximum on the restricted domain is a-4b.",
      "Optionally graph the vertex x-coordinate 2(b-a)/b; it is negative, confirming the vertex lies outside x>=0."
    ],
    "desmosExpressions": [
      "f(x)=a-b(3/4)^x",
      "g(x)=-b*x^2+4*(b-a)*x+a-4*b",
      "y=a",
      "g(0)=a-4*b",
      "x_vertex=2*(b-a)/b"
    ],
    "why": "For I, since 0 < 3/4 < 1, (3/4)^x is positive and approaches 0 as x increases. Thus f(x) = a − b(3/4)^x approaches a from below but never equals a for any finite x ≥ 0, so there is no maximum value; a is only the supremum. For II, the derivative is g′(x) = −2bx + 4(b − a). Because a > b > 0 and x ≥ 0, both terms are negative, so g is strictly decreasing on the domain. Its maximum occurs at the left endpoint x = 0: g(0) = a − 4b, which appears as the constant term. Therefore only II displays the maximum, choice B. Second check: the vertex of II is at x = −4(b − a)/(−2b) = 2(b − a)/b < 0, outside the domain; with its downward-opening parabola, it is decreasing throughout x ≥ 0, confirming the endpoint maximum. Choice A/C incorrectly treats the unattained limiting value a in I as a maximum; D overlooks the attained endpoint maximum a − 4b in II."
  },
  {
    "id": "extreme-sat1-14",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Lines, Angles, and Triangles",
    "stem": "A convex polygon has interior angles, in degrees, that form an arithmetic sequence. The smallest interior angle is 120°, and each successive interior angle is 5° greater than the previous one. How many sides does the polygon have?",
    "choices": [
      {
        "id": "A",
        "text": "7"
      },
      {
        "id": "B",
        "text": "8"
      },
      {
        "id": "C",
        "text": "9"
      },
      {
        "id": "D",
        "text": "10"
      }
    ],
    "answer": "C",
    "answerText": "9",
    "responseType": "choice",
    "desmos": [
      "Let x represent the number of polygon sides; graph the difference between the arithmetic-sequence angle sum and the polygon interior-angle sum.",
      "Find the positive integer x-intercepts to identify possible side counts.",
      "Check each possible count against convexity: every interior angle must be less than 180°.",
      "Substitute the valid side count into both angle-sum formulas to confirm they agree."
    ],
    "desmosExpressions": [
      "y=x/2*(2*120+5*(x-1))-180*(x-2)",
      "y=0",
      "120+5*(x-1)<180",
      "9/2*(120+160)",
      "180*(9-2)"
    ],
    "why": "Let n be the number of sides. The angle sequence is 120°, 125°, …, so its sum is n/2[2(120)+5(n−1)] = n(5n+235)/2. A convex n-gon has interior-angle sum 180(n−2), so equating gives 5n²−125n+720=0. Factoring, (n−9)(5n−80)=0, so n=9 or n=16. A convex polygon cannot have an interior angle of 180° or more; with 16 sides the last angle would be 120°+15·5°=195°, so that root is impossible. With 9 sides the last angle is 160°, all angles are below 180°, and the sum is 9/2(120+160)=1,260°=180(9−2), confirming the answer. Thus choice C is correct. Choices 7, 8, and 10 do not satisfy the angle-sum equation; the extraneous algebraic possibility n=16 is ruled out by convexity."
  },
  {
    "id": "extreme-sat1-15",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Equivalent Expressions",
    "stem": "For what value of k is the polynomial P(x) = 2x^4 + 11x^3 + kx^2 + (k - 23)x - 18 divisible by x^2 + 5x + 12?",
    "choices": [
      {
        "id": "A",
        "text": "14"
      },
      {
        "id": "B",
        "text": "28"
      },
      {
        "id": "C",
        "text": "61/2"
      },
      {
        "id": "D",
        "text": "55/2"
      }
    ],
    "answer": "D",
    "answerText": "55/2",
    "responseType": "choice",
    "desmos": [
      "Define the polynomial P and divisor Q as functions of x, using k as a parameter.",
      "Use polynomial division or expand P(x) - Q(x)(ax^2 + bx + c), then set the coefficients of the resulting remainder equal to zero.",
      "For a simpler direct check, enter the reduced remainder coefficients from x^2 = -5x - 12 and solve each equation for k.",
      "Substitute k = 55/2 and verify that both remainder coefficients equal 0 (or that the factored difference is identically 0)."
    ],
    "desmosExpressions": [
      "P(x)=2x^4+11x^3+kx^2+(k-23)x-18",
      "Q(x)=x^2+5x+12",
      "110-4k=0",
      "330-12k=0",
      "(110-4(55/2))x+(330-12(55/2))",
      "expand((x^2+5x+12)(2x^2+x-3/2))"
    ],
    "why": "To test divisibility, reduce P(x) using x^2 + 5x + 12 = 0, so x^2 = -5x - 12. Then x^3 = x(-5x - 12) = 13x + 60, and x^4 = x(13x + 60) = -5x - 156. Substituting these into P gives the remainder (110 - 4k)x + (330 - 12k). Divisibility requires both remainder coefficients to be zero; either equation gives k = 55/2. The other condition is consistent: 110 - 4(55/2) = 0. As a second check, with k = 55/2 the polynomial is 2x^4 + 11x^3 + (55/2)x^2 + (9/2)x - 18, which factors as (x^2 + 5x + 12)(2x^2 + x - 3/2), confirming zero remainder. Thus choice D is correct. The other options do not make both remainder coefficients zero."
  },
  {
    "id": "extreme-sat1-16",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "Let f(x) = (4^(x+1) · 9^(2x−3)) / 6^(3x−5). For this exponential function, let k = f(−1). Which choice rewrites f(x) so that k appears as the coefficient (the number multiplying the exponential term)?",
    "choices": [
      {
        "id": "A",
        "text": "f(x) = (128/3)(3/2)^x"
      },
      {
        "id": "B",
        "text": "f(x) = 64(3/2)^(x−1)"
      },
      {
        "id": "C",
        "text": "f(x) = (256/9)(3/2)^(x+1)"
      },
      {
        "id": "D",
        "text": "f(x) = (512/27)(3/2)^(x+2)"
      }
    ],
    "answer": "C",
    "answerText": "Choice C: f(x) = (256/9)(3/2)^(x+1). Here k = f(−1) = 256/9, which is the coefficient.",
    "responseType": "choice",
    "desmos": [
      "Enter the original function using explicit powers and parentheses.",
      "Evaluate the function at x = −1 to find k.",
      "Enter the proposed rewritten form from choice C and compare its graph with the original; the graphs overlap.",
      "Substitute x = −1 into choice C; its exponential factor becomes 1, leaving k as the coefficient."
    ],
    "desmosExpressions": [
      "f(x)=(4^(x+1)*9^(2x-3))/(6^(3x-5))",
      "k=f(-1)",
      "g(x)=(256/9)*(3/2)^(x+1)",
      "f(-1)"
    ],
    "why": "Rewrite the powers using prime bases: 4^(x+1) = 2^(2x+2), 9^(2x−3) = 3^(4x−6), and 6^(3x−5) = 2^(3x−5)3^(3x−5). Therefore f(x) = 2^(7−x)3^(x−1) = (128/3)(3/2)^x. Evaluate at x = −1: k = (128/3)(2/3) = 256/9. To make this value the coefficient, shift the exponent by writing (128/3)(3/2)^x = (256/9)(3/2)^(x+1), so C is correct. A has coefficient 128/3, B has coefficient 64, and D has coefficient 512/27; none equals k. Check by substitution: at x = −1, choice C gives (256/9)(3/2)^0 = 256/9, agreeing with k; it also matches the simplified expression for every x."
  },
  {
    "id": "extreme-sat1-17",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "For x ≥ 0, define I. f(x) = 3 + 12(1/4)^x and II. g(x) = 15 − 12(1/4)^x. A function has a maximum on a domain only if it attains that value for at least one x in the domain. Which equation displays, as a constant or coefficient, the maximum value of the function it defines for x ≥ 0?",
    "choices": [
      {
        "id": "A",
        "text": "I only"
      },
      {
        "id": "B",
        "text": "II only"
      },
      {
        "id": "C",
        "text": "I and II"
      },
      {
        "id": "D",
        "text": "Neither I nor II"
      }
    ],
    "answer": "D",
    "answerText": "Neither I nor II",
    "responseType": "choice",
    "desmos": [
      "Open Desmos Graphing Calculator and enter both functions with the domain restriction x ≥ 0.",
      "Inspect the left endpoint x = 0: the first graph starts at y = 15 and the second starts at y = 3.",
      "Trace the graphs to the right: f decreases from its attained top endpoint, while g rises toward y = 15 without touching it.",
      "Use the table or evaluate the expressions at x = 0 and a few positive x-values to confirm that g(x) remains below 15."
    ],
    "desmosExpressions": [
      "f(x)=3+12(1/4)^x {x>=0}",
      "g(x)=15-12(1/4)^x {x>=0}",
      "f(0)",
      "g(0)",
      "f(10)",
      "g(10)"
    ],
    "why": "For x ≥ 0, (1/4)^x is positive and decreases from 1 toward 0. Thus f(x) = 3 + 12(1/4)^x decreases from f(0) = 15, so its maximum is 15 and is attained at x = 0. However, 15 is not displayed in equation I as a constant or coefficient (the displayed values are 3 and 12). The function g(x) = 15 − 12(1/4)^x increases toward 15, but never reaches 15 because (1/4)^x > 0 for every finite x. Therefore g has no maximum on the domain; 15 is only its unattained limit, despite appearing as a constant in equation II. So neither equation displays the maximum value as a constant or coefficient. Check: at x = 0, f(0) = 15 while g(0) = 3; for every x ≥ 0, f(x) ≤ 15, whereas g(x) < 15. This confirms choice D."
  },
  {
    "id": "extreme-sat1-18",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Lines, Angles, and Triangles",
    "stem": "Two lines intersect at exactly one point, forming two acute angles and two obtuse angles. The measure of one of the acute angles is ((5/3)x − 40)°. A third line passes through the intersection point and bisects each of the obtuse angles formed by the two original lines. A fourth line passes through the intersection point and bisects each of the acute angles formed by the two original lines. Which choice is NOT equivalent (as an expression in x) to the sum of the measures of any three of the eight angles formed by the four lines?",
    "choices": [
      {
        "id": "A",
        "text": "(5/2)x − 60"
      },
      {
        "id": "B",
        "text": "70 + (5/6)x"
      },
      {
        "id": "C",
        "text": "200 − (5/6)x"
      },
      {
        "id": "D",
        "text": "330 + (5/2)x"
      }
    ],
    "answer": "D",
    "answerText": "D",
    "responseType": "choice",
    "desmos": [
      "Enter `y=(5/3)x-40` to graph α, the acute angle, and `y=180-((5/3)x-40)` to graph β, the obtuse angle. The bisected angles are α/2 and β/2, so every triple is classified by how many of its three angles come from each type.",
      "Graph the four triple-sum formulas with `y=(3/2)*((5/3)x-40)`, `y=((5/3)x-40)+(180-((5/3)x-40))/2`, `y=((5/3)x-40)/2+(180-((5/3)x-40))`, and `y=(3/2)*(180-((5/3)x-40))`. Compare these to the choices; the last graph simplifies to `330-(5/2)x`, not choice D’s `330+(5/2)x`.",
      "For a direct calculator check, enter `3/2*((5/3)*60-40)` to get 90, and `330+(5/2)*60` to get 480. At x=60, the actual small angles are 30° or 60°, so a three-angle sum cannot be 480°; the possible sums are 90°, 120°, 150°, and 180°."
    ],
    "desmosExpressions": [
      "y=(5/3)x-40",
      "y=180-((5/3)x-40)",
      "y=(3/2)*((5/3)x-40)",
      "y=((5/3)x-40)+(180-((5/3)x-40))/2",
      "y=((5/3)x-40)/2+(180-((5/3)x-40))",
      "y=(3/2)*(180-((5/3)x-40))",
      "3/2*((5/3)*60-40)",
      "330+(5/2)*60"
    ],
    "why": "Let α = (5/3)x − 40° be an acute angle. Its vertical angle is also α, and each of the other two original angles is obtuse with measure β = 180° − α. After the bisectors are drawn, the eight smaller angles consist of four angles measuring α/2 and four measuring β/2. A set of three can therefore contain 3, 2, 1, or 0 acute halves. If it contains three acute halves, its sum is 3α/2 = (5/2)x − 60, which is choice A. If it contains two acute halves and one obtuse half, its sum is α + β/2 = 90 + α/2 = 70 + (5/6)x, choice B. If it contains one acute half and two obtuse halves, its sum is α/2 + β = 180 − α/2 = 200 − (5/6)x, choice C. If it contains three obtuse halves, its sum is 3β/2 = 270 − 3α/2 = 330 − (5/2)x. Choice D instead has a plus sign before (5/2)x, so it is not equivalent to any possible sum. Check by substituting x = 60: α = 60° and β = 120°, so each small angle is either 30° or 60°. The possible sums of three are 90°, 120°, 150°, or 180°. Choices A–C evaluate to 90, 120, and 150, while D evaluates to 480. Thus D is independently verified as the answer."
  },
  {
    "id": "extreme-sat1-19",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "A function f is defined for all real x by f(x) = c + a·b^x, where a, b, and c are constants, b > 0, and b ≠ 1. The table shows three values of f: x = 1, 3, 5; f(x) = 8, 20, 44. Which choice is the value of c?",
    "choices": [
      {
        "id": "A",
        "text": "−8"
      },
      {
        "id": "B",
        "text": "−4"
      },
      {
        "id": "C",
        "text": "0"
      },
      {
        "id": "D",
        "text": "4"
      }
    ],
    "answer": "B",
    "answerText": "−4",
    "responseType": "choice",
    "desmos": [
      "To solve for the offset, use c as the graph's horizontal variable and enter `y=(20-x)^2` and `y=(8-x)(44-x)`. Their intersection occurs at x = −4; here x represents c. The expressions come from equating the two successive ratios after subtracting c and cross-multiplying.",
      "Check the algebra numerically by entering `((20-(-4))^2)-((8-(-4))(44-(-4)))`. It evaluates to 0, confirming that c = −4 satisfies the equation.",
      "Check the original table by entering `y=-4+(12/sqrt(2))(sqrt(2))^x`, then inspect the values at x = 1, 3, and 5 (or enter `[-4+(12/sqrt(2))(sqrt(2))^1, -4+(12/sqrt(2))(sqrt(2))^3, -4+(12/sqrt(2))(sqrt(2))^5]`). The results are 8, 20, and 44."
    ],
    "desmosExpressions": [
      "y=(20-x)^2",
      "y=(8-x)(44-x)",
      "((20-(-4))^2)-((8-(-4))(44-(-4)))",
      "y=-4+(12/sqrt(2))(sqrt(2))^x",
      "[-4+(12/sqrt(2))(sqrt(2))^1, -4+(12/sqrt(2))(sqrt(2))^3, -4+(12/sqrt(2))(sqrt(2))^5]"
    ],
    "why": "Because f(x) = c + a·b^x, subtracting c from each output leaves an exponential sequence. The x-values increase by 2 each time, so the ratios between consecutive values after subtracting c must be equal: (20 − c)/(8 − c) = (44 − c)/(20 − c). Cross-multiply: (20 − c)^2 = (8 − c)(44 − c). Expanding gives 400 − 40c + c² = 352 − 52c + c², so 48 + 12c = 0 and c = −4. Check: subtracting −4 from the outputs gives 12, 24, and 48; each step doubles. This is consistent with b² = 2 (so b = √2, which is positive and not 1), and the values can be produced by a = 12/√2. Substituting into f(x) = −4 + (12/√2)(√2)^x yields 8 at x = 1, 20 at x = 3, and 44 at x = 5. Therefore the correct choice is B, −4."
  },
  {
    "id": "extreme-sat1-20",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Percentages",
    "stem": "a is 62.5% more than b, and b is 0.32% of c.\nIf a is 0.13% of d, then d is k% of c. Which choice must k equal?",
    "choices": [
      {
        "id": "A",
        "text": "0.4"
      },
      {
        "id": "B",
        "text": "4"
      },
      {
        "id": "C",
        "text": "40"
      },
      {
        "id": "D",
        "text": "400"
      }
    ],
    "answer": "D",
    "answerText": "400",
    "responseType": "choice",
    "desmos": [
      "In a Desmos calculator line, enter `1.625*0.0032/0.0013`. The result is 4, which represents d/c because a = 1.625(0.0032c) and a = 0.0013d.",
      "Convert that ratio to a percent by entering `100*(1.625*0.0032/0.0013)`. Desmos returns 400; compare it with the choices and select D.",
      "For a visual check, graph `y=100*(1.625*0.0032/0.0013)` and `y=400`. Both are the same horizontal line, confirming that the calculated percent is 400."
    ],
    "desmosExpressions": [
      "1.625*0.0032/0.0013",
      "100*(1.625*0.0032/0.0013)",
      "y=100*(1.625*0.0032/0.0013)",
      "y=400"
    ],
    "why": "Convert each percentage to a decimal multiplier. Since a is 62.5% more than b, a = (1 + 0.625)b = 1.625b. Also, b = 0.32% of c = 0.0032c. Substituting gives a = 1.625(0.0032c) = 0.0052c. The last condition says a = 0.13% of d = 0.0013d, so d = a/0.0013 = (0.0052/0.0013)c = 4c. If d is k% of c, then d = (k/100)c. Therefore k/100 = 4, so k = 400, choice D. Check: with d = 4c, the stated 0.13% relationship gives a = 0.0013(4c) = 0.0052c, exactly matching the value obtained from the first two relationships. The answer is verified."
  },
  {
    "id": "extreme-sat1-21",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Ratios, Rates, Proportional Relationships, and Units",
    "stem": "An architect’s plan uses the scale 1 cm = 0.5 m. A photocopy of the plan enlarges all lengths by a factor of 1.5. On the photocopy, a rectangular room measures 10.8 centimeters by 6.75 centimeters. Which choice is closest to the area, in square feet, of the actual room? (Use 1 m = 3.28 ft.)",
    "choices": [
      {
        "id": "A",
        "text": "8.1"
      },
      {
        "id": "B",
        "text": "27"
      },
      {
        "id": "C",
        "text": "87"
      },
      {
        "id": "D",
        "text": "196"
      }
    ],
    "answer": "C",
    "answerText": "87 square feet (choice C)",
    "responseType": "choice",
    "desmos": [
      "In the Desmos calculator, enter 10.8/1.5 and 6.75/1.5 on separate lines. The results, 7.2 and 4.5, are the un-enlarged plan dimensions in centimeters.",
      "Enter (10.8/1.5)*0.5*3.28 and (6.75/1.5)*0.5*3.28 on separate lines to convert those plan lengths first to actual meters and then to feet. The results are 11.808 ft and 7.38 ft.",
      "For the final non-graphing calculation, enter ((10.8/1.5)*0.5*3.28)*((6.75/1.5)*0.5*3.28). Desmos gives 87.14304, so select the closest choice, 87 (C). As an independent check, enter 8.1*(3.28^2); it gives the same area because the metric room area is 8.1 m²."
    ],
    "desmosExpressions": [
      "10.8/1.5",
      "6.75/1.5",
      "(10.8/1.5)*0.5*3.28",
      "(6.75/1.5)*0.5*3.28",
      "((10.8/1.5)*0.5*3.28)*((6.75/1.5)*0.5*3.28)",
      "8.1*(3.28^2)"
    ],
    "why": "The photocopy enlarged every length by 1.5, so divide each photocopied dimension by 1.5 to recover the dimensions on the original plan: 10.8 ÷ 1.5 = 7.2 cm and 6.75 ÷ 1.5 = 4.5 cm. At the plan scale of 1 cm = 0.5 m, the actual room is 7.2(0.5) = 3.6 m by 4.5(0.5) = 2.25 m. Convert each side to feet: 3.6(3.28) = 11.808 ft and 2.25(3.28) = 7.38 ft. The area is 11.808 × 7.38 = 87.14304 square feet, which is closest to 87, choice C. Check: the metric area is 3.6 × 2.25 = 8.1 m², and converting square meters to square feet gives 8.1 × (3.28)² = 87.14304 ft², the same result."
  },
  {
    "id": "extreme-sat1-22",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Equations in One Variable",
    "stem": "For the system of equations below, k is a constant. If the system has exactly one real solution (x, y) and k > 0, which choice gives the value of k? x^2 + y^2 = 12x; y = x + k.",
    "choices": [
      {
        "id": "A",
        "text": "−6 − 6√2"
      },
      {
        "id": "B",
        "text": "−6 + 6√2"
      },
      {
        "id": "C",
        "text": "6 + 6√2"
      },
      {
        "id": "D",
        "text": "6√2"
      }
    ],
    "answer": "B",
    "answerText": "−6 + 6√2",
    "responseType": "choice",
    "desmos": [
      "In Desmos Graphing Calculator, enter x^2+y^2=12x to display the circle. Its completed-square form is (x−6)^2+y^2=36, so its center is (6,0) and radius is 6.",
      "Enter y=x+k on a new line. Create the slider for k, then set k to -6+6sqrt(2); the line will be tangent to the circle. (You can also enter y=x-6+6sqrt(2) directly.)",
      "Use a Desmos calculator line to check the tangency distance: abs(6+(-6+6sqrt(2)))/sqrt(2). It evaluates to 6, the circle's radius. Also evaluate -6+6sqrt(2) to confirm that the selected k is positive."
    ],
    "desmosExpressions": [
      "x^2+y^2=12x",
      "y=x+k",
      "abs(6+(-6+6sqrt(2)))/sqrt(2)",
      "-6+6sqrt(2)"
    ],
    "why": "Rewrite the first equation by completing the square: x^2 + y^2 = 12x becomes (x − 6)^2 + y^2 = 36. This is a circle centered at (6, 0) with radius 6. The second equation, y = x + k, is a line, equivalently x − y + k = 0. Exactly one real intersection means the line is tangent to the circle, so the perpendicular distance from the center to the line must equal the radius. Using the point-to-line distance formula, |6 − 0 + k|/√(1^2 + (−1)^2) = 6, hence |6 + k| = 6√2. Thus k = −6 ± 6√2. Since k > 0, choose k = −6 + 6√2 (approximately 2.49), which is choice B. Check: for this value, the distance from (6, 0) to the line is |6 + (−6 + 6√2)|/√2 = 6, confirming tangency and exactly one real solution. The other algebraic value, −6 − 6√2, is negative and violates the condition."
  },
  {
    "id": "extreme-sat1-23",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Systems of Two Linear Equations in Two Variables",
    "stem": "One of the two equations in a system of linear equations is given. The system has no solution. Which choice could be the second equation in this system? (4/5)x − (6/7)y = 8/35 + (1/10)x",
    "choices": [
      {
        "id": "A",
        "text": "(49/6)x − 10y = 8/3"
      },
      {
        "id": "B",
        "text": "y = (49/60)x − 4/15"
      },
      {
        "id": "C",
        "text": "98x − 60y = 16"
      },
      {
        "id": "D",
        "text": "−98x + 120y = −35"
      }
    ],
    "answer": "D",
    "answerText": "D — −98x + 120y = −35",
    "responseType": "choice",
    "desmos": [
      "Open Desmos Graphing Calculator and enter the given equation exactly as `4/5*x-(6/7)*y=8/35+(1/10)*x`. Desmos will graph the given line.",
      "Enter the given line in slope-intercept form as `y=(49/60)*x-4/15`, then enter choice D as `-98*x+120*y=-35` (or its rearranged form `y=(49/60)*x-7/24`). The two graphs should be parallel and not overlap.",
      "Use the calculator line to check the intercept difference by entering `(-7/24)-(-4/15)`. It evaluates to `-1/40`, not zero, confirming the lines have different y-intercepts."
    ],
    "desmosExpressions": [
      "4/5*x-(6/7)*y=8/35+(1/10)*x",
      "y=(49/60)*x-4/15",
      "-98*x+120*y=-35",
      "y=(49/60)*x-7/24",
      "(-7/24)-(-4/15)"
    ],
    "why": "A linear system has no solution when its two lines are parallel but distinct: they must have the same slope and different y-intercepts. Simplify the given equation: (4/5)x − (6/7)y = 8/35 + (1/10)x. Subtract (1/10)x from both sides; since 4/5 − 1/10 = 7/10, this becomes (7/10)x − (6/7)y = 8/35. Multiply every term by 70 to clear the denominators: 49x − 60y = 16. Solving for y gives y = (49/60)x − 4/15, so the given line has slope 49/60 and y-intercept −4/15. For choice D, −98x + 120y = −35 becomes 120y = 98x − 35, or y = (49/60)x − 7/24. It has the same slope but a different y-intercept: (−7/24) − (−4/15) = −1/40, which is nonzero. Thus the lines are parallel and distinct, so they never intersect and the system has no solution. As a check, multiplying D's slope-intercept form by 120 recovers −98x + 120y = −35, while its unequal intercept confirms it is not the given line."
  },
  {
    "id": "extreme-sat1-24",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Equations in One Variable",
    "stem": "For integer constants p and w, the equation (x^2 - px + w)/(x - 2) = 0 has exactly one real solution. Which choice is not a possible value of w?",
    "choices": [
      {
        "id": "A",
        "text": "4"
      },
      {
        "id": "B",
        "text": "3"
      },
      {
        "id": "C",
        "text": "8"
      },
      {
        "id": "D",
        "text": "25"
      }
    ],
    "answer": "B",
    "answerText": "B — 3",
    "responseType": "choice",
    "desmos": [
      "To verify the impossible choice w = 3, open Desmos and enter the calculator expression `p^2 - 4*3`. A repeated root would require this expression to equal 0, or p^2 = 12; no integer p can satisfy that. Also enter `4 - 2*p + 3 = 0` to test whether x = 2 could be a root; this gives p = 3.5, not an integer. These are the two ways the rational equation could have exactly one solution, so w = 3 fails both.",
      "Check the other choices by graphing the corresponding rational functions, remembering that x = 2 is excluded: enter `y=(x^2+4*x+4)/(x-2)` (w = 4, p = -4), `y=(x^2-6*x+8)/(x-2)` (w = 8, p = 6), and `y=(x^2-10*x+25)/(x-2)` (w = 25, p = 10). Each has exactly one x-intercept in its domain: respectively x = -2, x = 4, and x = 5. The second graph also has a hole at x = 2, which is not a solution."
    ],
    "desmosExpressions": [
      "p^2 - 4*3",
      "4 - 2*p + 3 = 0",
      "y=(x^2+4*x+4)/(x-2)",
      "y=(x^2-6*x+8)/(x-2)",
      "y=(x^2-10*x+25)/(x-2)"
    ],
    "why": "The fraction equals 0 exactly when its numerator is 0, provided x ≠ 2. Thus the solutions are the real roots of x^2 - px + w, except that x = 2 must be excluded. For there to be exactly one solution, either the quadratic has a repeated real root other than 2, or it has two distinct real roots and one of them is 2 (so that excluding x = 2 leaves one). For w = 3, a repeated root would require discriminant p^2 - 4(3) = 0, or p^2 = 12, which no integer p satisfies. If 2 is a root, substituting x = 2 into the numerator gives 4 - 2p + 3 = 0, so p = 7/2, also not an integer. Therefore w = 3 cannot produce exactly one real solution. The other listed values are possible: w = 4 with p = -4 gives numerator (x + 2)^2 and the one solution x = -2; w = 8 with p = 6 gives numerator (x - 2)(x - 4), leaving x = 4 after excluding 2; and w = 25 with p = 10 gives numerator (x - 5)^2, leaving x = 5. Hence choice B is the value that is not possible."
  },
  {
    "id": "extreme-sat1-25",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Area and Volume",
    "stem": "Right circular cone A and right circular cone B are similar. The ratio of the lateral surface area of cone A to the lateral surface area of cone B is 25:9. If the volume of cone A is 500π cubic centimeters, which choice is the volume of cone B, in cubic centimeters?",
    "choices": [
      {
        "id": "A",
        "text": "180π"
      },
      {
        "id": "B",
        "text": "300π"
      },
      {
        "id": "C",
        "text": "2500π/27"
      },
      {
        "id": "D",
        "text": "108π"
      }
    ],
    "answer": "D",
    "answerText": "108π cubic centimeters",
    "responseType": "choice",
    "desmos": [
      "In the Desmos calculator, enter `sqrt(9/25)`. This gives `3/5`, the linear scale factor from cone A to cone B (area ratios are the squares of the linear scale factors).",
      "Enter `500*pi*(sqrt(9/25))^3` to scale cone A’s volume by the cube of the linear scale factor. Desmos simplifies the result to `108π` (approximately 339.29), so select D.",
      "As a check, enter `500*pi*(9/25)^(3/2)` and confirm it also evaluates to `108π`. This is the direct volume calculation using the area ratio raised to the 3/2 power."
    ],
    "desmosExpressions": [
      "sqrt(9/25)",
      "500*pi*(sqrt(9/25))^3",
      "500*pi*(9/25)^(3/2)"
    ],
    "why": "For similar cones, every length is multiplied by the same scale factor, surface areas are multiplied by the square of that factor, and volumes are multiplied by its cube. The lateral-surface-area ratio A:B is 25:9, so the length scale factor A:B is √25:√9 = 5:3. Therefore the scale factor from cone A to cone B is 3/5. The volume of cone B is 500π × (3/5)³ = 500π × 27/125 = 108π cubic centimeters. Check: cone B’s volume is 27/125 of cone A’s, so the corresponding area ratio is (27/125)^(2/3) = 9/25, giving A:B = 25:9 as stated. Thus choice D is correct."
  },
  {
    "id": "extreme-sat1-26",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "f(x) = a^x - b. The exponential function given above passes through the points (c, 20) and (3c, 1340), where a > 0 and a ≠ 1. Which choice is a possible value of b?",
    "choices": [
      {
        "id": "A",
        "text": "9"
      },
      {
        "id": "B",
        "text": "11"
      },
      {
        "id": "C",
        "text": "-11"
      },
      {
        "id": "D",
        "text": "-9"
      }
    ],
    "answer": "D",
    "answerText": "-9",
    "responseType": "choice",
    "desmos": [
      "In the Desmos calculator, enter `1340-20` to compute the difference between the two function values; the result is 1320.",
      "To solve for t = a^c graphically, enter `y=x^3-x-1320` and `y=0`. The intersection has x-coordinate 11, corresponding to t = 11.",
      "Verify that intersection with the calculator expression `11^3-11`; Desmos returns 1320.",
      "Use the first point to find b by entering `11-20`; the result is -9. As a final check, enter `11^3+9`, which returns 1340, matching the second point's y-coordinate."
    ],
    "desmosExpressions": [
      "1340-20",
      "y=x^3-x-1320",
      "y=0",
      "11^3-11",
      "11-20",
      "11^3+9"
    ],
    "why": "Because the points (c, 20) and (3c, 1340) lie on f(x) = a^x - b, they give a^c - b = 20 and a^(3c) - b = 1340. Let t = a^c. Then a^(3c) = (a^c)^3 = t^3. Subtract the first equation from the second to eliminate b: t^3 - t = 1340 - 20 = 1320. The positive value t = 11 satisfies this equation, since 11^3 - 11 = 1331 - 11 = 1320. It is the only positive solution: for 0 < t < 1, t^3 - t is negative, and for t > 1 the expression is strictly increasing. Now use t - b = 20: 11 - b = 20, so b = -9. Check in the original function values: a^c - b = 11 - (-9) = 20, and a^(3c) - b = 11^3 - (-9) = 1331 + 9 = 1340. Therefore choice D is correct."
  },
  {
    "id": "extreme-sat1-27",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Equations in One Variable",
    "stem": "f(x) = x + p\ng(x) = 3x² − qx + r\nThe functions f and g are given, where p is a positive integer and q and r are integers. If f(x) · g(x) = 3x³ + 4x² − 73x − 90 for all x, which choice is the value of p?",
    "choices": [
      {
        "id": "A",
        "text": "2"
      },
      {
        "id": "B",
        "text": "3"
      },
      {
        "id": "C",
        "text": "5"
      },
      {
        "id": "D",
        "text": "6"
      }
    ],
    "answer": "C",
    "answerText": "5",
    "responseType": "choice",
    "desmos": [
      "To check the coefficient condition for each answer choice, enter the exact list expression {-90/2-2*(3*2-4), -90/3-3*(3*3-4), -90/5-5*(3*5-4), -90/6-6*(3*6-4)} in a Desmos expression line. It returns {-49, -45, -73, -99}; compare with the required x-coefficient −73 to identify p = 5.",
      "For p = 5, enter y=(x+5)(3x^2-11x-18) in one expression line and y=3x^3+4x^2-73x-90 in another. The graphs coincide, visually confirming the polynomial identity.",
      "Use Desmos as a calculator to verify the non-graphable coefficient checks: enter 3*5-11 (which gives 4), -18-5*11 (which gives -73), and 5*(-18) (which gives -90). These match the x², x, and constant coefficients in the target polynomial."
    ],
    "desmosExpressions": [
      "{-90/2-2*(3*2-4), -90/3-3*(3*3-4), -90/5-5*(3*5-4), -90/6-6*(3*6-4)}",
      "y=(x+5)(3x^2-11x-18)",
      "y=3x^3+4x^2-73x-90",
      "3*5-11",
      "-18-5*11",
      "5*(-18)"
    ],
    "why": "Expand the product using f(x) = x + p and g(x) = 3x² − qx + r:\n\n(x + p)(3x² − qx + r) = 3x³ + (3p − q)x² + (r − pq)x + pr.\n\nSince this must equal 3x³ + 4x² − 73x − 90 for every x, corresponding coefficients must be equal. Thus 3p − q = 4, r − pq = −73, and pr = −90. The first equation gives q = 3p − 4. Since the answer choices give four possible p-values, test each in the other two equations, using r = −90/p from pr = −90. The expression r − pq becomes −90/p − p(3p − 4). For p = 2, 3, 5, and 6, this expression is respectively −49, −45, −73, and −99. Only p = 5 produces the required x-coefficient, −73. Then q = 3(5) − 4 = 11 and r = −90/5 = −18. Check by expansion: (x + 5)(3x² − 11x − 18) = 3x³ + 4x² − 73x − 90, exactly the given polynomial. Therefore p = 5, choice C."
  },
  {
    "id": "extreme-sat1-28",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Area and Volume",
    "stem": "Pyramid A is a right square pyramid with base side length 6 centimeters and height 4 centimeters. Pyramid B is similar to pyramid A. The total surface area of pyramid B (including its base) is 480 square centimeters. Which choice is the volume of pyramid B, in cubic centimeters?",
    "choices": [
      {
        "id": "A",
        "text": "240√5"
      },
      {
        "id": "B",
        "text": "48√5"
      },
      {
        "id": "C",
        "text": "120√5"
      },
      {
        "id": "D",
        "text": "600√5"
      }
    ],
    "answer": "A",
    "answerText": "240√5 cubic centimeters",
    "responseType": "choice",
    "desmos": [
      "In Desmos Calculator, enter `h_s = sqrt(4^2 + (6/2)^2)` to calculate the slant height of Pyramid A; it should return 5.",
      "Enter `SA_A = 6^2 + 4*(1/2*6*h_s)` to calculate Pyramid A's total surface area including its base; it should return 96. Then enter `k = sqrt(480/SA_A)` to get the linear scale factor from A to B, √5 (about 2.236).",
      "For the calculator-only volume scaling, enter `V_B = (1/3*6^2*4)*k^3` (equivalently, enter `48*(sqrt(480/96))^3`). Desmos gives about 536.656, which is 240√5; select A."
    ],
    "desmosExpressions": [
      "h_s = sqrt(4^2 + (6/2)^2)",
      "SA_A = 6^2 + 4*(1/2*6*h_s)",
      "k = sqrt(480/SA_A)",
      "V_B = (1/3*6^2*4)*k^3",
      "48*(sqrt(480/96))^3"
    ],
    "why": "First find the total surface area and volume of Pyramid A. The slant height of each triangular face is the hypotenuse of a right triangle with legs 4 (the pyramid's height) and 3 (half the 6-centimeter base side), so the slant height is √(4² + 3²) = 5 centimeters. The four triangular faces have total area 4(½·6·5) = 60 square centimeters; adding the 6² = 36 square-centimeter base gives Pyramid A a total surface area of 96 square centimeters. Since similar solids' surface areas scale by the square of their linear scale factor, the linear scale factor from A to B is √(480/96) = √5. Pyramid A's volume is (1/3)(6²)(4) = 48 cubic centimeters. Volumes scale by the cube of the linear factor, so Pyramid B's volume is 48(√5)³ = 240√5 cubic centimeters. This is choice A. Check: the scale factor cubed is 5√5, and 48·5√5 = 240√5; the implied surface-area multiplier is (√5)² = 5, giving 96·5 = 480 as required."
  },
  {
    "id": "extreme-sat1-29",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in One Variable",
    "stem": "Consider the equation ((k - 2)/4)(3x - 8) + 5 = (3(k - 2)/4)x + 1. If k is a constant and the equation has at least one solution, how many solutions does the equation have?",
    "choices": [
      {
        "id": "A",
        "text": "No solutions"
      },
      {
        "id": "B",
        "text": "Exactly one solution"
      },
      {
        "id": "C",
        "text": "Exactly two solutions"
      },
      {
        "id": "D",
        "text": "Infinitely many solutions"
      }
    ],
    "answer": "D",
    "answerText": "Infinitely many solutions",
    "responseType": "choice",
    "desmos": [
      "In Desmos, define the two sides as functions of x and k by entering the first two expressions below. Enter `k=4` to create a slider and set it to 4.",
      "Enter the third expression below. At k=4, it simplifies to `y=0` for every x; equivalently, the two side functions overlap for all x. This confirms infinitely many solutions. The final expression is a calculator check of the remaining condition after canceling the identical x-terms; it evaluates to 0 at k=4."
    ],
    "desmosExpressions": [
      "L(x,k)=((k-2)/4)*(3x-8)+5",
      "R(x,k)=(3*(k-2)/4)*x+1",
      "D(x,k)=L(x,k)-R(x,k)",
      "k=4",
      "8-2*4"
    ],
    "why": "Distribute the factor (k - 2)/4 on the left: ((k - 2)/4)(3x - 8) + 5 = (3(k - 2)/4)x - 2(k - 2) + 5. The right side is (3(k - 2)/4)x + 1. The x-terms have exactly the same coefficient, so subtracting them from both sides leaves -2(k - 2) + 5 = 1. Solving gives -2k + 9 = 1, so k = 4. Since the question states that the equation has at least one solution, this is the required value of k. Substitute k = 4 into the original equation: (2/4)(3x - 8) + 5 = (6/4)x + 1, which simplifies to (3/2)x + 1 = (3/2)x + 1. This identity is true for every real x, so the equation has infinitely many solutions (choice D)."
  },
  {
    "id": "extreme-sat1-30",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in One Variable",
    "stem": "The equation (a − 3)(2x − 5) + b = (2a − 6)x + 7, where a and b are constants, has no solutions. Which choice correctly identifies which statements must be true? I. b ≠ 5a − 8 II. a ≠ 3 III. b ≠ 7",
    "choices": [
      {
        "id": "A",
        "text": "None"
      },
      {
        "id": "B",
        "text": "I only"
      },
      {
        "id": "C",
        "text": "I and II only"
      },
      {
        "id": "D",
        "text": "I and III only"
      }
    ],
    "answer": "B",
    "answerText": "I only",
    "responseType": "choice",
    "desmos": [
      "Open the Desmos Graphing Calculator. Enter y=(a-3)(2x-5)+b and y=(2a-6)x+7. Create sliders for a and b if Desmos prompts you; these plot the two sides of the original equation as functions of x.",
      "For a direct calculator check of the no-solution condition, enter b-(5a-8). With sliders, this expression is zero exactly when the two plotted lines coincide (the equation has solutions for every x); any nonzero value means the parallel lines have no intersection. This matches the algebraic requirement b ≠ 5a-8.",
      "To test whether statement II is required, substitute a=3 and b=0 in the original sides: enter y=(3-3)(2x-5)+0 and y=(2*3-6)x+7. The graphs are y=0 and y=7, distinct parallel lines, confirming no solutions despite a=3.",
      "To test whether statement III is required, substitute a=2 and b=7: enter y=(2-3)(2x-5)+7 and y=(2*2-6)x+7. The graphs are y=-2x+12 and y=-2x+7, again distinct parallel lines, confirming no solutions despite b=7."
    ],
    "desmosExpressions": [
      "y=(a-3)(2x-5)+b",
      "y=(2a-6)x+7",
      "b-(5a-8)",
      "y=(3-3)(2x-5)+0",
      "y=(2*3-6)x+7",
      "y=(2-3)(2x-5)+7",
      "y=(2*2-6)x+7"
    ],
    "why": "Expand the left side: (a − 3)(2x − 5) + b = (2a − 6)x − 5a + 15 + b. The right side is (2a − 6)x + 7. The x-terms are identical and cancel, leaving the condition −5a + 15 + b = 7, or b = 5a − 8. If that equality holds, every value of x satisfies the equation; if it does not hold, no value of x satisfies it. Therefore, the given fact that the equation has no solutions requires b ≠ 5a − 8, so statement I must be true. Statements II and III do not have to be true. For II, let a = 3 and b = 0: the equation becomes 0 = 7, so it has no solutions even though a = 3. For III, let a = 2 and b = 7: the equation becomes −2x + 12 = −2x + 7, which is impossible, so it has no solutions even though b = 7. Thus only statement I must be true, choice B. These examples also verify that II and III are not required."
  },
  {
    "id": "extreme-sat1-31",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in Two Variables",
    "stem": "5x − 7y = −1\n−20x + 28y = 4\nFor any real number r, which choice gives a point that lies on the graph of both equations?",
    "choices": [
      {
        "id": "A",
        "text": "(3r + 2, (15r + 11)/7)"
      },
      {
        "id": "B",
        "text": "(3r − 2, (15r + 11)/7)"
      },
      {
        "id": "C",
        "text": "(3r + 2, (15r + 10)/7)"
      },
      {
        "id": "D",
        "text": "((7r + 1)/5, r)"
      }
    ],
    "answer": "A",
    "answerText": "A — (3r + 2, (15r + 11)/7)",
    "responseType": "choice",
    "desmos": [
      "In Desmos Graphing Calculator, enter `5x - 7y = -1` and `-20x + 28y = 4`. The two displayed lines coincide, confirming the equations are equivalent.",
      "Enter `A(r) = (3r + 2, (15r + 11)/7)` and create the slider for r. Move the slider: the point remains on the coincident line for different values of r.",
      "For an exact algebraic check in the Desmos expression list, enter `5*(3r+2)-7*((15r+11)/7)`; it simplifies to `-1` for every r. You can likewise enter `-20*(3r+2)+28*((15r+11)/7)`; it simplifies to `4`."
    ],
    "desmosExpressions": [
      "5x - 7y = -1",
      "-20x + 28y = 4",
      "A(r) = (3r + 2, (15r + 11)/7)",
      "5*(3r+2)-7*((15r+11)/7)",
      "-20*(3r+2)+28*((15r+11)/7)"
    ],
    "why": "First notice that multiplying the first equation, 5x − 7y = −1, by −4 gives −20x + 28y = 4. Therefore, both equations describe the same line, so it is enough to check which choice satisfies the first equation. For choice A, substitute x = 3r + 2 and y = (15r + 11)/7 into 5x − 7y: 5(3r + 2) − 7((15r + 11)/7) = 15r + 10 − (15r + 11) = −1. This identity is true for every real r, so A always lies on the line. Because the second equation is exactly −4 times the first, the point satisfies that equation as well. To verify the other choices, B gives 5(3r − 2) − 7((15r + 11)/7) = −21; C gives 5(3r + 2) − 7((15r + 10)/7) = 0; and D gives 5((7r + 1)/5) − 7r = 1. None of those equals −1, so A is the only correct choice."
  },
  {
    "id": "extreme-sat1-32",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in Two Variables",
    "stem": "A snack shop buys almonds in 12-ounce bags and cashews in 1.5-pound bags. Each bag of almonds costs $5.40, and each bag of cashews costs $12. The shop buys a total of 18 pounds of nuts and spends $138. Which choice is the number of bags of almonds the shop buys? (1 pound = 16 ounces)",
    "choices": [
      {
        "id": "A",
        "text": "7"
      },
      {
        "id": "B",
        "text": "10"
      },
      {
        "id": "C",
        "text": "17"
      },
      {
        "id": "D",
        "text": "24"
      }
    ],
    "answer": "B",
    "answerText": "10 bags of almonds (choice B).",
    "responseType": "choice",
    "desmos": [
      "Let x represent almond bags and y represent cashew bags. In the Desmos Graphing Calculator, enter the weight equation `0.75x+1.5y=18`.",
      "Add the cost equation `5.4x+12y=138`. Select the intersection of the two lines; it is (10, 7), meaning 10 almond bags and 7 cashew bags.",
      "Use the calculator expressions `0.75*10+1.5*7` and `5.4*10+12*7` to check the intersection: they evaluate to 18 pounds and 138 dollars, respectively."
    ],
    "desmosExpressions": [
      "0.75x+1.5y=18",
      "5.4x+12y=138",
      "0.75*10+1.5*7",
      "5.4*10+12*7"
    ],
    "why": "Let a be the number of almond bags and c be the number of cashew bags. Convert the almond bag size to pounds: 12 ounces ÷ 16 = 0.75 pound per bag. The total-weight condition is 0.75a + 1.5c = 18. Multiplying by 4 gives 3a + 6c = 72, or a + 2c = 24, so a = 24 − 2c. The cost condition is 5.40a + 12c = 138. Substitute a = 24 − 2c: 5.40(24 − 2c) + 12c = 138. Then 129.6 − 10.8c + 12c = 138, so 1.2c = 8.4 and c = 7. Thus a = 24 − 2(7) = 10. Check: the weight is 10(0.75) + 7(1.5) = 7.5 + 10.5 = 18 pounds, and the cost is 10($5.40) + 7($12) = $54 + $84 = $138. Therefore, the shop buys 10 bags of almonds, choice B."
  },
  {
    "id": "extreme-sat1-33",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Area and Volume",
    "stem": "Rectangular prism A has edge lengths x, x + 2, and x + 4, where x is a positive constant. The surface area of prism A is 208 cm². Rectangular prism B is similar to prism A and has surface area 468 cm². Which choice is the volume of prism B, in cubic centimeters?",
    "choices": [
      {
        "id": "A",
        "text": "432"
      },
      {
        "id": "B",
        "text": "576"
      },
      {
        "id": "C",
        "text": "648"
      },
      {
        "id": "D",
        "text": "864"
      }
    ],
    "answer": "C",
    "answerText": "648 cubic centimeters (choice C)",
    "responseType": "choice",
    "desmos": [
      "Open the Desmos Graphing Calculator and enter y = 2*(x*(x+2) + x*(x+4) + (x+2)*(x+4)) to graph prism A's surface area as a function of x. Enter y = 208 as a second expression. The intersection occurs at x = 4 (the other algebraic root is −8, which is excluded because x is positive).",
      "For the remaining arithmetic, enter sqrt(468/208) in an expression line; Desmos returns 1.5, the linear scale factor. Then enter 192*(sqrt(468/208))^3; Desmos returns 648, the volume of prism B. This calculator expression handles the surface-area ratio and volume scaling directly.",
      "As an optional check, enter 2*(6*9 + 6*12 + 9*12) to confirm prism B's surface area is 468, and 6*9*12 to confirm its volume is 648."
    ],
    "desmosExpressions": [
      "y = 2*(x*(x+2) + x*(x+4) + (x+2)*(x+4))",
      "y = 208",
      "sqrt(468/208)",
      "192*(sqrt(468/208))^3",
      "2*(6*9 + 6*12 + 9*12)",
      "6*9*12"
    ],
    "why": "The surface area of a rectangular prism with dimensions x, x + 2, and x + 4 is 2 times the sum of the areas of its three distinct face pairs: 2[x(x + 2) + x(x + 4) + (x + 2)(x + 4)]. Set this equal to 208. Expanding gives 6x² + 24x + 16 = 208, so 6x² + 24x − 192 = 0, or x² + 4x − 32 = 0. Factoring gives (x + 8)(x − 4) = 0. Since x is positive, x = 4, and prism A's dimensions are 4, 6, and 8 cm. Its volume is 4 · 6 · 8 = 192 cm³. For similar prisms, surface areas scale by the square of the linear scale factor. Thus the linear scale factor from A to B is √(468/208) = √(9/4) = 3/2. Volumes scale by the cube of the linear scale factor, so prism B's volume is 192(3/2)³ = 192 · 27/8 = 648 cm³, choice C. Check: scaling A's dimensions by 3/2 gives B dimensions 6, 9, and 12 cm. Their surface area is 2(6·9 + 6·12 + 9·12) = 2(54 + 72 + 108) = 468 cm², as given; their volume is 6·9·12 = 648 cm³."
  },
  {
    "id": "extreme-sat1-34",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Area and Volume",
    "stem": "A right square pyramid has a square base with area 196 square inches and volume 1,372 cubic inches. Which choice gives the area, in square inches, of one of the pyramid’s triangular faces?",
    "choices": [
      {
        "id": "A",
        "text": "49√10"
      },
      {
        "id": "B",
        "text": "98√10"
      },
      {
        "id": "C",
        "text": "147√10"
      },
      {
        "id": "D",
        "text": "49√5"
      }
    ],
    "answer": "A",
    "answerText": "49√10 square inches",
    "responseType": "choice",
    "desmos": [
      "In the Desmos Calculator, enter `3*1372/196` to compute the pyramid's vertical height from the volume formula; the result is 21.",
      "Enter `sqrt(21^2+(sqrt(196)/2)^2)` to calculate the slant height from the apex to the midpoint of a base edge; this is √490 = 7√10 (about 22.136).",
      "Enter `0.5*sqrt(196)*sqrt(21^2+(sqrt(196)/2)^2)` to calculate the triangular face area; it evaluates to about 154.919, equal to 49√10, choice A.",
      "As a substitution check, enter `(sqrt(196)*sqrt(21^2+(sqrt(196)/2)^2))/2` and compare it with `49*sqrt(10)`; both expressions give the same area."
    ],
    "desmosExpressions": [
      "3*1372/196",
      "sqrt(21^2+(sqrt(196)/2)^2)",
      "0.5*sqrt(196)*sqrt(21^2+(sqrt(196)/2)^2)",
      "49*sqrt(10)"
    ],
    "why": "The square base has area 196, so its side length is √196 = 14 inches. Use the pyramid volume formula V = (1/3)Bh, where B is the base area and h is the vertical height: 1,372 = (1/3)(196)h. Thus h = 3(1,372)/196 = 21 inches. In a right square pyramid, the apex is directly above the center of the base. The slant height of a triangular face runs from the apex to the midpoint of one base edge, so the horizontal leg of the relevant right triangle is half the side length, 14/2 = 7. By the Pythagorean theorem, the face's slant height is ℓ = √(21² + 7²) = √490 = 7√10 inches. The area of that triangular face is (1/2)(base)(slant height) = (1/2)(14)(7√10) = 49√10 square inches, which is choice A. Check: substituting h = 21 into the volume formula gives (1/3)(196)(21) = 1,372, as required. Also, the computed face area is (1/2)(14)(√(21² + 7²)) = 49√10, matching choice A exactly."
  },
  {
    "id": "extreme-sat1-35",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Ratios, Rates, Proportional Relationships, and Units",
    "stem": "A car's fuel efficiency is 32 miles per gallon. Using the conversions 1 mile = 1.61 kilometers and 1 gallon = 3.79 liters, which choice is closest to the car's fuel consumption in liters per 100 kilometers?",
    "choices": [
      {
        "id": "A",
        "text": "11.8"
      },
      {
        "id": "B",
        "text": "13.6"
      },
      {
        "id": "C",
        "text": "7.4"
      },
      {
        "id": "D",
        "text": "19.1"
      }
    ],
    "answer": "C",
    "answerText": "C — 7.4 liters per 100 kilometers.",
    "responseType": "choice",
    "desmos": [
      "In the Desmos Graphing Calculator, enter y=(3.79/(32*1.61))*x. Here x represents kilometers traveled and y represents liters of fuel consumed, with the given mileage and conversions incorporated into the rate.",
      "Enter x=100 and read the corresponding y-value (or evaluate the expression at x=100): y≈7.356 liters for 100 kilometers.",
      "For a direct calculator check, enter 3.79*100/(32*1.61). Desmos returns approximately 7.356, which is closest to choice C, 7.4."
    ],
    "desmosExpressions": [
      "y=(3.79/(32*1.61))*x",
      "x=100",
      "3.79*100/(32*1.61)"
    ],
    "why": "Convert the car's mileage into liters per 100 kilometers by following the units. First, 100 kilometers is 100 ÷ 1.61 ≈ 62.11 miles. At 32 miles per gallon, the car uses 62.11 ÷ 32 ≈ 1.941 gallons to travel that distance. Convert gallons to liters: 1.941 × 3.79 ≈ 7.356 liters. Equivalently, combine the conversions in one expression: (100 ÷ 1.61 ÷ 32) × 3.79 = 7.356... liters per 100 kilometers. Among the choices, 7.4 is closest, so the correct choice is C. As an independent check, the car travels (32 × 1.61) ÷ 3.79 ≈ 13.59 kilometers per liter; 100 ÷ 13.59 ≈ 7.36 liters per 100 kilometers, confirming C."
  },
  {
    "id": "extreme-sat1-36",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in Two Variables",
    "stem": "Lines p and q are perpendicular and intersect at the point (-1, 4). Line p has equation y = kx + 4 + k, where k is a nonzero constant. Which point lies on line q?",
    "choices": [
      {
        "id": "A",
        "text": "(-1 + 3k, 7)"
      },
      {
        "id": "B",
        "text": "(-1 - 3k, 1)"
      },
      {
        "id": "C",
        "text": "(-1 + 3k, 1)"
      },
      {
        "id": "D",
        "text": "(2k - 1, 1)"
      }
    ],
    "answer": "C",
    "answerText": "(-1 + 3k, 1)",
    "responseType": "choice",
    "desmos": [
      "In the Desmos Graphing Calculator, enter `k=2` to create a sample nonzero value for the parameter, then enter `y=4-(x+1)/k`. This graphs line q through (-1, 4) with slope -1/k; the algebra below establishes the result for every nonzero k, not just the sample slider value.",
      "To test choice C, enter `(-1+3k,1)` as a point. With the k slider at any nonzero value, the point should lie on the graphed line q.",
      "For a direct calculator check, enter `4-((-1+3k)+1)/k`. Desmos simplifies/evaluates this q-line y-value at choice C's x-coordinate to 1 for k ≠ 0, matching the point's y-coordinate.",
      "As a slope check, enter `k*(-1/k)` in the calculator; it evaluates to -1 for k ≠ 0, confirming the two slopes are negative reciprocals."
    ],
    "desmosExpressions": [
      "k=2",
      "y=4-(x+1)/k",
      "(-1+3k,1)",
      "4-((-1+3k)+1)/k",
      "k*(-1/k)"
    ],
    "why": "In the equation of line p, y = kx + 4 + k, the slope is k. Since p and q are perpendicular, the slope of q is the negative reciprocal, -1/k (which is defined because k is nonzero). Line q passes through (-1, 4), so its point-slope equation is y - 4 = (-1/k)(x + 1). Test choice C, whose coordinates are (-1 + 3k, 1): its x-coordinate is 3k units to the right of -1, so the change in y on q is (-1/k)(3k) = -3. Starting from y = 4 gives y = 4 - 3 = 1, exactly the point's y-coordinate. Thus C lies on q. As a check, choices A and B have x-offsets 3k and -3k from -1, which would give y-values 1 and 7, respectively; their listed y-values do not match. Choice D has x-offset 2k, which gives y = 4 - 2 = 2, not 1. Therefore C is the only matching choice."
  },
  {
    "id": "extreme-sat1-37",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Percentages",
    "stem": "In a lab, the concentrations of three solutions D, E, and F are d parts per million, e parts per million, and f parts per million, respectively. If the concentration of solution D is 125% of the concentration of solution F, and the concentration of solution F is 0.006% of the concentration of solution E, which expression represents the value of d + e in terms of f?",
    "choices": [
      {
        "id": "A",
        "text": "(200,015f)/12"
      },
      {
        "id": "B",
        "text": "(200,005f)/12"
      },
      {
        "id": "C",
        "text": "(50,005f)/3"
      },
      {
        "id": "D",
        "text": "(200,015f)/4"
      }
    ],
    "answer": "A",
    "answerText": "(200,015f)/12",
    "responseType": "choice",
    "desmos": [
      "For a numerical check of the coefficient, enter `1.25 + 1/0.00006` in a Desmos expression line. It evaluates to 16667.916666..., which is the coefficient 200015/12. You can also enter `200015/12` to compare the exact fractional form.",
      "To check the relationship graphically, enter `y=1.25x+x/0.00006` and `y=(200015/12)x`. The two lines overlap, confirming that d+e equals (200015/12)f for any value of f.",
      "For a concrete substitution check, enter `1.25*12+12/0.00006` and `(200015*12)/12`. Both evaluate to 200015; here x (or f) is 12."
    ],
    "desmosExpressions": [
      "1.25 + 1/0.00006",
      "200015/12",
      "y=1.25x+x/0.00006",
      "y=(200015/12)x",
      "1.25*12+12/0.00006",
      "(200015*12)/12"
    ],
    "why": "Translate each percent into a multiplier. Since D is 125% of F, d = 1.25f = (5/4)f. Since F is 0.006% of E, write the percent as a decimal: 0.006% = 0.00006. Thus f = 0.00006e, so e = f/0.00006 = (50,000/3)f. Add the two concentrations: d + e = (5/4)f + (50,000/3)f. Using denominator 12 gives (15/12)f + (200,000/12)f = (200,015/12)f, which is choice A. Check by choosing f = 12: then d = 15, and e = 12/0.00006 = 200,000, so d + e = 200,015. Choice A gives (200,015 × 12)/12 = 200,015, confirming the result."
  },
  {
    "id": "extreme-sat1-38",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "One-Variable Data Distributions",
    "stem": "Data set A consists of 15 positive integers. The mean of data set A is 8, and the median of data set A is 7. Data set B consists of the 5 largest integers from data set A. Which choice is the maximum possible value of the mean of data set B?",
    "choices": [
      {
        "id": "A",
        "text": "18"
      },
      {
        "id": "B",
        "text": "88/5"
      },
      {
        "id": "C",
        "text": "92/5"
      },
      {
        "id": "D",
        "text": "20"
      }
    ],
    "answer": "C",
    "answerText": "92/5 (18.4)",
    "responseType": "choice",
    "desmos": [
      "Open the Desmos Graphing Calculator and enter the arithmetic expression `15*8` to confirm the total of all 15 integers is 120. Then enter `7*1+3*7` to calculate the smallest possible sum of the first 10 sorted values: seven positive integers of at least 1, followed by the median value 7 and two values at least 7.",
      "Enter `(15*8-(7*1+3*7))/5` in a new expression line. Desmos evaluates this to 18.4, the upper bound on the mean of the five largest values.",
      "To check attainability, enter the list `L=[1,1,1,1,1,1,1,7,7,7,7,7,7,7,64]`. Enter `mean(L)` and `median(L)` to verify the full list has mean 8 and median 7. The five largest entries are 7, 7, 7, 7, and 64; enter `(7+7+7+7+64)/5` to verify their mean is 18.4."
    ],
    "desmosExpressions": [
      "15*8",
      "7*1+3*7",
      "(15*8-(7*1+3*7))/5",
      "L=[1,1,1,1,1,1,1,7,7,7,7,7,7,7,64]",
      "mean(L)",
      "median(L)",
      "(7+7+7+7+64)/5"
    ],
    "why": "Sort the 15 values of data set A from least to greatest as x₁ ≤ x₂ ≤ ⋯ ≤ x₁₅. Since their mean is 8, their total is 15 × 8 = 120. The median condition gives x₈ = 7. Thus x₁ through x₇ are positive integers no greater than 7, so their sum is at least 7. Also, x₈, x₉, and x₁₀ are each at least 7, so those three values sum to at least 21. Therefore, the first 10 values sum to at least 7 + 21 = 28. The five largest values (x₁₁ through x₁₅) consequently have sum at most 120 − 28 = 92, and their mean is at most 92/5. This bound is attainable: take the sorted data set 1, 1, 1, 1, 1, 1, 1, 7, 7, 7, 7, 7, 7, 7, 64. Its sum is 120, so its mean is 8, and its eighth value is 7, so its median is 7. Its five largest values sum to 7 + 7 + 7 + 7 + 64 = 92, with mean 92/5. Hence the maximum is 92/5, choice C."
  },
  {
    "id": "extreme-sat1-39",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Right Triangles and Trigonometry",
    "stem": "Figure not drawn to scale. In the figure, point B is 6 units above the ground directly above point D, and AD = 18. The tower stands vertically on the ground at C, to the left of D. The line from B to the top T of the tower makes a 60° angle with the horizontal through B, and the line from T to A makes a 30° angle with the ground. What is the height h of the tower?",
    "choices": [
      {
        "id": "A",
        "text": "9√3 − 3"
      },
      {
        "id": "B",
        "text": "9√3"
      },
      {
        "id": "C",
        "text": "9√3 − 6"
      },
      {
        "id": "D",
        "text": "6√3 − 3"
      }
    ],
    "answer": "A",
    "answerText": "9√3 − 3 units",
    "responseType": "choice",
    "desmos": [
      "Let the horizontal axis represent the tower height h and the vertical axis represent CD. Enter y = (x − 6)/sqrt(3), which is the 60°-triangle relationship CD = (h − 6)/√3.",
      "Enter y = sqrt(3)x − 18, which follows from CA = CD + 18 = √3h. Find the intersection of the two lines; its x-coordinate is h = 9√3 − 3 (approximately 12.588), and its y-coordinate is CD.",
      "For an exact calculator check, enter (18sqrt(3) − 6)/2. This simplifies to 9sqrt(3) − 3, the tower height."
    ],
    "desmosExpressions": [
      "y = (x - 6)/sqrt(3)",
      "y = sqrt(3)x - 18",
      "(18sqrt(3) - 6)/2"
    ],
    "why": "Let x = CD, the horizontal distance from the tower's base C to D. Since B is 6 units above the ground, the vertical rise from B to the tower top T is h − 6. In the right triangle formed by B, C, and T, the angle at B is 60°, so tan 60° = (h − 6)/x. Therefore x = (h − 6)/√3.\n\nThe horizontal distance from the tower base C to A is CA = CD + DA = x + 18. In the right triangle formed by C, T, and A, the angle at A is 30°, so tan 30° = h/(x + 18). Since tan 30° = 1/√3, this gives x + 18 = √3h. Substitute x = (h − 6)/√3: (h − 6)/√3 + 18 = √3h. Multiply both sides by √3 to get h − 6 + 18√3 = 3h. Rearranging gives 18√3 − 6 = 2h, so h = 9√3 − 3. This is choice A.\n\nCheck by substitution: with h = 9√3 − 3, x = (h − 6)/√3 = 9 − 3√3, so CA = x + 18 = 27 − 3√3 = √3h. Thus h/CA = 1/√3, as required for a 30° angle. Also, (h − 6)/x = √3, as required for a 60° angle. Both given angle relationships are satisfied."
  },
  {
    "id": "extreme-sat1-40",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Right Triangles and Trigonometry",
    "stem": "Triangle PQR is inscribed in a circle with radius 65. The length of PQ is 130, and the length of PR is 126. Which choice equals QR/PR?",
    "choices": [
      {
        "id": "A",
        "text": "8/63"
      },
      {
        "id": "B",
        "text": "16/65"
      },
      {
        "id": "C",
        "text": "16/63"
      },
      {
        "id": "D",
        "text": "32/63"
      }
    ],
    "answer": "C",
    "answerText": "16/63",
    "responseType": "choice",
    "desmos": [
      "To visualize why the triangle is right, enter x^2+y^2=65^2 to graph the circle centered at the origin with radius 65. Add the points (-65,0) and (65,0); they are endpoints of a diameter of length 130, matching PQ. By Thales' theorem, the angle at R is 90°.",
      "In the Desmos calculator, enter sqrt(130^2-126^2). It returns 32, the missing leg QR from the Pythagorean theorem.",
      "Then enter 32/126 (or sqrt(130^2-126^2)/126) to compute QR/PR. Desmos simplifies the ratio to 16/63, choice C."
    ],
    "desmosExpressions": [
      "x^2+y^2=65^2",
      "(-65,0)",
      "(65,0)",
      "sqrt(130^2-126^2)",
      "32/126",
      "sqrt(130^2-126^2)/126"
    ],
    "why": "Since the circle has radius 65, its diameter is 2(65) = 130. Thus PQ, whose length is 130, is a diameter of the circle. An angle inscribed in a semicircle is a right angle, so triangle PQR is right-angled at R and PQ is its hypotenuse. By the Pythagorean theorem, QR² + PR² = PQ², so QR² = 130² − 126² = (130 − 126)(130 + 126) = 4·256 = 1024. Therefore QR = 32. The requested ratio is QR/PR = 32/126 = 16/63, which is choice C. Check: 32² + 126² = 1024 + 15876 = 16900 = 130², so the computed side length satisfies the right-triangle relationship."
  },
  {
    "id": "extreme-sat1-41",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "For the parabola y = f(x) = ax^2 + bx + c, a, b, and c are constants. The x-intercepts of the parabola are at (k − 1, 0) and (2k + 5, 0). If f(3) = f(17), which choice is the value of k?",
    "choices": [
      {
        "id": "A",
        "text": "2"
      },
      {
        "id": "B",
        "text": "10/3"
      },
      {
        "id": "C",
        "text": "12"
      },
      {
        "id": "D",
        "text": "16/3"
      }
    ],
    "answer": "D",
    "answerText": "16/3",
    "responseType": "choice",
    "desmos": [
      "To visualize the symmetry condition, enter the difference of the two factored function values using x as the variable representing k: y = (3 − (x − 1))(3 − (2x + 5)) − (17 − (x − 1))(17 − (2x + 5)). The x-intercept of this graph is the value of k that makes f(3) − f(17) equal zero.",
      "Read the x-coordinate where the graph crosses y = 0; it is x = 16/3. That gives k = 16/3, choice D.",
      "For a direct calculator check (rather than a graph), enter (3 − 13/3)*(3 − 47/3) − (17 − 13/3)*(17 − 47/3). Desmos evaluates it to 0, confirming that the two factored function values match for the roots obtained at k = 16/3."
    ],
    "desmosExpressions": [
      "y=(3-(x-1))*(3-(2*x+5))-(17-(x-1))*(17-(2*x+5))",
      "(3-13/3)*(3-47/3)-(17-13/3)*(17-47/3)"
    ],
    "why": "Because the graph is a parabola and 3 and 17 are distinct inputs with equal output, those x-values lie the same distance from the parabola's axis of symmetry. The axis is therefore halfway between them: (3 + 17)/2 = 10. The x-intercepts are k − 1 and 2k + 5, so their midpoint—the axis of symmetry—is [(k − 1) + (2k + 5)]/2 = (3k + 4)/2. Set this equal to 10: (3k + 4)/2 = 10, so 3k + 4 = 20, 3k = 16, and k = 16/3. Algebraic check: since the roots are r1 = k − 1 and r2 = 2k + 5, f(x) = a(x − r1)(x − r2). For a ≠ 0, f(3) = f(17) requires (3 − r1)(3 − r2) = (17 − r1)(17 − r2). Expanding and canceling the shared product term gives 14(r1 + r2) = 280, so r1 + r2 = 20. Since r1 + r2 = 3k + 4, this again gives k = 16/3. Substitution check: at k = 16/3, the roots are 13/3 and 47/3, whose midpoint is 10. Moreover, (3 − 13/3)(3 − 47/3) = 152/9 and (17 − 13/3)(17 − 47/3) = 152/9, so the parabola has equal values at x = 3 and x = 17. Thus choice D is correct."
  },
  {
    "id": "extreme-sat1-42",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Functions",
    "stem": "A tutoring service offers two billing plans. Plan A charges a flat fee of $50 for up to the first 60 minutes. From 60 to 120 minutes, the cost increases at a rate of $21 per hour. For any time beyond 120 minutes, additional time costs $15 per hour. Plan B has no flat fee and charges $0.65 per minute for the first 80 minutes, then $0.30 per minute for each additional minute after 80 minutes. At how many minutes of tutoring will the two plans have the same total cost?",
    "choices": [
      {
        "id": "A",
        "text": "240"
      },
      {
        "id": "B",
        "text": "260"
      },
      {
        "id": "C",
        "text": "280"
      },
      {
        "id": "D",
        "text": "300"
      }
    ],
    "answer": "B",
    "answerText": "260 minutes",
    "responseType": "choice",
    "desmos": [
      "In Desmos, enter A(x)={0<=x<=60:50,60<x<=120:50+0.35(x-60),x>120:71+0.25(x-120)} to represent Plan A in dollars for x minutes.",
      "On the next line, enter B(x)={0<=x<=80:0.65x,x>80:52+0.30(x-80)} to represent Plan B. The two graphs intersect at x=260; click or tap the intersection to see its coordinates, (260,106).",
      "To calculate the candidate directly without relying on a graph, enter (41-28)/(0.30-0.25). Desmos returns 260, the solution of 41+0.25x=28+0.30x for the applicable tiers.",
      "Verify the costs at that minute by entering A(260) and B(260) on separate lines; each evaluates to 106 dollars."
    ],
    "desmosExpressions": [
      "A(x)={0<=x<=60:50,60<x<=120:50+0.35(x-60),x>120:71+0.25(x-120)}",
      "B(x)={0<=x<=80:0.65x,x>80:52+0.30(x-80)}",
      "(41-28)/(0.30-0.25)",
      "A(260)",
      "B(260)"
    ],
    "why": "Convert Plan A's hourly rates to per-minute rates: $21 per hour is $0.35 per minute, and $15 per hour is $0.25 per minute. At 120 minutes, Plan A costs $50 + 60($0.35) = $71. Thus, for t > 120, Plan A costs 71 + 0.25(t - 120) = 41 + 0.25t. Plan B costs $0.65(80) = $52 for its first 80 minutes, so for t > 80 it costs 52 + 0.30(t - 80) = 28 + 0.30t. Set the plans equal: 41 + 0.25t = 28 + 0.30t. Subtracting 28 and 0.25t gives 13 = 0.05t, so t = 260 minutes. This lies beyond both breakpoints (120 and 80 minutes), so the formulas used are valid. Check by substitution: Plan A costs $50 + 60($0.35) + 140($0.25) = $106 at 260 minutes; Plan B costs 80($0.65) + 180($0.30) = $106. Both totals match, so choice B is correct."
  },
  {
    "id": "extreme-sat1-43",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Circles",
    "stem": "In the figure, a circle has center O and tangent line ℓ touches it at A. Points B and C lie on the circle, and radii OB, OC, and OA are shown. The minor arcs BC and CA measure (2x + 30)° and (4x + 50)°, respectively. The obtuse angle formed at A by line ℓ and chord AB measures (x + 100)°. Which choice gives x?",
    "choices": [
      {
        "id": "A",
        "text": "10"
      },
      {
        "id": "B",
        "text": "15"
      },
      {
        "id": "C",
        "text": "30"
      },
      {
        "id": "D",
        "text": "32.5"
      }
    ],
    "answer": "A",
    "answerText": "10 (choice A)",
    "responseType": "choice",
    "desmos": [
      "In the Desmos Graphing Calculator, enter `y=x+100` for the labeled obtuse angle and `y=(360-((2x+30)+(4x+50)))/2` for half the complementary major arc. Click the intersection; it is (10, 110), so x = 10.",
      "For an exact check, enter `2*10+30` and `4*10+50`; the minor arcs BC and CA are 50° and 90°. Enter `360-(50+90)` to get the major arc BA, 220°.",
      "Enter `220/2` and `10+100` on separate calculator lines. Both give 110°, confirming the tangent–chord angle at x = 10."
    ],
    "desmosExpressions": [
      "y=x+100",
      "y=(360-((2x+30)+(4x+50)))/2",
      "2*10+30",
      "4*10+50",
      "360-(50+90)",
      "220/2",
      "10+100"
    ],
    "why": "The two labeled minor arcs from B through C to A have a combined measure of (2x + 30) + (4x + 50) = 6x + 80 degrees. In the figure, this is the minor arc BA through C, so the other, major arc BA measures 360 − (6x + 80) = 280 − 6x degrees. By the tangent–chord theorem, the obtuse angle formed by the tangent at A and chord AB is half the measure of its intercepted major arc. Therefore, x + 100 = (280 − 6x)/2 = 140 − 3x. Solving gives 4x = 40 and x = 10, choice A. Check: at x = 10, arcs BC and CA measure 50° and 90°, so the minor arc BA through C is 140° and the major arc BA is 220°. Half of 220° is 110°, which matches the labeled obtuse angle x + 100 = 110°."
  },
  {
    "id": "extreme-sat1-44",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "Function f is quadratic and f(0) = 11. For each value of x, a function g is defined by g(x) = f(x + 3) − f(x − 1). The graph of y = g(x) has a y-intercept of (0, −16) and an x-intercept of (3, 0). What is the value of f(6)?",
    "choices": [],
    "answer": "3",
    "answerText": "3",
    "responseType": "numeric",
    "desmos": [
      "To determine the quadratic coefficients, enter `8x + 4y = -16` and `32x + 4y = 0` in Desmos. Here x represents a and y represents b; their intersection is (2/3, -16/3). These equations come from the stated y-intercept and x-intercept of g.",
      "For the requested value, enter `2/3*6^2 - (16/3)*6 + 11` into the Desmos calculator. It evaluates to 3. You can also check the intercept condition by entering `(16/3)*3 - 16`, which evaluates to 0."
    ],
    "desmosExpressions": [
      "8x + 4y = -16",
      "32x + 4y = 0",
      "2/3*6^2 - (16/3)*6 + 11",
      "(16/3)*3 - 16"
    ],
    "why": "Write the quadratic as f(x) = ax² + bx + 11, using f(0) = 11. Then\ng(x) = a[(x + 3)² − (x − 1)²] + b[(x + 3) − (x − 1)] = 8ax + 8a + 4b.\nThe y-intercept gives g(0) = 8a + 4b = −16. The x-intercept at x = 3 gives g(3) = 32a + 4b = 0. Subtracting the first equation from the second yields 24a = 16, so a = 2/3. Substituting into 32a + 4b = 0 gives b = −16/3. Therefore, f(6) = (2/3)(6²) − (16/3)(6) + 11 = 24 − 32 + 11 = 3.\nCheck: these coefficients make g(x) = (16/3)x − 16, which has y-intercept −16 and equals 0 at x = 3, as required."
  },
  {
    "id": "extreme-sat1-45",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Area and Volume",
    "stem": "A right circular cylinder has a volume of 100π cubic units and a total surface area (including both circular bases) of 90π square units. If the height of the cylinder is less than its diameter, which choice is the height of the cylinder?",
    "choices": [
      {
        "id": "A",
        "text": "4"
      },
      {
        "id": "B",
        "text": "5"
      },
      {
        "id": "C",
        "text": "10"
      },
      {
        "id": "D",
        "text": "15"
      }
    ],
    "answer": "A",
    "answerText": "4 units (Choice A)",
    "responseType": "choice",
    "desmos": [
      "In Desmos, graph the radius equation by entering `y=x^3-45x+100`. Its x-intercepts include x=5 and the other positive root x=(-5+sqrt(105))/2; discard the negative root because a radius must be positive.",
      "Enter `100/5^2` in a Desmos expression line to calculate the height for radius 5, which is 4. Compare it with the diameter using `4<2*5`; the result is true.",
      "To test the other positive radius, enter `s=(-5+sqrt(105))/2` and then enter `100/s^2 < 2*s`. Desmos returns false, ruling out this radius under the condition that height is less than diameter."
    ],
    "desmosExpressions": [
      "y=x^3-45x+100",
      "100/5^2",
      "4<2*5",
      "s=(-5+sqrt(105))/2",
      "100/s^2 < 2*s"
    ],
    "why": "Let r be the cylinder's radius and h its height. From the volume, πr²h = 100π, so r²h = 100 and h = 100/r². The total surface area includes two circular bases and the curved side: 2πr² + 2πrh = 90π, so r² + rh = 45. Substitute h = 100/r² into that equation: r² + 100/r = 45. Multiplying by r gives r³ - 45r + 100 = 0, which factors as (r - 5)(r² + 5r - 20) = 0. The positive radii are r = 5 and r = (-5 + √105)/2 (the other quadratic root is negative). If r = 5, then h = 100/25 = 4, and 4 is less than the diameter 2r = 10. For the other positive radius, h = 100/r² is about 14.55 while the diameter 2r is about 5.25, so it violates the given condition. Thus the height must be 4 units, choice A. Check by substitution: with r = 5 and h = 4, the volume is π(5²)(4) = 100π and the total surface area is 2π(5²) + 2π(5)(4) = 50π + 40π = 90π; also 4 < 10."
  },
  {
    "id": "extreme-sat1-46",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "The functions f and g are defined by the equations shown, where a and b are integer constants and a > b > 0. If the graph of each function is considered only for x ≥ 0, which of the following equations displays, as a constant or a coefficient, the maximum value of the graph of the corresponding function? I. f(x) = a − (x − b)^2 II. g(x) = a − b(0.9)^x",
    "choices": [
      {
        "id": "A",
        "text": "I only"
      },
      {
        "id": "B",
        "text": "II only"
      },
      {
        "id": "C",
        "text": "I and II"
      },
      {
        "id": "D",
        "text": "Neither I nor II"
      }
    ],
    "answer": "A",
    "answerText": "I only",
    "responseType": "choice",
    "desmos": [
      "For a concrete visual check, enter a=5 and b=2 as sliders (these satisfy a>b>0), then enter f(x)=a-(x-b)^2 {x>=0}. The vertex is at (2,5), lies in the allowed domain, and is the graph's attained maximum.",
      "Enter g(x)=a-b(0.9)^x {x>=0}. Observe that the curve rises while staying below y=5 and flattening toward y=5; it does not attain y=5 at any finite x.",
      "To confirm numerically that the second curve approaches, but does not reach, the limit in this example, enter 5-2*(0.9)^100 in the Desmos expression list as a calculator expression and compare its value with 5. The algebraic difference check is g(x+1)-g(x)=0.1*b*(0.9)^x, which is positive for b>0, confirming there is no largest value."
    ],
    "desmosExpressions": [
      "a=5",
      "b=2",
      "f(x)=a-(x-b)^2 {x>=0}",
      "g(x)=a-b(0.9)^x {x>=0}",
      "5-2*(0.9)^100",
      "g(x+1)-g(x)"
    ],
    "why": "For I, f(x) = a − (x − b)^2 is a downward-opening parabola. Its vertex is at x = b, and because b > 0, this input is in the restricted domain x ≥ 0. At that input, f(b) = a − (b − b)^2 = a, so the function attains its maximum value a. The equation displays that maximum as the constant a. For II, since 0 < 0.9 < 1, (0.9)^x is positive and decreases as x increases. Thus g(x) = a − b(0.9)^x is always less than a for every finite x, and it increases toward a as x tends to infinity without ever reaching a. More explicitly, g(x + 1) − g(x) = b(0.9)^x − b(0.9)^(x+1) = 0.1b(0.9)^x > 0, so there is always a larger function value at the next input; II has no maximum on x ≥ 0. Therefore only equation I displays the maximum value: choice A. This is checked algebraically: the first function reaches a at x = b, whereas the second remains strictly below a for every allowed finite x."
  },
  {
    "id": "extreme-sat1-47",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Lines, Angles, and Triangles",
    "stem": "Figure not drawn to scale. In equilateral triangle ABC, point D lies on segment BC such that BD/BC = 1/2. Segment AD is drawn. Which choice gives the measure of angle DAB?",
    "choices": [
      {
        "id": "A",
        "text": "30∘"
      },
      {
        "id": "B",
        "text": "15∘"
      },
      {
        "id": "C",
        "text": "45∘"
      },
      {
        "id": "D",
        "text": "60∘"
      }
    ],
    "answer": "A",
    "answerText": "30°",
    "responseType": "choice",
    "desmos": [
      "In Desmos Graphing Calculator, enter A=(1,sqrt(3)), B=(0,0), C=(2,0), and D=(1,0). This coordinate setup makes ABC equilateral with side length 2 and places D halfway along BC, as required by BD/BC=1/2.",
      "To visualize the figure, enter y=sqrt(3)x {0<=x<=1}, y=sqrt(3)(2-x) {1<=x<=2}, y=0 {0<=x<=2}, and x=1 {0<=y<=sqrt(3)}. These draw AB, AC, BC, and AD, respectively; the ray AD bisects the 60° vertex angle at A.",
      "For a direct calculator check, enter arccos(3/(2*sqrt(3)))*180/pi. It evaluates the angle from the dot-product ratio cos(∠DAB)=3/(2√3) in degrees and returns 30."
    ],
    "desmosExpressions": [
      "A=(1,sqrt(3))",
      "B=(0,0)",
      "C=(2,0)",
      "D=(1,0)",
      "y=sqrt(3)x {0<=x<=1}",
      "y=sqrt(3)(2-x) {1<=x<=2}",
      "y=0 {0<=x<=2}",
      "x=1 {0<=y<=sqrt(3)}",
      "arccos(3/(2*sqrt(3)))*180/pi"
    ],
    "why": "Because BD/BC = 1/2, BD is half of BC, so D is the midpoint of BC and BD = DC. Since ABC is equilateral, AB = AC. The two smaller triangles ABD and ACD also share side AD, so they are congruent by SSS (AB = AC, BD = DC, and AD is common). Therefore, ∠BAD = ∠DAC. These two angles together make ∠BAC, which is 60° in an equilateral triangle, so each is 60°/2 = 30°. Thus ∠DAB = 30°, choice A. Check with coordinates: take B=(0,0), C=(2,0), and A=(1,√3), so the equilateral triangle has side length 2. The midpoint is D=(1,0). From A, the vectors to B and D are (-1,-√3) and (0,-√3). Their dot product is 3, and their lengths are 2 and √3, so cos(∠DAB)=3/(2√3)=√3/2, giving ∠DAB=30°."
  },
  {
    "id": "extreme-sat1-48",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Area and Volume",
    "stem": "Two closed right circular cylinders, Cylinder A and Cylinder B, are similar. The total surface area of Cylinder A is 500π square centimeters, and the total surface area of Cylinder B is 1,280π square centimeters. The volume of Cylinder A is 250π cubic centimeters. Which choice is the volume of Cylinder B, in cubic centimeters?",
    "choices": [
      {
        "id": "A",
        "text": "400π"
      },
      {
        "id": "B",
        "text": "640π"
      },
      {
        "id": "C",
        "text": "1024π"
      },
      {
        "id": "D",
        "text": "15625π/256"
      }
    ],
    "answer": "C",
    "answerText": "1024π cubic centimeters",
    "responseType": "choice",
    "desmos": [
      "In the Desmos calculator, enter the exact surface-area ratio `1280*pi/(500*pi)`; it simplifies to `64/25`.",
      "Enter `sqrt(1280*pi/(500*pi))` to find the linear scale factor, `8/5`.",
      "For the non-graphable arithmetic, enter `250*pi*(sqrt(1280*pi/(500*pi)))^3`; Desmos returns approximately 3216.99, which is 1024π. The exact volume is choice C."
    ],
    "desmosExpressions": [
      "1280*pi/(500*pi)",
      "sqrt(1280*pi/(500*pi))",
      "250*pi*(sqrt(1280*pi/(500*pi)))^3"
    ],
    "why": "For similar solids, surface area scales as the square of the linear scale factor, while volume scales as its cube. The ratio of Cylinder B's total surface area to Cylinder A's is (1,280π)/(500π) = 128/50 = 64/25. Therefore the linear scale factor from A to B is √(64/25) = 8/5. The volume scale factor is (8/5)^3 = 512/125. Thus Cylinder B's volume is (250π)(512/125) = 2π·512 = 1,024π cubic centimeters, which is choice C. Check: the volume ratio 1,024π/(250π) = 512/125, and its square-root relationship is consistent with the surface-area ratio because (512/125)^(2/3) = 64/25."
  },
  {
    "id": "extreme-sat1-49",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Linear Equations in Two Variables",
    "stem": "In the given pair of equations, m and n are constants. The graph of this pair of equations in the xy-plane is a pair of perpendicular lines. Which choice below also represents a pair of perpendicular lines?\n15x − 26y = 4\nmx + ny = 4",
    "choices": [
      {
        "id": "A",
        "text": "26x + 15y = 1; nx + my = 1"
      },
      {
        "id": "B",
        "text": "26x + 15y = 1; nx − my = 1"
      },
      {
        "id": "C",
        "text": "15x − 26y = 8; 2mx + ny = 8"
      },
      {
        "id": "D",
        "text": "30x − 52y = 4; mx + 2ny = 4"
      }
    ],
    "answer": "B",
    "answerText": "B",
    "responseType": "choice",
    "desmos": [
      "Use the original equations to establish the constraint. In Desmos, enter the calculator expression (15/26)*(-m/n) and impose (15/26)*(-m/n)=-1; simplifying this equation gives 15m=26n, or m/n=26/15. This is the algebraic condition implied by the stated perpendicular lines.",
      "For a concrete graph check, set m=26 and n=15 in Desmos. Enter y=(-26/15)x+1/15 for the first line in choice B and y=(15/26)x-1/26 for the second line in choice B (after substituting those constants into nx−my=1). The two displayed lines should meet at a right angle.",
      "Verify the graph numerically in the Desmos calculator by entering (-26/15)*(15/26). It evaluates to -1, the perpendicular-slope test. For the general case, enter (-26/15)*(n/m) and use 15m=26n to see that the product is -1."
    ],
    "desmosExpressions": [
      "(15/26)*(-m/n)=-1",
      "15m=26n",
      "m=26",
      "n=15",
      "y=(-26/15)x+1/15",
      "y=(15/26)x-1/26",
      "(-26/15)*(15/26)",
      "(-26/15)*(n/m)"
    ],
    "why": "First find the relationship between m and n from the original pair. Rewriting 15x − 26y = 4 as y = (15/26)x − 2/13 shows its slope is 15/26. Rewriting mx + ny = 4 as y = −(m/n)x + 4/n shows its slope is −m/n. Perpendicular nonvertical lines have slopes whose product is −1, so (15/26)(−m/n) = −1. Rearranging gives 15m = 26n (equivalently, m/n = 26/15).\n\nNow test choice B. The line 26x + 15y = 1 has slope −26/15. The line nx − my = 1 can be written y = (n/m)x − 1/m, so its slope is n/m. Their slope product is (−26/15)(n/m) = −26n/(15m) = −1, using 15m = 26n. Thus the lines in B are perpendicular.\n\nFor a check against the other choices: A gives slopes −26/15 and −n/m, whose product is +1; C gives product −2; and D gives product −1/2, after applying m/n = 26/15. Only B has slope product −1. As a concrete substitution check, take m = 26 and n = 15, which satisfies 15m = 26n. In B the slopes are then −26/15 and 15/26, and their product is exactly −1."
  },
  {
    "id": "extreme-sat1-50",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Right Triangles and Trigonometry",
    "stem": "In triangle ABC, angle B is a right angle. Point D lies on AC such that BD is an altitude to AC. If BD = 120 and sin A = 12/13, what is the length of DC?",
    "choices": [
      {
        "id": "A",
        "text": "50"
      },
      {
        "id": "B",
        "text": "130"
      },
      {
        "id": "C",
        "text": "288"
      },
      {
        "id": "D",
        "text": "338"
      }
    ],
    "answer": "C",
    "answerText": "288",
    "responseType": "choice",
    "desmos": [
      "Open Desmos Graphing Calculator. To model the altitude as a function of the scale factor k, enter `y=(5x*12x)/(13x)` and `y=120`. Find their intersection for positive x; it occurs at x=26, the scale factor. (Here x represents k.)",
      "With k=26, enter `y=(12x)^2/(13x)` and `x=26`. Their intersection has y=288, giving DC. This graphs DC as a function of the scale factor and selects the value at k=26.",
      "For a direct calculator check, enter `(12^2*26)/13`; the result is 288. You can also verify the altitude by entering `(5*26*12*26)/(13*26)`, which returns 120."
    ],
    "desmosExpressions": [
      "y=(5x*12x)/(13x)",
      "y=120",
      "y=(12x)^2/(13x)",
      "x=26",
      "(12^2*26)/13",
      "(5*26*12*26)/(13*26)"
    ],
    "why": "Since angle B is 90°, AC is the hypotenuse. Given sin A = BC/AC = 12/13, the side ratios of the right triangle are BC:AB:AC = 12:5:13 (using the 5-12-13 right triangle). Let BC = 12k, AB = 5k, and AC = 13k. The altitude from the right angle to the hypotenuse has length (AB·BC)/AC, so 120 = (5k·12k)/(13k) = 60k/13. Thus k = 26. To find DC, use the right-triangle projection theorem: BC² = AC·DC, so DC = BC²/AC = (12k)²/(13k) = 144k/13. Substituting k = 26 gives DC = 144·26/13 = 288, so choice C is correct. Check: the legs and hypotenuse are AB = 130, BC = 312, and AC = 338. The altitude is 130·312/338 = 120, and the projection is DC = 312²/338 = 288, confirming the result."
  },
  {
    "id": "extreme-sat1-51",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Ratios, Rates, Proportional Relationships, and Units",
    "stem": "A drone's acceleration is 2.5 meters per second squared. Which choice gives this acceleration in kilometers per hour squared? (1 kilometer = 1000 meters and 1 hour = 3600 seconds)",
    "choices": [
      {
        "id": "A",
        "text": "9"
      },
      {
        "id": "B",
        "text": "0.009"
      },
      {
        "id": "C",
        "text": "32,400"
      },
      {
        "id": "D",
        "text": "32,400,000"
      }
    ],
    "answer": "C",
    "answerText": "32,400 kilometers per hour squared",
    "responseType": "choice",
    "desmos": [
      "Open the Desmos Graphing Calculator and enter (2.5/1000)*(3600^2) on a new expression line. Desmos evaluates the unit-conversion calculation to 32400; interpret this as kilometers per hour squared.",
      "For an independent reverse-conversion check, enter 32400*1000/(3600^2) on a second line. Desmos returns 2.5, the original acceleration in meters per second squared."
    ],
    "desmosExpressions": [
      "(2.5/1000)*(3600^2)",
      "32400*1000/(3600^2)"
    ],
    "why": "Convert the distance unit and the squared time unit separately. Since 1 kilometer = 1,000 meters, convert meters to kilometers by dividing by 1,000. Since 1 hour = 3,600 seconds, a quantity measured per second squared converts to per hour squared by multiplying by 3,600². Thus, 2.5 m/s² × (1 km / 1,000 m) × (3,600 s / 1 h)² = (2.5 / 1,000) × 12,960,000 = 32,400 km/h². The meters and seconds cancel, leaving the requested units. Therefore, choice C is correct. Check by converting back: 32,400 km/h² × (1,000 m / 1 km) × (1 h / 3,600 s)² = 2.5 m/s², as given."
  },
  {
    "id": "extreme-sat1-52",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Equivalent Expressions",
    "stem": "For a certain insulation material, heat flow rate H, in watts; surface area A, in square meters; temperature difference D, in degrees Celsius; and thermal resistance R are related by ((A^2 D)/H)^3 = H^2 R, where A, D, H, and R are positive. When R = 48, which equation correctly expresses H in terms of A and D?",
    "choices": [
      {
        "id": "A",
        "text": "48H = the fifth root of (A^6 D^3)"
      },
      {
        "id": "B",
        "text": "H = the cube root of (A^6 D^3), divided by 48"
      },
      {
        "id": "C",
        "text": "H = the fifth root of (A^6 D^3), divided by 48^3"
      },
      {
        "id": "D",
        "text": "H = the fifth root of (A^6 D^3 / 48)"
      }
    ],
    "answer": "D",
    "answerText": "D. H = (A^6D^3/48)^(1/5)",
    "responseType": "choice",
    "desmos": [
      "For a numerical check, enter a positive example such as a = 2 and d = 3 as sliders. In Desmos graph y1 = (a^2*d/x)^3 and y2 = 48*x^2, restricting attention to x > 0. Their intersection gives the H value satisfying the original relation when R = 48.",
      "To evaluate the answer directly for those slider values, enter (a^6*d^3/48)^(1/5) in the Desmos calculator. This uses the exact answer formula; its value should match the positive x-coordinate of the intersection.",
      "To verify equivalence algebraically in Desmos, enter 48*((a^6*d^3/48)^(1/5))^5 - a^6*d^3. The result simplifies to 0, confirming that the proposed H satisfies 48H^5 = A^6D^3 and therefore the original relation."
    ],
    "desmosExpressions": [
      "y1=(a^2*d/x)^3",
      "y2=48*x^2",
      "(a^6*d^3/48)^(1/5)",
      "48*((a^6*d^3/48)^(1/5))^5-a^6*d^3"
    ],
    "why": "Start with the given relation ((A^2D)/H)^3 = H^2R. Cube the numerator and denominator in the fraction to get A^6D^3/H^3 = H^2R. Multiply both sides by H^3, giving A^6D^3 = H^5R. Divide by R: H^5 = A^6D^3/R. Since R = 48, H^5 = A^6D^3/48. Taking the positive fifth root (H is positive) gives H = (A^6D^3/48)^(1/5), which is choice D. Check by substitution: for this value, H^5 = A^6D^3/48, so 48H^5 = A^6D^3. The original relation with R = 48 becomes A^6D^3/H^3 = 48H^2; multiplying by H^3 reduces it to A^6D^3 = 48H^5, exactly the identity above."
  },
  {
    "id": "extreme-sat1-53",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "One-Variable Data Distributions",
    "stem": "A restaurant tracked the number of customers served during 14 lunch shifts. The mean number of customers served per shift was 52, and the least number of customers served in any of the 14 shifts was 41. After data from 1 additional lunch shift is included, the mean number of customers served per shift becomes 50.2, and the range for all 15 shifts is 45. If the additional shift had the least number of customers served of any of the 15 shifts, which choice is the range of the original 14 shifts?",
    "choices": [
      {
        "id": "A",
        "text": "25"
      },
      {
        "id": "B",
        "text": "29"
      },
      {
        "id": "C",
        "text": "32"
      },
      {
        "id": "D",
        "text": "45"
      }
    ],
    "answer": "B",
    "answerText": "29 (choice B)",
    "responseType": "choice",
    "desmos": [
      "Open the Desmos Scientific Calculator or Graphing Calculator and enter `14*52` to calculate the original total, 728.",
      "Enter `15*50.2` to calculate the new total, 753; then enter `15*50.2-14*52` to get the added shift's count, 25.",
      "Because the added shift is the new minimum, enter `25+45` to find the shared maximum, 70; then enter `25+45-41` to calculate the original range, 29.",
      "Verify the stated range by entering `(25+45)-25`; it evaluates to 45."
    ],
    "desmosExpressions": [
      "14*52",
      "15*50.2",
      "15*50.2-14*52",
      "25+45",
      "25+45-41",
      "(25+45)-25"
    ],
    "why": "First find the total number of customers in the original 14 shifts: 14 × 52 = 728. The total for all 15 shifts is 15 × 50.2 = 753. Therefore, the additional shift served 753 − 728 = 25 customers. This is the least value among all 15 shifts. Since the range for all 15 shifts is 45, their maximum was 25 + 45 = 70. Adding a new least value does not change the original maximum, so the maximum among the original 14 shifts was also 70. Their minimum was given as 41, so the original range was 70 − 41 = 29. Check: the original range is 70 − 41 = 29; including the new minimum 25 gives a full range of 70 − 25 = 45, as stated. The correct choice is B."
  },
  {
    "id": "extreme-sat1-54",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "The function g is defined by g(x) = 10(12)^(x/2)(18)^(x/3). For every increase of 2/3 in the value of x, the value of g(x) increases by a factor of c, where c is a constant. Which choice rewrites g(x) so that the value of c appears as the base of the exponential expression?",
    "choices": [
      {
        "id": "A",
        "text": "g(x) = 10(2^8 · 3^7)^(x/6)"
      },
      {
        "id": "B",
        "text": "g(x) = 10(2^8 · 3^7)^(x/9)"
      },
      {
        "id": "C",
        "text": "g(x) = 10((2^8 · 3^7)^(1/9))^(3x/2)"
      },
      {
        "id": "D",
        "text": "g(x) = 10((2^8 · 3^7)^(1/9))^x"
      }
    ],
    "answer": "C",
    "answerText": "C",
    "responseType": "choice",
    "desmos": [
      "Enter `g(x)=10*12^(x/2)*18^(x/3)` to graph the original function.",
      "Enter `h(x)=10*((2^8*3^7)^(1/9))^(3x/2)` on the same graph. The graphs overlap, confirming the rewritten expression.",
      "In a blank expression line, enter `12^(1/3)*18^(2/9)` to calculate the growth factor for an increase of 2/3 directly from the original formula. Then enter `(2^8*3^7)^(1/9)`; the two calculator values agree, verifying that the base in choice C is c."
    ],
    "desmosExpressions": [
      "g(x)=10*12^(x/2)*18^(x/3)",
      "h(x)=10*((2^8*3^7)^(1/9))^(3x/2)",
      "12^(1/3)*18^(2/9)",
      "(2^8*3^7)^(1/9)"
    ],
    "why": "First rewrite each factor using prime bases: 12 = 2^2·3 and 18 = 2·3^2. Then 12^(x/2)·18^(x/3) = (2^2·3)^(x/2)(2·3^2)^(x/3) = 2^x·3^(x/2)·2^(x/3)·3^(2x/3) = 2^(4x/3)·3^(7x/6) = (2^8·3^7)^(x/6). Thus g(x) = 10(2^8·3^7)^(x/6). Increasing x by 2/3 multiplies g by c = g(x+2/3)/g(x) = (2^8·3^7)^((2/3)/6) = (2^8·3^7)^(1/9). To make c the base, rewrite (2^8·3^7)^(x/6) as [(2^8·3^7)^(1/9)]^(3x/2), since (1/9)(3x/2) = x/6. Choice C has this form. As a check, substituting x+2/3 into the rewritten expression raises its base by an additional power of (3/2)(2/3) = 1, so the function is multiplied by exactly c."
  },
  {
    "id": "extreme-sat1-55",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Equivalent Expressions",
    "stem": "20x^12 + kx^6 + 45\nThe expression above can be written as (ax^6 + b)(cx^6 + d), where a, b, c, and d are integers.\nWhich choice is the maximum possible value of k?",
    "choices": [
      {
        "id": "A",
        "text": "452"
      },
      {
        "id": "B",
        "text": "303"
      },
      {
        "id": "C",
        "text": "185"
      },
      {
        "id": "D",
        "text": "901"
      }
    ],
    "answer": "D",
    "answerText": "901",
    "responseType": "choice",
    "desmos": [
      "To verify the proposed factorization, treat the Desmos graphing variable x as a placeholder for x^6 in the original expression. Enter `y=(20x+1)(x+45)` and `y=20x^2+901x+45`; the two graphs coincide, confirming the expansion and the proposed middle coefficient.",
      "The maximization argument uses the positive integer factor pairs of 900. In a Desmos expression line, enter `max({1+900,2+450,3+300,4+225,5+180,6+150,9+100,10+90,12+75,15+60,18+50,20+45,25+36,30+30})`; it evaluates to 901. These list all positive divisor-pair sums for 900, counting each pair once.",
      "As a final arithmetic check, enter `20*45+1*1`; it evaluates to 901, the middle coefficient produced by the displayed factorization."
    ],
    "desmosExpressions": [
      "y=(20x+1)(x+45)",
      "y=20x^2+901x+45",
      "max({1+900,2+450,3+300,4+225,5+180,6+150,9+100,10+90,12+75,15+60,18+50,20+45,25+36,30+30})",
      "20*45+1*1"
    ],
    "why": "Let u = ad and v = bc. Expanding (ax^6 + b)(cx^6 + d) gives acx^12 + (ad + bc)x^6 + bd, so the given constant and leading coefficients require ac = 20 and bd = 45, while k = u + v. Their product is uv = (ad)(bc) = (ac)(bd) = 20 · 45 = 900. Because the coefficients are integers, u and v are nonzero integers. If they have opposite signs, their sum is at most 899; if both are negative, the sum is negative. If both are positive, u and v are positive integer factors of 900, and among such factor pairs their greatest possible sum is 1 + 900 = 901 (the most unequal pair). This bound is attainable: (20x^6 + 1)(x^6 + 45) = 20x^12 + 901x^6 + 45, using integer coefficients. Thus the maximum possible k is 901, choice D. As a direct coefficient check, the middle coefficient in this product is 20·45 + 1·1 = 901."
  },
  {
    "id": "extreme-sat1-56",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Ratios, Rates, Proportional Relationships, and Units",
    "stem": "A car uses 5.6 liters of gasoline to travel 100 kilometers on the highway. In city driving, it uses 25% more gasoline per kilometer than on the highway. On a trip, the car travels 80 kilometers on the highway and 50 miles in the city. What is the car's overall fuel efficiency for the entire trip in miles per gallon, rounded to the nearest whole number? Use: 1 gallon = 3.785 liters; 1 mile = 1.609 kilometers",
    "choices": [
      {
        "id": "A",
        "text": "42"
      },
      {
        "id": "B",
        "text": "48"
      },
      {
        "id": "C",
        "text": "60"
      },
      {
        "id": "D",
        "text": "37"
      }
    ],
    "answer": "D",
    "answerText": "37 miles per gallon (choice D)",
    "responseType": "choice",
    "desmos": [
      "Open the Desmos calculator and enter `5.6*(80/100)` to calculate highway fuel use; the result is 4.48 liters.",
      "Enter `5.6*1.25*(50*1.609/100)` to calculate city fuel use after increasing the per-kilometer rate by 25% and converting the 50 city miles to kilometers; the result is 5.6315 liters.",
      "For the complete unit-conversion calculation, enter `(80/1.609+50)/((5.6*(80/100)+5.6*1.25*(50*1.609/100))/3.785)`. Desmos returns approximately 37.3279; round to the nearest whole number, 37, which is choice D."
    ],
    "desmosExpressions": [
      "5.6*(80/100)",
      "5.6*1.25*(50*1.609/100)",
      "(80/1.609+50)/((5.6*(80/100)+5.6*1.25*(50*1.609/100))/3.785)"
    ],
    "why": "First find the fuel used on each part of the trip. On the highway, the car uses 5.6 liters per 100 kilometers, so for 80 kilometers it uses 5.6 × (80/100) = 4.48 liters. City driving uses 25% more gasoline per kilometer, so its rate is 5.6 × 1.25 = 7 liters per 100 kilometers. Convert the 50 city miles to kilometers: 50 × 1.609 = 80.45 kilometers. The city portion therefore uses 7 × (80.45/100) = 5.6315 liters. Total fuel is 4.48 + 5.6315 = 10.1115 liters, or 10.1115/3.785 ≈ 2.67147 gallons. For the distance, convert the 80 highway kilometers to miles: 80/1.609 ≈ 49.7203 miles. The trip's total distance is about 49.7203 + 50 = 99.7203 miles. Thus the overall efficiency is total miles divided by total gallons: 99.7203/2.67147 ≈ 37.3279 miles per gallon, which rounds to 37. As an independent check of the setup, the total gallons calculation converts the sum of highway and city liters only after both segments' fuel use has been computed, and the final ratio uses the sum of the segment distances in miles; evaluating that combined ratio gives 37.3279, confirming the rounding and choice D."
  },
  {
    "id": "extreme-sat1-57",
    "domain": "extreme",
    "difficulty": "extreme",
    "skill": "Nonlinear Functions",
    "stem": "The functions f and g are defined by the equations shown, where a and b are positive integers and a > b. If y = f(x) and y = g(x) are graphed in the xy-plane, which of the following equations displays, as a constant or a coefficient, the maximum value of the graph of the corresponding function for x ≥ 0?\nI. f(x) = a(1.15)^(−x)\nII. g(x) = a − b(1.15)^(−x)",
    "choices": [
      {
        "id": "A",
        "text": "I only"
      },
      {
        "id": "B",
        "text": "II only"
      },
      {
        "id": "C",
        "text": "I and II"
      },
      {
        "id": "D",
        "text": "Neither I nor II"
      }
    ],
    "answer": "A",
    "answerText": "A. I only",
    "responseType": "choice",
    "desmos": [
      "For a concrete visualization, set a = 4 and b = 2 (which satisfy a > b). Enter `a=4`, `b=2`, `f(x)=a(1.15)^(-x)`, and `g(x)=a-b(1.15)^(-x)`. Then graph `y=f(x){x>=0}` and `y=g(x){x>=0}`. The f graph begins at 4 and decreases; the g graph begins at 2 and rises toward 4.",
      "To check the endpoint and the unattained limit numerically, enter `f(0)`, `g(0)`, and `4-2*(1.15)^(-100)` in the Desmos expression list. These evaluate to 4, 2, and a value very close to (but less than) 4. This is a numerical illustration; the algebraic check is that `h(x)=a-g(x)` is positive for every finite x≥0, so g never attains a.",
      "To inspect the behavior for general positive a and b with a>b, replace the example values with sliders satisfying those conditions and enter `h(x)=a-g(x)` and `k(x)=b*(1.15)^(-x)`. Their graphs coincide and stay above zero for x≥0, confirming that g(x)<a while g approaches the horizontal line `y=a` without touching it."
    ],
    "desmosExpressions": [
      "a=4",
      "b=2",
      "f(x)=a(1.15)^(-x)",
      "g(x)=a-b(1.15)^(-x)",
      "y=f(x){x>=0}",
      "y=g(x){x>=0}",
      "f(0)",
      "g(0)",
      "4-2*(1.15)^(-100)",
      "h(x)=a-g(x)",
      "k(x)=b*(1.15)^(-x)"
    ],
    "why": "For x ≥ 0, the factor (1.15)^(−x) starts at 1 when x = 0 and decreases toward 0 as x increases, since 1.15 > 1.\n\nI. For f(x) = a(1.15)^(−x), multiplying this decreasing positive factor by the positive constant a means f decreases on x ≥ 0. Substituting x = 0 gives f(0) = a(1.15)^0 = a, so the maximum value is a. That maximum is displayed in equation I as the coefficient a.\n\nII. For g(x) = a − b(1.15)^(−x), the subtracted positive term decreases toward 0, so g increases toward a. More formally, for every finite x ≥ 0, b(1.15)^(−x) > 0, and therefore g(x) = a − b(1.15)^(−x) < a. At x = 0, g(0) = a − b; as x increases, g(x) gets closer to a but never equals it. Thus a is only a limiting value (horizontal asymptote), not a maximum attained by the graph. Equation II does not display a maximum value.\n\nTherefore only equation I displays the maximum as a constant or coefficient: choice A. Check by substitution: at x = 0 the values are f(0) = a and g(0) = a − b; for any finite x, the positive subtracted term keeps g(x) below a."
  },
]
