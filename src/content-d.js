const topic = (o) => ({ level: 'Advanced', mins: 60, resources: [], problems: [], interview: [], mistakes: [], ...o });

export const TOPICS_D = [
// ===== Phase 11: System Design Concepts =====
// Honest framing: awareness + explanation level for fresher/junior roles,
// after job-ready MERN core. Not senior-architect depth.
topic({
  id: 'sd-approach', title: 'How to approach a system design question', level: 'Advanced', mins: 90,
  what: "A repeatable script for design questions: clarify requirements, estimate roughly, design APIs and data, draw the high-level system, then discuss bottlenecks and trade-offs.",
  overview: "System design questions feel huge because they are deliberately vague: 'Design a URL shortener' has no single correct answer, so the interviewer is watching how you think, not whether you memorise a diagram. The safe fresher approach is a fixed order: first clarify what the system must do and how big it is, then sketch the APIs, then the data model, then draw boxes for client, server, database and cache, and only then talk about scaling. At your experience band, a clear simple design explained well beats buzzwords like Kafka and Kubernetes dropped without a reason. Every extra component you add must answer a problem you named earlier, such as slow reads, heavy uploads, or too many requests for one server.",
  why: "Fresher and junior interviews increasingly include one light design question, often about your own project: how would your app handle 10,000 users, or where would it break first. Having a script stops you freezing or jumping straight to code. It also proves you can think beyond CRUD screens, which is exactly what separates a junior who can grow from one who only follows tutorials.",
  usedIn: "This is the same thinking used before building any real feature: a job portal first clarifies who posts and who applies, estimates applications per day, defines APIs like POST /jobs and GET /jobs, models users, jobs and applications in MongoDB, and only then decides on search indexes or caching. Teams write this down as a short design doc before coding so mistakes are cheap to fix on paper.",
  subs: [
    "Step 1 clarify functional requirements: core features only, who are the users, what is out of scope",
    "Step 2 clarify non-functional requirements: scale, read vs write heavy, latency, availability, consistency needs",
    "Step 3 rough estimation: users, requests per second, storage per year, read:write ratio, with round numbers",
    "Step 4 API design: endpoints, method, request and response shape, pagination, auth on each route",
    "Step 5 data model: collections/tables, key fields, relationships, indexes you would add first",
    "Step 6 high-level diagram: client, load balancer, API servers, database, cache, storage, queue",
    "Step 7 bottlenecks and trade-offs: single points of failure, hot data, slow queries, cost vs complexity",
    "Fresher script: say assumptions out loud, start simple, scale only when a named bottleneck demands it",
  ],
  concepts: [
    ["Functional vs non-functional requirements", "Functional requirements are what the system does: shorten a URL, redirect to the original, show click counts. Non-functional requirements are how well it does it: how many users, how fast redirects must feel, whether it can be down for a minute, and whether data must be exactly correct or approximately right. Asking both kinds in the first five minutes is the strongest fresher signal, because it shows you design for a real situation instead of a generic diagram."],
    ["Rough estimation (back of the envelope)", "Estimation means round-number maths, not precision: if 1 lakh users each open the app 5 times a day, that is about 5 lakh requests a day, roughly 6 requests per second on average and maybe 30 at peak. That tells you one decent server is fine, so you should not propose ten microservices. The numbers decide the architecture, and saying 'this is small, keep it simple' is often the correct senior-sounding answer."],
    ["API and data model before boxes", "Designing endpoints and schemas first forces clarity: POST /shorten with a long URL returning a short code, GET /:code redirecting, and a urls collection with code, longUrl, userId, createdAt and clicks. Once APIs and data are clear, the diagram almost draws itself, because each endpoint needs a server, a database read or write, and maybe a cache. Jumping to boxes first usually produces a pretty picture that cannot actually answer how a request flows."],
    ["Trade-offs, not perfect answers", "Every choice trades something: caching makes reads faster but data can be stale, denormalising MongoDB documents makes reads simple but updates touch many places, and adding a queue makes uploads feel instant but adds a moving part to operate. Interviewers reward naming the trade-off in one sentence, for example 'I will cache the product list for 60 seconds; slightly stale prices are acceptable, but checkout always reads fresh stock'. That sentence is worth more than naming five tools."],
  ],
  code: `// Fresher script for any design question (say it in this order)
// 1. Clarify: Who uses it? Core features? What is OUT of scope?
// 2. Scale: How many users? Reads vs writes? How fast must it feel?
//    Must data be exact, or is slightly stale okay?
// 3. Estimate: requests/day -> requests/second, storage/year
// 4. APIs:    method + path + request + response
// 5. Data:    collections, key fields, relationships, first indexes
// 6. Diagram: client -> load balancer -> API servers -> DB / cache
// 7. Bottlenecks: what breaks first at 10x? Fix only that, name trade-off
//
// Worked mini-example: URL shortener
// Functional: shorten URL, redirect, optional click count
// Non-functional: read-heavy (100 redirects per 1 shorten), fast redirect
// Estimate: 1 lakh new URLs/day, 1 crore redirects/day (~115/sec avg)
// APIs:
//   POST /api/shorten   { longUrl }        -> { shortCode }
//   GET  /:code                            -> 302 redirect to longUrl
//   GET  /api/urls/:code/stats             -> { clicks }
// Data (MongoDB): urls { code (unique, indexed), longUrl, userId,
//                        createdAt, clicks }
// Diagram:
//   Browser --> Load Balancer --> Express servers --> MongoDB
//                                      |  cache-aside
//                                      +------------> Redis (code -> longUrl)
// Bottleneck: redirect reads hit DB every time -> cache hot codes in Redis
// Trade-off: click count updated async, so stats may lag a few seconds`,
  mistakes: [
    "Jumping straight to drawing microservices, Kafka and Kubernetes before clarifying what the system must do or how many users it has.",
    "Designing for Google scale by default, when your estimate shows a few requests per second that one Express server and MongoDB handle easily.",
    "Never stating assumptions out loud, so the interviewer cannot follow your reasoning and assumes you are guessing.",
  ],
  task: "Pick your own MERN project and run the full script out loud in 15 minutes: clarify features and scale, estimate requests per second, list 5 APIs, sketch the MongoDB collections, draw the boxes on paper, and name the first bottleneck at 10x users. Record yourself or explain to a friend; note every place you got stuck.",
  done: "You can take an unfamiliar prompt like 'design a notes app' and, unaided, walk through clarify, estimate, APIs, data, diagram and bottlenecks in order, drawing a simple diagram and naming at least two trade-offs in plain words.",
  problems: [
    { level: 'Easy', q: "An interviewer says: Design a simple to-do app for 1,000 users. Give your opening two minutes: what do you clarify, and what simple architecture do you propose?", solution: `Clarify first:
- Functional: create/list/edit/delete tasks, mark done, per-user lists?
  Sharing or reminders needed, or out of scope?
- Non-functional: 1,000 users, mostly reads, no real-time needed,
  data must not be lost, slight delay is fine.
Estimate: 1,000 users x 20 actions/day = 20,000 requests/day,
under 1 request/second average. Very small.
APIs: POST /api/tasks, GET /api/tasks, PATCH /api/tasks/:id,
      DELETE /api/tasks/:id   (all behind JWT auth)
Data: users { name, email, passwordHash }
      tasks { userId (indexed), title, done, createdAt }
Diagram: React app -> Express API (one server) -> MongoDB
Bottleneck: none at this scale. First fix later would be an index
on tasks.userId and pagination. No cache, no queue, no microservices:
saying why you do NOT need them is the strong answer.` },
    { level: 'Medium', q: "Design the backend for a job portal where companies post jobs and candidates apply. Outline requirements, APIs, schema and the first scaling step.", solution: `Requirements:
- Functional: company posts/edits jobs, candidate searches and applies,
  company views applicants. Payments and chat out of scope.
- Non-functional: read-heavy search, applications must not be lost
  or duplicated, search results can be a minute stale.
Estimate: 50,000 candidates, 5,000 searches/day, 500 applications/day.
APIs:
  POST /api/jobs            (company, auth)
  GET  /api/jobs?search=react&city=pune&page=1
  POST /api/jobs/:id/apply  (candidate, auth, one application per job)
  GET  /api/company/jobs/:id/applications
Schema:
  users { role: candidate|company, email, passwordHash }
  jobs { companyId, title, skills[], city, createdAt }
  applications { jobId, candidateId, status, createdAt }
  Unique index on applications { jobId, candidateId } stops duplicates.
Diagram: React -> Express servers -> MongoDB
First scaling steps: index jobs on skills/city/createdAt, paginate
search, cache popular search results briefly in Redis if DB load grows.
Trade-off: cached search may miss a brand-new job for up to a minute,
which is acceptable; applying always checks the real database.` },
  ],
  quiz: { q: "What should you do first when given a vague design question like 'Design Instagram'?", options: ["Draw microservices and Kafka immediately", "Clarify functional and non-functional requirements and agree the scope", "Write the MongoDB schema in full detail", "Estimate storage to the exact gigabyte"], answer: 1, explain: "Clarifying scope and scale decides everything else. A fresher version might cover posting photos and viewing a feed for a stated number of users, explicitly leaving stories, reels and ads out of scope." },
  interview: [
    ["How would you approach designing a system you have never built?", "I start by clarifying functional requirements, the core features and what is out of scope, then non-functional ones like user count, read versus write load and how exact the data must be. Then I do rough estimation, design the APIs and data model, draw a simple high-level diagram, and finally discuss bottlenecks and trade-offs, scaling only where a named problem demands it."],
    ["Your project gets 10x users overnight. What breaks first and what do you do?", "I would check where the load lands: usually database reads and slow unindexed queries break first, then the single server's CPU. First fixes are indexes and pagination, then caching hot reads in Redis, then running multiple stateless API servers behind a load balancer. I would measure before adding anything bigger."],
  ],
  resources: [["AWS Architecture Center", "https://aws.amazon.com/architecture/"], ["Cloudflare Learning Center", "https://www.cloudflare.com/learning/"]],
}),
topic({
  id: 'sd-scalability-load-balancer', title: 'Scalability, stateless servers & load balancers', level: 'Advanced', mins: 75,
  what: "Growing from one server to many: vertical vs horizontal scaling, why APIs must be stateless, and how a load balancer spreads requests and skips dead servers.",
  overview: "One Express server on one machine is where every MERN project starts, and it is fine until traffic or a crash takes it down. Vertical scaling means a bigger machine, more CPU and RAM, which is simple but has a ceiling and still leaves one machine that can fail. Horizontal scaling means more machines running copies of the same app, which only works if your servers are stateless, meaning no user data lives in one server's memory and any server can handle any request. A load balancer sits in front, spreads incoming requests across the healthy servers using rules like round-robin or least-connections, and stops sending traffic to a server that fails its health check. This is also why JWT auth and shared Redis sessions exist: the login state must work no matter which server receives the next request.",
  why: "Almost every fresher system design conversation reaches 'what if one server is not enough', and statelessness is the concept interviewers probe. If you store sessions or uploaded files on one server's disk, your design breaks the moment a second server appears, and interviewers know it. Explaining JWT, shared storage and load balancing cleanly makes your MERN projects sound production-aware.",
  usedIn: "Any growing product runs several copies of its API behind a load balancer, often Nginx or a cloud load balancer, so deploys and crashes do not take the site down. E-commerce sale days, exam result portals and ticket booking all survive traffic spikes by adding servers horizontally. Even a small startup benefits: two small servers behind a balancer are more reliable than one bigger server.",
  subs: [
    "Vertical scaling: bigger machine, simple, but a ceiling, downtime to resize, still one point of failure",
    "Horizontal scaling: more copies of the app, near-limitless, needs stateless design and a load balancer",
    "Stateless servers: no sessions/files/counters in local memory; state lives in DB, Redis or object storage",
    "JWT vs server sessions under load balancing: token travels with request vs shared session store in Redis",
    "Load balancer algorithms: round-robin, least-connections, weighted; what each suits",
    "L4 vs L7 load balancing awareness: IP/port level vs HTTP-aware routing by path or header",
    "Health checks: balancer pings /health, removes dead servers, adds them back when healthy",
    "Sticky sessions: pinning a user to one server, why it is a workaround and stateless APIs avoid it",
  ],
  concepts: [
    ["Stateless design", "A stateless server keeps nothing important between requests in its own memory or disk: authentication comes from the JWT in the request or a session stored in Redis, data lives in MongoDB, and uploaded images live in object storage like S3 or Cloudinary, not a local uploads folder. Because of that, a load balancer can send a user's first request to server A and the next to server B and everything still works. The moment you store login sessions in Express memory, horizontal scaling breaks, which is a classic fresher trap."],
    ["Load balancer algorithms", "Round-robin sends requests to servers in turn, 1, 2, 3, 1, 2, 3, which is fine when requests are similar. Least-connections sends each new request to the server currently handling the fewest, which suits uneven requests like some being slow report generations. Weighted versions give bigger servers a larger share. For a fresher interview, naming round-robin and least-connections and when each fits is plenty."],
    ["L4 vs L7 and reverse proxy", "Layer 4 load balancing routes by IP address and port without reading the HTTP request, so it is fast but blind. Layer 7 reads HTTP, so it can route /api to Node servers, serve static files itself, or send /admin to a different service. Nginx commonly plays this L7 reverse proxy role in front of Node apps: it terminates HTTPS, serves the React build, compresses responses and forwards API calls to Express."],
    ["Health checks and sticky sessions", "The balancer regularly calls a /health endpoint on each server; if a server stops responding, it is removed from rotation so users never hit a dead machine, and it rejoins when healthy again. Sticky sessions are the opposite idea: forcing a user back to the same server, usually because that server holds their session in memory. Stickiness hides a stateful design and unbalances load, so the better answer is making the API stateless and dropping the need for it."],
  ],
  code: `// Stateless Express behind Nginx: any server can handle any request
// JWT travels with the request, data in MongoDB, files in Cloudinary/S3,
// sessions (if used) in Redis -- nothing important in local memory.

const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());

// Health check the load balancer polls every few seconds
app.get('/health', (req, res) => res.json({ status: 'ok' }));

function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.replace('Bearer ', '');
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

app.get('/api/profile', auth, async (req, res) => {
  // Works on server A, B or C: identity came from the token,
  // profile data comes from the shared database.
  res.json({ userId: req.user.id, servedBy: process.env.SERVER_NAME });
});

app.listen(process.env.PORT || 5000);

// nginx.conf sketch: L7 reverse proxy + load balancing
// upstream api_servers {
//   least_conn;
//   server 127.0.0.1:5001;
//   server 127.0.0.1:5002;
//   server 127.0.0.1:5003;
// }
// server {
//   listen 80;
//   location /api/ { proxy_pass http://api_servers; }
//   location /     { root /var/www/react-build; try_files $uri /index.html; }
// }
//
// Diagram:
//   Users --> Nginx / Load Balancer --> Express #1 --+
//                                  --> Express #2 --+--> MongoDB + Redis
//                                  --> Express #3 --+`,
  mistakes: [
    "Storing sessions, OTPs or uploaded files in one server's memory or local disk, then discovering a second server cannot see them.",
    "Proposing sticky sessions as the main design instead of fixing the stateful server that made stickiness necessary.",
    "Saying 'add more servers' while the real bottleneck is one slow unindexed MongoDB query that every server still waits on.",
  ],
  task: "Take a small Express app with JWT auth and run two copies on ports 5001 and 5002. Call /api/profile alternating between them with the same token and confirm both accept it. Then deliberately break one copy, note what users would see without a load balancer, and explain out loud how health checks fix it. Draw the diagram from memory.",
  done: "You can explain vertical vs horizontal scaling, why stateless APIs scale and stateful ones do not, how round-robin and least-connections differ, and draw client to load balancer to multiple Express servers to shared MongoDB and Redis unaided.",
  problems: [
    { level: 'Easy', q: "Your app stores login sessions in Express memory and works perfectly. You add a second server behind a load balancer and users randomly get logged out. Explain why and give two fixes.", solution: `Why: round-robin sends request 1 to server A, which stores the
session in its own memory. Request 2 goes to server B, which has
never seen that session, so the user looks logged out.
Fix 1 (preferred for APIs): use JWTs. The token travels with every
request and any server can verify it with the shared secret.
Fix 2: keep sessions but store them in a shared store like Redis,
so every server reads the same session data.
Sticky sessions would also hide the bug by pinning users to one
server, but load becomes uneven and a server crash logs its users
out, so it is a workaround, not the design.` },
    { level: 'Medium', q: "A sale starts and traffic jumps 20x for one hour. Your single server CPU is at 100 percent and responses take 8 seconds. Walk through your scaling response in order.", solution: `1. Confirm the bottleneck: is it app CPU, database, or one slow
   endpoint? Check logs/metrics before buying machines.
2. Quick wins: cache hot read pages (product list) in Redis/CDN,
   add missing indexes, paginate heavy lists.
3. Horizontal scale the API: run more stateless Express copies
   behind the load balancer (cloud auto-scaling does this for you).
   This works only because auth is JWT and files are not on local disk.
4. Protect the database: connection pooling, read replicas if reads
   dominate, rate-limit abusive traffic.
5. After the sale, scale back down to save cost.
Vertical scaling alone (bigger machine) is slower to apply, has a
ceiling, and still leaves one machine whose crash ends the sale.` },
  ],
  quiz: { q: "Why do stateless APIs scale horizontally more easily than stateful ones?", options: ["They use less RAM per request", "Any server can handle any request because no user state lives in one server's memory", "They do not need a database", "Load balancers only support stateless servers"], answer: 1, explain: "With state in the token, database, Redis or object storage, the load balancer is free to send each request to any healthy server. Local sessions or files pin users to one machine." },
  interview: [
    ["What is the difference between vertical and horizontal scaling?", "Vertical scaling makes one machine bigger, more CPU and RAM; it is simple but has a hardware ceiling and that machine is still a single point of failure. Horizontal scaling adds more machines running copies of the app behind a load balancer; it scales much further and survives one machine dying, but it requires the app to be stateless."],
    ["What does a load balancer do, and how does it handle a crashed server?", "It spreads incoming requests across servers using a rule like round-robin or least-connections. It also health-checks each server, usually by calling a /health endpoint, and stops sending traffic to servers that fail, so users only reach healthy copies."],
  ],
  resources: [["Nginx documentation", "https://nginx.org/en/docs/"], ["Cloudflare Learning: load balancing", "https://www.cloudflare.com/learning/"]],
}),
topic({
  id: 'sd-latency-availability', title: 'Latency, throughput, availability & single points of failure', level: 'Advanced', mins: 60,
  what: "The four words interviewers use to describe how a system feels and survives: latency, throughput, availability, and removing single points of failure with redundancy.",
  overview: "Latency is how long one request takes, throughput is how many requests the system handles per second, and they are different problems: a system can handle many requests but each slowly, or one request fast but collapse under load. Availability is the percentage of time the system works, where 99.9 percent still allows about 8.7 hours of downtime a year and 99.99 percent allows about 52 minutes. A single point of failure, or SPOF, is any one component whose death takes the whole system down, like a single server or a single database with no replica. Redundancy, running backups of each critical part, is how SPOFs are removed, at the cost of money and complexity. For a fresher, the skill is using these words correctly with rough numbers, not designing five-nines systems.",
  why: "Interviewers use this vocabulary constantly: 'what latency is acceptable, what throughput do you expect, what happens if this server dies'. Answering in the same words, with a feel for numbers like 100 milliseconds feeling instant and 3 seconds feeling broken, makes you sound like someone who has thought about real users. It also helps you prioritise fixes in your own projects instead of optimising blindly.",
  usedIn: "A payment API needs low latency and very high availability because every second of downtime loses money, while a nightly report generator needs throughput but nobody cares if one report takes a minute. Chat apps feel broken above a few hundred milliseconds of latency. Result-day portals fail publicly when a single database becomes the SPOF under a traffic spike everyone predicted.",
  subs: [
    "Latency: time for one request, milliseconds feel; under 100ms instant, 1s noticeable, 3s plus users leave",
    "Where latency comes from: network distance, database queries, external APIs, large payloads, queueing",
    "Throughput: requests per second the system completes; measure before optimising",
    "Average vs p95 latency awareness: averages hide the slowest users, p95 means 95 percent were faster",
    "Availability and the nines: 99 percent, 99.9 percent, 99.99 percent in downtime per year, plain words",
    "Reliability vs availability: working correctly vs being up at all; a wrong answer fast is not reliable",
    "Single points of failure: one server, one database, one region, one person who knows the password",
    "Redundancy: replicas, multiple servers, backups, and the cost/complexity trade-off of each extra copy",
  ],
  concepts: [
    ["Latency vs throughput", "Latency is per-request time and throughput is total requests per second, and confusing them leads to wrong fixes. If one product page takes 4 seconds because of a slow query, adding servers raises throughput but that page is still slow; you need an index or cache. If each request takes 100 milliseconds but 5,000 arrive per second and queue up, you need more servers or caching to raise throughput. Naming which problem you have is half the interview answer."],
    ["p95 and why averages lie", "If 95 requests take 100 milliseconds and 5 take 10 seconds, the average looks acceptable while 1 in 20 users has a terrible experience. p95 latency means 95 percent of requests were faster than that number, so it describes the slow tail users actually complain about. You only need awareness at fresher level: say you would look at p95, not just average, when judging whether an API feels fast."],
    ["Availability and the nines", "Availability is uptime as a percentage, and each extra nine is roughly ten times less allowed downtime and much more expensive: 99 percent allows about 3.65 days down per year, 99.9 percent about 8.7 hours, 99.99 percent about 52 minutes, and 99.999 percent about 5 minutes. A fresher project should honestly target 99.9 percent thinking, meaning backups and restartable servers, not claim five nines. Knowing the downtime each nine allows stops you overpromising."],
    ["SPOFs and redundancy", "Walk your diagram and ask of every box: if this dies at 2pm, does the whole system die? One Express server, one MongoDB instance with no replica, and uploaded files on one disk are all SPOFs. Redundancy removes them: multiple API servers behind a balancer, a MongoDB replica set that elects a new primary, and files in object storage. Each copy costs money and adds failure modes of its own, so you add redundancy where downtime actually hurts."],
  ],
  code: `// Numbers to carry in your head (rough, honest, fresher-level)
// Latency feel:   <100ms instant | 300ms fine | 1s noticeable | 3s+ users leave
// Typical API:    indexed DB query 1-20ms | unindexed scan 100ms-seconds
//                 Redis cache hit ~1ms | external API call 100-500ms
// Throughput:     one small Node server ~ hundreds-thousands req/sec
//                 for simple JSON APIs (DB is usually the real limit)
//
// Availability nines -> allowed downtime per year
//   99%     ~3.65 days      (hobby project, single server)
//   99.9%   ~8.7 hours      (small business: backups + restartable)
//   99.99%  ~52 minutes     (serious product: replicas, multi-server)
//   99.999% ~5 minutes      (banks/payment infra, very expensive)
//
// SPOF hunt on a typical MERN diagram:
//   React (CDN/hosting) -> Express x1  <-- SPOF: add copies + balancer
//                       -> MongoDB x1  <-- SPOF: replica set (3 nodes)
//                       -> uploads/    <-- SPOF: move to S3/Cloudinary
//                       -> Redis x1    <-- cache loss = slower, not down
//                                          (design so cache failure
//                                           falls back to database)
//
// Simple timing middleware to measure your own latency honestly:
// app.use((req, res, next) => {
//   const start = Date.now();
//   res.on('finish', () => {
//     console.log(req.method, req.url, res.statusCode,
//                 (Date.now() - start) + 'ms');
//   });
//   next();
// });`,
  mistakes: [
    "Saying 'make it faster' without separating latency from throughput, then adding servers to fix a slow query or an index to fix overload.",
    "Quoting average response time only, hiding the slowest 5 percent of users who are the ones complaining.",
    "Claiming 99.99 percent availability for a single-server project, when one crash or deploy already exceeds the yearly budget.",
  ],
  task: "Add the timing middleware to one of your Express projects and hit your slowest endpoint 20 times. Note the fastest, slowest and rough p95. Then draw your project diagram and label every SPOF in red, writing one redundancy fix and its cost next to each. Explain both out loud in two minutes.",
  done: "You can define latency, throughput, availability and SPOF in plain words with numbers, convert the nines to downtime per year approximately, and point at any diagram and name its single points of failure unaided.",
  problems: [
    { level: 'Easy', q: "Your API averages 200ms but users keep complaining it is slow. What metric do you check next and what might it reveal?", solution: `Check p95 (and p99) latency, not just the average.
Example: 95 requests at 100ms and 5 requests at 10 seconds average
to about 600ms, yet 1 in 20 users waits 10 seconds. Those users
are the ones complaining, and the average hides them.
Then find why the slow tail is slow: usually one unindexed query,
one slow external API call, or a cold start, affecting only some
requests (for example, search with a rare filter).` },
    { level: 'Medium', q: "A small e-commerce site runs one Express server, one MongoDB instance and stores product images on the server disk. List the SPOFs and a realistic fix for each, in priority order.", solution: `SPOF 1: single Express server. Crash or deploy = site down.
  Fix: run 2+ stateless copies behind a load balancer with
  health checks. Cheap and removes the most common outage.
SPOF 2: product images on local disk. Server dies = images gone,
  and a second server would not have them anyway.
  Fix: move images to object storage (S3/Cloudinary) + CDN.
SPOF 3: single MongoDB instance. Disk failure = data loss/downtime.
  Fix: managed MongoDB Atlas replica set (primary + secondaries,
  automatic failover) plus regular backups you have tested restoring.
Honest target after these fixes: about 99.9 percent availability,
not five nines, and that is fine for a small store.` },
  ],
  quiz: { q: "A system handles 2,000 requests per second, but each request takes 5 seconds. Which statement is correct?", options: ["High throughput, poor latency", "Low throughput, good latency", "Both latency and throughput are good", "Availability must be 99.99 percent"], answer: 0, explain: "Throughput is requests per second completed, latency is time per request. This system moves a lot of traffic but every user waits 5 seconds, so latency is the problem to fix." },
  interview: [
    ["What is the difference between latency and throughput?", "Latency is how long a single request takes, usually in milliseconds, and it decides how fast the app feels. Throughput is how many requests the system completes per second, and it decides how much load it survives. A slow query is a latency problem fixed with indexes or caching; overload is a throughput problem fixed with more servers or caching hot reads."],
    ["What is a single point of failure and how do you remove one?", "It is any single component whose failure takes the whole system down, like one API server or one database instance. You remove it with redundancy: multiple stateless servers behind a load balancer, a database replica set with failover, and files in object storage instead of one disk, accepting the extra cost where downtime matters."],
  ],
  resources: [["Cloudflare Learning Center", "https://www.cloudflare.com/learning/"], ["MongoDB documentation", "https://www.mongodb.com/docs/"]],
}),
topic({
  id: 'sd-cap-consistency', title: 'CAP theorem & consistency models', level: 'Advanced', mins: 75,
  what: "Why distributed databases must choose between consistency and availability during network failures, and when eventual consistency is fine versus dangerous.",
  overview: "The CAP theorem says a distributed system can guarantee at most two of three things when the network splits: Consistency, meaning every read sees the latest write; Availability, meaning every request gets an answer; and Partition tolerance, meaning the system keeps working when servers cannot talk to each other. In the real world partitions do happen, cables, cloud zones and networks fail, so the honest choice is between consistency and availability during that failure: either refuse or delay answers to stay correct, or answer with possibly stale data to stay up. That leads to consistency models: strong consistency, where a read after a write always sees it, and eventual consistency, where replicas catch up within moments and reads may briefly be stale. MongoDB replica sets, read concern and write concern are your concrete MERN example of tuning this dial.",
  why: "CAP is a favourite fresher theory question because it separates memorised buzzwords from understanding. Interviewers also test judgement: a candidate who demands strong consistency for like counts and eventual consistency for payments has it exactly backwards. Getting the examples right, likes and feeds can lag, money and stock cannot, is the answer they want.",
  usedIn: "Social feeds, view counts and like buttons are eventually consistent everywhere, which is why a like count can flicker or differ between phone and laptop for a few seconds. Bank balances, payment status and the last seat on a train need strong consistency, because two people spending the same money or booking the same seat is a real-world loss. MongoDB Atlas replica sets quietly make this trade-off for your MERN app every time a primary fails over.",
  subs: [
    "The three letters in plain words: consistency, availability, partition tolerance",
    "Why partitions are not optional: networks and zones fail, so the real choice is C vs A during a split",
    "Strong consistency: read after write always sees it, at the cost of waiting or refusing during failures",
    "Eventual consistency: replicas converge soon, reads may be stale for moments, system stays available",
    "MongoDB replica set: one primary takes writes, secondaries copy the oplog and can serve reads",
    "Write concern and read concern awareness: majority writes survive failover, local reads may be stale",
    "Choosing per feature: likes/feed/views eventual, payments/orders/stock strong",
    "Read-your-own-writes: user should at least see their own post or profile change immediately",
  ],
  concepts: [
    ["CAP in plain language", "Imagine two database servers in different cities that suddenly cannot talk to each other, a network partition. A user updates their profile on server A. Now a read arrives at server B: either B answers with the old profile, choosing availability over consistency, or B refuses until the network heals, choosing consistency over availability. CAP says you cannot have both during the partition, and since partitions really happen, partition tolerance is not a choice you get to drop in a distributed system."],
    ["Strong vs eventual consistency", "Strong consistency means once a write succeeds, every later read sees it, like a single database on one machine. Eventual consistency means replicas are allowed to disagree briefly and converge if no new writes arrive, which is faster and more available but can show stale data. Neither is better in general; the feature decides. A stale like count harms nobody, a stale bank balance harms everybody."],
    ["MongoDB replica sets and concerns", "In a MongoDB replica set, writes go to the primary and are copied to secondaries; if the primary dies, a secondary is elected. Write concern majority means the write is only confirmed once most nodes have it, so it survives failover, at a small latency cost. Reading from secondaries spreads load but may return slightly stale data, while reading from the primary is fresher. These two knobs are CAP made practical in your own stack."],
    ["Read-your-own-writes", "Even in eventually consistent systems, users expect to see their own actions: after posting, your post should appear in your feed, and after editing your profile, you should see the new name. Systems achieve this by reading your own recent writes from the primary, or by showing the optimistic UI update while replicas catch up. Naming this detail in an interview shows product sense, not just theory."],
  ],
  code: `// CAP decision sketch, per feature (not per whole app)
// Feature            | Choice during partition | Why
// -------------------+-------------------------+--------------------------
// Like / view count  | Availability (eventual) | Stale by seconds is fine
// Social feed        | Availability (eventual) | Slightly old feed is fine
// Product catalog    | Availability (eventual) | Cached/stale listing ok
// Payment status     | Consistency (strong)    | Double-spend is real loss
// Order placement    | Consistency (strong)    | Stock must not oversell
// Last seat booking  | Consistency (strong)    | Two buyers, one seat
//
// MongoDB: majority write concern survives primary failover.
// (Mongoose example -- write is confirmed by most replica set nodes)
await Order.create([orderData], {
  writeConcern: { w: 'majority', wtimeout: 5000 }
});

// Reads: primary for checkout (fresh stock), secondary acceptable
// for a product listing page where slight staleness is fine.
// In the connection string / options:
//   readPreference: 'primary'         -> freshest, more primary load
//   readPreference: 'secondaryPreferred' -> spreads reads, may be stale
//
// Diagram: replica set during a partition
//   [Primary A] --X-- network split --X-- [Secondary B]
//   Writes to A confirmed by majority? If A is cut off from the
//   majority, it steps down and B's side elects a new primary.
//   The system chose consistency for writes over letting both
//   sides accept conflicting orders.`,
  mistakes: [
    "Reciting 'pick two of three' without explaining that partitions happen in reality, so the real choice is consistency versus availability during a failure.",
    "Demanding strong consistency everywhere, including like counts and feeds, paying latency and availability costs for data nobody needs exact.",
    "Using eventual consistency for payments, stock or bookings, where two stale reads can spend the same money or sell the same seat twice.",
  ],
  task: "List six features from a project you know, for example likes, feed, profile edit, cart, payment, order history. For each, write C or A, one sentence why, and what a user would see during a 30-second partition. Explain the table out loud without notes.",
  done: "You can explain CAP with the two-servers-cannot-talk story, give one eventual and one strong example with reasons, and describe what MongoDB majority write concern and secondary reads trade off, unaided.",
  problems: [
    { level: 'Easy', q: "A user likes a post and the count shows 101 on their phone but 100 on their laptop for a few seconds. Is this a bug? Explain using consistency models.", solution: `Not necessarily a bug; it is eventual consistency working as designed.
The like was written to one replica and had not yet copied to the
replica serving the laptop. Within moments both converge on 101.
For a like count this is the right trade: the system stayed fast
and available, and nobody is harmed by a count being stale for
seconds. The same behaviour on a bank balance would be a serious
bug, because money decisions need strong consistency.` },
    { level: 'Medium', q: "Design the consistency choices for an e-commerce app: product listing, cart, checkout with stock check, and payment confirmation.", solution: `Product listing: eventual. Serve from cache/replicas; a price or
  stock badge stale by seconds is acceptable while browsing.
Cart: read-your-own-writes. The user must see items they just
  added; read their cart from the primary or update UI optimistically.
Checkout stock check: strong. Read stock from the primary and
  decrement atomically (conditional update: stock >= quantity),
  so two buyers cannot both buy the last item.
Payment confirmation: strong, majority write concern, and make it
  idempotent so a retried confirmation cannot charge or fulfil twice.
Summary sentence for the interview: browse eventually, buy strongly.` },
  ],
  quiz: { q: "During a network partition between database nodes, what does CAP force you to choose between?", options: ["Speed and cost", "Consistency and availability", "SQL and NoSQL", "Caching and indexing"], answer: 1, explain: "Partitions happen in real networks, so partition tolerance is a given in distributed systems. During the split you either answer with possibly stale data (availability) or refuse/delay to stay correct (consistency)." },
  interview: [
    ["Explain the CAP theorem in simple words.", "In a distributed system, when servers cannot talk to each other, which does happen, you must choose: stay consistent by refusing or delaying answers until they can sync, or stay available by answering with data that might be stale. You cannot guarantee both during that partition. So feeds and like counts choose availability with eventual consistency, while payments choose consistency."],
    ["What is eventual consistency and where is it acceptable?", "It means replicas may disagree briefly after a write but converge to the same value within moments. It is acceptable where slight staleness harms nobody, like like counts, view counts, feeds and product listings. It is not acceptable for payments, stock or bookings, where stale data causes real loss."],
  ],
  resources: [["MongoDB documentation", "https://www.mongodb.com/docs/"], ["Cloudflare Learning Center", "https://www.cloudflare.com/learning/"]],
}),
topic({
  id: 'sd-caching-cdn-redis', title: 'Caching: browser, CDN & Redis', level: 'Advanced', mins: 90,
  what: "Serving repeated reads from fast copies instead of the database: browser cache, CDN for static assets, and Redis with the cache-aside pattern, TTLs and invalidation.",
  overview: "Most apps read far more than they write, and most reads repeat: the same product list, the same homepage, the same images. Caching stores a copy of that data somewhere faster and closer, so the database and your Express server do a fraction of the work. There are layers: the browser caches static files on the user's device, a CDN caches files on servers near users worldwide, and Redis caches API results, sessions and counters in memory next to your backend. The standard backend pattern is cache-aside: check Redis first, on a miss read MongoDB and store the result in Redis with a TTL, an expiry time. The hard part is invalidation, knowing when a cached copy is stale, which is why short TTLs are the honest fresher default.",
  why: "Caching is the first scaling answer interviewers expect after indexes, and Redis appears in a huge share of MERN job descriptions. Being able to write cache-aside code, explain TTL, and admit invalidation is hard puts you ahead of candidates who only say 'use Redis'. It also directly speeds up your own portfolio projects, which you can then talk about with real numbers.",
  usedIn: "Every large site caches aggressively: product pages and images from a CDN, feeds and sessions in Redis, static JS/CSS bundles in the browser with hashed filenames. A MERN store might cache the product list in Redis for 60 seconds, serve images via Cloudinary's CDN, and let the browser cache the React build for a year because each deploy gets a new hashed filename. Rate limiting and OTP storage also commonly live in Redis because it expires keys automatically.",
  subs: [
    "Why cache: reads repeat, memory is faster than disk/DB, and the database is usually the bottleneck",
    "Browser cache: Cache-Control headers, hashed asset filenames from Vite, hard refresh awareness",
    "CDN: copies of static assets/images near users, cache hit vs miss, origin server",
    "Redis basics: in-memory key-value store, sub-millisecond reads, data structures strings/hashes/lists/sets",
    "Cache-aside pattern: check cache, miss reads DB, store with TTL, return; write path deletes/updates cache",
    "TTL choices: seconds for feeds, minutes for catalogs, and stale-while-revalidate awareness",
    "Invalidation strategies: TTL expiry, delete-on-write, versioned keys, and why perfect invalidation is hard",
    "Redis beyond cache: sessions, OTPs with expiry, rate-limit counters, leaderboards with sorted sets",
  ],
  concepts: [
    ["Cache-aside pattern", "Your code checks Redis for a key like products:all; on a hit it returns instantly without touching MongoDB, and on a miss it queries MongoDB, stores the result in Redis with a TTL such as 60 seconds, and returns it. When a product is updated, the write path deletes that key so the next read rebuilds it fresh. This pattern is simple, works with any database, and is the one to write from memory in interviews."],
    ["TTL and invalidation", "TTL, time to live, is how long a cached copy survives before expiring; short TTLs mean fresher data but more database load, long TTLs the opposite. Invalidation is the problem of removing stale copies when data changes, and it is famously hard because many copies exist in many places. The practical fresher strategy is short TTLs plus delete-on-write for important keys, accepting seconds of staleness where the feature allows it."],
    ["CDN and browser caching", "A CDN stores copies of static files, images, CSS, JS and sometimes whole pages, on edge servers near users, so a user in Pune downloads from a nearby server instead of your origin across the world. Browser caching goes one step closer, storing files on the device itself using Cache-Control headers. Vite's hashed filenames, like index-a1b2c3.js, make long browser caching safe because a new deploy produces a new filename."],
    ["Redis data structures", "Redis is more than a key-value cache: strings hold cached JSON, sessions and OTPs; hashes hold a user profile's fields; lists can act as simple queues; sets hold unique members like online users; sorted sets power leaderboards ranked by score. Every key can have an expiry, which is why OTPs and rate-limit counters fit naturally: set the key with a 5-minute TTL and Redis deletes it for you."],
  ],
  code: `// Cache-aside with Redis in Express (the pattern to know cold)
// npm install redis   -- then create one shared client
const { createClient } = require('redis');
const redis = createClient({ url: process.env.REDIS_URL });
redis.connect();

app.get('/api/products', async (req, res) => {
  const key = 'products:all';
  try {
    const cached = await redis.get(key);
    if (cached) return res.json(JSON.parse(cached)); // cache hit: ~1ms
  } catch (err) {
    // Redis down? Fall through to DB. Slower, but still up.
  }
  const products = await Product.find().lean();       // cache miss: DB
  try {
    await redis.set(key, JSON.stringify(products), { EX: 60 }); // TTL 60s
  } catch (err) { /* ignore: caching is an optimisation, not a dependency */ }
  res.json(products);
});

// Write path: invalidate so the next read rebuilds fresh data
app.put('/api/products/:id', auth, async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body,
    { new: true });
  await redis.del('products:all');
  res.json(updated);
});

// Redis for OTPs and rate-limit counters (expiry built in)
// await redis.set('otp:' + phone, code, { EX: 300 });   // 5 minutes
// const count = await redis.incr('rate:' + ip);
// if (count === 1) await redis.expire('rate:' + ip, 60);
// if (count > 100) return res.status(429).json({ error: 'Too many requests' });
//
// Layers diagram:
//   Browser cache -> CDN edge (images, JS/CSS) -> Express -> Redis -> MongoDB
//   (device)         (near user)                             (memory)  (disk)`,
  mistakes: [
    "Caching data that must be exact, like stock at checkout or payment status, with a long TTL and no invalidation.",
    "Making Redis a hard dependency so the whole API crashes when the cache restarts, instead of falling back to the database.",
    "Caching per-user private data under a shared key, so one user is served another user's cached profile or cart.",
  ],
  task: "Add cache-aside to one list endpoint in a project, even with a simple in-memory Map if Redis is not installed, with a 60-second TTL and delete-on-write. Time the endpoint before and after, and write down the numbers. Then explain out loud what a user sees if the data changes during those 60 seconds.",
  done: "You can write cache-aside from memory, explain TTL and delete-on-write invalidation, name what belongs in browser cache, CDN and Redis respectively, and state how the app behaves if Redis dies, unaided.",
  problems: [
    { level: 'Easy', q: "Your product list endpoint takes 800ms and is called on every homepage load. Products change a few times a day. Design the caching and justify the TTL.", solution: `Cache-aside in Redis with key products:all and a TTL of
60 to 300 seconds. First request after expiry reads MongoDB
(800ms) and stores the result; every other request in that
window returns from memory in about 1ms and never touches the DB.
On product create/update/delete, delete the key so changes show
immediately instead of waiting for TTL.
Justification: products change rarely and a listing stale by a
minute harms nobody, while the homepage is the hottest read in
the system. Checkout still reads live stock from MongoDB, never
from this cache.` },
    { level: 'Medium', q: "A flash sale starts, the cached product page expires, and 5,000 requests hit MongoDB in the same second rebuilding it. What is this called and how do you soften it?", solution: `This is a cache stampede (thundering herd): many requests miss
the cache at once and all hammer the database with the same query.
Softening options, fresher level:
1. Locking: only the first request rebuilds; others wait briefly
   or serve the slightly stale copy (stale-while-revalidate).
2. Jittered TTLs: randomise expiry a little so keys do not all
   expire in the same second.
3. Pre-warming: refresh hot keys before the sale starts.
4. CDN in front of the page so most of the 5,000 never reach
   your servers at all.
Naming the stampede and one mitigation is a strong fresher answer.` },
  ],
  quiz: { q: "In the cache-aside pattern, what happens on a cache miss?", options: ["The request fails with 500", "The app reads the database, stores the result in cache with a TTL, and returns it", "Redis queries MongoDB by itself", "The user is asked to refresh"], answer: 1, explain: "Cache-aside means your code manages the cache: check Redis, on a miss load from MongoDB, save to Redis with an expiry, then respond. The next requests hit the cache until it expires or is invalidated." },
  interview: [
    ["How would you speed up a slow, frequently called API endpoint?", "First I would check the query itself: indexes, pagination and selecting only needed fields. If it is still hot and the data can be slightly stale, I would add Redis cache-aside with a short TTL and delete the key on writes. Static assets and images go to a CDN and browser cache so they never reach the API at all."],
    ["Why is cache invalidation considered hard?", "Because copies of the data live in many places, browser, CDN and Redis, and every copy must be removed or refreshed when the original changes, including copies you forgot about. That is why short TTLs are the practical default: staleness is bounded by time even if an invalidation is missed."],
  ],
  resources: [["Redis documentation", "https://redis.io/docs/"], ["Cloudflare Learning: CDN", "https://www.cloudflare.com/learning/"]],
}),
topic({
  id: 'sd-database-scaling', title: 'Database scaling: indexes, replicas, sharding, SQL vs NoSQL', level: 'Advanced', mins: 90,
  what: "Scaling the database in the right order: indexes first, then read replicas and caching, sharding only when truly needed, and choosing SQL vs NoSQL honestly.",
  overview: "When a MERN app slows down, the database is usually the bottleneck, and the fixes have a correct order that interviewers love to test. First come indexes, which turn a full collection scan into a direct lookup and fix most slowness for free. Next, read replicas copy data to extra nodes so read-heavy traffic spreads out, accepting slightly stale reads. Sharding, splitting data across many databases by a shard key like userId, is the last resort for data or write volume one machine cannot hold, because it makes queries, joins and transactions much harder. Underneath all of it sits the SQL versus NoSQL choice: relational tables with joins and transactions for structured, related data, versus MongoDB documents for flexible, nested, read-optimised data, and honest freshers can argue both sides for their own project.",
  why: "Database questions appear in nearly every backend interview, from 'why is this query slow' to 'SQL or MongoDB for this app'. Answering 'sharding' before 'index' marks you as a buzzword candidate, while the ordered answer marks you as someone who has debugged a real slow endpoint. It also protects your own projects: most fresher apps need two indexes, not a distributed database.",
  usedIn: "Instagram-scale systems shard by user, banks keep strongly consistent relational databases for money, and content platforms use document stores for flexible posts and profiles. A typical MERN job project uses MongoDB with indexes on userId, email and createdAt, Atlas replica sets for availability, and only discusses sharding as awareness. Choosing PostgreSQL for an orders-and-payments system and MongoDB for a catalog with varying attributes is exactly the kind of reasoning teams use.",
  subs: [
    "Index first: how an index turns a collection scan into a lookup, compound indexes, explain() awareness",
    "Index costs: faster reads, slower writes, extra storage; index fields you filter and sort by",
    "Read replicas: copies for read traffic, replication lag, read-your-own-writes caution",
    "Sharding awareness: split by shard key, hot shards, cross-shard queries hurt, last resort",
    "Denormalisation in MongoDB: embed vs reference, duplicate data for read speed, update cost",
    "SQL strengths: joins, transactions, constraints, structured related data like orders and payments",
    "NoSQL strengths: flexible schema, nested documents, horizontal scaling, catalogs/feeds/profiles",
    "Honest choice for a job project: pick by data shape and queries, not by fashion, and say why",
  ],
  concepts: [
    ["Indexes", "Without an index, MongoDB scans every document to find matches, so a query on 1 lakh orders reads 1 lakh documents. An index on userId is like a book's index: it maps values to document locations, so the same query touches only the matching handful. Compound indexes cover combined filter and sort, for example userId plus createdAt descending for 'my latest orders'. The cost is write speed and storage, because every insert must also update each index."],
    ["Read replicas and replication lag", "A replica set keeps copies of the data on secondary nodes; sending read traffic to secondaries spreads load away from the primary, which then focuses on writes. The catch is replication lag: a secondary may be milliseconds to seconds behind, so a user who just posted might not see their post if the next read hits a lagging secondary. Read-heavy listing pages tolerate this, checkout and profile-after-edit reads usually go to the primary."],
    ["Sharding", "Sharding splits one huge collection across many machines by a shard key, for example userId, so each machine holds only its slice of users and writes scale horizontally. The costs are severe: queries without the shard key scatter to every machine, joins and multi-document transactions get complicated, and a bad key creates hot shards where one celebrity user overloads one machine. That is why sharding is the last step after indexes, caching and replicas, and mostly awareness at fresher level."],
    ["SQL vs NoSQL, honestly", "SQL databases like PostgreSQL model related data in tables, enforce constraints, join across tables and run multi-step transactions atomically, which suits orders, payments and bookings. MongoDB stores flexible nested documents that match how a React app consumes JSON, suits catalogs with varying attributes, feeds and profiles, and scales out more naturally. The honest interview answer names your data shape and main queries first, then picks, and admits what the other choice would have done better."],
  ],
  code: `// Step 1: indexes (do this before anything exotic)
// Mongoose schema indexes for a typical orders collection
const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  status: { type: String, index: true },
  total: Number,
  items: [{ productId: String, name: String, price: Number, qty: Number }],
  createdAt: { type: Date, default: Date.now }
});
// Compound index: 'my latest orders' = filter userId, sort createdAt desc
orderSchema.index({ userId: 1, createdAt: -1 });
// Unique index: stops duplicate applications at the database level
// applicationSchema.index({ jobId: 1, candidateId: 1 }, { unique: true });

// Check a query plan instead of guessing (MongoDB shell / Compass)
// db.orders.find({ userId: ObjectId('...') }).explain('executionStats')
// Look for IXSCAN (index used) vs COLLSCAN (full scan, add an index),
// and totalDocsExamined close to nReturned.

// Scaling order to say in interviews:
// 1. Index + paginate + select only needed fields
// 2. Cache hot reads in Redis / CDN
// 3. Read replicas for read-heavy traffic (accept slight staleness)
// 4. Vertical upgrade of the DB machine if still needed
// 5. Sharding by a key like userId -- only when one machine
//    cannot hold the data or write volume, accepting complexity
//
// Denormalisation example: order items embed name+price at purchase
// time, so order history stays correct even if the product changes.
// Trade-off: renaming a product does not update old orders (desired
// here), but a user's name change would need updates in many places.`,
  mistakes: [
    "Proposing sharding or a new database for a slow query that a single index on the filtered field would fix.",
    "Indexing every field 'just in case', slowing every write and bloating storage, instead of indexing filter and sort fields.",
    "Choosing MongoDB or SQL by fashion and being unable to name one thing the other would do better for the same app.",
  ],
  task: "Take your largest collection, run explain on your main list query, and note COLLSCAN vs IXSCAN and documents examined. Add the index your filter and sort need, re-run, and compare. Then write five lines: for your project, SQL or MongoDB, data shape reasons, and one honest downside of your choice.",
  done: "You can state the database scaling order without notes, explain index, replica lag and shard key in plain words, and argue SQL vs NoSQL for a given app from its data shape and queries, unaided.",
  problems: [
    { level: 'Easy', q: "GET /api/my-orders takes 3 seconds with 2 lakh orders in MongoDB. The query filters by userId and sorts by createdAt. What do you do first, and how do you verify?", solution: `Add a compound index on { userId: 1, createdAt: -1 }.
Without it, MongoDB scans all 2 lakh orders (COLLSCAN) and sorts
in memory. With it, the query jumps straight to that user's
orders already in date order.
Verify with explain('executionStats'): stage should show IXSCAN,
totalDocsExamined should be close to the number returned, and
execution time should drop from seconds to milliseconds.
Also paginate the endpoint so one user with 5,000 orders does not
receive them all at once. No replicas or sharding needed here.` },
    { level: 'Medium', q: "Choose a database for: (a) a banking ledger, (b) a product catalog where each category has different attributes, (c) a social feed. Justify each in two lines.", solution: `(a) Banking ledger: SQL (PostgreSQL). Money needs multi-step
    transactions that fully succeed or fully roll back, strict
    constraints, and joins across accounts and entries.
(b) Product catalog: MongoDB fits well. A phone has RAM/storage
    fields, a shirt has size/fabric; flexible documents hold each
    shape without dozens of mostly-empty columns. SQL with a JSON
    column is also defensible if orders live in the same system.
(c) Social feed: either can start; document store suits nested
    post data and read-heavy scaling, with fan-out/caching doing
    the real work. The justification matters more than the pick.` },
  ],
  quiz: { q: "Your database reads are slow under load. What is the correct first fix to try?", options: ["Shard the collection by userId", "Add indexes on filtered/sorted fields and check the query plan", "Migrate from MongoDB to SQL immediately", "Add ten read replicas"], answer: 1, explain: "Most slowness is unindexed scans. Indexes plus pagination fix it cheaply; replicas, caching and especially sharding come later, only if measurement still shows a problem." },
  interview: [
    ["How would you scale a database that is becoming the bottleneck?", "In order: first indexes, pagination and selecting only needed fields, verified with explain. Then cache hot reads in Redis. Then read replicas if reads dominate, accepting slight staleness. A bigger machine if needed. Sharding by a key like userId only when one machine cannot hold the data or write volume, because it adds serious complexity."],
    ["SQL or NoSQL for a new project, how do you decide?", "By data shape and queries. If data is structured and related with transactions, like orders and payments, I choose SQL for joins, constraints and atomicity. If documents are nested and flexible, like catalogs or feeds consumed as JSON by React, MongoDB fits. I also name the downside of my choice, because both can work and the reasoning is what matters."],
  ],
  resources: [["MongoDB documentation", "https://www.mongodb.com/docs/"], ["PostgreSQL documentation", "https://www.postgresql.org/docs/"]],
}),
topic({
  id: 'sd-queues-async', title: 'Message queues & async processing', level: 'Advanced', mins: 75,
  what: "Moving slow work out of the request: queues and background jobs for emails, image processing and reports, with BullMQ on Redis as the MERN example.",
  overview: "Some work should not happen while the user waits: sending a welcome email, resizing an uploaded image, generating a PDF report or notifying 10,000 followers. If your Express handler does it inline, the response is slow and a failure halfway leaves things half-done. A message queue fixes this by splitting the job in two: the API quickly saves the main record, drops a job describing the slow work onto a queue, and responds immediately, while background workers pick jobs off the queue and process them at their own pace. BullMQ on top of Redis is the standard MERN choice for this, with RabbitMQ and Kafka as the heavier systems you should recognise by name and purpose. Retries, dead-letter handling and scheduled cron jobs complete the picture.",
  why: "Queues are a strong junior differentiator: they show you understand that not everything belongs in a request-response cycle. Interviewers ask 'how would you send email to 1 lakh users' or 'what if image processing takes 30 seconds' precisely to hear the queue answer. It also fixes real pain in your projects, like signup feeling slow because the email provider is slow.",
  usedIn: "Signup flows queue welcome and verification emails, e-commerce queues order confirmations and invoice generation, social apps queue notifications and feed fan-out, and video platforms queue transcoding. Nightly jobs, expiring subscriptions, cleaning old OTPs, sending daily digests, run as scheduled cron tasks through the same queue system. Even a small MERN app feels professional when signup returns instantly and the email arrives seconds later.",
  subs: [
    "Why async: slow or unreliable work should not block or break the user's request",
    "Queue anatomy: producer adds job, queue stores it, worker processes it, ack on success",
    "BullMQ with Redis: Queue, Worker, job data, concurrency, delayed and repeatable jobs",
    "What to queue: emails, image resizing, reports/PDFs, notifications, webhooks, cleanup",
    "Retries with backoff: transient failures retry later, permanent failures stop",
    "Dead-letter awareness: jobs that keep failing are parked for inspection, not lost or looping forever",
    "RabbitMQ vs Kafka awareness and pub/sub: task queue/routing vs event streaming log vs one event, many subscribers",
    "Cron/background jobs: scheduled repeatable work like nightly reports and expiry checks",
  ],
  concepts: [
    ["Producer, queue, worker", "The API is the producer: it adds a small job, for example send-welcome-email with a userId, to the queue and immediately returns 201 to the user. Redis stores the job safely, and a separate worker process, running the same codebase with different entry point, picks it up, sends the email, and marks it complete. If the worker crashes mid-job, the job can be retried instead of vanishing, and adding more workers scales processing without touching the API."],
    ["Retries and dead letters", "External services fail transiently, so jobs should retry a few times with increasing delay, called backoff, instead of failing the user's request. But a job that always fails, like an email to a malformed address, must not retry forever and block the queue; after the retry limit it moves to a dead-letter queue where a human can inspect it. Designing the failure path is what separates a queue demo from a production queue."],
    ["BullMQ vs RabbitMQ vs Kafka", "BullMQ is a job queue built on Redis, ideal for MERN apps: emails, image jobs, cron-like repeatable jobs, with retries and delays built in. RabbitMQ is a dedicated message broker with rich routing, common in larger polyglot systems. Kafka is an event streaming log built for very high throughput, where many consumers replay streams of events, like click tracking at massive scale. For a fresher MERN role, BullMQ hands-on plus one-line awareness of the other two is the right depth."],
    ["Pub/sub vs job queue", "A job queue delivers each job to one worker, which suits tasks like sending one email. Pub/sub delivers each event to every subscriber, which suits announcements: order-placed is heard by the email service, the stock service and analytics, each reacting independently. Many real systems use both, and naming which one a scenario needs, one worker or many listeners, is a clean interview distinction."],
  ],
  code: `// BullMQ: queue the welcome email, respond to the user instantly
// npm install bullmq   (uses Redis under the hood)
const { Queue, Worker } = require('bullmq');
const connection = { host: '127.0.0.1', port: 6379 };

const emailQueue = new Queue('emails', { connection });

// Producer: inside your signup controller, after saving the user
app.post('/api/auth/signup', async (req, res) => {
  const user = await User.create(req.body); // hashed password, etc.
  await emailQueue.add('welcome-email',
    { userId: user._id.toString(), email: user.email },
    { attempts: 3, backoff: { type: 'exponential', delay: 5000 } });
  res.status(201).json({ message: 'Account created' }); // fast response
});

// Worker: separate process (node worker.js), scales independently
const worker = new Worker('emails', async (job) => {
  if (job.name === 'welcome-email') {
    await sendEmail(job.data.email, 'Welcome!', 'Thanks for joining.');
  }
}, { connection, concurrency: 5 });

worker.on('failed', (job, err) => {
  // After attempts are exhausted the job stays in the failed set:
  // your dead-letter area to inspect, alert on, or replay manually.
  console.error('Job failed', job.id, err.message);
});

// Repeatable (cron-like) job: nightly cleanup at 2am
// await emailQueue.add('nightly-cleanup', {},
//   { repeat: { pattern: '0 2 * * *' } });
//
// Diagram:
//   React -> Express API -> MongoDB (save user)
//                      +-> Redis queue -> Worker(s) -> Email provider
//   User gets 201 immediately; email arrives seconds later.`,
  mistakes: [
    "Sending email, resizing images or generating PDFs inline in the request handler, making users wait and coupling signup success to an external provider.",
    "Queueing jobs with no retry limit, so one permanently failing job loops forever and floods logs or the email provider.",
    "Putting huge payloads, like whole image files, into queue jobs instead of storing the file and passing its ID or URL.",
  ],
  task: "Add a BullMQ queue to a project, or simulate one with a simple array and setTimeout if Redis is unavailable, for a welcome email or image-resize job. Make the job fail twice before succeeding and watch retries with backoff. Explain out loud what the user experiences with and without the queue.",
  done: "You can explain producer/queue/worker, write a BullMQ producer and worker sketch from memory, state retry, backoff and dead-letter behaviour, and distinguish BullMQ, RabbitMQ, Kafka and pub/sub in one line each, unaided.",
  problems: [
    { level: 'Easy', q: "Signup takes 4 seconds because the email provider is slow, and sometimes signup fails entirely when the provider is down. Redesign the flow.", solution: `Split the flow with a queue:
1. Save the user in MongoDB.
2. Add a welcome-email job { userId, email } to BullMQ/Redis.
3. Return 201 immediately, signup now takes milliseconds.
4. A worker sends the email in the background, retrying with
   backoff if the provider is temporarily down.
The provider being down no longer breaks signup; emails are
delayed, not lost. After the retry limit, failed jobs sit in
the failed/dead-letter set for inspection instead of vanishing.` },
    { level: 'Medium', q: "A celebrity with 10 lakh followers posts a photo. How do notifications work without the post request taking forever?", solution: `The post request only saves the post and enqueues one
fan-out job, then returns immediately.
Workers process the fan-out: read follower IDs in batches and
enqueue notification jobs (or write feed entries) in chunks,
so no single job is enormous and progress survives a crash.
Push/email sending happens in separate workers with rate limits
respecting provider quotas, retries with backoff, and dead-letter
parking for permanent failures.
Trade-off to state: followers are notified over seconds/minutes,
not instantly, which is acceptable; the poster never waits.
This is pub/sub thinking (one event, many reactions) implemented
with queues for reliability.` },
  ],
  quiz: { q: "What is the main benefit of moving email sending into a background queue?", options: ["Emails become free", "The user request returns fast and email failures retry in the background instead of breaking signup", "MongoDB is no longer needed", "The email provider becomes faster"], answer: 1, explain: "The API saves the user, enqueues a job and responds immediately. Workers send the email with retries, so a slow or down provider delays email instead of slowing or failing signup." },
  interview: [
    ["When would you use a message queue in a MERN app?", "When work is slow, unreliable or bursty and the user should not wait for it: sending emails, resizing images, generating reports, sending notifications. The API enqueues a job in BullMQ on Redis and responds immediately, workers process jobs with retries and backoff, and permanently failing jobs are parked for inspection."],
    ["What is the difference between Kafka and a job queue like BullMQ?", "BullMQ is a task queue: each job is processed by one worker, ideal for emails and background jobs in a MERN app. Kafka is an event streaming log for very high throughput, where events are stored and many consumers can read and replay them, like large-scale analytics. RabbitMQ sits between as a dedicated broker with rich routing."],
  ],
  resources: [["Redis documentation", "https://redis.io/docs/"], ["RabbitMQ documentation", "https://www.rabbitmq.com/docs"]],
}),
topic({
  id: 'sd-rate-limit-gateway', title: 'Rate limiting, API gateway & idempotency', level: 'Advanced', mins: 75,
  what: "Protecting APIs from abuse and accidents: rate limits per IP and user, the API gateway role, and idempotency keys so retries never double-charge or double-order.",
  overview: "Public APIs get abused and accidents happen: a bot hammering your login endpoint, a frontend bug looping requests, a user double-clicking Pay, or a network retry sending the same order twice. Rate limiting caps how many requests a client can make in a window, using simple algorithms like fixed window counters or the token bucket, usually stored in Redis. An API gateway is the single front door where cross-cutting concerns live together: routing, authentication checks, rate limiting, logging and request size limits, so individual services do not reimplement them. Idempotency means repeating the same request has the same effect as doing it once, achieved with an idempotency key the client sends so the server can recognise and safely ignore duplicates. Together these three ideas make an API safe to expose to the real internet.",
  why: "Security and reliability questions are common in junior interviews, and login brute-force protection is a concrete example every candidate should have. Idempotency especially separates candidates: anyone who has thought about double payments and retry safety sounds ready for real product work. These are also cheap to add to your own projects and easy to demonstrate.",
  usedIn: "Payment gateways require idempotency keys so a retried charge never bills twice, and every major API, from GitHub to payment providers, rate-limits by key and returns 429 with retry guidance. Login and OTP endpoints are rate-limited per IP and per account to slow brute-force and OTP spam. Microservice systems put a gateway in front so clients see one API while services multiply behind it.",
  subs: [
    "Why rate limit: brute-force logins, OTP spam, scraping, accidental loops, protecting downstream DB",
    "Fixed window counter: N requests per minute per key in Redis, simple, boundary burst awareness",
    "Token bucket in plain words: tokens refill at a steady rate, requests spend tokens, bursts allowed up to bucket size",
    "Limit keys: per IP, per user, per API key; stricter limits on auth/OTP than on normal reads",
    "429 response and Retry-After header: tell clients when to come back, log limit hits",
    "API gateway role: single entry, routing, auth, rate limiting, logging, CORS, request size limits",
    "Idempotency: same request repeated equals done once; safe vs idempotent methods awareness (GET, PUT, DELETE vs POST)",
    "Idempotency keys for payments/orders: client generates UUID, server stores result per key and replays it",
  ],
  concepts: [
    ["Fixed window vs token bucket", "Fixed window counting allows, say, 100 requests per minute per IP, counted in Redis with an expiry; it is trivial to implement but allows 200 requests across a window boundary, 100 at 12:00:59 and 100 at 12:01:00. Token bucket refills tokens at a steady rate, each request spends one, and the bucket size caps burst size, giving smoother limiting. For a fresher MERN app, a Redis fixed window on auth endpoints plus naming token bucket is the right depth."],
    ["What to limit and how hard", "Limits should match risk: login maybe 5 attempts per 15 minutes per account plus an IP limit, OTP requests a few per hour per phone number, normal authenticated reads hundreds per minute. Limiting only by IP fails behind shared networks like college Wi-Fi or mobile carriers where many users share one IP, so per-user and per-account limits matter too. Returning 429 Too Many Requests with a Retry-After header makes the behaviour clear to legitimate clients."],
    ["API gateway", "A gateway is the single entry point in front of one or many services: it routes /api/users to the user service and /api/orders to the order service, verifies tokens, applies rate limits, logs requests and rejects oversized payloads before they reach your code. In a monolith, Express middleware plus Nginx plays this role; in microservices, a dedicated gateway or cloud API gateway does. The point to state is that cross-cutting rules live in one place, consistently."],
    ["Idempotency keys", "When a client sends POST /orders with an Idempotency-Key header containing a unique UUID, the server stores that key with the created order and its response. If the network times out and the client retries with the same key, the server returns the original result instead of creating a second order or charging again. GET, PUT and DELETE are naturally idempotent by design, POST is not, which is exactly why payment and order creation need keys."],
  ],
  code: `// Rate limiting login attempts with a Redis fixed window
// (express-rate-limit with a Redis store does this for you in prod)
app.post('/api/auth/login', async (req, res) => {
  const key = 'login:' + req.ip + ':' + req.body.email;
  const attempts = await redis.incr(key);
  if (attempts === 1) await redis.expire(key, 15 * 60); // 15-min window
  if (attempts > 5) {
    return res.status(429).json({
      error: 'Too many attempts. Try again later.'
    });
  }
  // ... verify credentials; on success: await redis.del(key);
});

// Idempotent order creation: retries cannot double-order
app.post('/api/orders', auth, async (req, res) => {
  const idemKey = req.headers['idempotency-key'];
  if (!idemKey) {
    return res.status(400).json({ error: 'Idempotency-Key required' });
  }
  const existing = await Order.findOne({ idempotencyKey: idemKey });
  if (existing) return res.status(200).json(existing); // replay, no dup

  const order = await Order.create({
    userId: req.user.id,
    items: req.body.items,
    idempotencyKey: idemKey // unique index in MongoDB enforces this
  });
  res.status(201).json(order);
});
// Schema: idempotencyKey: { type: String, unique: true, index: true }
//
// Token bucket in words: bucket holds up to 20 tokens, refills
// 10/second, each request spends 1. Steady rate 10/sec, burst 20.
//
// Gateway sketch:
//   Clients -> API Gateway (auth, rate limit, logging, routing)
//                -> /api/users  -> User service
//                -> /api/orders -> Order service
//                -> /api/pay    -> Payment service`,
  mistakes: [
    "Rate limiting only by IP, locking out a whole college or office behind one shared IP while a bot rotates IPs freely.",
    "Applying one loose global limit and leaving login and OTP endpoints, the actual abuse targets, effectively unprotected.",
    "Assuming clients never retry, then double-charging or double-ordering when a timeout makes them resend a POST.",
  ],
  task: "Add rate limiting to a login or OTP endpoint in a project, Redis counter or express-rate-limit, and trigger the 429 yourself. Then add an idempotency key check to one create endpoint and send the same request twice, confirming only one record exists. Explain both behaviours out loud.",
  done: "You can explain fixed window and token bucket in plain words, choose per-IP and per-user limits for auth endpoints, describe the gateway role, and sketch idempotency-key handling for orders or payments unaided.",
  problems: [
    { level: 'Easy', q: "Attackers are brute-forcing passwords on your login API and spamming OTPs to random numbers. Design the rate limits.", solution: `Login: max 5 failed attempts per 15 minutes per account,
plus a looser per-IP cap (for example 50 per 15 minutes) so one
IP cannot attack many accounts, without locking out a shared
college network too easily. Reset the counter on success.
OTP: max 3 requests per hour per phone number and a per-IP cap,
with a cooldown between resends, because each OTP costs money
and spamming annoys strangers.
Store counters in Redis with expiry, return 429 with Retry-After,
and log hits so abuse is visible. Add CAPTCHA after repeated
failures if attacks continue.` },
    { level: 'Medium', q: "A user clicks Pay, the network times out, your app retries, and they are charged twice. Design the fix end to end.", solution: `Make payment creation idempotent:
1. Client generates one UUID idempotency key per payment attempt
   (per click intent, reused on retry, new key for a new payment).
2. Client sends POST /api/payments with Idempotency-Key header.
3. Server checks the key: if seen, return the stored result
   without charging again. If new, process the charge, store
   key + result together, return it.
4. A unique index on the key in the database closes the race
   where two retries arrive at the same instant.
5. Payment provider calls use the same key, since providers
   like Stripe and Razorpay support idempotency keys natively.
Also disable the Pay button while pending in the UI, but treat
that as UX polish; the server-side key is the real guarantee.` },
  ],
  quiz: { q: "What does an idempotency key guarantee for a payment POST request?", options: ["The payment is faster", "Retrying with the same key returns the original result instead of charging again", "The payment never fails", "No authentication is needed"], answer: 1, explain: "The server stores the key with the first result. A retry with the same key replays that result, so timeouts and double-clicks cannot create a second charge or order." },
  interview: [
    ["How do you protect a login API from brute-force attacks?", "Rate limit failed attempts per account and per IP using Redis counters with expiry, for example 5 failures per 15 minutes per account, returning 429 with Retry-After. I would also hash passwords with bcrypt, use generic error messages, and add CAPTCHA or lockout delays if attacks continue. OTP endpoints get even stricter per-number limits."],
    ["What is idempotency and where does it matter most?", "Idempotency means repeating a request has the same effect as doing it once. GET, PUT and DELETE are naturally idempotent, POST is not, so order and payment creation use client-generated idempotency keys: the server stores the key with the result and replays it on retries, preventing double orders and double charges."],
  ],
  resources: [["Cloudflare Learning Center", "https://www.cloudflare.com/learning/"], ["Redis documentation", "https://redis.io/docs/"]],
}),
topic({
  id: 'sd-realtime', title: 'Real-time systems: polling vs SSE vs WebSockets', level: 'Advanced', mins: 75,
  what: "Choosing how live updates reach the browser: polling, Server-Sent Events and WebSockets, with Socket.io rooms, presence and scaling awareness.",
  overview: "Normal HTTP is request-response: the browser asks, the server answers, and the server cannot speak first, which is a problem for chat, live scores, notifications and collaborative editing. Polling works around it by asking repeatedly every few seconds, simple but wasteful and always a little stale. Server-Sent Events, SSE, keep one HTTP connection open so the server can stream updates to the browser, perfect for one-way feeds like notifications or live prices. WebSockets upgrade the connection to a full two-way channel where both sides send messages anytime, which is what chat and multiplayer features need, usually via Socket.io in MERN apps. The fresher skill is choosing the simplest option that fits the direction and frequency of updates, not defaulting to WebSockets for everything.",
  why: "Chat and real-time features are extremely common in MERN interviews and portfolio projects, and Socket.io appears in many job descriptions. Interviewers test whether you know polling and SSE exist, because reaching for WebSockets to show a once-a-minute notification shows poor judgement. Presence, rooms and scaling WebSockets across servers are the follow-up questions that separate a copied chat tutorial from understanding.",
  usedIn: "WhatsApp-style chat, live cricket scores, stock tickers, delivery tracking, collaborative docs and multiplayer games all need server-pushed updates, with different tools per case. A MERN support panel might use SSE or WebSockets for new ticket alerts, while a dashboard refreshing every 30 seconds is honestly fine with polling. Socket.io rooms power group chats, classroom sessions and per-order tracking channels.",
  subs: [
    "The HTTP limit: server cannot push first, so real-time needs polling, SSE or WebSockets",
    "Polling: ask every N seconds, simple and stateless, wasteful and stale between polls; long polling awareness",
    "SSE: one-way server-to-browser stream over HTTP, auto-reconnect, great for notifications and feeds",
    "WebSockets: full two-way persistent connection, low latency, more server state to manage",
    "Socket.io in MERN: events, emit/on, acknowledgement awareness, fallback transports",
    "Rooms and namespaces: group chat, per-user notification room, per-order tracking room",
    "Presence basics: online/offline from connect/disconnect, last-seen, typing indicators",
    "Scaling WebSockets: sticky connections, Redis adapter so servers share events, shared presence store",
  ],
  concepts: [
    ["Polling vs SSE vs WebSockets", "Polling: browser asks every few seconds, simplest, works everywhere, but most responses say nothing changed and updates lag up to the poll interval; fine for dashboards. SSE: server streams one-way updates over a long-lived HTTP response, browser auto-reconnects, ideal for notifications, feeds and tickers where the client rarely sends. WebSockets: persistent two-way channel, lowest latency both directions, needed for chat, games and collaboration, at the cost of stateful connections your servers must hold and scale."],
    ["Socket.io rooms", "A room is a named channel sockets join, so the server can emit to exactly the right group: room user:42 for one person's notifications, room group:7 for a group chat, room order:99 for delivery updates. Without rooms you would broadcast everything to everyone and filter on the client, leaking data and wasting bandwidth. Joining a room must be authorised server-side, checking the JWT identity actually belongs to that group or order."],
    ["Presence and typing indicators", "Presence means knowing who is online: on socket connect, mark the user online, on disconnect, mark offline with a last-seen time, and broadcast the change to relevant rooms. Typing indicators are lightweight ephemeral events, emitted on keypress with throttling and cleared after a pause, never stored in the database. With multiple servers, presence must live in a shared store like Redis, because a user connected to server A is invisible to server B otherwise."],
    ["Scaling WebSockets", "WebSocket connections are long-lived and pinned to the server that accepted them, so horizontal scaling needs help: a load balancer spreads new connections, and the Socket.io Redis adapter lets servers publish events to each other, so a message sent to a user on server A reaches their friend on server B. Sticky sessions help during the connection handshake. At fresher level, naming the Redis adapter and why it exists is the expected depth."],
  ],
  code: `// Socket.io chat with JWT auth, rooms and presence (MERN sketch)
// Server: npm install socket.io
const { Server } = require('socket.io');
const io = new Server(server, { cors: { origin: process.env.CLIENT_URL } });

// Verify JWT on handshake: never trust a userId from the client
io.use((socket, next) => {
  try {
    const user = jwt.verify(socket.handshake.auth.token,
      process.env.JWT_SECRET);
    socket.user = user;
    next();
  } catch (err) { next(new Error('Unauthorized')); }
});

io.on('connection', (socket) => {
  const userId = socket.user.id;
  socket.join('user:' + userId);          // personal notification room
  redis.sadd('online', userId);           // presence in shared store
  io.emit('presence', { userId, online: true });

  socket.on('join-group', async (groupId) => {
    const member = await Group.exists({ _id: groupId, members: userId });
    if (member) socket.join('group:' + groupId); // authorise the room
  });

  socket.on('send-message', async ({ groupId, text }) => {
    const msg = await Message.create({ groupId, sender: userId, text });
    io.to('group:' + groupId).emit('new-message', msg); // room only
  });

  socket.on('typing', ({ groupId }) => {
    socket.to('group:' + groupId).emit('typing', { userId });
  });

  socket.on('disconnect', async () => {
    await redis.srem('online', userId);
    io.emit('presence', { userId, online: false, lastSeen: Date.now() });
  });
});

// Scaling note: with 2+ servers, add the Redis adapter so an emit
// on server A reaches sockets connected to server B:
//   const { createAdapter } = require('@socket.io/redis-adapter');
//   io.adapter(createAdapter(pubClient, subClient));
//
// SSE alternative for one-way notifications (plain Express):
// app.get('/api/notifications/stream', auth, (req, res) => {
//   res.setHeader('Content-Type', 'text/event-stream');
//   res.write('data: ' + JSON.stringify({ type: 'hello' }) + '\n\n');
//   // keep res open, write events as they happen, clean up on close
// });`,
  mistakes: [
    "Using WebSockets for everything, including a dashboard that updates once a minute, where simple polling is cheaper and stateless.",
    "Broadcasting every message to all connected clients and filtering in React, leaking other users' data and wasting bandwidth instead of using rooms.",
    "Trusting a userId sent by the client on socket events instead of verifying the JWT on handshake and authorising room joins server-side.",
  ],
  task: "Build or extend a tiny Socket.io chat: JWT on handshake, one group room with authorised join, typing indicator, and online presence. Open two browser windows as different users and verify messages reach only the room. Then write three lines on when you would replace it with SSE or polling.",
  done: "You can compare polling, SSE and WebSockets by direction, latency and complexity, explain rooms, presence and the Redis adapter, and sketch authenticated Socket.io code unaided.",
  problems: [
    { level: 'Easy', q: "Choose polling, SSE or WebSockets for: (a) admin dashboard refreshing counts every 30 seconds, (b) live cricket score, (c) group chat with typing indicators. Justify each.", solution: `(a) Polling. Updates are infrequent, a few seconds of staleness
    is fine, and polling keeps the API stateless and simple.
(b) SSE (or WebSockets). Scores flow one way, server to many
    browsers; SSE streams them over HTTP with auto-reconnect.
    WebSockets also work but are more machinery than needed.
(c) WebSockets via Socket.io. Chat is two-way and latency
    sensitive, and typing indicators and presence need frequent
    small events in both directions, plus rooms per group.` },
    { level: 'Medium', q: "Your chat works on one server. You scale to three servers and messages randomly do not reach friends. Explain and fix.", solution: `Cause: each WebSocket connection is pinned to the server that
accepted it. If you are on server A and your friend is on
server B, an emit on A never reaches B's sockets, so delivery
looks random depending on who landed where.
Fix: add the Socket.io Redis adapter. Servers publish room
events through Redis pub/sub, so an emit anywhere reaches
sockets on every server. Store presence in Redis too, and use
sticky sessions or websocket-only transport so handshakes land
consistently. Message history still lives in MongoDB; sockets
only deliver live events.` },
  ],
  quiz: { q: "Which option fits one-way live notifications from server to browser with the least machinery?", options: ["Polling every 100 milliseconds", "Server-Sent Events over a long-lived HTTP connection", "A new REST endpoint per notification", "Storing notifications in localStorage"], answer: 1, explain: "SSE streams server-to-browser updates over HTTP with built-in reconnection, ideal when the client rarely sends. WebSockets add two-way state you do not need here, and fast polling wastes requests." },
  interview: [
    ["Polling, SSE or WebSockets: how do you choose?", "By direction and frequency. Polling for infrequent updates where seconds of staleness are fine, like dashboards. SSE for one-way server-to-browser streams like notifications and live scores. WebSockets, usually Socket.io in MERN, for two-way low-latency features like chat, typing indicators and presence, accepting stateful connections that need a Redis adapter to scale."],
    ["How do Socket.io rooms help in a chat app?", "Rooms are named channels sockets join after server-side authorisation, like one room per group or per user. The server emits a message only to that room instead of broadcasting to everyone, which saves bandwidth and prevents leaking other groups' messages to clients."],
  ],
  resources: [["Socket.io documentation", "https://socket.io/docs/"], ["MDN Web Docs", "https://developer.mozilla.org/en-US/docs/Web"]],
}),
topic({
  id: 'sd-monolith-microservices', title: 'Monolith vs microservices (and when NOT to)', level: 'Advanced', mins: 60,
  what: "Honest architecture judgement: why a well-structured monolith is right for most fresher projects and early products, and what microservices actually cost.",
  overview: "A monolith is one deployable application containing all features, for a MERN app typically one Express codebase with routes, controllers, services and models organised by module. Microservices split the system into many small independently deployed services, users, orders, payments, notifications, each with its own database, communicating over the network. Microservices solve organisational problems at scale, many teams deploying independently, parts scaling separately, but they charge heavily for it: network failures between services, distributed data consistency, harder debugging, and deployment and monitoring overhead. The honest fresher position, shared by many experienced engineers, is monolith first, structured as a modular monolith, and split only when a concrete pain, team size, scaling hotspot or deployment bottleneck, demands it.",
  why: "Interviewers deliberately bait freshers with microservices to see if they repeat hype or show judgement. Saying your job project is a modular monolith and explaining exactly what would make you split, and what it would cost, is a senior-sounding answer at any level. It also keeps your own projects finishable: a half-built microservices system impresses nobody, a deployed monolith with tests and caching does.",
  usedIn: "Most startups and small products run monoliths for years, and famous examples scaled monoliths far before splitting. Large companies split when hundreds of engineers cannot deploy one codebase safely, or one part, like video processing or search, needs independent scaling. Even then, an API gateway or backend-for-frontend, BFF, hides the service sprawl from clients so the React app still calls one clean API.",
  subs: [
    "Monolith defined: one codebase, one deploy, one database, modules inside it",
    "Modular monolith: feature modules with clear boundaries, ready to split later if ever needed",
    "Microservices defined: small services, own databases, network communication, independent deploys",
    "Real benefits: independent team deploys, per-service scaling, technology choice, fault isolation",
    "Real costs: network latency/failures, distributed consistency, debugging across services, ops overhead",
    "Data problem: no joins across services, eventual consistency, transactions become sagas awareness",
    "When teams actually split: many engineers, deploy collisions, one hotspot scaling differently",
    "API gateway and BFF awareness: one entry point and per-client shaped APIs in front of services",
  ],
  concepts: [
    ["Modular monolith", "A modular monolith keeps one deployable Express app but organises code into feature modules, auth, products, orders, each with its own routes, service logic and models, communicating through function calls rather than HTTP. You get fast development, easy transactions and simple debugging, while clean boundaries mean a module could be extracted into a service later if real pain appears. This is the architecture to describe for your own projects."],
    ["Microservices costs", "Every in-process function call that becomes a network call can now be slow, fail halfway, or need retries and timeouts, and a user request may fan out across five services where any one failing breaks the page. Data splits too: no SQL join across services, so showing an order with user and product details means multiple calls or duplicated data with eventual consistency. Add per-service deployment, logging, monitoring and local development complexity, and a small team spends its time on plumbing instead of features."],
    ["When splitting is justified", "Teams split when the monolith hurts in measured ways: dozens of engineers blocked on each other's deploys, one module needing ten times the servers of the rest, or a component needing a different technology, like a Python ML service beside Node. The first split is often the background worker, email and image jobs, because it is naturally separate. Splitting because a blog post said microservices are modern is how projects die unfinished."],
    ["Gateway and BFF", "With several services, clients should not call each one directly, so an API gateway provides one entry point handling routing, auth and rate limiting. A backend-for-frontend goes further: a small API layer shaped per client, so the mobile app gets compact payloads and the web app gets richer ones, each aggregating service calls server-side. At fresher level, naming gateway and BFF roles is enough."],
  ],
  code: `// Modular monolith structure for a MERN backend (one deploy)
// server/
//   src/
//     modules/
//       auth/      auth.routes.js  auth.controller.js  auth.service.js
//       products/  product.routes.js  product.service.js  product.model.js
//       orders/    order.routes.js  order.service.js  order.model.js
//       notifications/ notification.service.js  (queue producer)
//     middleware/  auth.js  errorHandler.js  rateLimit.js
//     config/      db.js  redis.js
//     app.js       wires modules together
//   worker.js      background jobs (first thing you may split out)
//
// Rules that keep it modular:
// - Modules call each other's SERVICE functions, not their models.
// - Each module owns its collections; no reaching into another
//   module's schema directly.
// - Shared code goes in a small shared/ folder, kept deliberately thin.
//
// Same system as microservices (what changes, and what it costs):
//   React -> API Gateway -> User service     -> users DB
//                        -> Order service    -> orders DB
//                        -> Payment service  -> payments DB
//                        -> Notification svc -> queue -> email
// Costs appear: network calls can fail, no joins across DBs,
// order+payment consistency needs care, 5 deploys to monitor.
// Benefit appears only at scale: teams deploy independently,
// order service scales alone during a sale.
//
// Interview sentence: "I would start with a modular monolith and
// split the worker first, then a module only when team size or a
// measured scaling hotspot forces it."`,
  mistakes: [
    "Building microservices for a fresher portfolio project and ending with five half-finished services instead of one deployed, polished product.",
    "Splitting services but sharing one database and calling it microservices, getting the network costs with none of the independence.",
    "Claiming microservices are simply 'better for scaling' without naming network failures, distributed consistency and operational overhead.",
  ],
  task: "Draw your main project's modules and their boundaries. Write which module you would extract first if traffic grew 100x, what pain would trigger it, and two new problems the split would create. Explain the monolith-first position out loud in ninety seconds, as if an interviewer is pushing for microservices.",
  done: "You can define monolith, modular monolith and microservices, list real benefits and costs of splitting, name concrete triggers for a split, and explain gateway/BFF roles, unaided and without hype.",
  problems: [
    { level: 'Easy', q: "A startup with 3 developers and 5,000 users asks you to rebuild their working monolith as 8 microservices 'for scale'. What do you advise and why?", solution: `Advise against it now. 5,000 users is easily served by a
modular monolith with indexes, caching and a couple of servers
behind a load balancer, and 3 developers cannot absorb the ops
overhead of 8 services: 8 deploys, distributed debugging,
network failures and cross-service consistency.
Instead: clean up module boundaries, split out the background
worker if jobs are heavy, add monitoring, and revisit splitting
when a measured pain appears, such as deploy collisions between
teams or one module needing very different scaling.
Rebuilding for hypothetical scale risks the working product.` },
    { level: 'Medium', q: "An e-commerce monolith's checkout slows the whole site during sales, and the image-processing code needs far more CPU than the rest. What do you split first, and what stays?", solution: `Split the naturally separate, CPU-heavy work first:
1. Background worker service for image processing, emails and
   invoice PDFs, fed by a queue. It scales independently and
   its load no longer competes with checkout requests.
2. If checkout itself is the hotspot, scale the stateless API
   horizontally and cache catalog reads before splitting orders
   out, because orders, stock and payments need transactions
   that are painful across services.
Keep users, catalog, orders and payments in the modular
monolith until team size or deploy pain forces more splits.
State the cost of each split: network calls, consistency care,
extra deployment and monitoring.` },
  ],
  quiz: { q: "What is the strongest reason for a small team to start with a modular monolith?", options: ["Monoliths are always faster at any scale", "Simple deploys, transactions and debugging, with module boundaries that allow splitting later when real pain appears", "Microservices cannot use MongoDB", "Monoliths never need caching"], answer: 1, explain: "A modular monolith keeps development and operations simple while clean boundaries preserve the option to extract a service later. Microservices pay off mainly when team size or measured scaling hotspots demand them." },
  interview: [
    ["Monolith or microservices for a new product?", "A modular monolith first: one deployable app organised into feature modules with clear boundaries. It gives simple transactions, debugging and deployment, which matters more than hypothetical scale for a small team. I would split out the background worker first, then a module only when team size, deploy collisions or a measured scaling hotspot forces it, because microservices add network failures, distributed consistency and operational overhead."],
    ["What problems do microservices introduce?", "Function calls become network calls that can be slow or fail halfway, so retries, timeouts and partial failures must be designed for. Data splits across databases, losing joins and simple transactions, so consistency becomes eventual and needs care. Deployment, logging, monitoring and local development all multiply per service."],
  ],
  resources: [["AWS Architecture Center", "https://aws.amazon.com/architecture/"], ["Nginx documentation", "https://nginx.org/en/docs/"]],
}),
topic({
  id: 'sd-design-exercises', title: 'Design exercises: six guided systems', level: 'Advanced', mins: 180,
  what: "Six complete guided designs, URL shortener, chat, e-commerce, news feed, file upload and notifications, each following the clarify, API, schema, architecture, bottleneck method.",
  overview: "This topic turns the earlier concepts into practice with six systems interviewers actually ask freshers and juniors about. Work each one the same way: clarify functional and non-functional requirements and agree scope, sketch the APIs, design the schema, draw the architecture in words or boxes, then name scaling bottlenecks and trade-offs. Each solution below is a compact structured outline, not a memorisation script: read one, close it, and reproduce the outline out loud on paper, because explaining unaided is the skill being trained. Notice how the same building blocks recur, load balancer, stateless Express servers, MongoDB with indexes, Redis cache, queues, object storage and CDN, assembled differently per problem. That repetition is the point: system design at your level is recognising which known block solves which named problem.",
  why: "Design rounds are won by structured thinking under mild pressure, and that only comes from rehearsing several systems end to end. These six cover the recurring patterns, read-heavy caching, real-time delivery, transactions and stock, feed fan-out, large file handling and notification fan-out, so an unseen prompt usually resembles one you have practised. They also give you concrete stories for 'how would you scale your project' questions.",
  usedIn: "URL shorteners appear in marketing and messaging products, chat in support and social apps, catalog plus orders in every store, feeds in social and content platforms, file upload in any app accepting images or documents, and notifications in literally every product with users. Practising these is practising the real feature set of MERN jobs, which is why they double as portfolio project ideas.",
  subs: [
    "Method recap: clarify, estimate, APIs, schema, diagram, bottlenecks, trade-offs, in that order every time",
    "Exercise 1 URL shortener: read-heavy redirects, unique code generation, cache hot links",
    "Exercise 2 chat application: WebSockets, rooms, message storage, presence, offline delivery",
    "Exercise 3 e-commerce catalog and orders: cache catalog, strong consistency at checkout, idempotent orders",
    "Exercise 4 news feed: fan-out on write vs read, celebrity problem awareness, pagination and caching",
    "Exercise 5 file upload: direct-to-storage uploads, validation, processing queue, CDN delivery",
    "Exercise 6 notification system: queue fan-out, channel providers, preferences, retries and rate limits",
    "Practice loop: read outline, close it, redraw and explain unaided, compare, repeat next day",
  ],
  concepts: [
    ["The recurring building blocks", "Almost every design here assembles the same kit: CDN and browser cache for static assets, load balancer in front of stateless Express servers, MongoDB with the right indexes and a replica set, Redis for cache, sessions, counters and queues, BullMQ workers for slow jobs, and object storage for files. Learning to reach for each block by the problem it solves, hot reads, slow jobs, large files, live delivery, is the core fresher system design skill."],
    ["Read-heavy vs write-heavy shapes", "URL shorteners, catalogs and feeds are read-heavy, so caching, replicas and CDNs dominate the design and slight staleness is usually acceptable. Chat, orders and notifications are write and delivery heavy, so queues, idempotency, strong consistency at key moments and fan-out strategy dominate. Naming the shape in your first minute tells the interviewer you will pick tools that match the load."],
    ["Fan-out: one event, many recipients", "Feeds and notifications share the fan-out problem: one post or event must reach many users. Fan-out on write pushes copies into each follower's feed at post time, making reads fast but writes expensive for celebrities. Fan-out on read assembles the feed when opened, making writes cheap but reads heavier. Hybrid approaches push for normal users and pull for celebrities, and naming this trade-off is a strong fresher answer."],
    ["How to practise these exercises", "Do not memorise the outlines word for word. For each system, set a 20-minute timer, talk through clarify, APIs, schema and diagram on paper, then compare against the outline and note what you missed. Repeat the same system two days later cold; only the cold reproduction counts as learned. Rotate through all six until the method, not the script, is automatic."],
  ],
  code: `// The method, applied the same way to all six exercises
// 1. Clarify: functional features, out of scope, users, read vs write,
//    latency feel, consistency needs (exact vs slightly stale)
// 2. Estimate: requests/sec, storage/year, read:write ratio
// 3. APIs: method + path + request + response, auth, pagination
// 4. Schema: collections, key fields, relationships, first indexes
// 5. Architecture: client -> CDN/LB -> Express -> MongoDB/Redis/
//    queue/object storage, only the blocks this problem needs
// 6. Bottlenecks: what breaks first at 10x, fix, trade-off sentence
//
// Shared diagram skeleton (adapt per exercise):
//   Browser/App -> CDN (static) -> Load Balancer -> Express x N
//                                                      |  |  |
//                                          MongoDB ----+  |  +-- Redis
//                                          (replica set)  |     (cache/queue)
//                                                         +-- Workers
//   Files: browser -> object storage (S3/Cloudinary) -> CDN
//
// Fresher closing line for any exercise:
// "At this scale this design is enough; the first thing I would
//  measure and scale next is ___ because ___."`,
  mistakes: [
    "Memorising one perfect diagram per system instead of practising the clarify-to-bottlenecks method that transfers to unseen prompts.",
    "Adding every building block to every design, Kafka, sharding and microservices included, without a named problem each block solves.",
    "Skipping APIs and schema and drawing only boxes, leaving the interviewer unable to see how a single request actually flows.",
  ],
  task: "Work the six problems below as timed exercises: 20 minutes each, paper and pen, talking out loud through clarify, APIs, schema, diagram and bottlenecks before reading the solution outline. Score yourself on what you missed, then redo the weakest system cold two days later.",
  done: "You can take any of the six systems, and one unseen variation, and produce a structured outline unaided: requirements, APIs, schema, architecture steps, bottlenecks and trade-offs, drawn and explained in about 20 minutes.",
  problems: [
    { level: 'Easy', q: "Design a URL shortener like bit.ly: shorten long URLs, redirect visitors, show click counts.", solution: `Requirements:
- Functional: create short link, redirect to original, click stats,
  optional custom alias and expiry. Editing links out of scope.
- Non-functional: very read-heavy (about 100 redirects per create),
  redirect must feel instant, stats may lag seconds.
Estimate: 1 lakh creates/day, 1 crore redirects/day (about 115/sec
average, higher at peak). Storage tiny: each record under 1 KB.
APIs:
  POST /api/shorten { longUrl, customAlias? } -> { shortCode, shortUrl }
  GET /:code -> 302 redirect to longUrl
  GET /api/urls/:code/stats -> { clicks, createdAt }
Schema (MongoDB):
  urls { code (unique index), longUrl, userId, clicks, createdAt, expiresAt }
  Code generation: random 7-char base62, retry on collision;
  or encode an auto-increment ID in base62. Unique index is the guard.
Architecture:
  Browser -> Load Balancer -> Express servers -> MongoDB (replica set)
                                  cache-aside -> Redis (code -> longUrl)
  Redirect path checks Redis first; hot links never touch MongoDB.
Bottlenecks and trade-offs:
  - Redirect reads: cache hot codes, TTL minutes; stale only if a
    link is deleted, handled by deleting the cache key on delete.
  - Click counting on every redirect would hammer one document:
    increment in Redis and flush to MongoDB periodically via a job.
    Trade-off: stats lag slightly, redirects stay fast.
  - Abuse: rate-limit creation per IP/user, validate URLs, block
    known malicious domains awareness.` },
    { level: 'Medium', q: "Design a chat application: one-to-one and group chat, online presence, message history, offline delivery.", solution: `Requirements:
- Functional: 1-to-1 and group messages, history, presence,
  typing indicators, unread counts. Voice/video out of scope.
- Non-functional: messages feel instant (under a few hundred ms),
  no message loss, offline users receive messages on reconnect.
Estimate: 1 lakh daily users, 50 messages each = 50 lakh/day,
about 60/sec average with evening peaks several times higher.
APIs:
  POST /api/auth/login, GET /api/conversations,
  GET /api/conversations/:id/messages?before=<cursor> (paginated)
  WebSocket events: send-message, new-message, typing, presence
Schema (MongoDB):
  users { name, email, passwordHash, lastSeen }
  conversations { type: direct|group, members[], createdAt }
  messages { conversationId (index), senderId, text, createdAt }
  Compound index { conversationId: 1, createdAt: -1 } for history.
Architecture:
  React -> Load Balancer -> Express + Socket.io servers
  JWT verified on socket handshake; room per conversation and
  per user; messages saved to MongoDB, then emitted to the room.
  Presence in Redis; Socket.io Redis adapter across servers.
  Offline users: message waits in DB, unread count on login,
  optional push notification via queue + worker.
Bottlenecks and trade-offs:
  - Connection count: each socket is held state; scale servers
    horizontally with Redis adapter and sticky handshake.
  - Hot group rooms: huge groups fan out to many sockets;
    cap group size or shard rooms at real scale.
  - Ordering: server timestamp/sequence per conversation;
    clients render optimistically and reconcile on ack.` },
    { level: 'Medium', q: "Design e-commerce catalog and orders: browse/search products, cart, checkout with stock, order history.", solution: `Requirements:
- Functional: browse/search/filter catalog, product page, cart,
  checkout, order history, order status. Payments via provider.
- Non-functional: catalog read-heavy and cacheable; checkout and
  stock must be strongly consistent; no double orders on retry.
Estimate: 50,000 daily visitors browsing, 500 orders/day.
Reads outnumber writes roughly 100 to 1.
APIs:
  GET /api/products?search=&category=&page=
  GET /api/products/:id
  POST /api/cart/items, GET /api/cart
  POST /api/orders (auth, Idempotency-Key header)
  GET /api/orders (my history), GET /api/orders/:id
Schema (MongoDB):
  products { name, category (index), price, stock, images[], attrs }
  users { name, email, passwordHash, addresses[] }
  orders { userId (index), items[{productId,name,price,qty}],
           total, status, idempotencyKey (unique), createdAt }
  Order items embed name/price at purchase time (denormalised),
  so history stays correct if products change later.
Architecture:
  React -> CDN (images, static) -> LB -> Express servers
  Catalog cached in Redis (cache-aside, 60s TTL, delete on update);
  product images in object storage behind CDN.
  Checkout reads stock from MongoDB primary and decrements with
  a conditional atomic update (stock >= qty) to prevent oversell.
  Order confirmation email/invoice via BullMQ worker.
Bottlenecks and trade-offs:
  - Sale traffic: cache catalog harder, scale stateless API,
    rate-limit checkout abuse; DB writes stay the precious path.
  - Browse eventually, buy strongly: stale listing acceptable,
    stale stock at checkout is not.
  - Search growth: indexes first, dedicated search (Atlas Search/
    Elasticsearch) only when filtering outgrows MongoDB indexes.` },
    { level: 'Hard', q: "Design a news feed: users post, follow others, and see a feed of posts from people they follow.", solution: `Requirements:
- Functional: create post, follow/unfollow, home feed newest-first,
  like and comment counts. Stories/reels/ads out of scope.
- Non-functional: feed loads fast, read-heavy, slight staleness
  acceptable, a new post should appear for followers within moments.
Estimate: 1 lakh daily users, 5 posts each = 5 lakh writes/day;
feed reads maybe 20 per user = 20 lakh reads/day. Read-heavy.
APIs:
  POST /api/posts { text, imageUrl? }
  POST /api/users/:id/follow, DELETE /api/users/:id/follow
  GET /api/feed?cursor=<lastPostId>&limit=20
  POST /api/posts/:id/like
Schema (MongoDB):
  users { name, followersCount, followingCount }
  follows { followerId, followeeId } unique compound index
  posts { authorId (index), text, imageUrl, likesCount, createdAt }
  feedEntries { userId, postId, createdAt } if fan-out on write
Architecture, the core decision is fan-out:
  Fan-out on write: on post, worker inserts a feedEntry for each
  follower. Feed read is one indexed, paginated query, very fast.
  Cost: a celebrity with 10 lakh followers creates 10 lakh writes.
  Fan-out on read: feed query collects recent posts from everyone
  followed at open time. Writes cheap, reads heavier as follows grow.
  Hybrid (real systems): push for normal users, pull celebrity
  posts at read time and merge. Cache first feed page in Redis.
  Images in object storage + CDN; like counts cached/async.
Bottlenecks and trade-offs:
  - Celebrity problem: hybrid fan-out is the named solution.
  - Feed freshness vs cost: cached feed may lag seconds, fine.
  - Pagination by cursor, not offset, so new posts do not shift
    pages while scrolling. Ranking beyond newest-first is a
    later ML problem, explicitly out of fresher scope.` },
    { level: 'Medium', q: "Design a file upload system: users upload profile photos and documents, view them fast, large files supported.", solution: `Requirements:
- Functional: upload image/document, list my files, view/download,
  delete. Editing/collaboration out of scope.
- Non-functional: uploads must not block or crash the API,
  files served fast worldwide, only owners access private files.
Estimate: 10,000 uploads/day averaging 2 MB = 20 GB/day stored;
downloads many times higher. Bandwidth and storage dominate.
APIs:
  POST /api/files/presign { fileName, fileType, size }
       -> { uploadUrl, fileId }   (signed URL for direct upload)
  POST /api/files/:id/complete  (confirm upload finished)
  GET /api/files (my files), DELETE /api/files/:id
Schema (MongoDB):
  files { ownerId (index), name, type, size, storageKey,
          status: pending|ready, createdAt }
  Metadata in MongoDB; the file bytes never live in MongoDB
  or on the Express server disk.
Architecture:
  Browser uploads DIRECTLY to object storage (S3/Cloudinary)
  using a short-lived signed URL from Express, so large files
  bypass your servers entirely. Express validates type/size in
  the presign step and records metadata.
  On complete, enqueue a BullMQ job: virus-scan awareness,
  generate thumbnails/resized versions, mark file ready.
  Delivery via CDN; private files use signed download URLs
  with expiry, public images use plain CDN URLs.
Bottlenecks and trade-offs:
  - API bandwidth saved by direct upload; presign endpoint is
    rate-limited and size/type capped to prevent abuse.
  - Processing async: user sees 'processing' briefly, trade-off
    for a fast upload response; notify via socket/polling status.
  - Storage cost: lifecycle rules move old files to cheaper
    tiers and delete orphaned pending uploads via nightly job.` },
    { level: 'Medium', q: "Design a notification system: in-app, email and push notifications for events like order shipped or new follower.", solution: `Requirements:
- Functional: notify on events (order shipped, new follower,
  comment), in-app list with unread count, email and push
  channels, user preferences per channel.
- Non-functional: notifications may lag seconds, must not be
  lost silently, must not spam; providers fail and rate-limit.
Estimate: 1 lakh users, 10 notifications each/day = 10 lakh/day,
bursty when a big event fans out to many users at once.
APIs:
  GET /api/notifications?cursor= (paginated)
  PATCH /api/notifications/:id/read, POST /api/notifications/read-all
  PUT /api/notification-preferences { email: true, push: false }
  Internal: services emit events, they never send directly.
Schema (MongoDB):
  notifications { userId (index), type, title, body, link,
                  read, createdAt }
  preferences { userId, channels per type }
  devices { userId, pushToken, platform }
Architecture:
  Event happens (order shipped) -> producer enqueues job in
  BullMQ/Redis -> workers check preferences, save in-app
  notification, send email via provider and push via FCM/APNs,
  emit live in-app update via Socket.io room user:<id> or SSE.
  Retries with backoff per channel; dead-letter parking after
  attempts; per-user rate limit/digest so 50 likes become
  '50 people liked your post', not 50 emails.
Bottlenecks and trade-offs:
  - Fan-out bursts: queue absorbs spikes, workers scale out,
    delivery spreads over minutes instead of crashing the API.
  - Provider limits: respect email/push quotas with worker
    concurrency caps and backoff on 429 responses.
  - Exactly-once is hard: dedupe with an event ID per
    notification so a retried job does not notify twice.
    At-least-once plus dedupe is the honest design.` },
  ],
  quiz: { q: "In a news feed design, what is the celebrity problem and its standard solution?", options: ["Celebrities post too rarely; force daily posts", "Fan-out on write explodes for users with millions of followers; use hybrid fan-out, pulling celebrity posts at read time", "Feeds need SQL joins; migrate databases", "Likes overflow the counter; use bigger numbers"], answer: 1, explain: "Pushing a celebrity post into millions of feeds is a write explosion. Hybrid fan-out pushes for normal users and merges celebrity posts at read time, balancing read and write cost." },
  interview: [
    ["Walk me through designing a URL shortener.", "I clarify first: shorten, redirect, click stats, read-heavy with instant redirects. APIs are POST /shorten and GET /:code redirecting, with a urls collection holding a unique indexed code, long URL and clicks. Express servers behind a load balancer check Redis cache-aside before MongoDB, so hot redirects are fast, and click counts are incremented in Redis and flushed periodically so stats lag slightly instead of slowing redirects. Creation is rate-limited against abuse."],
    ["How would you design notifications for your app?", "Events enqueue jobs instead of sending inline, so the main request stays fast. BullMQ workers check user preferences, save the in-app notification, send email and push through providers with retries and backoff, and push a live update over Socket.io or SSE. I would dedupe with event IDs so retries do not notify twice, rate-limit per user, and batch bursts into digests to avoid spam."],
  ],
  resources: [["AWS Architecture Center", "https://aws.amazon.com/architecture/"], ["Socket.io documentation", "https://socket.io/docs/"]],
}),
];

