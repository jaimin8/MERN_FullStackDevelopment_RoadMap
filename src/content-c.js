const topic = (o) => ({ level: 'Core', mins: 60, resources: [], problems: [], interview: [], mistakes: [], ...o });

export const TOPICS_C = [
topic({
  id: 'next-why-router', title: 'Why Next.js & the App Router', level: 'Core', mins: 75,
  what: "Next.js is a React framework that adds file-based routing, server rendering, and production tooling on top of React. The App Router (the app/ folder) is its current routing system.",
  overview: "Plain React with Vite gives you a single-page app: one HTML file, client-side routing you install yourself, and no server rendering. Next.js adds routing from folders, rendering on the server, data fetching on the server, image/font optimisation, and API routes in one framework. That power has a cost: more concepts (server vs client components, caching) and a stricter mental model. Honestly, for a pure dashboard behind login, Vite React is simpler; for public pages, SEO, and full-stack in one repo, Next.js earns its place. You have used Next.js before without deep knowledge — this topic rebuilds the why, cold.",
  why: "Interviewers will ask why Next.js over plain React, and many product companies use it. If you can only say 'it is popular', you sound tutorial-deep. Knowing the trade-off honestly is the answer that gets believed.",
  usedIn: "A storefront or blog where product pages must be found by Google uses Next.js so pages arrive as real HTML. An internal support panel like the one you built could live in either, but Next.js lets the same app serve pages and small API endpoints together.",
  subs: ['Next.js vs Vite React: what each gives you', 'File-based routing: folders in app/ become URLs', 'page.tsx, layout.tsx and nested layouts', 'loading.tsx and error.tsx special files', 'Link navigation and prefetching', 'Dynamic segments: [id] and [...slug]', 'Route groups: (marketing) without URL change', 'not-found.tsx and metadata basics'],
  concepts: [
    ['File-based routing', 'A folder app/products/[id]/page.tsx automatically serves /products/42. There is no route table to maintain; the folder tree IS the route tree. Only files named page.tsx are public routes, so helper components can live beside them safely.'],
    ['Layouts', 'layout.tsx wraps every page under its folder and does not re-render on navigation between them. Put the navbar and sidebar there once instead of repeating them per page. Nested layouts compose: root layout, then dashboard layout inside it.'],
    ['Link and prefetching', 'The Link component does client-side navigation without a full page reload, and in production Next.js prefetches linked pages in the background when they enter the viewport. That is why Next apps feel instant after the first load.'],
    ['Route groups', 'A folder named (auth) organises files without adding /auth to the URL. Use groups to give login pages a different layout from the dashboard while keeping URLs clean: /login, not /auth/login.']
  ],
  code: `// app/products/[id]/page.tsx  ->  serves /products/42
import Link from 'next/link';

export default async function ProductPage({ params }) {
  const { id } = await params; // params is a promise in recent Next
  return (
    <main>
      <h1>Product {id}</h1>
      <Link href="/products">Back to all products</Link>
    </main>
  );
}

// app/products/layout.tsx  ->  wraps every /products/* page
export default function ProductsLayout({ children }) {
  return (
    <section>
      <nav>Shop nav stays mounted across product pages</nav>
      {children}
    </section>
  );
}`,
  mistakes: ['Creating routes with react-router inside Next.js — the app/ folder already is the router.', 'Naming a file ProductPage.tsx and wondering why no route exists — only page.tsx creates a route.', 'Using a plain anchor tag for internal links, losing prefetching and client navigation.'],
  task: 'Cold build: create a Next app with routes /, /about, /products, /products/[id], a shared root layout with nav, a (auth) route group with /login, plus loading.tsx and not-found.tsx. No tutorial open; docs allowed only after 10 stuck minutes.',
  done: 'You can explain Next vs Vite in 4 sentences, predict the URL for any app/ folder tree, and rebuild the route skeleton above from a blank folder without notes.',
  problems: [
    { level: 'Easy', q: 'Given app/(shop)/cart/page.tsx and app/blog/[...slug]/page.tsx, what URLs do they serve? Give two examples for the blog route.', solution: 'Cart serves /cart — the (shop) group adds nothing to the URL. The catch-all serves /blog/hello, /blog/2026/hello, and deeper paths; slug arrives as an array of segments.' },
    { level: 'Medium', q: 'Your dashboard sidebar re-renders and loses scroll position on every page change. Where should it live and why?', solution: 'In app/dashboard/layout.tsx. Layouts persist across navigation within their segment, so the sidebar stays mounted while only the page below it swaps.' }
  ],
  quiz: { q: 'Which file makes a folder in app/ into a public route?', options: ['index.tsx', 'page.tsx', 'route.tsx for pages', 'main.tsx'], answer: 1, explain: 'Only page.tsx exposes a UI route; route.ts is for API handlers, and other files are just colocated code.' },
  interview: [
    ['Why use Next.js instead of plain React with Vite?', 'Next adds file routing, server rendering for SEO and fast first paint, server data fetching, and API routes in one framework. For a login-only dashboard Vite is simpler and fine; for public, SEO-sensitive or full-stack pages Next earns its extra concepts. I choose based on whether pages must be indexed and how much server work the app needs.'],
    ['What do loading.tsx and error.tsx do?', 'loading.tsx shows an instant fallback UI while the page segment loads, powered by React Suspense. error.tsx is an error boundary for that segment: if rendering throws, it shows a recoverable error UI with a reset button instead of crashing the whole app.']
  ],
  resources: [['Next.js App Router docs', 'https://nextjs.org/docs/app'], ['Routing fundamentals', 'https://nextjs.org/docs/app/getting-started/layouts-and-pages']]
}),
topic({
  id: 'next-server-client', title: 'Server vs Client Components', level: 'Core', mins: 90,
  what: "In the App Router every component is a Server Component by default; adding 'use client' at the top of a file makes it (and its imports) run in the browser.",
  overview: "Server Components render on the server: they can read databases and secrets directly, ship zero JavaScript to the browser, but cannot use state, effects, or browser APIs. Client Components are the React you already know: useState, onClick, window — but their code is downloaded by the user. The skill is pushing the client boundary as low as possible: keep pages and data on the server, and make only the interactive leaf (a button, a form, a chart) a client component. Passing server-rendered children into a client component keeps the heavy parts on the server. Hydration is the browser attaching interactivity to server HTML; mismatches between server and first client render cause hydration errors.",
  why: "This is the single most asked Next.js interview topic and the source of most beginner Next bugs. Getting the boundary right also directly improves performance, which interviewers love hearing quantified.",
  usedIn: "A product page fetches the product on the server (Server Component) and renders a small AddToCart button as a Client Component. The page HTML is instant and SEO-friendly; only the button ships interactive JavaScript.",
  subs: ['Default: everything is a Server Component', "The 'use client' boundary and what it pulls in", 'What server components can do: DB, secrets, fs', 'What only client components can do: hooks, events, window', 'Composition: passing server children into client wrappers', 'Props across the boundary must be serializable', 'Hydration: what it is and why mismatches error', 'Keeping the client boundary low in the tree'],
  concepts: [
    ['The boundary rule', "Once a file says 'use client', everything it imports becomes client code too. That is why you put the directive on the smallest leaf component, not on the page — one directive at the top of a page silently turns the whole tree into browser JavaScript."],
    ['Serializable props', 'Props passed from a server to a client component cross the network, so they must be plain data: strings, numbers, arrays, plain objects. Functions, class instances, and Dates need care. If you need a callback, define it inside the client component or use a Server Action.'],
    ['Composition pattern', 'A client component can receive server-rendered content as children. Example: a client Modal shell wrapping server-fetched content. The shell is interactive; the content never ships as JavaScript. This is the standard escape hatch when you need both.'],
    ['Hydration mismatch', 'The server sends HTML; React then hydrates it expecting the first client render to match. Rendering Date.now(), Math.random(), or window-dependent UI during first render breaks the match and throws the famous hydration error. Fix: render those after mount in useEffect, or suppress deliberately.']
  ],
  code: `// app/products/page.tsx — Server Component (default, no directive)
import AddToCartButton from './AddToCartButton';

export default async function ProductsPage() {
  const res = await fetch('https://api.example.com/products');
  const products = await res.json(); // runs on server, no JS shipped for this
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.name} — Rs {p.price}
          <AddToCartButton productId={p.id} />
        </li>
      ))}
    </ul>
  );
}

// app/products/AddToCartButton.tsx — Client Component (interactive leaf)
'use client';
import { useState } from 'react';

export default function AddToCartButton({ productId }) {
  const [added, setAdded] = useState(false);
  return (
    <button onClick={() => setAdded(true)}>
      {added ? 'Added' : 'Add to cart'}
    </button>
  );
}`,
  mistakes: ["Putting 'use client' on the page file, turning the entire tree into client JavaScript.", 'Using useState or onClick in a Server Component and not understanding the build error.', 'Passing a function prop from server to client, or rendering new Date() during first render and hitting hydration errors.'],
  task: 'Cold build: a server page that fetches a list (any public JSON API), renders it, and includes one client counter/like button per row plus a client modal that receives server-rendered children. Then deliberately cause a hydration error with Date.now() and fix it.',
  done: 'Given any component you can say server or client and why, you can fix the three classic boundary errors unaided, and your page ships interactivity only in leaf components.',
  problems: [
    { level: 'Easy', q: 'A component needs useEffect and also reads a secret API key. How do you structure it?', solution: 'Split it: a Server Component reads the secret and fetches data, then passes plain data as props to a small Client Component that uses useEffect. Secrets never reach the browser.' },
    { level: 'Medium', q: 'Why does adding use client to a layout hurt performance more than adding it to a button?', solution: 'The directive pulls the file and all its imports into the client bundle. A layout imports nav, sidebars, and children trees, so huge code ships to the browser; a leaf button ships almost nothing.' }
  ],
  quiz: { q: 'Which is allowed inside a Server Component?', options: ['useState for a toggle', 'onClick handler', 'Direct database query with a secret key', 'window.localStorage read'], answer: 2, explain: 'Server Components run only on the server, so DB access and secrets are safe there; hooks, events, and browser APIs need a Client Component.' },
  interview: [
    ['Explain Server vs Client Components.', 'Server Components are the default: they render on the server, can access DBs and secrets, and ship no JavaScript, but have no state or browser APIs. Client Components start with use client and behave like classic React. I keep pages and data fetching on the server and push the client boundary down to interactive leaves, using children composition when a client shell must wrap server content.'],
    ['What causes a hydration error and how do you fix it?', 'The first client render differs from server HTML — usually Date, random values, or browser-only data rendered immediately. I move such values into useEffect after mount or render a stable placeholder first, so server and first client render match.']
  ],
  resources: [['Server and Client Components', 'https://nextjs.org/docs/app/getting-started/server-and-client-components'], ['Next.js docs home', 'https://nextjs.org/docs']]
}),
topic({
  id: 'next-data-caching', title: 'Data fetching & caching in Next', level: 'Core', mins: 90,
  what: 'Server Components fetch data directly with async/await, and Next.js layers caching and revalidation options on top of fetch and route segments.',
  overview: "In Next you fetch where you render: an async Server Component awaits fetch or a DB query, no useEffect waterfall. Fetch results can be cached, revalidated on a timer (ISR-style), or forced fresh per request. Recent Next versions cache less by default than older ones, so you must state your intent explicitly instead of assuming. generateStaticParams pre-builds known dynamic routes at build time. loading.tsx with Suspense streams slow sections while the rest of the page shows instantly. Errors during fetch should land in error.tsx or be handled with explicit checks, never a blank screen.",
  why: "Caching questions separate people who deployed Next from people who watched it. Stale-data bugs in production are usually caching misunderstandings, and interviewers probe exactly there.",
  usedIn: "A blog post page is fetched once and revalidated every hour; a dashboard orders page must always be fresh. Same framework, opposite cache settings — chosen per route based on how stale the data may be.",
  subs: ['Async Server Components: fetch where you render', 'fetch cache options: force-cache vs no-store', 'Revalidation: next.revalidate seconds (time-based ISR)', 'On-demand revalidation: revalidatePath / revalidateTag', 'generateStaticParams for dynamic routes', 'loading.tsx and Suspense streaming', 'Parallel vs sequential fetching (waterfalls)', 'Error handling: error.tsx and notFound()'],
  concepts: [
    ['Explicit cache intent', 'Do not rely on defaults you half-remember. Decide per fetch: static forever (marketing copy), revalidate every N seconds (product list), or no-store (user-specific dashboard). Write the option in code so the next reader sees the decision.'],
    ['Waterfalls', 'Awaiting fetch A, then B, then C in sequence makes the page as slow as the sum. Start independent fetches together with Promise.all, or split slow sections behind Suspense so fast content streams first.'],
    ['Streaming with Suspense', 'Wrap a slow component in Suspense with a fallback, or add loading.tsx for the segment. The shell and fast parts render immediately; the slow part fills in. Users perceive a much faster page even if total time is unchanged.'],
    ['Revalidate after mutation', 'After a form or action changes data, cached pages showing old data must be invalidated with revalidatePath or revalidateTag. Forgetting this is the classic I saved but the list did not update bug.']
  ],
  code: `// Cached, refreshed at most every 60 seconds (ISR-style)
async function getProducts() {
  const res = await fetch('https://api.example.com/products', {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error('Failed to load products');
  return res.json();
}

// Always fresh — user-specific data
async function getMyOrders() {
  const res = await fetch('https://api.example.com/my-orders', {
    cache: 'no-store',
  });
  return res.json();
}

// Pre-build known product pages at build time
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ id: String(p.id) }));
}`,
  mistakes: ['Fetching in useEffect inside Next pages out of Vite habit, losing SSR and SEO.', 'Caching user-specific data and showing one user another user stale page.', 'Sequential awaits for independent data, creating a slow waterfall.'],
  task: 'Cold build: a products page with revalidate 60, a dashboard page with no-store, generateStaticParams for product detail, a loading.tsx skeleton, and an error.tsx with retry. Break the API URL once and confirm the error UI appears.',
  done: 'You can choose and justify a cache setting per route, explain revalidation in plain words, and demonstrate streaming plus error handling without notes.',
  problems: [
    { level: 'Easy', q: 'A pricing page changes once a day but must never be more than an hour stale. Which setting?', solution: 'next revalidate of 3600 seconds: served from cache instantly, regenerated in the background after an hour. Static speed with bounded staleness.' },
    { level: 'Medium', q: 'Page loads user profile (200ms), then orders (200ms), then recommendations (200ms) sequentially. Two ways to speed it up?', solution: 'Fetch independent data in parallel with Promise.all (about 200ms total), and/or stream recommendations behind Suspense so profile and orders show first.' }
  ],
  quiz: { q: 'Which fetch option guarantees fresh data on every request?', options: ['force-cache', 'next revalidate 60', 'cache no-store', 'generateStaticParams'], answer: 2, explain: 'no-store opts out of caching entirely; revalidate serves cached data within the window, and generateStaticParams only pre-builds routes.' },
  interview: [
    ['How does data fetching differ in Next vs plain React?', 'In plain React you fetch in useEffect after mount, so users see spinners and crawlers see empty HTML. In Next, async Server Components fetch during server rendering, the HTML arrives filled, and caching/revalidation controls freshness per route. Client fetching still exists for interactive, user-triggered data.'],
    ['Your updated product still shows the old price. What do you check?', 'Whether the page or fetch is cached and whether the mutation invalidated it. I would add revalidatePath or a tag revalidation after the update, and verify the route is not statically generated without a revalidate window.']
  ],
  resources: [['Fetching data', 'https://nextjs.org/docs/app/getting-started/fetching-data'], ['Caching and revalidating', 'https://nextjs.org/docs/app/getting-started/caching-and-revalidating']]
}),
topic({
  id: 'next-rendering', title: 'SSR, SSG, ISR & CSR — choosing rendering', level: 'Core', mins: 75,
  what: 'Four ways a page can be produced: on the server per request (SSR), at build time (SSG), build-time with periodic refresh (ISR), or in the browser (CSR).',
  overview: "CSR is the classic Vite SPA: empty HTML shell, JavaScript fetches and renders; simple and fine behind login, weak for SEO and first paint. SSG builds HTML once at deploy: fastest and cheapest, but data is frozen until rebuild. ISR is SSG plus a revalidate timer or on-demand refresh, so pages stay fast yet update. SSR renders per request: always fresh and personalised, but every visit costs server time. In Next these are per-route choices, not app-wide religion: marketing SSG, product ISR, dashboard SSR or CSR. Dynamic APIs like cookies and searchParams push a route toward dynamic rendering, so know what forces it.",
  why: "SSR vs CSR is a guaranteed interview question for anyone listing Next.js. A per-route decision framework, with SEO and cost reasoning, is the answer that sounds like experience.",
  usedIn: "An e-commerce site: homepage SSG, product pages ISR every minute, cart and checkout SSR/CSR because they are personal. One app, three strategies, each matched to data freshness and audience.",
  subs: ['CSR: browser renders, the Vite SPA model', 'SSG: HTML at build time', 'ISR: static plus revalidation', 'SSR: HTML per request', 'SEO and first-paint implications of each', 'What makes a route dynamic: cookies, headers, searchParams', 'Per-route choice framework: freshness, personalisation, traffic', 'Static vs dynamic route output in build logs'],
  concepts: [
    ['The freshness spectrum', 'SSG is frozen at build, ISR is stale-but-bounded, SSR is fresh per request, CSR is fresh but late (after JS loads). Pick the cheapest option whose staleness your users can tolerate.'],
    ['SEO reality', 'Crawlers handle JavaScript better than before, but server-rendered HTML is still faster to index, more reliable for social previews, and better for slow devices. Public content pages should not depend on client rendering.'],
    ['Personalisation forces dynamic', 'Anything per-user — cookies, auth headers, search params — cannot be one shared static page. Those routes render per request or fetch client-side after a static shell.'],
    ['Cost angle', 'Static pages are served from CDN cache almost free and scale infinitely. SSR pays compute per visit. At fresher scale the point is awareness: do not SSR a page that changes monthly.']
  ],
  code: `// SSG: no dynamic APIs, data fetched at build
export default async function AboutPage() {
  return <main>About us — built once, served from CDN</main>;
}

// ISR: static, regenerated at most every 60s
export const revalidate = 60;
export default async function ProductsPage() {
  const res = await fetch('https://api.example.com/products');
  const products = await res.json();
  return <main>{products.length} products</main>;
}

// SSR: per-request, personalised
import { cookies } from 'next/headers';
export default async function DashboardPage() {
  const store = await cookies(); // dynamic API -> renders per request
  const user = store.get('session');
  return <main>Welcome back</main>;
}`,
  mistakes: ['Claiming Next.js means everything is SSR — most routes should be static or ISR.', 'Server-rendering a login-only dashboard for SEO that no crawler will ever see.', 'Using cookies or searchParams in a page you expected to be static, then wondering why it is slow.'],
  task: 'Cold build one small app with four routes demonstrating SSG, ISR (revalidate 30), SSR (reads a cookie), and a CSR page with useEffect fetch. Read the build output symbols and label each route; write one line justifying each choice.',
  done: 'You can define all four from memory with an example each, read Next build output, and defend a rendering choice for any page type an interviewer names.',
  problems: [
    { level: 'Easy', q: 'A docs site with 500 pages updated weekly. Rendering choice and why?', solution: 'SSG: build all pages at deploy, serve from CDN. Fastest, cheapest, perfect SEO; weekly rebuild on publish is fine.' },
    { level: 'Medium', q: 'A flash-sale page: prices change every minute, huge traffic, same for everyone. SSR or ISR?', solution: 'ISR with short revalidate (30-60s): CDN serves almost all traffic, data at most a minute stale. SSR would hammer the server for identical pages.' }
  ],
  quiz: { q: 'Which strategy gives fresh-per-request HTML with good SEO but costs server time per visit?', options: ['CSR', 'SSG', 'SSR', 'ISR with revalidate 3600'], answer: 2, explain: 'SSR renders on each request, so HTML is complete for crawlers and always fresh, at per-visit compute cost.' },
  interview: [
    ['SSR vs CSR — when do you pick each?', 'SSR when the page is public, SEO matters, or first paint on slow devices matters; HTML arrives ready. CSR for app-like screens behind login where SEO is irrelevant and interactivity dominates. In Next I mix per route: static or ISR for public pages, dynamic or client for dashboards.'],
    ['What is ISR in one example?', 'A product page built statically and served from CDN, but regenerated in the background at most once a minute. Users get static speed; prices are never more than a minute stale. It is SSG with a freshness budget.']
  ],
  resources: [['Server and Client Components', 'https://nextjs.org/docs/app/getting-started/server-and-client-components'], ['Caching and revalidating', 'https://nextjs.org/docs/app/getting-started/caching-and-revalidating']]
}),
topic({
  id: 'next-route-handlers-actions', title: 'Route Handlers & Server Actions', level: 'Core', mins: 90,
  what: 'Route Handlers are API endpoints inside Next (app/api/.../route.ts); Server Actions are server functions you call directly from forms and client components.',
  overview: "A route.ts file exports GET, POST, PUT, DELETE functions that receive a Request and return a Response — Express-like, but inside your Next app and deployed with it. Server Actions go further: mark a function 'use server', pass it to a form action, and Next wires the POST, serialization, and progressive enhancement for you. After a mutation you call revalidatePath so cached pages refresh. The honest architecture question: route handlers/actions suit one Next app talking to its own UI; a separate Express API suits multiple clients (mobile app, partners), long-running jobs, WebSockets, or a team that wants a standalone backend. Many real products use Next for web plus Express/Nest for the API — say that plainly instead of forcing everything into Next.",
  why: "You claim MERN plus Next; interviewers will test whether you know where Next backend features end and a real API begins. This topic also unlocks full-stack Next projects you can actually finish and explain.",
  usedIn: "A blog admin uses a Server Action to publish a post and revalidate the homepage. A mobile app plus web app sharing orders uses a separate Express API that both clients call, with Next only rendering the web UI.",
  subs: ['app/api route.ts: GET and POST handlers', 'Reading params, query strings, and JSON bodies', 'Returning JSON with status codes', 'Server Actions with form action', 'use server: file-level and inline', 'revalidatePath after mutations', 'Validation and error returns in actions', 'Route handlers/actions vs separate Express API'],
  concepts: [
    ['Route handler shape', 'Export named functions per HTTP method. They run only on the server, can use secrets and DB clients, and return Response.json with a status. It is an API endpoint colocated with the app — great for webhooks, public JSON, and third-party callbacks.'],
    ['Server Actions', 'An async function marked use server becomes a secure POST endpoint automatically. Forms can call it without client JavaScript, and client components can invoke it like a function. Always validate input and check auth inside the action — it is a public endpoint, not a private function.'],
    ['Revalidate after write', 'Mutations must invalidate cached reads: revalidatePath for a page, revalidateTag for tagged fetches. Skip it and users see stale lists after saving — the most common actions bug.'],
    ['When Express still wins', 'Multiple clients, WebSockets, background workers, heavy file processing, or an existing API team: keep a separate backend. Next handlers are request/response functions on serverless infrastructure, with time limits and no long-lived connections.']
  ],
  code: `// app/api/products/route.ts
import { NextResponse } from 'next/server';

export async function GET(request) {
  const q = new URL(request.url).searchParams.get('q') || '';
  const products = [{ id: 1, name: 'Keyboard' }].filter((p) =>
    p.name.toLowerCase().includes(q.toLowerCase())
  );
  return NextResponse.json(products);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name) {
    return NextResponse.json({ error: 'name required' }, { status: 400 });
  }
  return NextResponse.json({ id: 2, name: body.name }, { status: 201 });
}

// app/actions.ts — Server Action used by a form
'use server';
import { revalidatePath } from 'next/cache';

export async function createProduct(formData) {
  const name = String(formData.get('name') || '').trim();
  if (!name) return { error: 'Name is required' };
  // save to DB here, after auth check
  revalidatePath('/products');
  return { ok: true };
}`,
  mistakes: ['Trusting form input in a Server Action without validation or auth check.', 'Forgetting revalidatePath, so the list page shows stale data after adding an item.', 'Building WebSocket or long-job features into route handlers instead of a real backend service.'],
  task: 'Cold build: GET/POST /api/products with query filter and 400/201 handling, plus a form using a Server Action that adds a product and revalidates the list page. Test the API with curl or Postman and note status codes.',
  done: 'You can write both patterns from memory, explain the security rule for actions, and argue Next-only vs Next-plus-Express for a given product without hand-waving.',
  problems: [
    { level: 'Easy', q: 'A form adds a todo but the list does not update until manual refresh. Likely cause and fix?', solution: 'The list page is cached and the action never invalidated it. Call revalidatePath with the list route (or revalidateTag) after the mutation.' },
    { level: 'Medium', q: 'Startup has a Next web app today, Android app next quarter, same orders API. Route handlers or Express?', solution: 'Separate Express API both clients share; Next renders web and calls the API. Duplicating order logic in route handlers for mobile later means two backends to keep consistent.' }
  ],
  quiz: { q: 'A Server Action is best described as:', options: ['A client-side function', 'An automatically created secure POST endpoint running on the server', 'A database trigger', 'A React hook'], answer: 1, explain: 'use server functions become POST endpoints; that is why input validation and auth checks inside them are mandatory.' },
  interview: [
    ['Route Handlers vs Server Actions?', 'Route handlers are explicit HTTP endpoints — good for webhooks, public APIs, and non-form clients. Server Actions are server functions wired to forms and components for mutations inside my own UI, with revalidation after writes. Both run on the server and both need auth and validation.'],
    ['When would you still build a separate Express backend with Next?', 'When other clients like mobile apps need the same API, or I need WebSockets, background jobs, or long-running work. For a single web product, Next handlers and actions keep deployment simple; I would not split without a reason.']
  ],
  resources: [['Route Handlers', 'https://nextjs.org/docs/app/getting-started/route-handlers'], ['Server Actions and mutations', 'https://nextjs.org/docs/app/getting-started/updating-data']]
}),
topic({
  id: 'next-seo-auth-deploy', title: 'Metadata/SEO, Image & Font, auth & Vercel deployment', level: 'Core', mins: 90,
  what: 'The production layer of Next: metadata API for SEO/social cards, next/image and next/font optimisation, auth options, and deploying to Vercel with env vars and a custom domain.',
  overview: "Export a metadata object (or generateMetadata for dynamic pages) and Next renders title, description, and Open Graph tags into the HTML head — the SEO basics every public page needs. next/image serves resized, modern-format images with lazy loading and prevents layout shift; next/font self-hosts fonts with no extra network hop. For auth you have two honest paths: a library like Auth.js (NextAuth) for OAuth/providers and sessions, or your own JWT-in-httpOnly-cookie flow like your Express work — know the trade-off and never store tokens in localStorage for serious apps. Deployment on Vercel is git-push based: set env vars per environment in the dashboard, attach your custom domain, and remember serverless functions have time limits and cold starts.",
  why: "Shipping is the skill: a live URL with correct SEO tags, fast images, working auth, and a real domain is portfolio proof. Interviewers ask how you deployed and handled env secrets — have a true story.",
  usedIn: "Your portfolio on your own domain: metadata so it previews well on LinkedIn, next/image for project screenshots, env vars for any API keys, deployed on Vercel from GitHub. That exact setup is a project you can explain line by line.",
  subs: ['Metadata API: static metadata export', 'generateMetadata for dynamic pages', 'Open Graph and Twitter cards', 'next/image: sizes, priority, layout shift', 'next/font: self-hosted Google fonts', 'Auth options: Auth.js vs custom JWT cookies', 'Env vars: NEXT_PUBLIC_ vs server-only secrets', 'Vercel deploy, preview URLs, custom domain'],
  concepts: [
    ['Metadata flows down', 'Metadata defined in a layout applies to children unless overridden; generateMetadata can fetch the product to build a per-page title. Because it renders server-side, crawlers and social scrapers see real tags without running JavaScript.'],
    ['Image optimisation', 'next/image resizes per device, serves WebP/AVIF, lazy-loads below the fold, and reserves space to stop layout shift. Mark only the hero image priority; marking everything priority defeats the purpose.'],
    ['Public vs secret env vars', 'Anything prefixed NEXT_PUBLIC_ is baked into browser JavaScript — fine for a public API URL, fatal for a secret key. Server-only vars stay on the server. On Vercel, set values per environment: production, preview, development.'],
    ['Auth honesty', 'Auth.js gives providers, sessions, and callbacks quickly but adds abstraction you must learn to debug. Custom JWT cookies reuse your Express knowledge and you can explain every step. Either is defensible; claiming OAuth you never wired is not.']
  ],
  code: `// app/products/[id]/page.tsx
import Image from 'next/image';

export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    title: 'Product ' + id + ' | My Store',
    description: 'Details, price and reviews for product ' + id,
    openGraph: { title: 'Product ' + id, type: 'website' },
  };
}

export default function ProductPage() {
  return (
    <main>
      <Image src="/hero.jpg" alt="Product hero" width={1200} height={630} priority />
      <p>API base (public): {process.env.NEXT_PUBLIC_API_URL}</p>
    </main>
  );
}

// app/layout.tsx — font, self-hosted
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'] });
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}`,
  mistakes: ['Putting a secret key in a NEXT_PUBLIC_ variable, shipping it to every browser.', 'Using plain img tags for large screenshots, hurting load time and layout shift.', 'Committing .env files to GitHub instead of setting vars in Vercel.'],
  task: 'Cold build and deploy: a two-page Next site on Vercel with per-page metadata, one optimised image, next/font, one public and one server-only env var, and your custom domain or a subdomain attached. Verify tags with view-source.',
  done: 'A live URL exists that you deployed yourself; you can explain metadata, image/font optimisation, env var safety, and your auth choice without notes.',
  problems: [
    { level: 'Easy', q: 'Your LinkedIn post preview shows no title or image for your site. What is missing?', solution: 'Open Graph metadata in the server-rendered head: og title, description, and image via the metadata export. Scrapers do not run your client JavaScript.' },
    { level: 'Medium', q: 'A Stripe secret key works locally from .env but production fails. List checks.', solution: 'Var set in Vercel for the production environment, name spelled identically, no NEXT_PUBLIC_ prefix needed for server use, and redeployed after adding it — env changes do not apply to old deployments.' }
  ],
  quiz: { q: 'Which env var is safe for a database password in Next?', options: ['NEXT_PUBLIC_DB_PASSWORD', 'DB_PASSWORD read in a Server Component', 'A var committed in .env to GitHub', 'Hardcoded in a client component'], answer: 1, explain: 'Server-only vars never reach the browser; NEXT_PUBLIC_ values are embedded in client JavaScript for anyone to read.' },
  interview: [
    ['How do you handle SEO in Next?', 'Server-rendered pages plus the metadata API: static metadata in layouts, generateMetadata for dynamic pages, Open Graph tags for sharing, semantic HTML, and next/image for performance. I verify with view-source that tags exist in the initial HTML.'],
    ['How do you deploy and manage secrets?', 'Git push to Vercel, env vars set per environment in the dashboard, secrets server-only without the NEXT_PUBLIC_ prefix, custom domain attached with DNS. Preview deployments let me check changes before production.']
  ],
  resources: [['Metadata and OG images', 'https://nextjs.org/docs/app/getting-started/metadata-and-og-images'], ['Vercel docs', 'https://vercel.com/docs']]
}),
topic({
  id: 'testing-vitest-rtl', title: 'Unit & component testing: Vitest + React Testing Library', level: 'Core', mins: 90,
  what: 'Vitest runs fast unit tests in a Vite project; React Testing Library renders components and interacts with them the way a user would.',
  overview: "A unit test calls a function with input and asserts output with expect. A component test renders the component, queries by role or label text (what users and screen readers see), clicks and types with user-event, and asserts what appears. Mock fetch or modules so tests are fast and deterministic; never hit a real API in unit tests. Test behaviour, not implementation: assert the success message shows, not that a state variable equals true. Prioritise pure logic (price calculation, validation), critical forms, and bug regressions; do not chase 100 percent coverage on static markup. A small suite you actually run beats a huge suite you abandon.",
  why: "Testing is a common fresher gap; even basic Vitest plus RTL puts you ahead and gives interview stories about catching bugs. It also protects your portfolio projects when you refactor.",
  usedIn: "A cart total function gets unit tests for discounts and empty carts. A login form gets component tests: invalid email shows an error, valid submit calls the handler. Both run in CI on every push.",
  subs: ['Vitest setup in a Vite/React project', 'describe, test/it, expect matchers', 'Testing pure functions first', 'Rendering components with RTL', 'Queries: getByRole, getByLabelText, getByText', 'user-event: click, type, submit', 'Mocking fetch and modules with vi.fn / vi.mock', 'What to test vs what to skip'],
  concepts: [
    ['Test behaviour, not internals', 'Query by role and text, interact like a user, assert visible outcomes. Tests written this way survive refactors; tests poking state or class names break on every redesign and teach you to hate testing.'],
    ['Arrange, act, assert', 'Every test: set up data and render, perform one action, assert one outcome. One behaviour per test with a name that reads like a sentence: shows error when email is invalid.'],
    ['Mocking boundaries', 'Replace fetch, timers, and third-party modules with controlled fakes using vi.fn and vi.mock. Your code under test stays real; the outside world becomes predictable, so failures mean your bug, not network weather.'],
    ['Coverage honesty', 'Coverage percentage is a smell detector, not a goal. Ninety percent on trivial getters is worthless; solid tests on money, auth, and validation logic are gold. Say this in interviews — it signals judgement.']
  ],
  code: `// cart.test.js — pure function tests
import { describe, test, expect } from 'vitest';
import { cartTotal } from './cart';

describe('cartTotal', () => {
  test('sums price times quantity', () => {
    expect(cartTotal([{ price: 100, qty: 2 }, { price: 50, qty: 1 }])).toBe(250);
  });
  test('empty cart is zero', () => {
    expect(cartTotal([])).toBe(0);
  });
});

// LoginForm.test.jsx — component test
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';

test('shows error for invalid email', async () => {
  render(<LoginForm onSubmit={() => {}} />);
  await userEvent.type(screen.getByLabelText(/email/i), 'not-an-email');
  await userEvent.click(screen.getByRole('button', { name: /log in/i }));
  expect(await screen.findByText(/valid email/i)).toBeInTheDocument();
});`,
  mistakes: ['Querying by CSS class or test-id for everything instead of role/label queries.', 'Calling the real backend in unit tests, making them slow and flaky.', 'Testing implementation details that break on harmless refactors.'],
  task: 'Cold build: add Vitest + RTL to a small React project; write 4 unit tests for a utility (include edge cases) and 3 component tests for a form (render, invalid input error, valid submit calls handler with mocked function). All green from npm test.',
  done: 'You can set up the stack, write behaviour-style tests unaided, mock fetch, and explain what you would and would not test in a real project.',
  problems: [
    { level: 'Easy', q: 'Write a test name and assertion for a discount function: 10 percent off orders above 1000.', solution: 'Name: applies 10 percent discount above 1000. Assert finalPrice(2000) equals 1800, plus a boundary test that 1000 exactly gets no discount if the rule says above.' },
    { level: 'Medium', q: 'A component fetches products on mount. How do you test the list rendering without a server?', solution: 'Mock fetch with vi.fn returning a resolved JSON payload, render, then await findByText for a product name. Also test the failure path by mocking a rejected fetch and asserting the error message.' }
  ],
  quiz: { q: 'The preferred RTL query for a submit button is:', options: ['container.querySelector .btn', 'getByTestId submit', 'getByRole button with name', 'getByClassName primary'], answer: 2, explain: 'Role plus accessible name matches how users and assistive tech find it, and survives styling changes.' },
  interview: [
    ['What do you test in a React app?', 'Pure logic like pricing and validation first, then critical user flows: forms, auth states, error handling, with RTL queries by role and user-event. I mock network calls, test behaviour not internals, and add a regression test for every real bug I fix.'],
    ['Unit vs integration vs end-to-end tests?', 'Unit: one function or component in isolation, fast, many. Integration: several pieces together, like form plus mocked API. End-to-end: real browser through the whole app, slowest, fewest, reserved for critical journeys like checkout.']
  ],
  resources: [['Vitest docs', 'https://vitest.dev/guide/'], ['React Testing Library', 'https://testing-library.com/docs/react-testing-library/intro/']]
}),
topic({
  id: 'testing-api-quality', title: 'API testing, ESLint & Prettier', level: 'Core', mins: 75,
  what: 'Supertest exercises your Express API in code, Postman collections test it manually and shareably, and ESLint plus Prettier keep code consistent automatically.',
  overview: "API tests import your Express app, fire requests with supertest, and assert status codes and JSON shape — catching broken routes before users do. Use a test database or in-memory Mongo so tests never touch real data. Postman collections document endpoints with saved examples and environment variables; a shared collection is also great portfolio evidence. ESLint catches bug patterns (unused vars, missing hook deps) while Prettier only formats; run both via npm scripts and in CI so style debates end. Husky pre-commit hooks are awareness-level: useful, but CI is the real gate. Code review habits — small PRs, self-review the diff, explain why — matter as much as tools.",
  why: "Backend roles ask how you verify APIs; frontend roles ask about lint/format setup. Together they signal you can work in a team codebase, not just solo tutorials.",
  usedIn: "Your MERN project ships with supertest tests for auth and CRUD happy/error paths, a Postman collection in the repo, and lint plus format scripts that CI runs on every push.",
  subs: ['Supertest: request(app).get/post assertions', 'Testing status codes and error shapes', 'Test database isolation', 'Postman collections and environments', 'ESLint config: rules that catch bugs', 'Prettier: formatting without arguments', 'npm scripts: lint, format, test', 'Husky awareness and code review habits'],
  concepts: [
    ['Export app, listen separately', 'Keep app creation in app.js and server.listen in server.js. Tests import the app without opening a port, so supertest runs fast and parallel-safe. This small structure decision enables all API testing.'],
    ['Assert the contract', 'Check status code, response shape, and error format — not just that it returned something. A 200 with the wrong shape is still a broken API for your frontend.'],
    ['Lint vs format', 'ESLint finds likely bugs and enforces patterns; Prettier rewrites whitespace and quotes. They solve different problems: run eslint for correctness, prettier for style, and configure them not to fight.'],
    ['Small reviewable changes', 'A 200-line PR gets real review; a 2000-line PR gets a rubber stamp. Self-review your diff first, remove debug logs, and write a description saying what and why. This habit is visible to every future team.']
  ],
  code: `// app.test.js — supertest against the Express app
import request from 'supertest';
import { describe, test, expect } from 'vitest';
import app from './app.js';

describe('POST /api/auth/register', () => {
  test('rejects missing password with 400', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'a@test.com' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeTruthy();
  });

  test('health route returns ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

// package.json scripts
// "lint": "eslint .", "format": "prettier --write .", "test": "vitest run"`,
  mistakes: ['Running API tests against the production database.', 'Arguing formatting in review instead of letting Prettier decide.', 'Giant pull requests nobody can actually review.'],
  task: 'Cold build: split app/server in an Express project, write 5 supertest cases (health, one 400, one 401, one happy path, one 404), add ESLint + Prettier with scripts, and export a Postman collection into the repo.',
  done: 'npm test, npm run lint, and format all pass; you can explain lint vs format and show a Postman collection that matches your real API.',
  problems: [
    { level: 'Easy', q: 'Why export the Express app separately from listen?', solution: 'Tests import the app and supertest injects requests without a real port or running server. Faster, no port conflicts, and the same app file serves production via server.js.' },
    { level: 'Medium', q: 'CI lint fails on a teammate PR for unused variables, but formatting differs everywhere. Which tool fixes which?', solution: 'ESLint flags unused vars — a real code smell to fix manually. Formatting is Prettier: run format once and let CI check it, so diffs stay about logic, not spaces.' }
  ],
  quiz: { q: 'Prettier is responsible for:', options: ['Finding unused variables', 'Formatting code style automatically', 'Running API tests', 'Checking types'], answer: 1, explain: 'Prettier only formats; ESLint finds bug patterns, Vitest/supertest test, TypeScript checks types.' },
  interview: [
    ['How do you test your APIs?', 'Supertest against the exported Express app with a test database: happy paths, validation 400s, auth 401s, and response shapes. Postman collections document endpoints for manual checks, and CI runs tests plus lint on every push.'],
    ['ESLint vs Prettier?', 'ESLint catches likely bugs and enforces code patterns; Prettier formats whitespace and quotes so style is never debated. I run both in scripts and CI, configured to not conflict.']
  ],
  resources: [['ESLint docs', 'https://eslint.org/docs/latest/'], ['Prettier docs', 'https://prettier.io/docs/']]
}),
topic({
  id: 'docker-ci', title: 'Docker basics & GitHub Actions CI', level: 'Core', mins: 90,
  what: 'Docker packages your app with its runtime into an image that runs the same everywhere; GitHub Actions runs install, lint, test, and build automatically on every push.',
  overview: "An image is the frozen recipe plus filesystem; a container is a running instance of it. A Dockerfile for Node copies package files first (so dependency layers cache), installs production deps, copies source, exposes the port, and starts the app — with a .dockerignore keeping node_modules and .env out. Docker Compose runs your API plus MongoDB together locally with one command, mirroring production shape. GitHub Actions CI is a YAML workflow triggered on push or PR: checkout, setup Node, npm ci, lint, test, build. Green CI on your portfolio repos is visible proof of professional habits, and it catches the works-on-my-machine class of bugs early.",
  why: "Docker and CI appear in job descriptions even for junior roles. Basics done honestly — one Dockerfile, one compose file, one green workflow — beat buzzword claims you cannot demo.",
  usedIn: "Your MERN repo: docker compose up starts API and Mongo for any reviewer in one command; every push runs tests and build in Actions, so the README badge shows green before an interviewer opens the code.",
  subs: ['Image vs container vs Dockerfile', 'Writing a Node Dockerfile with layer caching', '.dockerignore and non-root awareness', 'Building, running, ports, env vars', 'Docker Compose: API plus Mongo service', 'Volumes: keeping Mongo data between runs', 'GitHub Actions workflow YAML anatomy', 'CI steps: npm ci, lint, test, build on push/PR'],
  concepts: [
    ['Layer caching', 'Docker caches each instruction layer. Copy package.json and install before copying source, so code changes do not reinstall dependencies every build. Order your Dockerfile from least to most frequently changed.'],
    ['Compose for local parity', 'Compose declares services (api, mongo), ports, env, and volumes in one file. New machine or reviewer: one command, same stack. It is for development and simple deploys, not a Kubernetes replacement — say so honestly.'],
    ['CI as a gate', 'The workflow runs the same commands you run locally, on a clean machine, for every push. If it passes there, it is not your laptop magic. Make CI required before merging and keep it fast enough that you respect it.'],
    ['Secrets in CI', 'API keys go in GitHub Actions secrets, never in YAML or the repo. The workflow reads them as environment variables at runtime; logs mask them.']
  ],
  code: `# Dockerfile — Node API
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]

# docker-compose.yml — API + Mongo locally
# services:
#   api:
#     build: .
#     ports: ["5000:5000"]
#     environment:
#       MONGO_URI: mongodb://mongo:27017/myapp
#     depends_on: [mongo]
#   mongo:
#     image: mongo:7
#     volumes: [mongo-data:/data/db]
# volumes: { mongo-data: {} }

# .github/workflows/ci.yml
# name: CI
# on: [push, pull_request]
# jobs:
#   build:
#     runs-on: ubuntu-latest
#     steps:
#       - uses: actions/checkout@v4
#       - uses: actions/setup-node@v4
#         with: { node-version: 20, cache: npm }
#       - run: npm ci
#       - run: npm run lint
#       - run: npm test
#       - run: npm run build`,
  mistakes: ['Copying all source before npm install, destroying layer cache on every change.', 'Baking .env secrets into the image or committing them for CI.', 'A CI workflow that only builds but never runs tests or lint.'],
  task: 'Cold build: Dockerfile plus .dockerignore for your Express API, compose file with Mongo that survives restart via volume, and a GitHub Actions workflow running lint, test, build. Push and get a green run; break a test once and watch CI fail.',
  done: 'docker compose up runs your stack from a clean clone, CI is green on GitHub, and you can explain image vs container and each workflow step.',
  problems: [
    { level: 'Easy', q: 'Why copy package.json before the rest of the source in a Dockerfile?', solution: 'Layer caching: dependencies reinstall only when package files change. Source edits reuse the cached install layer, making rebuilds seconds instead of minutes.' },
    { level: 'Medium', q: 'CI passes locally but fails on GitHub at npm ci. First suspects?', solution: 'package-lock out of sync or not committed, Node version mismatch, or a dependency only present globally on your machine. CI clean-machine failures are exactly what it exists to catch.' }
  ],
  quiz: { q: 'A Docker image is:', options: ['A running process', 'A frozen package of app plus runtime used to start containers', 'A virtual machine with its own kernel', 'A cloud server'], answer: 1, explain: 'Images are the built artifact; containers are running instances sharing the host kernel, unlike VMs.' },
  interview: [
    ['Explain Docker in simple words.', 'Docker packages my app with its Node version and dependencies into an image, so it runs identically on my laptop, CI, and a server. Compose runs API plus Mongo together locally. I use it for consistent environments, and I know it is not magic scaling.'],
    ['What does your CI do?', 'On every push and PR, GitHub Actions checks out code, installs with npm ci on Node 20, then runs lint, tests, and build. Secrets come from Actions secrets. A red run blocks merge until fixed.']
  ],
  resources: [['Docker docs', 'https://docs.docker.com/get-started/'], ['GitHub Actions docs', 'https://docs.github.com/en/actions']]
}),
topic({
  id: 'deployment-production', title: 'Deploying full-stack: Vercel + Render/Railway + Atlas', level: 'Core', mins: 90,
  what: 'The standard MERN production split: frontend on Vercel, Express API on Render or Railway, MongoDB on Atlas — wired with env vars and real-domain CORS.',
  overview: "Each piece deploys where it fits: static/Next frontend on Vercel CDN, long-running Express server on Render/Railway, managed Mongo on Atlas with network access rules. Env vars differ per environment: local .env, dashboard values in production, API URL baked into the frontend build. CORS must allow your real frontend domain, not localhost and not wildcard-with-credentials. Free tiers sleep: first request after idle can take 30-60 seconds, so show loading states and mention cold starts honestly in demos instead of pretending it is instant. Read logs on the platform when something fails; add a /health endpoint and basic uptime checks. Deployment is done when a stranger can open the URL and use the app.",
  why: "A live full-stack URL is the strongest fresher portfolio signal. Most deployment interview questions are really about env vars, CORS, and debugging production — all covered here from real practice.",
  usedIn: "Your job portal: React on Vercel, API on Render, Atlas cluster, CORS locked to the Vercel domain, health endpoint green. In interviews you open it live and explain each hop.",
  subs: ['The three-piece split: frontend, API, database', 'MongoDB Atlas: cluster, user, IP allowlist', 'Deploying Express on Render/Railway', 'Deploying frontend on Vercel', 'Env vars per environment, no secrets in git', 'CORS with real domains and credentials', 'Logs, health endpoint, basic monitoring', 'Free-tier cold starts and loading UX'],
  concepts: [
    ['Env vars are the wiring', 'Frontend needs the API URL at build time; API needs MONGO_URI, JWT secret, and allowed origin at runtime. Ninety percent of it works locally, broken deployed is a missing or wrong env var. Keep a .env.example listing names without values.'],
    ['CORS in production', 'Allow exactly your frontend origin(s), enable credentials only if you use cookies, and remember localhost entries do nothing in production. A wildcard origin with credentials is rejected by browsers and is a security smell anyway.'],
    ['Atlas access rules', 'Create a DB user with least privilege and allowlist IPs; 0.0.0.0/0 is common for serverless/dynamic hosts but must be paired with a strong password. Know the trade-off and say it plainly.'],
    ['Cold starts', 'Free instances sleep when idle; the wake-up request is slow. Mitigations: loading skeletons, a health ping, or a paid always-on tier when the project matters. Never demo without warming the API first.']
  ],
  code: `// server.js — production-ready basics
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
app.use(cors({
  origin: process.env.CLIENT_URL, // e.g. https://myapp.vercel.app
  credentials: true,
}));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5000; // hosts inject PORT
mongoose.connect(process.env.MONGO_URI).then(() => {
  app.listen(PORT, () => console.log('API on port ' + PORT));
});

// .env.example (committed, no real values)
// MONGO_URI=
// JWT_SECRET=
// CLIENT_URL=http://localhost:5173
// Frontend: VITE_API_URL=https://my-api.onrender.com`,
  mistakes: ['Hardcoding localhost API URLs that break the moment you deploy.', 'CORS wildcard with credentials, or forgetting the production origin entirely.', 'Ignoring platform logs and guessing why production crashed.'],
  task: 'Cold deploy your full-stack project end to end: Atlas cluster, API on Render/Railway, frontend on Vercel, env vars set in dashboards, CORS locked to the real domain, health endpoint checked, and a fresh-browser test as a stranger.',
  done: 'A public URL works end to end, you can draw the three-piece architecture, and you can debug a failed deploy from logs and env vars without panic.',
  problems: [
    { level: 'Easy', q: 'Deployed frontend loads but every API call fails with CORS error. First two checks?', solution: 'CLIENT_URL on the API equals the exact frontend origin including https and no trailing slash, and the frontend is calling the deployed API URL, not localhost.' },
    { level: 'Medium', q: 'API crashes on Render with Mongo connection timeout but works locally. Likely causes?', solution: 'Atlas IP allowlist blocking the host, wrong MONGO_URI env var in the dashboard, or DB user password mismatch. Check Render logs first, then Atlas network access.' }
  ],
  quiz: { q: 'On Render/Railway your Express app should listen on:', options: ['Port 3000 always', 'process.env.PORT provided by the host', 'Port 80 only', 'The MongoDB port'], answer: 1, explain: 'Hosts inject PORT and route traffic to it; hardcoding a port is a classic failed-deploy cause.' },
  interview: [
    ['How do you deploy a MERN app?', 'Frontend on Vercel, Express API on Render or Railway, MongoDB Atlas. Env vars per environment in dashboards, CORS restricted to the real frontend domain, health endpoint, logs checked on failure. I mention free-tier cold starts and design loading states for them.'],
    ['Production broke but local works. Your debugging order?', 'Platform logs first, then env vars, then CORS origin, then Atlas allowlist and credentials, then whether the frontend build picked up the right API URL. Most cases are config, not code.']
  ],
  resources: [['Vercel docs', 'https://vercel.com/docs'], ['Render docs', 'https://render.com/docs']]
}),
topic({
  id: 'production-ops', title: 'Production operations: Nginx, PM2, health checks & graceful shutdown', level: 'Core', mins: 90,
  what: 'How a Node API actually runs on a server: Nginx reverse-proxies traffic to it, PM2 keeps it alive and can cluster it, health checks prove it is up, and graceful shutdown closes it cleanly on deploy.',
  overview: "On a VPS, users hit Nginx on ports 80/443; Nginx forwards requests to your Node app on an internal port like 5000 — that is a reverse proxy. It also terminates HTTPS, serves static files, and can rate-limit or gzip. PM2 is the process manager that starts your app, restarts it on crash, manages logs, and in cluster mode runs multiple instances across CPU cores behind its own load balancing. Secrets live in environment variables or the platform secret store, never in git. A /health endpoint lets load balancers and uptime monitors verify the app (and ideally its DB connection) is alive. On deploy or restart the platform sends SIGTERM; graceful shutdown means stop accepting new requests, finish in-flight ones, close the DB connection, then exit — instead of dropping users mid-request. Zero-downtime deploys combine this with rolling restarts: new instance healthy before old one stops.",
  why: "Backend interviews increasingly ask how your app runs in production, not just how routes work. Nginx plus PM2 plus health checks plus graceful shutdown is the standard VPS answer, and it makes your own deployments reliable instead of hopeful.",
  usedIn: "Your Express API on a small VPS: Nginx proxies api.yourdomain.in to localhost:5000 with HTTPS, PM2 runs two cluster instances and restarts on crash, /health is pinged by an uptime monitor, and deploys reload without dropping requests.",
  subs: ['Reverse proxy: Nginx in front of Node (proxy_pass, headers, HTTPS)', 'PM2: start, restart on crash, logs, cluster mode', 'Environment and secrets management', 'Logging and monitoring basics', '/health endpoint design', 'Graceful shutdown: SIGTERM, server close, DB close', 'Zero-downtime reload awareness', 'Stateless app requirement for clustering'],
  concepts: [
    ['Reverse proxy', 'Clients talk to Nginx; Nginx talks to Node. Benefits: HTTPS and certificates in one place, static files served without touching Node, internal port never exposed, and you can swap or restart the app behind a stable public endpoint. Forward the real client IP and protocol headers so logs and rate limiting stay correct.'],
    ['PM2 and cluster mode', 'Node is single-threaded per process, so one instance uses one core. PM2 cluster mode spawns an instance per core and load-balances between them, plus auto-restart on crash and log management. Your app must be stateless for this: sessions and uploads cannot live in one process memory or local disk.'],
    ['Health checks', 'A cheap /health endpoint returning 200 with status ok; deeper checks may ping the DB. Load balancers and PM2/uptime monitors use it to route traffic only to healthy instances and to alert you before users complain. Keep it fast and unauthenticated, but leak no sensitive detail.'],
    ['Graceful shutdown', 'On SIGTERM: stop accepting new connections with server.close, let in-flight requests finish (with a timeout), close Mongoose/DB connections, then process.exit. Skipping this drops requests and can corrupt writes on every deploy. Platforms send SIGTERM then SIGKILL after a grace period — finish before it.']
  ],
  code: `# /etc/nginx/sites-available/api — reverse proxy to Node
# server {
#   listen 80;
#   server_name api.example.com;
#   location / {
#     proxy_pass http://127.0.0.1:5000;
#     proxy_http_version 1.1;
#     proxy_set_header Host $host;
#     proxy_set_header X-Real-IP $remote_addr;
#     proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
#     proxy_set_header X-Forwarded-Proto $scheme;
#   }
# }

# PM2: cluster mode, restart on crash
# pm2 start server.js -i max --name api
# pm2 reload api        # zero-downtime reload
# pm2 logs api

// server.js — health check + graceful shutdown
const server = app.listen(process.env.PORT || 5000);

app.get('/health', async (req, res) => {
  const dbOk = mongoose.connection.readyState === 1;
  res.status(dbOk ? 200 : 503).json({ status: dbOk ? 'ok' : 'db-down' });
});

process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(async () => {
    await mongoose.connection.close();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10000); // force after 10s
});`,
  mistakes: ['Exposing the Node port publicly and skipping the proxy, losing HTTPS and header handling.', 'Storing sessions or files in process memory, then breaking under PM2 cluster mode.', 'Killing the process on deploy without SIGTERM handling, dropping in-flight requests.'],
  task: 'Cold build locally or on a cheap VPS: run your API under PM2 (cluster mode), put Nginx in front with the config above, add /health, implement SIGTERM graceful shutdown, then reload with pm2 reload while curling in a loop and confirm no failed requests.',
  done: 'You can draw client to Nginx to PM2 cluster to Node to DB, write the proxy block and shutdown handler from memory, and explain zero-downtime reload in plain words.',
  problems: [
    { level: 'Easy', q: 'Users see 502 Bad Gateway from Nginx but the Node app logs show no errors. First checks?', solution: 'Is Node actually running (pm2 status) and listening on the port proxy_pass points to? 502 means Nginx could not reach the upstream — app down, wrong port, or crashed on startup.' },
    { level: 'Medium', q: 'After enabling PM2 cluster mode, users randomly get logged out. Why?', solution: 'Sessions stored in one process memory; requests land on different instances that do not share them. Move sessions to Redis/DB or use stateless JWT cookies so any instance can serve any request.' }
  ],
  quiz: { q: 'On SIGTERM, graceful shutdown means:', options: ['Exit immediately', 'Stop new requests, finish in-flight, close DB, then exit', 'Restart Nginx', 'Clear all caches'], answer: 1, explain: 'Draining connections and closing resources cleanly prevents dropped requests and half-written data during deploys.' },
  interview: [
    ['How does your Node API run in production?', 'Nginx reverse-proxies HTTPS traffic to Node on an internal port. PM2 runs it in cluster mode across cores, restarts on crash, and reloads with zero downtime. Secrets are env vars, /health feeds monitoring, and SIGTERM triggers graceful shutdown closing server and DB.'],
    ['What is a reverse proxy and why use one?', 'It sits between clients and my app: terminates HTTPS, serves static files, forwards real IP headers, and hides the internal port. It also lets me restart or move the app behind a stable public endpoint.']
  ],
  resources: [['Nginx beginner guide', 'https://nginx.org/en/docs/beginners_guide.html'], ['PM2 docs', 'https://pm2.keymetrics.io/docs/usage/quick-start/']]
}),
topic({
  id: 'portfolio-projects-topic', title: 'Portfolio projects with honest scope', level: 'Core', mins: 60,
  what: 'Two deep, deployed, explainable projects beat six shallow clones. Honest scope means every claimed feature exists and you can defend it cold.',
  overview: "Recruiters spend seconds per project; depth shows in a live link, a README with screenshots and architecture, and your ability to explain trade-offs for two minutes without notes. Choose projects with real users or real problems where possible — a job portal you care about, a store with actual flows — over another todo clone. README structure: what it does, live demo, screenshots or short video, tech stack, architecture diagram or flow, key features, how to run locally, what you learned, honest limitations. Never claim payments, scale, or AI features you did not build; one caught exaggeration poisons everything else on the resume. Limitations stated plainly read as maturity, not weakness.",
  why: "Your blocker is shortlisting. Honest, deep, deployed projects with strong READMEs are how a fresher proves ability when experience is thin — and they give you interview answers with real examples.",
  usedIn: "Instead of six repos, you present a MERN job portal and a Next storefront: both live, both with tests and CI, both explainable end to end. That pair covers your whole claimed stack truthfully.",
  subs: ['Two deep projects over six shallow ones', 'Choosing projects with real problems', 'README structure that recruiters read', 'Live links, screenshots, 60-second demo video', 'Architecture explanation in two minutes', 'Features list: only what truly exists', 'Honest limitations and next steps section', 'Pinning and ordering GitHub repos'],
  concepts: [
    ['Explainability test', 'For every feature on the README, ask: could I rebuild this cold and explain why it works? If not, either learn it properly or remove the claim. This one test keeps your portfolio honest and interview-safe.'],
    ['README as landing page', 'First screen decides: one-line pitch, live link, screenshot. Then features, stack, architecture, setup. Recruiters rarely clone; the README and live demo are the product.'],
    ['Demo video value', 'A 60-second screen recording of the main flow saves reviewers from cold-start waits and sign-up friction. Show the golden path: login, core action, result.'],
    ['Limitations as signal', 'Writing free tier cold starts, no payment gateway yet, single-instance API shows you understand your system. Seniors do this; fakers claim production scale for a demo.']
  ],
  code: `# Project Name — one-line pitch of what it does and for whom

Live demo: https://your-app.vercel.app
Demo video: (60-second walkthrough link)

![Screenshot](docs/screenshot.png)

## Features (only what truly works)
- JWT auth with role-based access (company / candidate)
- Search and filter jobs, apply, track application status

## Tech stack
React, Node, Express, MongoDB, Tailwind — deployed on Vercel + Render + Atlas

## Architecture
Frontend (Vercel) -> REST API (Render) -> MongoDB Atlas
Auth: JWT in httpOnly cookie. Images: Cloudinary.

## Run locally
npm install, copy .env.example to .env, npm run dev

## What I learned / honest limitations
- Learned refresh-token rotation the hard way
- Free-tier API cold starts; no email notifications yet`,
  mistakes: ['Listing features that are half-built or copied from a tutorial description.', 'No live link, forcing reviewers to clone and configure env vars.', 'Six identical CRUD clones instead of one project with depth.'],
  task: 'Audit your repos: pick your best two projects, rewrite both READMEs to the structure above, add screenshots and a 60-second demo, verify live links in a private window, and delete or unpin shallow clones. Practise the two-minute explanation aloud, timed.',
  done: 'Two pinned projects with live demos, honest READMEs, and a two-minute spoken explanation each that you can deliver without notes or exaggeration.',
  problems: [
    { level: 'Easy', q: 'Your README says real-time chat but it is polling every 5 seconds. What do you do?', solution: 'Fix the claim to polling-based updates, or implement sockets properly and learn them. Never leave a claim you cannot defend; interviewers probe exactly the fanciest line.' },
    { level: 'Medium', q: 'You have a todo app, weather app, and half an e-commerce clone. Portfolio strategy?', solution: 'Finish the e-commerce or a job portal to real depth, keep at most one small polished app, unpin the rest. Depth, deployment, tests, and explanation beat count.' }
  ],
  quiz: { q: 'The strongest fresher portfolio signal is:', options: ['Most repositories', 'Two deployed projects you can explain end to end', 'Longest tech-stack list', 'Copied enterprise architecture'], answer: 1, explain: 'Depth plus honesty plus live proof is what survives recruiter scans and interview probing.' },
  interview: [
    ['Walk me through your best project.', 'Problem and users first, then architecture in one breath: React frontend, Express REST API, MongoDB, JWT cookie auth, deployed split. Then one hard bug and how I fixed it, one trade-off I chose, and honest limitations with next steps. Two minutes, no buzzwords I cannot unpack.'],
    ['What would you improve in this project?', 'Name real gaps: tests around payments, image optimisation, moving polling to sockets, or splitting a fat controller. Showing you see your own system clearly is a senior signal at any level.']
  ],
  resources: [['GitHub profile README docs', 'https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme'], ['Vercel docs', 'https://vercel.com/docs']]
}),
topic({
  id: 'interview-js-react', title: 'Interview prep: JavaScript & React', level: 'Core', mins: 120,
  what: 'The JS and React questions that decide fresher interviews: closures, event loop, this, hooks rules, state choices, and cold array/object coding.',
  overview: "Interviewers test whether video knowledge became usable skill. JavaScript core: closures, hoisting and TDZ, this binding, prototypes at awareness level, event loop with microtasks vs macrotasks, promises and async/await error handling. React core: rendering and re-render triggers, keys, controlled components, hooks rules and dependency arrays, lifting state vs context vs Redux, and performance basics like memo only when measured. Coding rounds are usually array/object manipulation: dedupe, group, count frequency, flatten, debounce. Answer pattern: define it simply, give a tiny example, connect to your project. Cold practice matters: write these from a blank file until your hands know them, because recognition in videos is not recall under pressure.",
  why: "This is your first job track and these questions are the gate. Prepared cold-coding plus project-linked answers is exactly how a fresher with your background wins rounds.",
  usedIn: "A closure question becomes your debounce in search; event loop becomes why your API call did not block the UI; state choice becomes why the job portal used Redux for auth but local state for forms.",
  subs: ['Closures with counter and debounce; hoisting/TDZ', 'Event loop: microtasks vs macrotasks; promises and async/await', 'this: default, implicit, explicit, arrow functions', 'React rendering, keys, controlled inputs', 'Hooks rules and useEffect dependencies', 'State choices: local, context, Redux', 'Cold coding: dedupe, group-by, frequency, flatten', 'Answer pattern: define, example, project link'],
  concepts: [
    ['Closure in one breath', 'A function remembers variables from where it was created, even after that scope finished. Counters, debounce, and private state are closures at work. If you can write debounce cold, you understand closures well enough for interviews.'],
    ['Event loop order', 'Synchronous code first, then all microtasks (promise callbacks), then one macrotask (setTimeout), repeat. The classic output-order question is free marks if you have traced it by hand a few times.'],
    ['Re-render triggers', 'State change, parent re-render, or context change. Keys tell React which list item is which; index keys break with reordering. Memoisation is a measured optimisation, not a default sprinkle.'],
    ['State placement', 'Keep state as local as possible; lift when siblings share; context for low-frequency globals like theme/auth; Redux when many components share complex, frequently updated state with devtools needs. Justify with your project, not fashion.']
  ],
  code: `// Closure: debounce from memory
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// Event loop: predict the order -> 1, 4, 3, 2
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);

// Cold coding: frequency count
function freq(arr) {
  const out = {};
  for (const x of arr) out[x] = (out[x] || 0) + 1;
  return out;
}

// Group by category
function groupBy(items, key) {
  const out = {};
  for (const item of items) {
    const k = item[key];
    if (!out[k]) out[k] = [];
    out[k].push(item);
  }
  return out;
}`,
  mistakes: ['Memorising definitions without a code example you can write.', 'Saying setTimeout 0 runs immediately, missing microtask priority.', 'Reaching for Redux for every state, or context for high-frequency updates.'],
  task: 'Cold drill, timed: write debounce, throttle awareness, dedupe, frequency, group-by, flatten one level, and a closure counter from blank files. Then answer 8 spoken questions aloud, each with a project example, recording yourself once.',
  done: 'You can code the drills unaided, predict event-loop output, and answer core JS/React questions in under two minutes each with examples.',
  problems: [
    { level: 'Easy', q: 'Output order: console.log A; setTimeout B 0; Promise.then C; console.log D.', solution: 'A, D, C, B. Sync first (A, D), then microtasks (promise C), then macrotask (timer B).' },
    { level: 'Medium', q: 'Remove duplicates from an array of objects by id, keeping first occurrence. Cold approach?', solution: 'Track seen ids in a Set; filter items whose id is not in the set, adding as you go. O(n) time, preserves order. Mention the Set choice explicitly.' }
  ],
  quiz: { q: 'Which runs first after synchronous code finishes?', options: ['setTimeout callback', 'Promise then callback', 'requestAnimationFrame always', 'DOM event handler'], answer: 1, explain: 'Microtasks (promises) drain completely before the next macrotask like setTimeout.' },
  interview: [
    ['What is a closure? Give a real use.', 'A function keeping access to variables from its creation scope. I used it for a debounce on search input: the returned function remembers the timer between keystrokes, so the API fires only after typing pauses.'],
    ['When do you use Redux vs context vs local state?', 'Local state by default. Context for stable globals like auth user or theme. Redux Toolkit when shared state is complex and updated from many places — in my project, auth and cart; forms stayed local. I avoid global state without a sharing need.']
  ],
  resources: [['MDN JavaScript guide', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide'], ['React docs', 'https://react.dev/learn']]
}),
topic({
  id: 'interview-backend-next', title: 'Interview prep: Node, Mongo, TypeScript & Next', level: 'Core', mins: 120,
  what: 'Backend and Next interview core: Node event loop, Express middleware, JWT flow, Mongo indexing and aggregation, TypeScript benefits, SSR vs CSR, and explaining your project.',
  overview: "Node: single-threaded event loop with non-blocking I/O, why CPU-heavy work blocks it, streams at awareness level. Express: middleware chain order, error-handling middleware, validation, and structuring routes/controllers/services without over-engineering. Auth: JWT structure, access vs refresh tokens, httpOnly cookies vs localStorage, hashing with bcrypt, 401 vs 403. Mongo: schema design embed vs reference, indexes and when they help or hurt, aggregation pipeline stages match/group/sort/lookup, transactions awareness. TypeScript: catching errors at compile time, interfaces for API shapes, generics basics — benefits with honest costs. Next: SSR vs CSR vs ISR per route. System basics for CRUD apps: request flow client to API to DB, caching, pagination, rate limiting. Finish with HR/project explanation: your story in two honest minutes.",
  why: "Full-stack rounds span all of this in one hour. Connecting each answer to something you actually built — auth flow, an index you added, a deployment you did — is what separates you from tutorial repeaters.",
  usedIn: "Asked about indexing, you describe the compound index on job search fields. Asked about JWT, you walk your login flow cookie by cookie. Every answer lands on your deployed project.",
  subs: ['Node event loop and non-blocking I/O', 'Middleware chain and error handling', 'JWT flow, bcrypt, 401 vs 403', 'Mongo embed vs reference; indexes and write cost', 'Aggregation: match, group, sort, lookup', 'TypeScript benefits and honest costs', 'SSR vs CSR vs ISR recap', 'System-design-lite and project storytelling'],
  concepts: [
    ['Why Node fits APIs', 'Most API work waits on DB and network; Node handles thousands of waiting requests on one thread via the event loop. CPU-heavy work like image processing blocks everyone — offload it to workers or services.'],
    ['Index trade-off', 'An index speeds reads on indexed fields at the cost of write speed and storage. Index fields you filter and sort by together (compound), verify with explain, and do not index everything just in case.'],
    ['JWT honestly', 'A signed token carrying claims; server verifies signature instead of session lookup. Short-lived access token plus refresh token, httpOnly cookie storage, and revocation is hard by design — name that limitation and your mitigation.'],
    ['TypeScript value', 'Types catch shape mismatches before runtime, make refactoring safer, and document API contracts in code. Costs: setup, learning curve, occasional type wrestling. For team codebases the trade is usually worth it.']
  ],
  code: `// Middleware order matters: auth before protected routes
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/jobs', requireAuth, jobRoutes);
app.use(errorHandler); // last: catches thrown/next(err) errors

// Aggregation: applications per status
const stats = await Application.aggregate([
  { $match: { company: companyId } },
  { $group: { _id: '$status', count: { $sum: 1 } } },
  { $sort: { count: -1 } },
]);

// Compound index for search + sort
jobSchema.index({ title: 'text', location: 1, createdAt: -1 });`,
  mistakes: ['Claiming JWT is encrypted — it is signed and readable; never put secrets in it.', 'Adding indexes blindly without knowing which queries they serve.', 'Describing scale or architecture you never built when asked system questions.'],
  task: 'Mock round, spoken and timed: 12 questions across Node, Express, JWT, Mongo, TS, Next — each answered with definition, example, project link. Then write one aggregation pipeline and one compound index cold, and rehearse your two-minute project story.',
  done: 'You can answer the core set without notes, write the pipeline/index cold, and tell your project story honestly in two minutes.',
  problems: [
    { level: 'Easy', q: '401 vs 403 in your API: give one example of each.', solution: '401: no or expired token — not authenticated, please log in. 403: logged in as candidate trying an admin-only route — authenticated but not allowed.' },
    { level: 'Medium', q: 'Job search by location sorted by newest is slow at 100k docs. Fix and verify how?', solution: 'Compound index on location and createdAt descending, then check explain output for index scan instead of collection scan. Mention write cost as the trade-off.' }
  ],
  quiz: { q: 'Node handles many concurrent API requests mainly because:', options: ['It spawns a thread per request', 'Non-blocking I/O with an event loop', 'It compiles to machine code per route', 'MongoDB does the work'], answer: 1, explain: 'While requests wait on DB/network, the event loop serves others on one thread; CPU-heavy work is the known weakness.' },
  interview: [
    ['Explain your JWT auth flow.', 'Login verifies bcrypt-hashed password, server issues a short-lived access JWT in an httpOnly cookie plus a refresh token. Middleware verifies signature and expiry per request, attaches the user, and role checks return 403 when needed. Logout clears cookies; I know pure JWT revocation is limited, hence short access lifetimes.'],
    ['Embed or reference in MongoDB?', 'Embed data read together and bounded in size, like order items inside an order. Reference data shared or unbounded, like applications pointing to jobs and users. I design around query patterns first, not table habits from SQL.'],
    ['How does a load balancer work?', 'It sits in front of multiple identical API instances and spreads incoming requests across healthy ones, checking health endpoints and removing dead instances from rotation. That gives horizontal scaling and fault tolerance. It only works if instances are stateless — sessions and files must live in shared stores, not process memory. Awareness level: I have used PM2 cluster and platform routing, not configured cloud load balancers at scale.'],
    ['JWT vs session?', 'Sessions: server stores session data, browser holds only an opaque id cookie; easy to revoke instantly, but needs shared session storage when scaling. JWT: signed token carries claims, server verifies without lookup, scales statelessly, but revocation is hard before expiry. I use short-lived JWT access tokens in httpOnly cookies with refresh tokens, and I can explain both trade-offs.'],
    ['How would you scale a Node API getting slow?', 'Measure first: slow queries, missing indexes, or CPU blocking. Then in order: add indexes, cache hot reads, move slow work like email to a queue, run multiple stateless instances behind a load balancer or PM2 cluster, add DB read replicas if read-heavy, shard only as a last resort. Each step only when metrics justify it.'],
    ['SQL vs NoSQL — how do you choose?', 'SQL when data is relational, consistency and transactions matter, and queries are varied — orders, payments, reporting. NoSQL like Mongo when documents are self-contained, schema evolves fast, and reads follow known patterns — product catalogs, content, job listings. I choose from data shape and query patterns, not fashion; many real systems use both.']
  ],
  resources: [['Node.js docs', 'https://nodejs.org/docs/latest/api/'], ['MongoDB manual', 'https://www.mongodb.com/docs/manual/']]
}),
topic({
  id: 'graphql', title: 'GraphQL: schema, queries & when it beats REST', level: 'Advanced', mins: 90,
  what: 'GraphQL is a query language for APIs: one endpoint, a typed schema, and clients request exactly the fields they need.',
  overview: "A GraphQL schema declares types and fields: Job has title, company, applicants. Clients send queries naming the exact shape they want, so one request can fetch a job with its company and applicant names — no over-fetching unused fields, no under-fetching chain of REST calls. Mutations change data; subscriptions push updates. Resolvers are functions that fetch each field, which creates the N+1 problem: resolving company for 100 jobs can fire 100 queries unless you batch with DataLoader. Costs are real: HTTP caching is harder than REST, arbitrary queries need depth and cost limits, file uploads and error handling differ, and tooling adds learning curve. GraphQL beats REST when many clients need different shapes of related data; REST stays simpler for CRUD, public APIs, and cache-heavy reads. This is Phase 12, after job-ready: build one small GraphQL layer over data you already know.",
  why: "GraphQL appears in product-company job posts and interviews. Implementing a small schema with resolvers over your own project lets you discuss N+1, caching, and REST trade-offs from experience instead of slogans.",
  usedIn: "A job portal dashboard where web wants job plus company plus applicant counts, while a mobile view wants only title and location: one GraphQL schema serves both shapes. Your public job listing API stays REST for simple caching.",
  subs: ['Schema: types, Query and Mutation roots', 'Queries and mutations: exact nested shape', 'Resolvers: field-by-field fetching', 'N+1 problem and DataLoader batching', 'Auth in context; errors and partial data', 'Caching, depth/cost limits, abuse control', 'GraphQL vs REST decision framework', 'Subscriptions awareness'],
  concepts: [
    ['Client-shaped responses', 'The query is the contract: fields requested are fields returned, nested relations included. Different clients get different shapes from one schema without new endpoints — the core win over fixed REST responses.'],
    ['Resolvers and N+1', 'Each field has a resolver; list fields resolve per item. Fetching company inside 100 jobs naively means 100 DB calls. DataLoader batches and caches per request, turning it into one query. Naming this problem unprompted signals real GraphQL understanding.'],
    ['Typed schema as documentation', 'The schema is self-documenting and introspectable; tools generate clients and autocomplete. Invalid queries fail validation before execution. The cost: schema design is API design, and breaking changes need care.'],
    ['When REST still wins', 'Simple CRUD, public APIs, HTTP-cacheable GETs, file uploads, and teams without GraphQL experience. Adopt GraphQL for divergent client shapes over related data, not because it is newer.']
  ],
  code: `# Schema (SDL)
# type Company { id: ID!, name: String! }
# type Job {
#   id: ID!
#   title: String!
#   location: String
#   company: Company
#   applicantCount: Int
# }
# type Query {
#   jobs(location: String): [Job!]!
#   job(id: ID!): Job
# }
# type Mutation {
#   applyToJob(jobId: ID!): Boolean!
# }

# Client query: exact shape, one request
# query {
#   jobs(location: "Pune") {
#     title
#     company { name }
#     applicantCount
#   }
# }

// Resolver sketch (Apollo-style)
const resolvers = {
  Query: {
    jobs: (_, args) => Job.find(args.location ? { location: args.location } : {}),
    job: (_, { id }) => Job.findById(id),
  },
  Job: {
    // Use a DataLoader here in real code to avoid N+1
    company: (job) => Company.findById(job.companyId),
    applicantCount: (job) => Application.countDocuments({ job: job.id }),
  },
};`,
  mistakes: ['Ignoring N+1 until the API crawls under list queries.', 'Exposing mutations without auth checks in resolvers or context.', 'Adopting GraphQL for simple CRUD and paying tooling cost for no shape benefit.'],
  task: 'After job-ready: add a small GraphQL endpoint over your existing project data — schema for two related types, one nested query, one mutation with auth check, and DataLoader or batched fetching for the nested field. Compare response size and request count against your REST version in the README.',
  done: 'You can write schema, query, and resolvers cold, explain N+1 and its fix, and argue GraphQL vs REST for a given product without hype.',
  problems: [
    { level: 'Easy', q: 'Web needs job title, company name, applicant count; mobile needs title only. REST pain, GraphQL answer?', solution: 'REST either over-fetches one big response or needs multiple endpoints/calls. GraphQL: each client queries its exact fields from one schema in one request.' },
    { level: 'Medium', q: 'Listing 100 jobs with company names fires 101 DB queries. Name the problem and fix.', solution: 'N+1: one query for jobs plus one per job for company. Fix with DataLoader batching company ids into a single query per request, or a join/lookup where appropriate.' }
  ],
  quiz: { q: 'GraphQL main advantage over REST is:', options: ['Faster database', 'Clients request exact data shape in one query', 'No auth needed', 'Automatic caching'], answer: 1, explain: 'Shape control avoids over/under-fetching; caching and auth still need deliberate work, often harder than REST.' },
  interview: [
    ['GraphQL vs REST — how do you choose?', 'REST for CRUD, public and cacheable APIs, simple clients. GraphQL when multiple clients need different shapes of related data and endpoint sprawl hurts. I weigh N+1 handling, caching, and query-cost limits as GraphQL costs, not just its flexibility.'],
    ['What is the N+1 problem in GraphQL?', 'Resolving a nested field per list item fires one query per item. I batch with DataLoader so all ids in a request resolve in one DB call, and verify with query logging.']
  ],
  resources: [['GraphQL learn', 'https://graphql.org/learn/'], ['Apollo Server docs', 'https://www.apollographql.com/docs/apollo-server/']]
}),
topic({
  id: 'react-native-awareness', title: 'React Native awareness: reusing React skills on mobile', level: 'Advanced', mins: 60,
  what: 'React Native builds real iOS/Android apps with React: same components, hooks, and state skills, native UI elements instead of DOM.',
  overview: "Your React knowledge transfers directly: components, props, hooks, context, Redux, and API fetching work the same. What changes is the rendering layer — View, Text, Image, ScrollView, FlatList instead of div and p; StyleSheet objects instead of CSS files; no hover, touch-first interactions. Navigation uses React Navigation stacks and tabs instead of URLs. Expo is the beginner-friendly toolchain: run on your phone via QR code, managed builds, no Xcode/Android Studio wrestling at first. Platform realities to respect: app store review, device permissions, offline behaviour, performance on low-end phones like your own Redmi, and that native modules sometimes require ejecting or config plugins. Awareness plus one small app is the right depth after job-ready; do not claim mobile expertise from a tutorial clone.",
  why: "Many Indian product and service companies value web-plus-mobile React developers. Honest awareness with one real small app widens your options without diluting your MERN-first job track.",
  usedIn: "A companion mobile app for your job portal: browse jobs, track applications, push notifications on status change — reusing your API, auth, and state patterns, with FlatList performance on a budget phone as the real test.",
  subs: ['What transfers: components, hooks, state, fetching', 'Core components: View, Text, Image, FlatList', 'StyleSheet, flexbox, touch-first UX', 'React Navigation: stack and tabs', 'Expo workflow on a real phone', 'Permissions, storage, offline awareness', 'Performance on low-end devices', 'Publishing awareness: stores and review'],
  concepts: [
    ['Same React, native views', 'React Native renders to native UI widgets, not a webview. That gives real platform feel and performance, but HTML/CSS habits must translate: no div, text must live inside Text, styles are JS objects with flexbox defaults differing from web.'],
    ['FlatList for lists', 'Long lists need virtualisation: FlatList renders only visible rows, like windowing on web. Mapping 1000 items into a ScrollView will jank or crash on low-end phones — test on your own device, not just an emulator.'],
    ['Expo first', 'Expo manages native tooling, gives instant on-device preview, and handles builds. You trade some native flexibility; most learning and many production apps never need to leave it.'],
    ['Mobile realities', 'Permissions are explicit, network is unreliable, screens are small, and store review takes time. Offline states, loading skeletons, and error retries are features, not polish.']
  ],
  code: `// A small React Native screen — hooks and state transfer directly
import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';

export default function JobsScreen() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.example.com/jobs')
      .then((r) => r.json())
      .then(setJobs)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator style={styles.center} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Jobs</Text>
      <FlatList
        data={jobs}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.jobTitle}>{item.title}</Text>
            <Text>{item.location}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  card: { padding: 12, marginBottom: 8, backgroundColor: '#f2f2f2', borderRadius: 8 },
  jobTitle: { fontSize: 16, fontWeight: '600' },
});`,
  mistakes: ['Using div, p, or CSS files out of web habit.', 'Rendering long lists with map inside ScrollView instead of FlatList.', 'Claiming production mobile experience from one tutorial app.'],
  task: 'After job-ready: build one Expo app with two screens (list from your real API plus detail), tab or stack navigation, loading and error states, tested on your own phone. Label it clearly as a learning project in the README.',
  done: 'You can explain what transfers from React and what does not, build a small Expo app unaided, and discuss mobile constraints honestly.',
  problems: [
    { level: 'Easy', q: 'Why must text be inside a Text component in React Native?', solution: 'There is no DOM; native text rendering only happens through Text. Raw strings inside View throw errors, unlike HTML where text can sit anywhere.' },
    { level: 'Medium', q: 'Job list of 500 items scrolls badly on a budget phone. Likely cause and fix?', solution: 'Probably all rows rendered at once via map/ScrollView. Switch to FlatList virtualisation, memoise row components, and avoid heavy images per row.' }
  ],
  quiz: { q: 'React Native renders to:', options: ['A mobile webview', 'Native platform UI components', 'Canvas only', 'Server HTML'], answer: 1, explain: 'Components map to real native views, which is why performance and feel differ from hybrid webview apps.' },
  interview: [
    ['How much of React transfers to React Native?', 'Components, hooks, state management, and data fetching transfer directly. The view layer changes: View/Text/FlatList, StyleSheet flexbox, React Navigation, touch-first UX, and device constraints like permissions and offline behaviour. I have built a small Expo app against my own API; I would not claim production mobile depth yet.'],
    ['Expo vs bare React Native?', 'Expo manages native tooling and builds, fastest path to a real device and sufficient for many apps. Bare workflow gives full native control at setup and maintenance cost. I start Expo and eject only for a proven native need.']
  ],
  resources: [['React Native docs', 'https://reactnative.dev/docs/getting-started'], ['Expo docs', 'https://docs.expo.dev/']]
})
];

export const PROJECTS = [
  {
    id: 'react-task-manager', icon: '✅', title: 'React Task Manager with localStorage & filters', phase: 'After Phase 3', level: 'Core',
    goal: 'Prove React fundamentals cold: components, state, effects, forms, and persistence without a backend. Interview-explainable: state shape, filter logic, localStorage sync in useEffect, keys, controlled inputs.',
    features: ['Add, edit, delete, and complete tasks with controlled forms', 'Filter by all/active/completed plus text search', 'Persist tasks in localStorage and restore on reload', 'Sort by created date or priority', 'Empty states and basic form validation'],
    steps: ['Design task shape: id, title, done, priority, createdAt', 'Build list and item components with props and callbacks', 'Add form with validation and controlled inputs', 'Wire filters/search as derived state, not duplicated state', 'Sync to localStorage in useEffect; load lazily in useState initializer', 'Deploy on Vercel with README and screenshot'],
    stretch: ['Drag-to-reorder or keyboard shortcuts', 'Due dates with overdue highlighting', 'Component tests for filter logic with Vitest']
  },
  {
    id: 'mern-notes-auth', icon: '🗒️', title: 'Full-stack Notes/Todo MERN with JWT auth', phase: 'After Phase 7', level: 'Core',
    goal: 'First honest full-stack proof: auth, protected CRUD, and deployment. Interview-explainable: JWT flow end to end, password hashing, middleware, ownership checks, env vars, CORS with real domains.',
    features: ['Register/login with bcrypt hashing and JWT httpOnly cookie', 'Protected notes CRUD scoped to the logged-in user', 'Search and pin notes; pagination awareness', 'Validation and consistent error responses (400/401/403/404)', 'Deployed frontend, API, and Atlas database with live link'],
    steps: ['Design User and Note schemas with owner reference', 'Build auth routes, hashing, JWT issue/verify middleware', 'CRUD routes with ownership checks on every query', 'React app: auth context, protected routes, notes UI', 'Deploy Vercel + Render/Railway + Atlas; lock CORS', 'README with architecture, screenshots, honest limitations'],
    stretch: ['Refresh-token rotation', 'Rate limiting on auth routes', 'Supertest suite for auth and CRUD error paths']
  },
  {
    id: 'mern-ecommerce', icon: '🛒', title: 'E-commerce MERN with cart, orders, admin & Cloudinary', phase: 'After Phase 7–9', level: 'Advanced',
    goal: 'Depth project showing real product flows without fake claims — no payment gateway unless truly integrated in test mode and labelled as such. Interview-explainable: cart state, order lifecycle, admin role checks, image upload flow, indexes for search.',
    features: ['Product listing with search, category filter, sort, pagination', 'Cart with quantity controls and totals (tested calculation logic)', 'Checkout creating orders with status lifecycle', 'Admin panel: product CRUD with role-based access', 'Cloudinary image uploads with validation'],
    steps: ['Schemas: User, Product, Order with embedded order items', 'Product APIs with compound indexes for filter plus sort', 'Cart state (Redux or context) with localStorage persistence', 'Order flow with stock checks and status transitions', 'Admin routes guarded by role middleware; Cloudinary upload', 'Tests for cart totals, CI workflow, deploy and document'],
    stretch: ['Razorpay/Stripe test-mode payments, clearly labelled test mode', 'Redis cache for popular products with invalidation', 'Email order confirmation via queue']
  },
  {
    id: 'job-application-portal', icon: '💼', title: 'Job Application Portal MERN', phase: 'After Phase 7–9', level: 'Advanced',
    goal: 'Your flagship: a problem you genuinely care about, with two roles and a real workflow. Interview-explainable: role-based auth, application status state machine, search/filter queries, aggregation for stats, deployment and limitations.',
    features: ['Company and candidate roles with separate dashboards', 'Companies post, edit, and close jobs; candidates search and apply', 'Application status tracking: applied, shortlisted, interview, rejected, hired', 'Search/filter by title, location, type with pagination', 'Candidate profile with resume link; company applicant list'],
    steps: ['Schemas: User (role), Job, Application with unique job+candidate index', 'Auth plus role middleware; ownership checks on company routes', 'Job CRUD and public search APIs with indexes', 'Apply flow preventing duplicate applications (handle E11000)', 'Dashboards: candidate tracking view, company pipeline view', 'Aggregation stats, tests, CI, deploy, demo video, honest README'],
    stretch: ['Socket.io notification on status change', 'Email alerts via queue', 'GraphQL read layer for dashboard shapes']
  },
  {
    id: 'next-blog-storefront', icon: '⚡', title: 'Next.js Blog/Storefront with SSR/SEO & route handlers', phase: 'After Phase 8', level: 'Advanced',
    goal: 'Prove Next.js properly: rendering choices per route, metadata, server/client boundaries. Interview-explainable: why each route is SSG/ISR/SSR, generateMetadata, revalidation after mutation, image/font optimisation.',
    features: ['Blog or product pages with ISR and generateStaticParams', 'Per-page metadata and Open Graph tags verified in view-source', 'Server Components for data, client leaves for interactivity', 'Route handler or Server Action for newsletter/contact form with revalidation', 'next/image and next/font; deployed on Vercel with custom domain or subdomain'],
    steps: ['Plan routes and label rendering strategy for each before coding', 'Build layout, listing, and detail pages as Server Components', 'Add metadata, sitemap awareness, optimised images/fonts', 'Add form via Server Action with validation and revalidatePath', 'Loading and error boundaries per segment', 'Deploy, verify SEO tags and Lighthouse basics, document choices'],
    stretch: ['Auth-protected admin with draft/publish flow', 'On-demand revalidation via webhook', 'Analytics and performance budget notes']
  }
];

export const ERRORS = [
  { name: 'Cannot read properties of undefined', cause: 'Accessing a property on data that has not loaded yet or does not exist — classic with async fetch state starting empty.', fix: 'Initialise state sensibly, guard with optional chaining (user?.name), render loading states, and check the actual API response shape in devtools before assuming fields.' },
  { name: 'Objects are not valid as a React child', cause: 'Rendering a plain object directly in JSX, often an API object or error object placed inside braces.', fix: 'Render specific fields (product.name), map arrays to elements, or JSON.stringify only for debugging. Check what your state actually holds.' },
  { name: 'Maximum update depth exceeded', cause: 'setState called during render or in an effect without dependencies, causing an infinite render loop.', fix: 'Move updates into event handlers or effects with correct dependency arrays; never call the setter unconditionally in the component body.' },
  { name: 'CORS blocked', cause: 'Browser blocks cross-origin API calls because the server did not allow your frontend origin, or credentials mode mismatches.', fix: 'Configure cors on Express with the exact frontend origin and credentials true only when using cookies; update the origin for production domains, not just localhost.' },
  { name: 'EADDRINUSE', cause: 'The port is already taken, usually a previous Node server still running.', fix: 'Stop the old process or change PORT. On Linux find it with lsof -i :5000 and kill that PID; check for duplicate nodemon instances.' },
  { name: 'MongoServerError duplicate key E11000', cause: 'Inserting a value that violates a unique index, like registering the same email twice or double-applying to a job.', fix: 'Catch the error and return a friendly 409 response; check existence first for UX, but always handle E11000 because race conditions bypass pre-checks.' },
  { name: 'Mongoose validation failed', cause: 'A document misses required fields, fails enum/regex rules, or has wrong types against the schema.', fix: 'Read the error path and message, validate input before saving, return 400 with field details, and keep frontend validation in sync with the schema.' },
  { name: 'JWT expired / invalid signature', cause: 'Token past expiry, signed with a different secret (env mismatch between environments), or tampered/malformed token.', fix: 'Return 401 and trigger refresh or re-login on the client; verify JWT_SECRET matches across deploys; never debug by disabling verification.' },
  { name: '401 vs 403 confusion', cause: 'Using one status for both not-logged-in and not-allowed, confusing clients and interviewers.', fix: '401 means unauthenticated (no/expired token — log in). 403 means authenticated but forbidden (wrong role/owner). Apply consistently in middleware.' },
  { name: 'Hydration failed (Next.js)', cause: 'Server HTML differs from first client render — Date.now, Math.random, window/localStorage values, or invalid HTML nesting.', fix: 'Render browser-only values after mount in useEffect, use stable placeholders first, and fix invalid nesting like div inside p.' },
  { name: 'Module not found / import path & extension errors', cause: 'Wrong relative path, case mismatch on Linux, missing file extension in ESM Node imports, or package not installed.', fix: 'Check the exact path and casing, add .js extension for relative ESM imports in Node, run npm install, and restart the dev server after config changes.' },
  { name: 'Network Error / ERR_CONNECTION_REFUSED', cause: 'Backend is down, crashed, or the frontend points at the wrong API URL/port — common after deployment with localhost left in env vars.', fix: 'Verify the API health endpoint directly, check server logs, and confirm VITE_API_URL / NEXT_PUBLIC_API_URL matches the deployed API in that environment.' }
];

export const CHEATS = [
  { title: 'Array methods', rows: [
    ['arr.map(x => ...)', 'Transform each item, same length, new array'],
    ['arr.filter(x => cond)', 'Keep items where condition is true'],
    ['arr.reduce((acc, x) => ..., init)', 'Fold array into one value: sum, group, count'],
    ['arr.find(x => cond)', 'First matching item or undefined'],
    ['arr.some / arr.every', 'Any match? / All match? Returns boolean'],
    ['arr.includes(v) / arr.indexOf(v)', 'Membership check / position or -1'],
    ['arr.slice(a, b) vs arr.splice(a, n)', 'Copy a range (safe) vs mutate/remove (careful)'],
    ['[...new Set(arr)]', 'Remove duplicates'],
    ['arr.sort((a, b) => a - b)', 'Numeric ascending; default sort is string-based'],
    ['arr.flat() / arr.flatMap(fn)', 'Flatten one level / map then flatten']
  ]},
  { title: 'React hooks', rows: [
    ['useState(init)', 'Local state; setter triggers re-render'],
    ['useEffect(fn, [deps])', 'Side effects after render when deps change'],
    ['useEffect(() => { return cleanup }, [])', 'Run once on mount, cleanup on unmount'],
    ['useRef(value)', 'Mutable box / DOM reference, no re-render'],
    ['useContext(Ctx)', 'Read nearest provider value'],
    ['useMemo(fn, [deps])', 'Cache expensive computed value'],
    ['useCallback(fn, [deps])', 'Cache function identity for memoised children'],
    ['useReducer(reducer, init)', 'Complex state transitions via actions'],
    ['Rules of hooks', 'Top level only, same order every render, React functions only']
  ]},
  { title: 'Express / Mongoose essentials', rows: [
    ['app.use(express.json())', 'Parse JSON request bodies'],
    ['app.get/post/put/delete(path, handler)', 'Route by method and path'],
    ['req.params / req.query / req.body', 'URL params / query string / parsed body'],
    ['res.status(201).json(data)', 'Respond with status and JSON'],
    ['next(err) + error middleware', 'Forward errors to central handler (4 args)'],
    ['Model.find(filter).sort().limit()', 'Query with chaining'],
    ['Model.findById / findOne / create', 'Single doc by id / by filter / insert'],
    ['Model.findByIdAndUpdate(id, data, { new: true })', 'Update and return the new document'],
    ['schema.index({ field: 1 })', 'Index for filter/sort speed'],
    ['populate(refField)', 'Replace ObjectId reference with the document']
  ]},
  { title: 'Mongo query operators', rows: [
    ['$eq / $ne', 'Equal / not equal'],
    ['$gt / $gte / $lt / $lte', 'Greater/less comparisons'],
    ['$in / $nin', 'Value in / not in an array'],
    ['$or / $and', 'Combine conditions'],
    ['$regex with $options i', 'Pattern search, case-insensitive'],
    ['$set / $inc / $push', 'Update: set field / increment / append to array'],
    ['$match / $group / $sort', 'Aggregation: filter / group+count / order'],
    ['$lookup', 'Aggregation join with another collection'],
    ['$sum / $avg in $group', 'Aggregate totals and averages']
  ]},
  { title: 'TypeScript types', rows: [
    ['string / number / boolean', 'Primitive types'],
    ['string[] or Array<string>', 'Array of strings'],
    ['interface User { id: string }', 'Object shape contract'],
    ['type Status = "open" | "closed"', 'Union of literal values'],
    ['value?: string', 'Optional property'],
    ['unknown vs any', 'Safe must-narrow vs opt-out of checking'],
    ['Promise<User>', 'Async function return type'],
    ['Record<string, number>', 'Object with string keys, number values'],
    ['Partial<User> / Pick<User, "id">', 'Utility types: all optional / subset'],
    ['as const', 'Freeze literal types, readonly values']
  ]},
  { title: 'Next.js file conventions', rows: [
    ['app/page.tsx', 'Route UI for that folder segment'],
    ['app/layout.tsx', 'Shared wrapper, persists across navigation'],
    ['app/loading.tsx', 'Instant loading fallback (Suspense)'],
    ['app/error.tsx', 'Error boundary for the segment'],
    ['app/not-found.tsx', '404 UI for the segment'],
    ['app/[id]/page.tsx', 'Dynamic route segment'],
    ['app/[...slug]/page.tsx', 'Catch-all route'],
    ['app/(group)/page.tsx', 'Route group, no URL segment'],
    ['app/api/x/route.ts', 'API route handler (GET/POST exports)'],
    ['"use client" at file top', 'Client Component boundary']
  ]}
];

export const SCHEDULE = [
  { week: 1, title: 'Setup + JavaScript start', focus: 'Dev environment, Git/GitHub basics, JS variables, types, functions, conditionals, loops — cold-coded daily. MERN is the first job track: plan roughly 2-3 focused hours a day.', outcome: 'Small JS programs written from blank files; GitHub profile with first repos.' },
  { week: 2, title: 'JavaScript arrays, objects & modules', focus: 'Array methods, object manipulation, destructuring, spread, modules, closures basics — the interview coding core.', outcome: 'Dedupe, frequency, group-by style problems solved cold without notes.' },
  { week: 3, title: 'Async JS, DOM + HTML/CSS/Tailwind', focus: 'Promises, async/await, fetch, event loop; semantic HTML, flexbox/grid, Tailwind utility workflow.', outcome: 'A styled page fetching live API data with loading and error states.' },
  { week: 4, title: 'React basics', focus: 'Components, props, state, events, lists and keys, controlled forms, conditional rendering.', outcome: 'React Task Manager project started; components built cold, not copied.' },
  { week: 5, title: 'React hooks, Router & Redux', focus: 'useEffect patterns, custom hooks, React Router, context vs Redux Toolkit, data-fetching states.', outcome: 'Task Manager finished and deployed; multi-page React app with shared state.' },
  { week: 6, title: 'TypeScript', focus: 'Types, interfaces, unions, generics basics, typing props, API responses, and events in React.', outcome: 'A React project converted to TypeScript with no any escapes in core code.' },
  { week: 7, title: 'Node + Express APIs', focus: 'Node runtime, Express routing, middleware, validation, error handling, REST design, Postman.', outcome: 'A clean CRUD API with consistent errors, tested manually via Postman.' },
  { week: 8, title: 'MongoDB & Mongoose', focus: 'Schemas, CRUD, queries, indexes, aggregation basics, embed vs reference design.', outcome: 'API backed by MongoDB Atlas with indexed search queries.' },
  { week: 9, title: 'Auth + full-stack connect', focus: 'bcrypt, JWT cookies, role middleware, connecting React to API, CORS, env vars, deployment split.', outcome: 'Full-stack Notes app with JWT auth live on real URLs.' },
  { week: 10, title: 'Next.js I', focus: 'App Router, layouts, server vs client components, data fetching and caching, rendering strategies.', outcome: 'Next app with labelled SSG/ISR/SSR routes you can justify aloud.' },
  { week: 11, title: 'Next.js II + project', focus: 'Route handlers, server actions, metadata/SEO, image/font, auth options, Vercel deployment; build the Next project.', outcome: 'Next Blog/Storefront deployed with verified SEO tags.' },
  { week: 12, title: 'Testing, Docker & deploy', focus: 'Vitest + RTL, supertest, ESLint/Prettier, Dockerfile and compose, GitHub Actions CI, production ops basics.', outcome: 'Green CI on flagship repos; docker compose runs the stack from a clean clone.' },
  { week: 13, title: 'Portfolio polish', focus: 'Two flagship projects deepened, honest READMEs, screenshots, demo videos, live-link checks, GitHub pinning.', outcome: 'Portfolio ready to send: every claim explainable cold.' },
  { week: 14, title: 'Interviews + apply', focus: 'JS/React and backend/Next mock rounds, cold-coding drills, project storytelling, applications and referrals.', outcome: 'Applying with evidence. System design (Phase 11) and advanced topics (Phase 12: GraphQL, React Native) come after the job-ready core and applications are moving — not before.' }
];
