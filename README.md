# ⚛️ MERN Quest

A gamified MERN + TypeScript + Next.js learning roadmap with progress tracking.
Built with React + Vite. Local-first progress with optional Firebase cloud sync (same progress on
laptop + phone) and export/import backup.

## What's inside

- **13 phases in proper learning sequence:** Setup only → JavaScript revision
  from basics (scope, array methods, modules, DOM, async, event loop) →
  HTML/CSS/Tailwind → React → TypeScript → Node.js + Express REST APIs →
  MongoDB/Mongoose → Authentication, security & full-stack integration →
  Next.js → Testing/Production → Portfolio projects & interviews →
  System Design Concepts (load balancers, caching, queues, CAP, scaling,
  guided design exercises) → Advanced (GraphQL, React Native awareness).
  Each tool is taught in the phase where you first need it — nothing is dumped
  into Phase 0.
- **State management is an either/or choice (Phase 3):** first a short
  comparison topic (client state vs server state), then choose ONE path —
  **Path A: Redux Toolkit + RTK Query** (matches the resume claims) or
  **Path B: TanStack React Query** (+ Context/Zustand awareness for client
  state). Only one path is required: phase completion, boss fights and 100%
  progress are all satisfiable with either path; the other can be skipped.
  The 14-week schedule likewise budgets time for only one path.
- Every topic: descriptive overview, why it matters, where it is used in real
  MERN projects, prerequisite, ordered sub-topic checklist, detailed concept
  explanations, copyable code, common mistakes, practice task, practice
  problems with revealable solutions, a quiz, interview Q&A, official-doc
  resources, cold-coding completion criteria, and your own notes.
- **Gamification:** XP, 5 levels (Beginner → MERN Master), badges, phase boss
  fights that unlock the next phase (with an "unlock anyway" escape), study
  streak, activity heatmap, weekly goal, study-time logging.
- **Extras:** search, bookmarks, "revise later", 5 portfolio projects with
  build steps, 12 common error fixes, cheat sheets, 14-week plan.
- Fully responsive mobile-first dashboard: sidebar on desktop, bottom nav on
  phone, progress rings, timeline quest map, light/dark toggle.
- **Cloud sync (optional, free):** Firebase Auth + Firestore — sign in with
  Google and progress follows you across devices (setup below).

> Rule of the quest: tick a sub-topic only after coding it cold from a blank
> file. Recognition is not learning.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Requires Node.js 18+.

## Deploy on Vercel

1. Create an empty GitHub repository (no README/.gitignore/license), then push:
   ```bash
   git init
   git add .
   git commit -m "MERN Quest v1"
   git branch -M main
   git remote add origin https://github.com/jaimin8/<your-repo>.git
   git push -u origin main
   ```
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`,
   output directory `dist`. Deploy.
4. Every push to `main` redeploys automatically.

`vercel.json` already handles SPA routing.

## Use your domain (mernroadmap.jaiminsoni.in)

Keep `jaiminsoni.in` itself for your portfolio. Put this project on the
subdomain **`mernroadmap.jaiminsoni.in`** (lowercase):

1. In Vercel: Project → **Settings → Domains** → add
   `mernroadmap.jaiminsoni.in`.
2. Vercel shows the exact DNS record it wants (a project-specific CNAME
   target). Add exactly that record in BigRock → `jaiminsoni.in` →
   **DNS Records → +Add CNAME Record**:
   - Host Name: `mernroadmap` (only this word — not the full subdomain)
   - Value: the target Vercel shows for this project (copy it character for
     character; do not reuse the Spring Boot Quest value)
   - TTL: 1 hour (or the smallest/default option)
3. Back in Vercel, click refresh next to the domain. Verification + HTTPS are
   automatic; propagation usually takes minutes, sometimes longer. A stale
   "conflicting record" warning right after adding the CNAME is normal — wait
   and refresh, don't delete anything.
4. Don't touch the apex/`www` records — those stay reserved for your portfolio.

## Cloud sync across devices (Firebase, free)

Progress shows on **every device** (laptop + phone) once Firebase is
configured. Without config the app runs local-only and shows a
"Local only — add Firebase config to sync" hint. Setup is one-time (~10 min):

1. Go to [console.firebase.google.com](https://console.firebase.google.com) →
   **Add project** (free Spark plan is plenty for one user; no card needed).
2. In the project, click the **Web** icon (`</>`) to register a web app.
   Firebase shows a `firebaseConfig` object — you will copy its values in
   step 6.
3. **Authentication → Sign-in method:** enable **Google** (main) and
   **Email/Password** (fallback).
4. **Firestore Database → Create database** (production mode, any region).
   Then open the **Rules** tab and paste exactly:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{uid} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```
   This means only you can read/write your own progress document
   (`users/{your-uid}`).
5. **Authentication → Settings → Authorised domains:** `localhost` is there
   by default. Add `mernroadmap.jaiminsoni.in` and your exact Vercel domain
   (e.g. `mern-quest.vercel.app`). Note: Firebase does not support wildcard
   `*.vercel.app`, so add each real domain you sign in from.
6. Copy `.env.example` to `.env` locally and fill in the config values
   (`VITE_FIREBASE_API_KEY`, `..._AUTH_DOMAIN`, `..._PROJECT_ID`,
   `..._STORAGE_BUCKET`, `..._MESSAGING_SENDER_ID`, `..._APP_ID`).
   Add the **same variables** in Vercel → Project → **Settings →
   Environment Variables**, then redeploy.
7. Open the site, **Sign in with Google** (top bar or Stats). Do the same on
   your phone. A tick on one device appears on the other live.

How sync behaves:

- **Local-first:** every change saves instantly to localStorage, then writes
  to Firestore after ~1.5 s. Offline changes sync when you are back online.
- **First sign-in never wipes progress:** if the cloud is empty, this
  device's progress is uploaded. After that, whichever copy was updated
  later wins.
- Sync status is shown in the top bar: Local only / Signing in / Synced ✓ /
  Syncing… / Offline (will sync). Signing out keeps the local copy.
- The Firebase web `apiKey` is **not a secret** — it only identifies the
  project. Security comes from the Firestore rules above + authorised
  domains. Never commit your `.env` anyway (it is in `.gitignore`).
- **Export/Import JSON** (Stats) remains as an extra backup.

## Your progress data

- Cached in the browser's localStorage under **`mern-quest-v1`** (separate
  from Spring Boot Quest, so the two never collide), and synced to your
  private Firestore document when signed in.
- Without Firebase sign-in, progress is per exact domain/browser: ticks on
  the `*.vercel.app` URL do not appear on `mernroadmap.jaiminsoni.in`.
  Signing in removes that problem; Export/Import also moves progress.
- Clearing browser site data deletes the local cache — cloud copy and JSON
  exports are your safety net.

## Customize

- `src/data.js` — phase sequence, boss fights, levels, badges (assembly)
- `src/content-a.js` — Phases 0–3 topics (Setup, JavaScript, HTML/CSS/Tailwind, React)
- `src/content-b.js` — Phases 4–7 topics (TypeScript, Node/Express, MongoDB, Auth)
- `src/content-c.js` — Phases 8–10 + 12 topics (Next.js, Testing, Portfolio, Advanced)
- `src/content-d.js` — Phase 11 topics (System Design Concepts)
  plus projects, error fixes, cheat sheets and the 14-week schedule

Add a topic to a content file, reference its id in the right phase in
`data.js`, and it appears automatically (XP totals, search, progress all
recompute). Mark a topic `optional: true` with an `optionalGroup` to make it
part of an either/or path that never blocks completion.
