# House of Life — SAT Math Practice

An Ancient Egypt-inspired SAT Math practice hall with original questions, a Desmos graphing calculator, explanations, and a stopwatch.

## What's inside

- **200 original SAT-style questions** across Algebra, Advanced Math, Problem Solving & Data Analysis, and Geometry & Trigonometry.
- 36 core questions, 48 high-difficulty challenge questions (12 per domain), 16 Desmos-technique questions (4 per domain), and 100 additional framework-aligned questions (25 per domain).
- Easy, medium, and hard practice filters within each topic.
- Multiple-choice answer checking with step-by-step explanations.
- Desmos graphing calculator beside each question, plus suggested Desmos steps after answering.
- Stopwatch with count-up, 35-minute module, and 70-minute section modes.
- Progress saved locally in the learner's browser.
- Responsive papyrus, lapis, and gold visual theme.
- Watermark: **made by Omar Mohamed.**

## Original content and scope

The 48-question challenge extension is newly written practice aligned with the published SAT Math domain and skill framework. The additional 16 Desmos-technique questions are also original practice items: they cover graphing, sliders, regression, tables, solution counts, circle equations, equivalent expressions, and factoring techniques discussed in James Lu SAT’s “The Last SAT Desmos Guide You’ll Need” (https://www.youtube.com/watch?v=e-O4nwVHQ-Y). The prompts are independently written, not transcriptions or one-to-one reproductions of the video’s questions. The site is an independent study project, not an official College Board product.

## Run locally

Requirements: Node.js 22.12 or newer and npm.

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

Run the TypeScript check with `npm run typecheck`.

## Deploy

Import `OmarHany-2010/house-of-life` into Vercel or another Vite-compatible static host. Use build command `npm run build` and output directory `dist`.

## Services

The graphing calculator is provided by Desmos and loads from Desmos' hosted calculator page. An internet connection is needed for the calculator and web fonts. Learner answers and progress are stored on the learner's device.

---

made by Omar Mohamed.
