// MERN Quest — curriculum assembly.
// Learning sequence (each tool taught when first needed, nothing dumped in Phase 0):
// Setup → JavaScript revision → HTML/CSS/Tailwind → React → TypeScript →
// Node/Express → MongoDB/Mongoose → Auth & full-stack integration → Next.js →
// Testing/Production → Portfolio/Interviews → Advanced.
// Topic content lives in content-a.js / content-b.js / content-c.js.
import { TOPICS_A } from './content-a.js'
import { TOPICS_B } from './content-b.js'
import { TOPICS_C, PROJECTS, ERRORS, CHEATS, SCHEDULE } from './content-c.js'
import { TOPICS_D } from './content-d.js'

export { PROJECTS, ERRORS, CHEATS, SCHEDULE }

const byId = {}
for (const t of [...TOPICS_A, ...TOPICS_B, ...TOPICS_C, ...TOPICS_D]) {
  if (byId[t.id]) throw new Error(`Duplicate topic id: ${t.id}`)
  byId[t.id] = t
}
const pick = (ids) => ids.map((id) => {
  const t = byId[id]
  if (!t) throw new Error(`Curriculum references missing topic: ${id}`)
  return t
})

export const LEVELS = [
  { name: 'Beginner', xp: 0, icon: '🌱' },
  { name: 'Coder', xp: 700, icon: '💻' },
  { name: 'Developer', xp: 2100, icon: '🛠️' },
  { name: 'Full-Stack Pro', xp: 4200, icon: '🚀' },
  { name: 'MERN Master', xp: 6800, icon: '👑' },
]

