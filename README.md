# Mastering SAT with Omar — SAT Math Practice

Mastering SAT with Omar is an Ancient Egypt-inspired SAT Math practice space with original questions, a Desmos graphing calculator, explanations, and a stopwatch.

## What's inside

- **300 original SAT-style questions** across Algebra, Advanced Math, Problem Solving & Data Analysis, and Geometry & Trigonometry.
- 36 core questions, 48 high-difficulty challenge questions (12 per domain), 16 Desmos-technique questions (4 per domain), and 100 additional framework-aligned questions (25 per domain).
- A separate **Extreme Challenge** collection with 100 additional original high-difficulty questions (25 per domain), detailed worked solutions, and Desmos walkthroughs.
- Easy, medium, and hard practice filters within the standard practice halls.
- Multiple-choice answer checking with step-by-step explanations.
- Optional, distinct correct/incorrect answer sound cues with a saved sound on/off preference.
- Public top-five leaderboard based on distinct questions answered correctly; learners explicitly opt in and appear only as first name plus last initial.
- Desmos graphing calculator beside each question, plus an optional **Reveal Desmos solution** action that inserts worked expressions and a written walkthrough note directly when the API is configured.
- Clear green correct-answer and red incorrect-answer feedback.
- Stopwatch with count-up, 35-minute module, and 70-minute section modes.
- Progress saved locally in the learner's browser.
- Responsive papyrus, lapis, and gold visual theme.
- Watermark: **made by Omar Mohamed.**

The Extreme Challenge collection is separate from the 200-question main bank: 25 Algebra, 25 Advanced Math, 25 Problem Solving & Data Analysis, and 25 Geometry & Trigonometry questions.

## Original content and scope

The question bank is independently written SAT-style practice aligned with the published SAT Math domain and skill framework. The Desmos-technique questions cover graphing, sliders, regression, tables, solution counts, circle equations, equivalent expressions, and factoring workflows. The prompts and worked solutions are original and are not transcriptions or one-to-one reproductions of the linked Aniko questions. The site is an independent study project, not an official College Board product.

## Run locally

Requirements: Node.js 22.12 or newer and npm. Automatic Desmos expression insertion also requires a free personal-project API key from https://www.desmos.com/my-api.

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

Import `OmarHany-2010/house-of-life` into Vercel or another Vite-compatible static host. Use build command `npm run build` and output directory `dist`. To enable automatic Desmos entry on Vercel, open Project Settings → Environment Variables, add `VITE_DESMOS_API_KEY` with your free personal-project key, enable it for the deployment environments you use, and redeploy.

## Public leaderboard setup

For an existing Supabase project, run `supabase/leaderboard.sql` once in Supabase Dashboard → SQL Editor. This adds an opt-in field and a server-only aggregate function. The public endpoint returns only masked names and correct-question totals; raw names and session IDs stay server-side. Learners must explicitly opt in from the home page. Names that do not look like a first-and-last name, or match common placeholder terms, are excluded. This is a format filter, not identity verification.

New database installations can use the complete `supabase/host-dashboard.sql` script, which includes the leaderboard objects.

## Host dashboard setup

The private host dashboard is available at `/host`. To enable learner activity tracking:

1. In the Supabase SQL Editor, run the complete script in `supabase/host-dashboard.sql`.
2. In Vercel Project Settings → Environment Variables, configure `VITE_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `HOST_ACCESS_CODE` for Production. The service-role key and host code must remain server-only and must never use a `VITE_` prefix.
3. Redeploy the Vercel project.
4. Learners enter a display name on the home page. Their answer attempts are sent to the server API; the host signs in at `/host`.

The Supabase tables have row-level security enabled with no browser access policies. Only the Vercel server API uses the service-role key. Learner names are self-entered, not identity-verified. The learner tracking endpoint accepts submitted activity without an account, so do not use this as a verified attendance or identity system.

## Services

The fallback exam-style calculator is provided by Desmos. When `VITE_DESMOS_API_KEY` is configured, the site uses the official Desmos API to insert solution expressions after a learner answers correctly and selects Reveal Desmos solution. Without a key, the existing exam-style embedded calculator remains available. An internet connection is needed for the calculator and web fonts. Learner answers and progress are stored on the learner's device.

---

made by Omar Mohamed.

<!-- Deployment note: API server modules use explicit .js extensions for Node ESM resolution on Vercel. -->

<!-- Deployment note: learner name validation in /api/track.ts was corrected to use Unicode letter classes and whitespace normalization. -->