export const PHASES = [
  {
    id: 'p0', icon: '🧭', title: 'Phase 0 · Setup Only', weeks: 'Days 1–2', color: '#38bdf8',
    tagline: 'Prepare your laptop: Node.js, VS Code, terminal, Git and browser DevTools. No React, no TypeScript, no MongoDB yet — those come when you actually need them.',
    outcome: 'You can run JavaScript with Node, use the terminal and DevTools, and push a repo to GitHub.',
    boss: [
      { q: 'What does npm mainly do?', options: ['Runs the database', 'Installs packages and runs project scripts', 'Designs UI', 'Hosts your site'], answer: 1, explain: 'npm installs dependencies from package.json and runs scripts like npm run dev.' },
      { q: 'Which DevTools tab shows API requests and their status codes?', options: ['Elements', 'Console', 'Network', 'Sources'], answer: 2, explain: 'The Network tab lists every request: URL, method, status, response — your first debugging stop.' },
      { q: 'What must be in .gitignore for every Node project?', options: ['src/', 'node_modules/ and .env', 'package.json', 'README.md'], answer: 1, explain: 'Dependencies are reinstalled from package.json; .env holds secrets and must never be committed.' },
    ],
    topics: pick(['setup-node', 'git-github']),
  },
  {
    id: 'p1', icon: '🟨', title: 'Phase 1 · JavaScript Revision', weeks: 'Weeks 1–3', color: '#eab308',
    tagline: 'Rebuild JavaScript from basics — variables and scope first, then array methods, modules, DOM, async and the event loop. Code every topic cold; recognition is not learning.',
    outcome: 'You can write small JS programs unaided, manipulate arrays/objects fluently, use import/export without hesitation, and fetch API data with async/await.',
    boss: [
      { q: 'const a = [1,2]; const b = a; b.push(3); What is a?', options: ['[1,2]', '[1,2,3]', 'Error', 'undefined'], answer: 1, explain: 'Arrays are reference types: a and b point to the same array. Copy with [...a] when you need independence.' },
      { q: 'Which import matches: export default function App() {}', options: ['import { App } from "./App"', 'import App from "./App"', 'import * as App from "./App"', 'const App = require("./App") only'], answer: 1, explain: 'Default export = import without braces, any name. Named exports use braces with exact names (or rename with as).' },
      { q: 'In what order do these print? console.log(1); setTimeout(()=>console.log(2),0); Promise.resolve().then(()=>console.log(3));', options: ['1 2 3', '1 3 2', '3 1 2', '2 3 1'], answer: 1, explain: 'Sync first (1), then microtasks/Promises (3), then macrotasks/setTimeout (2) — the event loop.' },
    ],
    topics: pick([
      'js-variables-scope', 'js-types-coercion', 'js-conditions-loops', 'js-functions',
      'js-arrays-methods', 'js-objects-strings', 'js-destructuring-spread', 'js-modules',
      'js-dom-events', 'js-async-fetch', 'js-closures-this-classes', 'js-event-loop-errors',
    ]),
  },
  {
    id: 'p2', icon: '🎨', title: 'Phase 2 · HTML, CSS & Tailwind Essentials', weeks: 'Week 3', color: '#ec4899',
    tagline: 'Compact but solid: semantic HTML and forms, flexbox/grid responsive layout, then the Tailwind utility workflow you will use daily.',
    outcome: 'You can build a responsive page layout mobile-first and style it with Tailwind without copying classes blindly.',
    boss: [
      { q: 'Which layout tool is best for a 2D product-card grid?', options: ['Flexbox only', 'CSS Grid', 'Floats', 'Tables'], answer: 1, explain: 'Grid handles rows AND columns; flexbox is one-dimensional (row or column).' },
      { q: 'In Tailwind, md:flex means...', options: ['Flex on mobile only', 'Flex from medium screens upward', 'Flex with margin', 'Dark mode flex'], answer: 1, explain: 'Tailwind is mobile-first: unprefixed = all sizes, md: applies at ≥768px.' },
      { q: 'Why pair <label> with an input using htmlFor/id?', options: ['Styling only', 'Accessibility + clicking label focuses input', 'SEO only', 'It is invalid without it'], answer: 1, explain: 'Labels help screen readers and enlarge the click target — basic professional HTML.' },
    ],
    topics: pick(['html-forms', 'css-layout-responsive', 'tailwind']),
  },
  {
    id: 'p3', icon: '⚛️', title: 'Phase 3 · React (with Vite)', weeks: 'Weeks 4–5', color: '#22d3ee',
    tagline: 'Components and JSX first, then props/state, forms, effects, hooks, Context, Router — and state management as an either/or path: Redux Toolkit + RTK Query OR TanStack React Query. Choose ONE.',
    outcome: 'A multi-page React app with routing, forms, API data, and one state-management path completed properly.',
    boss: [
      { q: 'Why must list items have a stable key?', options: ['For CSS', 'So React can track identity across re-renders', 'To sort the list', 'Keys are optional decoration'], answer: 1, explain: 'Keys tell React which item is which when the list changes; index keys break with reordering/deletion.' },
      { q: 'useEffect with an empty dependency array runs...', options: ['On every render', 'Once after first render (plus StrictMode dev double-invoke)', 'Never', 'Only on unmount'], answer: 1, explain: 'Empty deps = run after mount only. Cleanup function runs on unmount / before re-run.' },
      { q: 'Server state vs client state: which tool fits cached API data best?', options: ['useState everywhere', 'RTK Query or React Query (caching, refetch, invalidation)', 'localStorage', 'Context for everything'], answer: 1, explain: 'API data is server state: it needs caching/refetching/invalidation — exactly what RTK Query / React Query do.' },
    ],
    topics: pick([
      'react-components-jsx', 'react-props-state', 'react-events-forms', 'react-lists-conditional',
      'react-useeffect-fetch', 'react-hooks-advanced', 'react-custom-hooks', 'react-context',
      'react-router', 'state-management-choice', 'react-redux-rtk', 'react-tanstack-query',
      'react-patterns-performance',
    ]),
  },
  {
    id: 'p4', icon: '🔷', title: 'Phase 4 · TypeScript', weeks: 'Week 6', color: '#3178c6',
    tagline: 'TypeScript after React, so types attach to things you already understand: core types, interfaces/unions, generics, typing React and API responses, then migrating a JS project.',
    outcome: 'You can type components, props, events and API data, read tsconfig strictness, and migrate a small JS React app to TS.',
    boss: [
      { q: 'any vs unknown: which forces you to check the type before using the value?', options: ['any', 'unknown', 'never', 'void'], answer: 1, explain: 'unknown is the safe any: you must narrow it before use. any disables type checking silently.' },
      { q: 'type User = { id: number; name?: string } — the ? means...', options: ['Nullable', 'Optional property', 'Readonly', 'Generic'], answer: 1, explain: 'name may be absent. Access safely with user.name ?? "Guest" or optional chaining.' },
      { q: 'TypeScript types protect you from bad API data at runtime?', options: ['Yes, always', 'No — types are erased at compile time; validate runtime data (e.g. zod)', 'Only with strict mode', 'Only in Next.js'], answer: 1, explain: 'Types vanish in compiled JS. Runtime validation (zod) is needed for untrusted data.' },
    ],
    topics: pick(['ts-basics', 'ts-interfaces-unions', 'ts-generics-utility', 'ts-react', 'ts-api-migration']),
  },
  {
    id: 'p5', icon: '🟢', title: 'Phase 5 · Node.js & Express (REST APIs)', weeks: 'Weeks 7–8', color: '#65a30d',
    tagline: 'Node runtime and npm first, HTTP/REST exactly before controllers, then Express routing, middleware, zod validation, clean errors, CORS, uploads and layered API structure.',
    outcome: 'A structured Express REST API (routes/controllers/services) with validation and consistent error JSON, tested in Postman.',
    boss: [
      { q: 'Correct status code after creating a product via POST?', options: ['200', '201', '204', '302'], answer: 1, explain: '201 Created. 204 = success with no body, common for DELETE.' },
      { q: 'Express middleware that does not call next() and does not send a response causes...', options: ['Automatic 404', 'Request hangs forever', 'Server restart', 'CORS error'], answer: 1, explain: 'The chain stops; the client waits until timeout. Always next() or respond.' },
      { q: 'Where do secrets like DB passwords belong?', options: ['In code', 'In .env, read via process.env, never committed', 'In package.json', 'In the frontend'], answer: 1, explain: 'Environment variables per environment; .env stays in .gitignore.' },
    ],
    topics: pick([
      'node-runtime-npm', 'node-modules-fs-env', 'http-rest', 'express-routing-middleware',
      'express-validation-errors', 'express-cors-uploads-logging', 'express-api-structure',
    ]),
  },
  {
    id: 'p6', icon: '🍃', title: 'Phase 6 · MongoDB & Mongoose', weeks: 'Week 8–9', color: '#16a34a',
    tagline: 'Documents and CRUD, query operators and indexes, aggregation pipelines, then Mongoose schemas, relationships (embed vs reference), populate and Atlas.',
    outcome: 'Your Express API persisted in MongoDB Atlas with validated schemas, indexes and at least one aggregation report.',
    boss: [
      { q: 'Embedding vs referencing: order items inside an order document is usually...', options: ['Referencing', 'Embedding (read together, bounded size)', 'Neither works', 'A join table'], answer: 1, explain: 'Embed data read together and bounded; reference large/shared/independently-queried data.' },
      { q: 'What does an index mainly trade off?', options: ['Nothing', 'Faster reads for slightly slower writes + disk space', 'Security for speed', 'RAM for CPU'], answer: 1, explain: 'Indexes speed filtered/sorted queries but cost write time and storage. Index what you query.' },
      { q: 'In aggregation, $group with _id: "$status" and count: { $sum: 1 } gives...', options: ['All documents', 'Count of documents per status', 'Sorted documents', 'Joined documents'], answer: 1, explain: '$group buckets documents; $sum: 1 counts each document in the bucket.' },
    ],
    topics: pick([
      'mongo-basics-crud', 'mongo-queries-indexes', 'mongo-aggregation',
      'mongoose-schemas', 'mongoose-relationships-atlas',
    ]),
  },
  {
    id: 'p7', icon: '🔐', title: 'Phase 7 · Authentication, Security & Full-Stack Integration', weeks: 'Week 9–10', color: '#ef4444',
    tagline: 'bcrypt hashing, JWT access/refresh, cookies vs localStorage honestly, RBAC, then connecting your React frontend to your Express API and hardening the whole thing.',
    outcome: 'Register/login with protected routes on both frontend and backend, role checks, Cloudinary uploads, and a deployed full-stack app.',
    boss: [
      { q: 'Why hash passwords with bcrypt instead of encrypting them?', options: ['Hashing is faster', 'Hashes are one-way; even a DB leak does not reveal passwords', 'Encryption is illegal', 'bcrypt compresses data'], answer: 1, explain: 'You never need the original password — compare hashes at login. Salt makes rainbow tables useless.' },
      { q: '401 vs 403?', options: ['Same thing', '401 = not authenticated, 403 = authenticated but not allowed', '401 = server error', '403 = not found'], answer: 1, explain: 'Who are you? (401) vs you may not do this (403) — e.g. editing someone else\'s post.' },
      { q: 'Why can\'t the frontend be trusted to send the final order amount?', options: ['It is slow', 'Users can modify requests; server must recompute price from DB', 'JSON cannot hold numbers', 'CORS blocks it'], answer: 1, explain: 'Anything from the client can be tampered with. Server recalculates totals and verifies payments via webhook.' },
    ],
    topics: pick(['auth-bcrypt-jwt', 'auth-cookies-refresh-rbac', 'sessions-oauth-web-security', 'fullstack-connect', 'security-uploads-payments']),
  },
  {
    id: 'p8', icon: '▲', title: 'Phase 8 · Next.js', weeks: 'Weeks 10–11', color: '#a1a1aa',
    tagline: 'Next after plain React + APIs, so its magic is understandable: App Router, server vs client components, data fetching/caching, SSR/SSG/ISR, route handlers, server actions, SEO and Vercel deployment.',
    outcome: 'A Next.js app with server components, SEO metadata, route handlers/server actions, deployed on your own subdomain.',
    boss: [
      { q: 'In the App Router, components are by default...', options: ['Client components', 'Server components', 'Class components', 'Static HTML only'], answer: 1, explain: 'Server by default; add "use client" only where you need state, effects or browser APIs.' },
      { q: 'A blog post page that changes rarely and needs SEO fits best with...', options: ['CSR only', 'SSG/ISR (pre-rendered, revalidated)', 'WebSockets', 'localStorage'], answer: 1, explain: 'Pre-rendered HTML is fast and crawlable; ISR refreshes it periodically without full rebuilds.' },
      { q: 'Where must a secret API key live in Next.js?', options: ['In a client component', 'In server code / route handler via process.env (no NEXT_PUBLIC_ prefix)', 'In metadata', 'In the URL'], answer: 1, explain: 'NEXT_PUBLIC_ vars ship to the browser. Secrets stay server-side only.' },
    ],
    topics: pick([
      'next-why-router', 'next-server-client', 'next-data-caching', 'next-rendering',
      'next-route-handlers-actions', 'next-seo-auth-deploy',
    ]),
  },
  {
    id: 'p9', icon: '🧪', title: 'Phase 9 · Testing & Production', weeks: 'Week 12', color: '#14b8a6',
    tagline: 'Vitest + React Testing Library, API tests, ESLint/Prettier, Docker, GitHub Actions CI, and deploying frontend + backend + Atlas like a professional.',
    outcome: 'One full-stack project live with tests, CI on every push, and environment variables configured per environment.',
    boss: [
      { q: 'React Testing Library philosophy: test...', options: ['Component internal state', 'What the user sees and does', 'CSS class names', 'Every line of code'], answer: 1, explain: 'Query by role/text like a user; tests survive refactors that keep behaviour.' },
      { q: 'Docker image vs container?', options: ['Same thing', 'Image = packaged blueprint, container = running instance', 'Container is the file', 'Image runs the app'], answer: 1, explain: 'Build an image once; run many containers from it anywhere Docker runs.' },
      { q: 'CI on GitHub Actions mainly gives you...', options: ['Free hosting', 'Automatic lint/test/build checks on every push/PR', 'A database', 'Design tools'], answer: 1, explain: 'Broken code is caught before merge/deploy, not by your users.' },
    ],
    topics: pick(['testing-vitest-rtl', 'testing-api-quality', 'docker-ci', 'deployment-production', 'production-ops']),
  },
  {
    id: 'p10', icon: '🏆', title: 'Phase 10 · Portfolio Projects & Interviews', weeks: 'Weeks 13–14', color: '#eab308',
    tagline: 'Convert learning into proof: two deep honest projects, GitHub evidence, and structured JS/React/Node/Mongo/TS/Next interview preparation with cold coding.',
    outcome: 'Resume-ready projects you can explain in 2 minutes, live links, and applications going out for MERN roles.',
    boss: [
      { q: 'Strongest resume project signal?', options: ['Six half-finished clones', 'Two complete deployed projects you can explain deeply', 'Only certificates', 'Tutorial screenshots'], answer: 1, explain: 'Depth, completeness and live evidence beat quantity.' },
      { q: 'Your resume lists RTK Query. In the interview you should...', options: ['Hope they do not ask', 'Explain endpoints, cache tags and invalidation from your project', 'Say AI wrote it', 'Change the topic'], answer: 1, explain: 'Every resume claim gets tested. Path A of Phase 3 exists so this claim is truly yours.' },
      { q: 'Best structure for "Explain your project"?', options: ['List every file', 'Problem → stack & why → your features → one hard bug → live demo', 'Read the README', 'Only mention UI'], answer: 1, explain: 'A story with decisions and evidence, in about 2 minutes.' },
    ],
    topics: pick(['portfolio-projects-topic', 'interview-js-react', 'interview-backend-next']),
  },
  {
    id: 'p11', icon: '🏗️', title: 'Phase 11 · System Design Concepts', weeks: 'Week 15+', color: '#8b5cf6',
    tagline: 'After the job-ready core and applications are out: how real systems scale — load balancers, caching, queues, CAP, database scaling — at honest fresher explanation level, tied to MERN examples.',
    outcome: 'You can explain load balancers, JWT vs sessions, caching, queues and SQL vs NoSQL clearly, and walk through a URL shortener / chat / e-commerce design without bluffing.',
    boss: [
      { q: 'A load balancer mainly does what?', options: ['Stores data', 'Distributes requests across healthy servers', 'Compiles code', 'Encrypts passwords'], answer: 1, explain: 'It spreads traffic (round-robin, least-connections...) and stops sending requests to unhealthy servers via health checks.' },
      { q: 'Why do stateless APIs scale horizontally more easily?', options: ['They use less RAM', 'Any server can handle any request — no session stuck to one machine', 'They skip the database', 'They need no load balancer'], answer: 1, explain: 'State lives in DB/cache/token, not server memory, so you can add servers freely behind the balancer.' },
      { q: 'Cache-aside pattern means...', options: ['DB caches itself', 'App checks cache first, falls back to DB, then fills cache with a TTL', 'Frontend caches everything', 'No database needed'], answer: 1, explain: 'Read-through logic in your app; invalidation (when cached data goes stale) is the hard part.' },
    ],
    topics: pick([
      'sd-approach', 'sd-scalability-load-balancer', 'sd-latency-availability', 'sd-cap-consistency',
      'sd-caching-cdn-redis', 'sd-database-scaling', 'sd-queues-async', 'sd-rate-limit-gateway',
      'sd-realtime', 'sd-monolith-microservices', 'sd-design-exercises',
    ]),
  },
  {
    id: 'p12', icon: '👑', title: 'Phase 12 · Advanced (After Job-Ready)', weeks: 'Later', color: '#e11d48',
    tagline: 'Optional depth once employed or interviewing confidently: GraphQL and React Native awareness. Never before the MERN core is solid.',
    outcome: 'You can compare GraphQL vs REST honestly and explain how React skills transfer to mobile.',
    boss: [
      { q: 'GraphQL mainly solves which REST pain?', options: ['Slow databases', 'Over-fetching/under-fetching with many endpoints', 'CSS layout', 'Password storage'], answer: 1, explain: 'Clients ask for exactly the fields they need from one endpoint — at the cost of caching/complexity trade-offs.' },
      { q: 'React Native reuses from React mainly...', options: ['DOM and CSS files', 'Components, hooks, state and JS logic (native UI primitives differ)', 'Express APIs', 'MongoDB schemas'], answer: 1, explain: 'Same mental model and logic; View/Text replace div/p, styling is StyleSheet-based.' },
      { q: 'Best time to learn these advanced topics?', options: ['Before JavaScript', 'After job-ready core + applications out', 'Instead of projects', 'Never'], answer: 1, explain: 'Depth after breadth: core MERN gets the job; advanced topics grow the career.' },
    ],
    topics: pick(['graphql', 'react-native-awareness']),
  },
]

export const BADGES = [
  { id: 'first-step', icon: '👣', name: 'First Step', desc: 'Complete your first sub-topic', test: (s) => s.doneSubs >= 1 },
  { id: 'js-revived', icon: '🟨', name: 'JavaScript Revived', desc: 'Complete all of Phase 1', test: (s) => s.phaseDone('p1') },
  { id: 'react-builder', icon: '⚛️', name: 'React Builder', desc: 'Complete Phase 3 (one state path is enough)', test: (s) => s.phaseDone('p3') },
  { id: 'type-safe', icon: '🔷', name: 'Type Safe', desc: 'Complete all of Phase 4 (TypeScript)', test: (s) => s.phaseDone('p4') },
  { id: 'api-smith', icon: '🟢', name: 'API Smith', desc: 'Complete all of Phase 5 (Node/Express)', test: (s) => s.phaseDone('p5') },
  { id: 'db-wizard', icon: '🍃', name: 'Database Wizard', desc: 'Complete all of Phase 6 (MongoDB)', test: (s) => s.phaseDone('p6') },
  { id: 'security-guard', icon: '🛡️', name: 'Security Guard', desc: 'Complete all of Phase 7 (Auth)', test: (s) => s.phaseDone('p7') },
  { id: 'next-level', icon: '▲', name: 'Next Level', desc: 'Complete all of Phase 8 (Next.js)', test: (s) => s.phaseDone('p8') },
  { id: 'boss-slayer', icon: '⚔️', name: 'Boss Slayer', desc: 'Pass 3 phase boss challenges', test: (s) => s.bossesPassed >= 3 },
  { id: 'quiz-master', icon: '🧠', name: 'Quiz Master', desc: 'Answer 15 topic quizzes correctly', test: (s) => s.quizCorrect >= 15 },
  { id: 'problem-solver', icon: '🧩', name: 'Problem Solver', desc: 'Solve 15 practice problems', test: (s) => s.problemsSolved >= 15 },
  { id: 'streak-7', icon: '🔥', name: '7-Day Streak', desc: 'Study 7 days in a row', test: (s) => s.bestStreak >= 7 },
  { id: 'streak-30', icon: '🌋', name: '30-Day Streak', desc: 'Study 30 days in a row', test: (s) => s.bestStreak >= 30 },
  { id: 'halfway', icon: '🏁', name: 'Halfway Hero', desc: 'Reach 50% overall progress', test: (s) => s.percent >= 50 },
  { id: 'system-thinker', icon: '🏗️', name: 'System Thinker', desc: 'Complete Phase 11 (System Design Concepts)', test: (s) => s.phaseDone('p11') },
  { id: 'mern-master', icon: '👑', name: 'MERN Master', desc: 'Complete every phase (one state path enough)', test: (s) => s.percent >= 100 },
]
