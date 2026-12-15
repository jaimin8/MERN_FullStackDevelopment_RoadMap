const topic = (o) => ({ level: 'Core', mins: 60, resources: [], problems: [], interview: [], mistakes: [], ...o });

export const TOPICS_A = [
// ===== Phase 0: Setup Only =====
topic({
  id: 'setup-node', title: 'Node.js, VS Code, terminal & DevTools setup', level: 'Setup', mins: 90,
  what: "Install Node.js LTS the right way, set up VS Code and the terminal, and learn Chrome DevTools so you can actually debug instead of guessing.",
  overview: "Node.js is the JavaScript runtime that runs your backend, your build tools (Vite, npm scripts) and half your daily tooling, so a broken or ancient Node install silently breaks everything else. Installing through nvm (Node Version Manager) lets you switch Node versions per project, which matters because companies pin different versions. VS Code with a small, deliberate extension set (ESLint, Prettier, ES7+ React snippets awareness) plus terminal basics (cd, ls, mkdir, running scripts) is your daily cockpit. Chrome DevTools — Elements, Console and Network panels — is where you inspect the DOM, read errors with stack traces, and watch every API request your frontend makes.",
  why: "Every MERN interview and every first week on a job assumes you can clone a repo, install dependencies, run the dev server and debug in DevTools without help. Recruiters also screen for this implicitly: a candidate who cannot read a Network tab cannot debug a failed login API. Getting setup right once removes a whole category of 'it works on the tutorial but not for me' failures.",
  usedIn: "In a real MERN project you run the Vite frontend and the Express backend as two terminal processes, read API failures in the Network tab (status code, request payload, response body), and use the Console to inspect state and errors. Version mismatches between your Node and the team's are a classic source of 'works on my machine' bugs that nvm prevents.",
  subs: [
    "Check node -v and npm -v; understand LTS vs Current and why teams pin LTS",
    "Install/use nvm: nvm install --lts, nvm use, and a .nvmrc file in a project",
    "Terminal basics cold: cd, ls, pwd, mkdir, touch, rm awareness, Ctrl+C to stop a server",
    "npm basics: npm init -y, npm install, npm run dev, what package.json scripts and node_modules are",
    "VS Code setup: Prettier + ESLint extensions, format-on-save, integrated terminal",
    "DevTools Elements: inspect/edit DOM and CSS live, find why an element is not visible",
    "DevTools Console: read errors and stack traces, console.log/table, breakpoints awareness",
    "DevTools Network: filter Fetch/XHR, read status, headers, payload and response of an API call",
  ],
  concepts: [
    ["Node.js and npm", "Node.js runs JavaScript outside the browser using Chrome's V8 engine; it is what executes your Express server and your build tools. npm is its package manager: it downloads libraries into node_modules and records them in package.json so anyone can recreate your setup with npm install. You never commit node_modules to Git because package.json plus the lockfile already describe it exactly."],
    ["nvm and version pinning", "Different projects need different Node versions, and installing one global version causes subtle breakage when a library drops support for it. nvm keeps several versions side by side and switches with nvm use; a .nvmrc file in the repo root tells every teammate which version to use. On Windows the equivalent is nvm-windows, and knowing this distinction helps in interviews."],
    ["package.json scripts", "The scripts section maps short names to long commands, so npm run dev can start Vite and npm start can start your server. This is the contract every developer uses to run the project, which is why a good README always lists the scripts. Dependencies (needed in production) and devDependencies (only for development, like Vite) are recorded separately."],
    ["DevTools Network tab", "Every fetch/axios call your React app makes appears here with its URL, method, status code, request payload and response body. A 401 means unauthenticated, 404 wrong URL, 500 server crash, and a red CORS error means the browser blocked it before your code saw it. Reading this tab first, before changing code, is the single biggest debugging upgrade you can make."],
  ],
  code: `// Terminal session for a fresh MERN project (type these, do not copy-paste blindly)
// node -v            -> v20.x.x  (LTS)
// npm -v             -> 10.x.x
// nvm install --lts  -> installs latest LTS
// nvm use 20         -> switch to Node 20 for this terminal
// mkdir mern-app && cd mern-app
// npm init -y        -> creates package.json
// npm install express
// npm install -D nodemon   (devDependency: development only)

// package.json scripts you will write by hand:
// "scripts": { "dev": "nodemon server.js", "start": "node server.js" }

// server.js - smallest possible Node program to prove the setup works
console.log('Node is running, version:', process.version);
const sum = (a, b) => a + b;
console.log('2 + 3 =', sum(2, 3));
// Run it:  node server.js
// Then open Chrome DevTools (F12) on any page and practise:
// Elements tab -> hover elements, edit a heading's text live
// Console tab  -> type document.title and press Enter
// Network tab  -> reload, click a request, read its status and response`,
  mistakes: [
    "Installing Node from a random old installer and never checking the version, then fighting library errors that are really version errors.",
    "Committing node_modules to Git, or deleting package.json thinking node_modules is the source of truth — it is the opposite.",
    "Debugging a failed API call by randomly changing frontend code instead of opening the Network tab to see the actual status and response.",
  ],
  task: "From a blank folder, cold: check your Node/npm versions, create a project with npm init -y, write a server.js that prints your name and today's date using a function, add a 'start' script, and run it with npm start. Then open any website, use DevTools to change a heading's text in Elements, run document.title in Console, and find one Fetch/XHR request in Network and note its status code.",
  done: "You can state your Node version and why LTS, recreate a project from package.json alone (delete node_modules, npm install, it runs), and open DevTools to answer 'what did the API actually return?' without touching code first.",
  problems: [
    { level: 'Easy', q: "A teammate clones your repo and the app will not start. List, in order, the exact commands they should run and what file tells npm what to install.", solution: `// 1. cd into the cloned folder
// 2. nvm use            (reads .nvmrc, correct Node version)
// 3. npm install        (reads package.json + package-lock.json,
//                        recreates node_modules)
// 4. cp .env.example .env   (their own secrets, never committed)
// 5. npm run dev
// package.json is the source of truth for dependencies and scripts.` },
  ],
  quiz: { q: "Your React app shows a blank page and the login API 'does not work'. What is the correct first debugging step?", options: ["Reinstall Node.js", "Open DevTools Console for errors and Network tab for the login request status/response", "Rewrite the login component", "Delete node_modules"], answer: 1, explain: "Console shows the actual error with a stack trace and Network shows the real status code and response body. Guessing and reinstalling wastes time and often destroys evidence." },
  interview: [
    ["What is Node.js and what is npm?", "Node.js is a runtime that executes JavaScript outside the browser using the V8 engine; in MERN it runs the Express backend and build tools like Vite. npm is its package manager — it installs libraries into node_modules and records them in package.json so the setup is reproducible with npm install."],
    ["Why would a team use nvm?", "Because projects pin different Node versions. nvm installs multiple versions side by side and switches per project, usually via a .nvmrc file, which prevents 'works on my machine' version bugs."],
  ],
  resources: [["Node.js official site and downloads", "https://nodejs.org/en"], ["Chrome DevTools documentation", "https://developer.chrome.com/docs/devtools"]],
}),
topic({
  id: 'git-github', title: 'Git & GitHub workflow', level: 'Setup', mins: 90,
  what: "Version control the way teams actually use it: commits, branches, .gitignore, pushing to GitHub and writing a README that sells the project.",
  overview: "Git records snapshots of your code so you can undo mistakes, work on features in branches without breaking main, and collaborate without overwriting each other. GitHub hosts those repositories and is where recruiters actually look at your work, so commit history and README quality are part of your portfolio. The .gitignore file is critical in MERN projects: node_modules, .env secrets and build output (dist) must never be committed. A clean workflow is small, frequent commits with meaningful messages on a feature branch, merged back when the feature works.",
  why: "Every developer job uses Git daily, and interviewers routinely ask about branching, merge conflicts and .gitignore. A GitHub profile with real commit history is also the strongest proof you actually built your projects, which matters when your resume claims MERN skills. One leaked .env with database credentials in a public repo is a genuine security incident companies take seriously.",
  usedIn: "In a MERN team you branch off main for a feature (feature/cart), commit frontend and backend changes separately, push, open a pull request, resolve any conflicts, and merge. Deployment platforms like Vercel and Render deploy automatically from your GitHub main branch, so Git is also your deployment pipeline.",
  subs: [
    "git init, git status, git add, git commit -m with meaningful messages, git log",
    "Write a MERN .gitignore: node_modules/, .env, dist/, .DS_Store, coverage/",
    "Connect a local repo to GitHub: git remote add origin, git push -u origin main",
    "Branching: git checkout -b feature/login, switching branches, git branch",
    "Merging a feature branch into main and deleting the merged branch",
    "Resolve a simple merge conflict by editing conflict markers, then commit",
    "Undo safely: git restore a file, git reset awareness, never force-push shared branches",
    "Write a README: what it is, tech stack, setup steps, env variables, screenshots/live link",
  ],
  concepts: [
    ["Commits as snapshots", "A commit is a saved snapshot of your project with a message explaining why, not just what. Small commits ('add cart quantity update', 'fix login token expiry') make history readable and let you revert one change without losing a day of work. Committing everything once a week as 'final code' is the beginner pattern recruiters notice immediately."],
    [".gitignore and secrets", ".gitignore lists files Git must never track: node_modules (huge, reproducible from package.json), dist (build output) and above all .env, which holds database URLs and JWT secrets. Once a secret is pushed to a public repo it must be treated as leaked even if you delete it later, because history retains it. Commit a .env.example with dummy values instead so teammates know what to set."],
    ["Branches and merging", "A branch is an independent line of work; main should always stay deployable while features grow on their own branches. Merging brings a finished branch back into main, and a conflict simply means both sides edited the same lines — you choose the correct combined result, remove the markers, and commit. This is the exact flow behind pull requests in companies."],
  ],
  code: `# One-time setup
git config --global user.name "Your Name"
git config --global user.email "you@example.com"

# New MERN project
git init
# Create .gitignore FIRST, before the first commit:
#   node_modules/
#   .env
#   dist/
git add .
git status                 # verify .env and node_modules are NOT listed
git commit -m "Initial commit: project setup"

# Connect to GitHub (create empty repo on github.com first)
git remote add origin https://github.com/yourname/mern-app.git
git branch -M main
git push -u origin main

# Feature workflow
git checkout -b feature/cart
# ... write code ...
git add src/components/Cart.jsx
git commit -m "Add cart quantity update and remove item"
git push -u origin feature/cart
git checkout main
git merge feature/cart
git push`,
  mistakes: [
    "Committing .env or node_modules because .gitignore was created after the first git add . — check git status before every first commit.",
    "Working directly on main for weeks with giant 'update' commits, so nothing can be reviewed, reverted or understood.",
    "Force-pushing (git push --force) to a shared branch and wiping teammates' commits.",
  ],
  task: "Cold, from terminal only: create a folder, git init, write a proper MERN .gitignore, add a README and an index.js, commit, create a GitHub repo and push. Then branch feature/hello, change index.js, commit, merge back into main and push. Finally, deliberately create a merge conflict on one line, resolve it, and commit the resolution.",
  done: "You can take a blank folder to a pushed GitHub repo with a clean .gitignore, branch/merge a feature, and resolve a simple conflict, all without looking up commands. Your README explains setup well enough that a stranger could run the project.",
  problems: [
    { level: 'Easy', q: "You accidentally committed .env with your MongoDB password and pushed it. What must you do, and why is just deleting the file in a new commit not enough?", solution: `// 1. Rotate/change the leaked password and JWT secret immediately.
// 2. Add .env to .gitignore and remove it from tracking:
//    git rm --cached .env
// 3. Commit a .env.example with dummy values instead.
// Deleting in a new commit is not enough because the old commit
// still contains the secret in history - anyone can check it out.
// The secret must be treated as public and replaced.` },
  ],
  quiz: { q: "Which files belong in a MERN project's .gitignore?", options: ["src/ and package.json", "node_modules/, .env and dist/", "README.md and .env.example", "Only image files"], answer: 1, explain: "node_modules is reproducible from package.json, .env contains secrets, and dist is build output. Source code, package.json, README and .env.example must be committed." },
  interview: [
    ["What is the difference between git pull and git clone?", "git clone copies a remote repository to your machine for the first time, including its history. git pull fetches new commits from the remote into a repo you already have and merges them into your current branch."],
    ["How do you handle a merge conflict?", "Git marks the conflicting lines in the file. I open it, decide the correct combined code, remove the conflict markers, test that it runs, then git add and commit to complete the merge. I never just pick one side blindly."],
  ],
  resources: [["Git official documentation", "https://git-scm.com/doc"], ["GitHub Docs", "https://docs.github.com/en"]],
}),
// ===== Phase 1: JavaScript Revision =====
topic({
  id: 'js-variables-scope', title: 'Variables, scope & hoisting', level: 'Revision', mins: 75,
  what: "let, const and var done properly: block vs function scope, the temporal dead zone, and what hoisting really does.",
  overview: "JavaScript has three declaration keywords with genuinely different rules. const creates a binding that cannot be reassigned (though objects it points to can still mutate), let is block-scoped and reassignable, and var is the old function-scoped keyword whose quirks cause classic bugs. Scope decides where a variable is visible: blocks ({}) for let/const, the whole function for var. Hoisting means declarations are registered before code runs — var starts as undefined, while let/const sit in a temporal dead zone (TDZ) and throw if touched before their declaration line.",
  why: "Scope and hoisting questions are among the most common JavaScript interview questions at every level, and TDZ/var bugs are real production bugs, not just theory. In React, misunderstanding scope is why a variable is 'not defined' inside a handler or why a loop closure captures the wrong value. Interviewers use this topic to check whether you understand the language or only copied tutorials.",
  usedIn: "Every MERN file uses const by default for imports, state values and config, let for counters and accumulators, and almost never var in modern code. Block scope is what makes variables inside an if block or a map callback stay local instead of leaking across your component.",
  subs: [
    "Declare with const by default; use let only when reassignment is needed; avoid var",
    "Prove const object mutation works but reassignment throws",
    "Block scope: let inside if/for blocks is invisible outside; var leaks out",
    "Function scope and nested scope: inner functions read outer variables",
    "Hoisting: var reads undefined before its line; function declarations are fully hoisted",
    "Temporal dead zone: accessing let/const before declaration throws ReferenceError",
    "Shadowing: an inner let with the same name hides the outer one inside that block",
    "The classic var-in-loop closure bug and why let fixes it",
  ],
  concepts: [
    ["const vs let vs var", "const means the binding cannot be reassigned, not that the value is frozen: const user = {name:'A'} allows user.name = 'B' but not user = {}. let allows reassignment and is block-scoped. var is function-scoped, hoists as undefined, and can be redeclared — all three behaviours cause bugs, which is why modern codebases ban it with lint rules."],
    ["Scope chain", "When JavaScript looks up a variable it checks the current block, then enclosing blocks and functions, then the global scope. This chain is why inner functions can read outer variables (the basis of closures) but outer code cannot see inner variables. If nothing in the chain declares the name, you get a ReferenceError."],
    ["Hoisting and the TDZ", "Before executing, the engine registers declarations: function declarations are available immediately, var names exist with value undefined, and let/const names exist but are unusable until their line runs — that gap is the temporal dead zone. So console.log(x) before var x gives undefined, but before let x it throws. Knowing this difference is a favourite interview probe."],
  ],
  code: `const API_URL = 'http://localhost:5000/api';
// API_URL = 'other';        // TypeError: assignment to constant

const user = { name: 'Jaimin', role: 'developer' };
user.role = 'full-stack';    // allowed: mutating the object
console.log(user);

let count = 0;
count = count + 1;           // let can be reassigned

if (true) {
  let blockOnly = 'inside';
  var leaksOut = 'var ignores blocks';
  console.log(blockOnly);
}
// console.log(blockOnly);   // ReferenceError
console.log(leaksOut);       // works - var leaked

console.log(hoistedVar);     // undefined (hoisted)
var hoistedVar = 5;

// console.log(tdz);         // ReferenceError: TDZ
let tdz = 10;

greet();                     // works: function declarations hoist fully
function greet() { console.log('Hello'); }

// Classic loop bug
for (var i = 0; i < 3; i++) setTimeout(() => console.log('var', i), 0);
for (let j = 0; j < 3; j++) setTimeout(() => console.log('let', j), 0);
// var prints 3,3,3 - let prints 0,1,2`,
  mistakes: [
    "Using var everywhere from old tutorials, then hitting leaked variables and loop-closure bugs.",
    "Thinking const makes an object immutable — it only prevents reassignment; use spread to create updated copies in React state.",
    "Reading a let/const variable above its declaration and being surprised by a TDZ ReferenceError.",
  ],
  task: "Blank file, no notes: write code proving each rule — const reassignment error (commented), const object mutation, block scope vs var leak, var hoisting undefined, TDZ error, and the var/let loop difference. Predict every output in a comment BEFORE running, then run and fix your predictions where wrong.",
  done: "Unaided, you can explain const/let/var, block vs function scope, hoisting and TDZ with your own examples, and predict the output of scope/hoisting snippets correctly — the exact format interviewers use.",
  problems: [
    { level: 'Easy', q: "Predict the output: console.log(a); var a = 5; console.log(b); let b = 5;", solution: `// Output: undefined, then ReferenceError.
// var a is hoisted and initialised to undefined, so the first
// log prints undefined. let b is hoisted into the temporal dead
// zone and cannot be read before its declaration line executes.` },
    { level: 'Medium', q: "Write a function makeCounter using a let variable in an outer scope that returns increment and get functions sharing that variable.", solution: `function makeCounter() {
  let count = 0;               // lives in makeCounter's scope
  return {
    increment() { count += 1; },
    get() { return count; },
  };
}
const counter = makeCounter();
counter.increment();
counter.increment();
console.log(counter.get());    // 2 - inner functions share the scope` },
  ],
  quiz: { q: "What does this print? const cart = { total: 100 }; cart.total = 200; console.log(cart.total);", options: ["TypeError", "100", "200", "undefined"], answer: 2, explain: "const prevents reassigning the cart binding, but mutating a property of the object it points to is allowed, so it prints 200." },
  interview: [
    ["Difference between var, let and const?", "var is function-scoped, hoists as undefined and can be redeclared. let is block-scoped, reassignable, and sits in the temporal dead zone before its declaration. const is block-scoped like let but cannot be reassigned, though objects it references can still be mutated. Modern code uses const by default, let when reassignment is needed, and avoids var."],
    ["What is the temporal dead zone?", "The period between entering a scope and the let/const declaration line executing, during which the variable exists but accessing it throws a ReferenceError. It exists to catch use-before-declaration bugs that var silently hid as undefined."],
  ],
  resources: [["MDN: let", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let"], ["MDN: Hoisting", "https://developer.mozilla.org/en-US/docs/Glossary/Hoisting"]],
}),
topic({
  id: 'js-types-coercion', title: 'Types, coercion & equality', level: 'Revision', mins: 75,
  what: "Primitives vs references, typeof quirks, == vs ===, truthy/falsy values, null vs undefined and NaN — the traps that break real forms and APIs.",
  overview: "JavaScript values are either primitives (string, number, boolean, null, undefined, bigint, symbol) copied by value, or objects/arrays/functions copied by reference, meaning two variables can point at the same object. The language silently converts types in many operations (coercion), which is why '5' + 1 is '51' but '5' - 1 is 4. Strict equality === compares without conversion and is what you should almost always use; loose == converts first and produces famous surprises like '' == 0. Knowing the exact falsy list and the null/undefined distinction prevents a large share of form and API bugs.",
  why: "Type coercion is a top interview topic and a top real-world bug source: form inputs always arrive as strings, API JSON may send numbers as strings, and a loose comparison can let invalid data through validation. Interviewers ask 'what does typeof null return and why' to test depth beyond tutorials.",
  usedIn: "In MERN apps, prices from forms must be converted with Number() before arithmetic, IDs from URL params are strings while MongoDB ObjectIds are not, and checking if (user) relies on truthiness. React rendering bugs like showing 0 on screen come directly from falsy-value misunderstandings.",
  subs: [
    "List the primitive types and check them with typeof, including typeof null === 'object'",
    "Copy by value vs by reference: mutate a copied object and see both change",
    "String/number coercion: '5' + 1, '5' - 1, Number('42'), String(42), parseInt awareness",
    "== vs === with examples: 0 == '', null == undefined, and why === is the default",
    "The complete falsy list: false, 0, '', null, undefined, NaN (and -0, 0n)",
    "null (intentional empty) vs undefined (not set) and when each appears",
    "NaN: how it arises, why NaN !== NaN, checking with Number.isNaN",
    "Array/object equality by reference: [] === [] is false",
  ],
  concepts: [
    ["Value vs reference", "Primitives are copied when assigned, so let b = a gives b its own value. Objects and arrays are assigned by reference: const b = a makes both point to the same object, so mutating b changes a. This is exactly why React state must be updated with a new object/array (spread) instead of mutating the existing one — React compares references to detect change."],
    ["Coercion rules that matter", "The + operator concatenates if either side is a string, while -, *, / force numeric conversion. Comparisons with == convert types following complex rules, so 0 == '' and null == undefined are true but null == 0 is false. Using === everywhere and converting explicitly with Number()/String() removes the guesswork entirely."],
    ["Truthy, falsy, null, undefined", "Only eight values are falsy; everything else, including '0', 'false', [] and {}, is truthy. undefined means a variable or property was never set; null is an explicit 'no value' you or an API assign. In React, {count && <p>...} renders a stray 0 when count is 0 because 0 is falsy but still renderable — a bug you will meet personally."],
  ],
  code: `console.log(typeof 'hello');   // 'string'
console.log(typeof 42);        // 'number'
console.log(typeof null);      // 'object' (historic bug, kept forever)
console.log(typeof undefined); // 'undefined'
console.log(typeof []);        // 'object' - use Array.isArray([])

let a = 10;
let b = a;
b = 99;
console.log(a);                // 10 - primitives copy by value

const user1 = { name: 'Jaimin' };
const user2 = user1;           // same object, two references
user2.name = 'Changed';
console.log(user1.name);       // 'Changed' - reference copy

console.log('5' + 1);          // '51' concatenation
console.log('5' - 1);          // 4 numeric
console.log(Number('499'));    // 499 - form price converted safely

console.log(0 == '');          // true  (coercion)
console.log(0 === '');         // false (strict, use this)
console.log(null == undefined);// true
console.log(null === undefined);// false

const falsy = [false, 0, '', null, undefined, NaN];
falsy.forEach(v => console.log(v, Boolean(v))); // all false
console.log(Boolean('0'), Boolean([]), Boolean({})); // true true true

console.log(Number('abc'));    // NaN
console.log(NaN === NaN);      // false
console.log(Number.isNaN(Number('abc'))); // true`,
  mistakes: [
    "Using == and being bitten by coercion, e.g. an empty string form field passing a == 0 check.",
    "Mutating a copied object/array and corrupting the original — the root of many React state bugs.",
    "Doing arithmetic on form values without Number() conversion, producing '499' + 100 = '499100'.",
  ],
  task: "Blank file: write 15 predict-then-run lines covering typeof (including null and arrays), value vs reference copy, '5'+1 vs '5'-1, == vs === cases, the falsy list, and NaN checks. Write your prediction as a comment first; score yourself honestly and rewrite any rule you got wrong in your own words.",
  done: "You can list primitives and falsy values from memory, explain value vs reference with a mutation example, and justify always using === plus explicit Number()/String() conversion for form/API data.",
  problems: [
    { level: 'Easy', q: "A price input gives the string '499'. Write code to add 18% GST and print the numeric total, handling invalid input.", solution: `const priceInput = '499';
const price = Number(priceInput);
if (Number.isNaN(price)) {
  console.log('Invalid price');
} else {
  const total = price * 1.18;
  console.log(total.toFixed(2)); // '588.82'
}` },
    { level: 'Medium', q: "Why does const a = {x:1}; const b = a; b.x = 2; change a.x, and how do you copy correctly for React state?", solution: `const a = { x: 1 };
const b = a;        // b references the SAME object as a
b.x = 2;
console.log(a.x);   // 2

// Correct: create a new object with spread
const c = { ...a, x: 3 };
console.log(a.x, c.x); // 2 3 - a untouched, React sees a new reference` },
  ],
  quiz: { q: "What is typeof null and why?", options: ["'null', because null is its own type", "'object', a historic bug kept for compatibility", "'undefined'", "It throws an error"], answer: 1, explain: "typeof null returns 'object' due to a bug in the first JavaScript implementation that can never be fixed without breaking the web. Check null with value === null." },
  interview: [
    ["Difference between == and ===?", "=== compares value and type without conversion, so 0 === '' is false. == converts types first following coercion rules, making 0 == '' true and creating hard-to-predict cases. I use === by default and convert explicitly when types may differ, such as Number() on form input."],
    ["null vs undefined?", "undefined means a value was never assigned — an uninitialised variable or missing property. null is an explicit assignment meaning 'intentionally empty', often returned by APIs or DOM lookups. They are loosely equal but not strictly equal."],
  ],
  resources: [["MDN: JavaScript data types", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures"], ["MDN: Equality comparisons", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness"]],
}),
topic({
  id: 'js-conditions-loops', title: 'Operators, conditions & loops', level: 'Revision', mins: 75,
  what: "Arithmetic, logical, nullish and optional-chaining operators, if/switch/ternary decisions, and every loop you will actually use.",
  overview: "Operators are the verbs of JavaScript: arithmetic (+ - * / % **), comparison, logical (&& || !), the nullish coalescing operator ?? and optional chaining ?. which together make safe access to possibly-missing API data painless. Conditions choose between paths with if/else, switch for many discrete cases, and the ternary for short either/or expressions — the same ternary you will use constantly in JSX. Loops repeat work: for with an index, while for unknown counts, for...of for array values, and break/continue to control flow inside them.",
  why: "Optional chaining and nullish coalescing appear in virtually every modern React codebase and interviewers check you can read user?.address?.city without crashing. Short-circuit logic (&& and || returning values, not just booleans) underlies conditional rendering and default values. Loop fluency is also the base for array methods and DSA basics.",
  usedIn: "In MERN code you guard API data with data?.items ?? [], set defaults with port ?? 5000, render conditionally with ternaries, validate forms with combined && conditions, and iterate products/orders with for...of when you need early exit that map cannot give.",
  subs: [
    "Arithmetic and remainder: %, **, increment/decrement, compound assignment += -=",
    "Comparison operators and combining conditions with && || ! and parentheses",
    "Short-circuit values: a && b and a || b return values, not just true/false",
    "Nullish coalescing ??: default only for null/undefined, unlike || which also catches 0 and ''",
    "Optional chaining ?.: safe nested access user?.address?.city, and ?.() calls",
    "if/else if/else chains and guard clauses with early return",
    "switch with break and default; ternary for short either/or, avoid nested ternaries",
    "for, while, do...while awareness, for...of over arrays/strings, break and continue",
  ],
  concepts: [
    ["?? vs || for defaults", "|| falls back on any falsy value, so quantity || 1 turns a legitimate 0 into 1. ?? falls back only on null or undefined, so quantity ?? 1 keeps 0. For prices, counts and empty strings this difference is a real bug class, and choosing correctly signals senior-level care in interviews."],
    ["Optional chaining", "user?.address?.city returns undefined instead of throwing when user or address is null/undefined. It is essential when API data has not loaded yet: rendering user.name before the fetch finishes crashes the app, while user?.name renders nothing safely. Combined with ?? you get user?.name ?? 'Guest'."],
    ["Choosing the right loop", "for...of iterates values and supports break/continue, making it ideal for searching with early exit. Classic for gives the index when you need positions or step sizes. while suits unknown iteration counts like retry logic. Array methods (map/filter) handle transformation, but loops remain clearer for accumulation with conditions."],
  ],
  code: `const price = 499;
const qty = 0;
console.log(price * qty);          // 0
console.log(17 % 5);               // 2 remainder
console.log(2 ** 10);              // 1024

console.log(qty || 1);             // 1  (0 is falsy - BUG for quantity)
console.log(qty ?? 1);             // 0  (correct: only null/undefined)

const user = { name: 'Jaimin', address: null };
console.log(user?.address?.city);        // undefined, no crash
console.log(user?.address?.city ?? 'City not set');

const isLoggedIn = true;
const label = isLoggedIn ? 'Logout' : 'Login';   // ternary
console.log(label);

function grade(marks) {
  if (marks >= 90) return 'A';
  if (marks >= 75) return 'B';
  if (marks >= 50) return 'C';
  return 'F';                       // guard-clause style, no deep nesting
}
console.log(grade(82));             // B

const role = 'admin';
switch (role) {
  case 'admin': console.log('Full access'); break;
  case 'user': console.log('Limited access'); break;
  default: console.log('Guest');
}

const products = ['Shoes', 'Watch', 'Bag'];
for (const item of products) console.log(item);
for (let i = 0; i < products.length; i++) {
  if (products[i] === 'Watch') continue;  // skip
  console.log(i, products[i]);
}`,
  mistakes: [
    "Using || for defaults where 0 or '' is valid, silently replacing real values.",
    "Accessing nested API data without ?. and crashing the whole page when a field is null.",
    "Forgetting break in switch cases, so execution falls through into the next case.",
  ],
  task: "Blank file: write a checkout summary function taking a possibly-null user and cart array — use ?. and ?? for name/city/quantity defaults, a ternary for delivery label (free above 999), if-chains for discount tiers, and a for...of loop with continue to skip out-of-stock items while totalling the rest. Test with null user, empty cart and qty 0 cases.",
  done: "You can choose ?? vs || correctly with a quantity example, chain ?. safely through nullable API data, and write if/switch/ternary plus for/for...of/while loops cold with break/continue.",
  problems: [
    { level: 'Easy', q: "Write a function that returns the first even number in an array, or null if none, using a loop with early exit.", solution: `function firstEven(numbers) {
  for (const n of numbers) {
    if (n % 2 === 0) return n;   // early exit, no need to scan rest
  }
  return null;
}
console.log(firstEven([1, 3, 7, 8, 10])); // 8
console.log(firstEven([1, 3, 5]));        // null` },
    { level: 'Medium', q: "Given const order = { customer: null, items: [{price: 200, qty: 0}] }, safely print customer name or 'Guest' and the first item qty defaulting to 1 only if missing.", solution: `const order = { customer: null, items: [{ price: 200, qty: 0 }] };
const name = order?.customer?.name ?? 'Guest';
const qty = order?.items?.[0]?.qty ?? 1;
console.log(name); // 'Guest'
console.log(qty);  // 0 - preserved because ?? ignores falsy 0` },
  ],
  quiz: { q: "const discount = 0; What is discount ?? 10 and discount || 10?", options: ["0 and 10", "10 and 10", "0 and 0", "undefined and 10"], answer: 0, explain: "?? only falls back for null/undefined, so 0 stays 0. || falls back for any falsy value including 0, giving 10 — which is why ?? is correct for numeric defaults." },
  interview: [
    ["Difference between ?? and ||?", "|| returns the right side when the left is any falsy value (0, '', false, null, undefined). ?? only when the left is null or undefined. For defaults where 0 or empty string are valid, like quantity or discount, ?? is the correct choice."],
    ["What does optional chaining do?", "a?.b returns undefined instead of throwing if a is null or undefined. It is used for API data that may not have loaded or may have nullable nested fields, usually combined with ?? for a fallback value."],
  ],
  resources: [["MDN: Optional chaining", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining"], ["MDN: Loops and iteration", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration"]],
}),
topic({
  id: 'js-functions', title: 'Functions & arrow functions', level: 'Revision', mins: 90,
  what: "Declarations vs expressions, parameters/defaults/rest, return values, callbacks, and the arrow-function this difference.",
  overview: "Functions are reusable blocks that take inputs (parameters), do work and return a value; a function without return gives undefined. You can declare them (hoisted, named), assign them to variables as expressions, or write compact arrow functions — the form you will use for React components, handlers and array callbacks. Parameters can have defaults, collect extras with rest (...args), and functions can be passed as arguments (callbacks), which is how addEventListener, map and setTimeout work. The key arrow difference: arrows do not have their own this, they inherit it from the surrounding scope.",
  why: "Almost every interview includes writing a function live and explaining callbacks and arrow vs regular functions. React is literally functions returning JSX, event handlers are callbacks, and array methods take callbacks — weak function fundamentals make all of React feel like magic. The this difference is a guaranteed interview question.",
  usedIn: "In MERN code, Express route handlers, React components, useEffect callbacks, map/filter transformations and utility helpers are all functions. Default parameters set fallback page sizes in APIs, rest parameters collect middleware arguments, and arrow callbacks keep this correct inside class-free code.",
  subs: [
    "Function declarations: named, hoisted, callable before their definition line",
    "Function expressions assigned to const, and why they are not hoisted usable",
    "Arrow functions: implicit return for single expressions, braces need explicit return",
    "Parameters vs arguments, default parameter values, missing args become undefined",
    "Rest parameters ...args collecting extras into a real array",
    "Return values: early return guard clauses, returning objects/arrays/functions",
    "Callbacks: passing functions to map, setTimeout, addEventListener-style APIs",
    "Arrow this vs regular this; IIFE awareness (( ) => {})() and why it existed",
  ],
  concepts: [
    ["Declarations, expressions, arrows", "A declaration (function add(){}) is hoisted and available anywhere in its scope. An expression (const add = function(){}) only exists after its line runs. Arrow functions (const add = (a,b) => a+b) are compact expressions with implicit return for a single expression; adding braces requires an explicit return, a mistake that silently returns undefined in React components and map callbacks."],
    ["Callbacks and higher-order functions", "A callback is a function passed to another function to be called later: products.map(p => p.name), setTimeout(fn, 1000), button.addEventListener('click', handler). A function that takes or returns functions is higher-order. This single idea powers array methods, events, async code and React props like onClick handlers passed from parent to child."],
    ["Arrow functions and this", "Regular functions get this from how they are called (object method, event target, etc.), which changes unexpectedly when passed as callbacks. Arrow functions capture this from where they are written and never rebind it. In modern React with function components this mostly disappears, but in classes, objects and interviews the distinction is essential."],
  ],
  code: `function add(a, b) { return a + b; }          // declaration, hoisted
const multiply = function (a, b) { return a * b; }; // expression
const subtract = (a, b) => a - b;              // arrow, implicit return
const square = n => n * n;                     // one param, no parens needed

const greet = (name = 'Guest') => 'Hello ' + name;  // default param
console.log(greet());          // Hello Guest
console.log(greet('Jaimin'));  // Hello Jaimin

function totalPrice(...prices) {   // rest: collects into array
  return prices.reduce((sum, p) => sum + p, 0);
}
console.log(totalPrice(499, 299, 100)); // 898

function applyDiscount(price, discountFn) {  // callback parameter
  return discountFn(price);
}
console.log(applyDiscount(1000, p => p * 0.9)); // 900

const products = [{ name: 'Shoes', price: 999 }, { name: 'Bag', price: 499 }];
const names = products.map(p => p.name);      // callback to map
console.log(names);

const counter = {
  count: 0,
  incrementRegular: function () { this.count++; },
  // Arrow here would capture outer this (not counter) - do not use
  // arrows as object methods when you need the object as this.
};
counter.incrementRegular();
console.log(counter.count); // 1

// IIFE awareness: runs immediately, old pattern for private scope
(function () { console.log('IIFE ran'); })();`,
  mistakes: [
    "Arrow function with braces but no return, so map produces [undefined, undefined] or a component renders nothing.",
    "Calling a function expression/arrow above its definition line and hitting a TDZ ReferenceError.",
    "Passing handler() instead of handler as a callback, invoking it immediately instead of on click.",
  ],
  task: "Blank file: write the same discount calculator four ways (declaration, expression, arrow with implicit return, arrow with braces+return), a rest-parameter total, a function accepting a callback to format a price, and a map over products using an arrow callback. Then deliberately break one return, observe undefined, and fix it.",
  done: "You can write all function forms cold, use defaults and rest correctly, pass callbacks without invoking them early, and explain arrow this vs regular this with an object-method example.",
  problems: [
    { level: 'Easy', q: "Write an arrow function formatPrice(price, currency='Rs') returning 'Rs 499' style strings, and a rest function average(...nums).", solution: `const formatPrice = (price, currency = 'Rs') => currency + ' ' + price;
console.log(formatPrice(499));        // Rs 499
console.log(formatPrice(20, '$'));    // $ 20

const average = (...nums) =>
  nums.length ? nums.reduce((s, n) => s + n, 0) / nums.length : 0;
console.log(average(10, 20, 30));     // 20` },
    { level: 'Medium', q: "Write once(fn) returning a function that runs fn only the first time and returns the cached result afterwards.", solution: `function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      result = fn(...args);
      called = true;
    }
    return result;
  };
}
const init = once(() => { console.log('initialising'); return 42; });
console.log(init()); // initialising, 42
console.log(init()); // 42 (fn not run again)` },
  ],
  quiz: { q: "const double = n => { n * 2 }; What does double(5) return?", options: ["10", "undefined", "NaN", "It throws"], answer: 1, explain: "Braces create a function body, so an explicit return is required. Without it the function returns undefined. Remove braces for implicit return: n => n * 2." },
  interview: [
    ["Arrow function vs regular function?", "Arrows are shorter, have implicit return for single expressions, and crucially do not bind their own this — they inherit it from the enclosing scope. Regular functions get this from the call site and can be used as constructors and object methods. In React I use arrows for components, handlers and callbacks."],
    ["What is a callback function?", "A function passed as an argument to another function, to be invoked later — for example the function passed to map, setTimeout, addEventListener, or an onClick prop. It is how JavaScript handles events and asynchronous completion."],
  ],
  resources: [["MDN: Functions", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions"], ["MDN: Arrow function expressions", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions"]],
}),
topic({
  id: 'js-arrays-methods', title: 'Arrays & array methods', level: 'Revision', mins: 105,
  what: "map, filter, reduce, find, some, every and sort — plus mutating vs non-mutating methods, the distinction React state depends on.",
  overview: "Arrays hold ordered lists — products, cart items, users, orders — and array methods transform them without manual loops. map creates a new array of transformed values, filter keeps matching items, reduce folds everything into one value (totals, grouping), find returns the first match, some/every test conditions, and sort orders items with a comparator. The critical distinction is mutation: push/splice/sort change the original array, while map/filter/slice/spread create new ones. React state updates require new references, so non-mutating methods are your daily tools.",
  why: "Array methods are asked in nearly every JavaScript interview, often as live coding: filter active users, map names, reduce a cart total. In React, rendering lists is map, removing an item is filter, and totals are reduce — you cannot write real components without them. Mutating state arrays is one of the most common beginner React bugs.",
  usedIn: "A MERN cart uses map to render items, filter to remove one, reduce for the bill total, find to check if a product is already in the cart, some to validate stock, and sort for price low-to-high. Backend code uses the same methods to shape MongoDB results before sending JSON.",
  subs: [
    "Create/access arrays, length, indexOf/includes, push/pop/shift/unshift awareness",
    "map: transform every item into a new array of the same length",
    "filter: keep items matching a condition; combine filter then map",
    "reduce: cart total, counting, grouping — accumulator and initial value",
    "find/findIndex: first match or undefined; some/every boolean tests",
    "sort with numeric comparator (a,b) => a.price - b.price; default sort is string-based",
    "Mutating (push, splice, sort, reverse) vs non-mutating (map, filter, slice, spread)",
    "Copying arrays with [...arr] and updating one item immutably with map",
  ],
  concepts: [
    ["map, filter, reduce", "map answers 'transform each item' and always returns the same length. filter answers 'keep which items' and returns a shorter or equal array. reduce answers 'combine into one value' using an accumulator you thread through every item — totals, averages, grouping by category. Chaining filter().map() is the standard way to shape API data for display."],
    ["Mutation vs immutability", "push, splice, sort and reverse modify the array in place, so every reference sees the change. In React that breaks change detection: setItems(items) with the same mutated reference may not re-render. The fix is always creating a new array — [...items, newItem] to add, items.filter(...) to remove, items.map(...) to update one item."],
    ["sort pitfalls", "Default sort converts to strings, so [10, 9, 80].sort() gives [10, 80, 9]. Numeric sorting needs a comparator: (a, b) => a - b ascending, b - a descending. sort also mutates, so copy first with [...arr].sort(...) when the original order must be preserved, as with React state."],
  ],
  code: `const cart = [
  { id: 1, name: 'Shoes', price: 999, qty: 1 },
  { id: 2, name: 'Watch', price: 1499, qty: 2 },
  { id: 3, name: 'Bag', price: 499, qty: 1 },
];

const names = cart.map(item => item.name);
console.log(names); // ['Shoes', 'Watch', 'Bag']

const expensive = cart.filter(item => item.price >= 999);
console.log(expensive.length); // 2

const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
console.log(total); // 4496

const watch = cart.find(item => item.id === 2);
console.log(watch.name); // Watch
console.log(cart.some(item => item.qty > 1));   // true
console.log(cart.every(item => item.price > 0)); // true

console.log([10, 9, 80].sort());                    // [10, 80, 9] string sort!
console.log([10, 9, 80].sort((a, b) => a - b));     // [9, 10, 80]

const byPrice = [...cart].sort((a, b) => a.price - b.price); // copy, then sort
console.log(byPrice.map(i => i.name)); // Bag, Shoes, Watch

// Immutable updates (React style)
const added = [...cart, { id: 4, name: 'Cap', price: 299, qty: 1 }];
const removed = cart.filter(item => item.id !== 3);
const updated = cart.map(item =>
  item.id === 1 ? { ...item, qty: item.qty + 1 } : item
);
console.log(cart.length, added.length, removed.length); // 3 4 2
console.log(updated[0].qty, cart[0].qty);               // 2 1 original untouched`,
  mistakes: [
    "Mutating state with push/splice/sort and wondering why React did not re-render.",
    "Using map when you need filter or forEach for side effects, producing arrays of undefined.",
    "Sorting numbers without a comparator, or sorting state directly and destroying original order.",
  ],
  task: "Blank file with a products array (name, price, category, inStock): cold-write map to names, filter in-stock under 1000, reduce to total inventory value, find by id, some/every checks, sort a copy by price both ways, and immutable add/remove/update-quantity operations. Verify the original array is unchanged after each operation.",
  done: "Unaided, you can pick the right method for transform/keep/combine/find/test tasks, write reduce with an initial value, sort numerically on a copy, and do immutable add/remove/update exactly as React state requires.",
  problems: [
    { level: 'Easy', q: "Given orders with amount and status, return total amount of only 'paid' orders using filter + reduce.", solution: `const orders = [
  { amount: 500, status: 'paid' },
  { amount: 300, status: 'pending' },
  { amount: 700, status: 'paid' },
];
const paidTotal = orders
  .filter(o => o.status === 'paid')
  .reduce((sum, o) => sum + o.amount, 0);
console.log(paidTotal); // 1200` },
    { level: 'Medium', q: "Group products by category into an object using reduce.", solution: `const products = [
  { name: 'Shoes', category: 'fashion' },
  { name: 'Phone', category: 'electronics' },
  { name: 'Bag', category: 'fashion' },
];
const grouped = products.reduce((acc, p) => {
  if (!acc[p.category]) acc[p.category] = [];
  acc[p.category].push(p.name);
  return acc;
}, {});
console.log(grouped);
// { fashion: ['Shoes', 'Bag'], electronics: ['Phone'] }` },
  ],
  quiz: { q: "Which operation correctly adds an item to React state array items?", options: ["items.push(newItem); setItems(items)", "setItems([...items, newItem])", "items[items.length] = newItem; setItems(items)", "setItems(items.concat) "], answer: 1, explain: "Spread creates a new array reference, which React detects as a change. push mutates the existing array, so React may not re-render." },
  interview: [
    ["map vs forEach?", "map returns a new array of transformed values and is used when you need the result, like rendering list items. forEach returns undefined and is only for side effects like logging. Using map without using its result is a code smell."],
    ["How does reduce work? Give a real example.", "reduce folds an array into one value using an accumulator and an initial value. For a cart total: cart.reduce((sum, item) => sum + item.price * item.qty, 0). The same pattern counts, groups or builds objects from arrays."],
  ],
  resources: [["MDN: Array", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array"], ["MDN: Array.prototype.reduce", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce"]],
}),

topic({
  id: 'js-objects-strings', title: 'Objects & strings', level: 'Revision', mins: 90,
  what: "Objects as key-value data — access, nested data, Object methods — and the string methods behind search, slugs and formatting.",
  overview: "Objects group related data under named keys: a user, a product, an API response, a React props object. You access values with dot notation when the key is known and bracket notation when it is dynamic, add/update/delete keys, and iterate with Object.keys, Object.values and Object.entries. Nested objects model real API data, which is why safe access with optional chaining matters. Strings are immutable text with methods for searching, slicing, splitting, trimming and case conversion, and template literals embed expressions cleanly — note template literals use backticks, which is exactly the syntax that breaks when copied carelessly.",
  why: "JSON from every API is objects and arrays; if you cannot confidently read nested response data, every MERN feature stalls. Interviewers ask how to iterate an object, copy it, and check a key exists. String methods power search filters, URL slugs and input cleaning in real products.",
  usedIn: "Express receives req.body as an object, Mongoose returns documents as objects, React props and state are objects, and form state is one object with a key per field. String trim/lowercase cleans search input, split/join builds slugs, and includes powers live product search.",
  subs: [
    "Create objects, dot vs bracket access, dynamic keys with [variable]",
    "Add, update and delete properties; check existence with in and hasOwnProperty awareness",
    "Nested objects and arrays inside objects; safe access with ?.",
    "Object.keys / values / entries and iterating with for...of over entries",
    "Shallow copy with spread and Object.assign awareness; nested objects still shared",
    "String methods: length, trim, toLowerCase, includes, startsWith, indexOf",
    "slice, split, join, replace/replaceAll, repeat awareness",
    "Template literals with embedded expressions and multi-line strings",
  ],
  concepts: [
    ["Dot vs bracket notation", "user.name works when the key is a valid identifier known in advance. user[key] is required when the key comes from a variable, contains spaces/hyphens, or is built dynamically — exactly the situation in form handlers where e.target.name decides which state field to update: setForm({ ...form, [e.target.name]: e.target.value }). That computed-key syntax is essential React knowledge."],
    ["Object iteration methods", "Object.keys returns key names, Object.values the values, Object.entries [key, value] pairs you can loop or map over. These convert an object into arrays so all array methods apply — for example rendering a settings object or summing a price map. for...in also iterates keys but includes inherited ones, so entries is usually preferred."],
    ["Strings are immutable", "String methods never change the original; they return new strings, so name.trim() without assignment does nothing. Search normalisation is the classic chain: input.trim().toLowerCase() compared against product.name.toLowerCase().includes(query). Template literals embed any expression, making messages and class names far more readable than concatenation."],
  ],
  code: `const product = {
  id: 1,
  name: 'Running Shoes',
  price: 999,
  seller: { name: 'SportStore', rating: 4.5 },
  tags: ['sports', 'footwear'],
};

console.log(product.name);          // dot notation
const key = 'price';
console.log(product[key]);          // bracket: dynamic key
console.log(product.seller.rating); // nested access
console.log(product?.discount?.percent ?? 'No discount');

product.stock = 25;                 // add
product.price = 899;                // update
delete product.tags;                // remove
console.log('stock' in product);    // true

console.log(Object.keys(product));
console.log(Object.values(product));
for (const [k, v] of Object.entries(product)) {
  console.log(k, ':', v);
}

const copy = { ...product, price: 799 };  // shallow copy + override
console.log(product.price, copy.price);   // 899 799

const searchInput = '  ShOeS  ';
const query = searchInput.trim().toLowerCase();
console.log(product.name.toLowerCase().includes(query)); // true

const slug = product.name.toLowerCase().split(' ').join('-');
console.log(slug); // running-shoes

// Template literal (backticks in real code):
// const msg = 'Product: ' + product.name + ' costs Rs ' + product.price;
const msg = 'Product: ' + product.name + ' costs Rs ' + product.price;
console.log(msg);`,
  mistakes: [
    "Using dot notation with a variable key (obj.key) instead of bracket notation (obj[key]), getting undefined.",
    "Calling trim()/toLowerCase() without assigning the result, since strings are immutable.",
    "Assuming spread deep-copies nested objects — nested objects are still shared references.",
  ],
  task: "Blank file: build a nested order object (customer, address, items array), print a formatted summary using entries and template-style concatenation, implement case-insensitive product search over an array of names, build URL slugs with split/join, and update form state immutably using a computed key [fieldName].",
  done: "You can access/update/delete nested object data safely, iterate with Object.entries, explain shallow copy, and chain string methods for search/slug/input-cleaning without notes.",
  problems: [
    { level: 'Easy', q: "Given a marks object {maths: 80, science: 90, english: 70}, compute the average using Object.values and reduce.", solution: `const marks = { maths: 80, science: 90, english: 70 };
const values = Object.values(marks);
const average = values.reduce((s, v) => s + v, 0) / values.length;
console.log(average); // 80` },
    { level: 'Medium', q: "Write updateField(form, field, value) returning a NEW form object with that field changed, original untouched.", solution: `function updateField(form, field, value) {
  return { ...form, [field]: value };  // computed key + spread
}
const form = { name: '', email: '', city: 'Bhavnagar' };
const updated = updateField(form, 'name', 'Jaimin');
console.log(updated); // name set, other fields preserved
console.log(form.name); // '' original untouched - React-safe` },
  ],
  quiz: { q: "const user = { name: 'A' }; const k = 'name'; What is user.k and user[k]?", options: ["'A' and 'A'", "undefined and 'A'", "'A' and undefined", "Both throw"], answer: 1, explain: "user.k looks for a literal key named k, which does not exist. user[k] evaluates the variable k to 'name' and returns 'A'. Dynamic keys always need brackets." },
  interview: [
    ["How do you iterate over an object?", "Object.entries gives [key, value] pairs I can loop with for...of or map over. Object.keys and Object.values give just names or values. I prefer these over for...in because they only include own properties and unlock array methods."],
    ["Is spread a deep copy?", "No, spread is a shallow copy: top-level values are copied but nested objects remain shared references. Updating nested state needs spreading at each level, or structuredClone for a true deep copy of plain data."],
  ],
  resources: [["MDN: Working with objects", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects"], ["MDN: String", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String"]],
}),
topic({
  id: 'js-destructuring-spread', title: 'Destructuring, spread & rest', level: 'Revision', mins: 90,
  what: "The syntax React is written in: pulling values out of props/state/API data, copying and merging with spread, collecting with rest.",
  overview: "Destructuring unpacks values from objects and arrays into variables in one line: const { name, price } = product, const [first, second] = items. It supports renaming (name: productName), defaults (role = 'user'), nested extraction and skipping array positions. Spread (...) expands an array/object into a new one for copying, merging and immutable updates, while the same three dots as rest collect remaining values into an array/object. These are not optional extras — props destructuring, useState's [value, setter], and spread state updates appear in literally every React file.",
  why: "Interviewers read your code for modern JavaScript fluency, and destructuring/spread is the clearest signal. In React, useState, props, context and API responses all rely on it; shaky destructuring makes every tutorial hard to follow and every component painful to write. This topic directly unblocks your React revision.",
  usedIn: "Components destructure props ({ title, price, onAdd }), hooks return destructured pairs, Express handlers destructure req.body and req.params, and state updates spread previous state. Merging default config with user options and copying cart items are spread patterns used daily.",
  subs: [
    "Object destructuring basics: extract multiple keys in one line",
    "Renaming on destructure: const { name: productName } = product",
    "Default values: const { role = 'user' } = user; defaults only for undefined",
    "Nested destructuring and destructuring function parameters (props pattern)",
    "Array destructuring: order matters, skipping with commas, swap two variables",
    "Rest in destructuring: const { password, ...safeUser } = user",
    "Spread copy/merge arrays and objects; later keys override earlier ones",
    "Spread in function calls (Math.max(...nums)) and rest parameters contrast",
  ],
  concepts: [
    ["Object destructuring", "const { name, price } = product creates two variables from matching keys; missing keys give undefined unless a default is provided. Renaming (name: title) avoids collisions, and destructuring directly in function parameters — function Card({ title, price }) — is the standard React props pattern. Defaults trigger only on undefined, not null, a subtle interview point."],
    ["Array destructuring", "Arrays destructure by position: const [count, setCount] = useState(0) is array destructuring, which is why names are your choice. You can skip positions with commas, set defaults, collect the tail with ...rest, and swap variables without a temp: [a, b] = [b, a]."],
    ["Spread vs rest", "Same syntax, opposite direction: spread expands (copy/merge/pass arguments), rest collects (remaining properties, extra parameters). {...user, role: 'admin'} copies user with role overridden because later properties win. Removing a field uses rest: const { password, ...rest } = user gives a safe copy without password — a real backend pattern before sending user JSON."],
  ],
  code: `const product = { id: 1, name: 'Shoes', price: 999, stock: 10 };

// Basic + rename + default
const { name, price: mrp, discount = 0 } = product;
console.log(name, mrp, discount); // Shoes 999 0

// Destructuring in parameters - the React props pattern
function ProductCard({ name, price }) {
  return name + ' - Rs ' + price;
}
console.log(ProductCard(product));

// Nested destructuring
const order = { id: 5, customer: { name: 'Jaimin', city: 'Bhavnagar' } };
const { customer: { name: customerName, city } } = order;
console.log(customerName, city);

// Array destructuring (useState shape)
const [count, setCount] = [0, function () {}];
const [first, , third] = ['a', 'b', 'c'];   // skip second
let a = 1, b = 2;
[a, b] = [b, a];                            // swap
console.log(first, third, a, b);

// Rest: remove password before sending user to frontend
const dbUser = { id: 1, email: 'a@b.com', password: 'hashed' };
const { password, ...safeUser } = dbUser;
console.log(safeUser); // { id: 1, email: 'a@b.com' }

// Spread: copy, merge, override (later wins)
const defaults = { page: 1, limit: 10, sort: 'new' };
const options = { ...defaults, limit: 20 };
console.log(options); // page 1, limit 20, sort new

const nums = [3, 9, 4];
console.log(Math.max(...nums)); // spread into arguments: 9
const more = [...nums, 12];     // new array, nums unchanged
console.log(nums, more);`,
  mistakes: [
    "Renaming backwards: const { productName: name } when you meant { name: productName } — left is the key, right is your variable.",
    "Expecting defaults to replace null — they only replace undefined.",
    "Spreading then mutating nested objects, forgetting the copy is shallow.",
  ],
  task: "Blank file: destructure a nested API-style user/order response with rename+defaults, write a component-like function taking destructured props, swap variables, strip password via rest, merge pagination defaults with overrides, and immutably update a cart item's qty using spread inside map. No notes; this must become muscle memory.",
  done: "Props destructuring, useState array destructuring, rename/default/nested forms, rest-removal and spread copy/merge/override all come out cold and correctly — you can read any React file's first lines without pausing.",
  problems: [
    { level: 'Easy', q: "From const res = { data: { user: { name: 'Jaimin', role: undefined } } }, extract name and role with default 'user' in one statement.", solution: `const res = { data: { user: { name: 'Jaimin', role: undefined } } };
const { data: { user: { name, role = 'user' } } } = res;
console.log(name, role); // Jaimin user` },
    { level: 'Medium', q: "Write mergeSettings(defaults, overrides) and a function taking destructured { title, price = 0 } returning a label.", solution: `function mergeSettings(defaults, overrides) {
  return { ...defaults, ...overrides }; // overrides win
}
console.log(mergeSettings({ theme: 'light', lang: 'en' }, { theme: 'dark' }));

function label({ title, price = 0 }) {
  return title + ': Rs ' + price;
}
console.log(label({ title: 'Shoes', price: 999 }));
console.log(label({ title: 'Free sample' })); // price defaults to 0` },
  ],
  quiz: { q: "const { name: title = 'Untitled' } = {}; What is title?", options: ["undefined", "'Untitled'", "It throws", "null"], answer: 1, explain: "The key name is missing, so it is undefined, the rename creates variable title, and the default 'Untitled' applies. Defaults work with renaming." },
  interview: [
    ["Spread vs rest operator?", "Both use three dots. Spread expands an iterable/object into individual elements — copying, merging, passing arguments. Rest collects remaining elements into an array or remaining properties into an object — in parameters and destructuring. Position tells you which: expanding on the right side of assignment is spread, collecting on the left is rest."],
    ["How do you remove a property immutably?", "Destructure it out with rest: const { password, ...safeUser } = user. safeUser is a new object without password and the original is untouched — useful before sending user data from an API."],
  ],
  resources: [["MDN: Destructuring assignment", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment"], ["MDN: Spread syntax", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax"]],
}),
topic({
  id: 'js-modules', title: 'Modules: import & export', level: 'Revision', mins: 90,
  what: "Default vs named exports, renaming on import, .js/.jsx extensions, and ESM vs CommonJS — made extra clear, because this is where syntax breaks.",
  overview: "Modules split code across files: each file exports what it shares and imports what it needs, instead of one giant script. There are two export kinds. A default export is the file's main thing (one per file, imported with any name, no curly braces). Named exports are additional named things (many per file, imported with exact names inside curly braces, renamable with as). Mixing these up — braces where they do not belong, wrong names, wrong file extension — is the most common beginner import error. Modern frontend code (Vite/React) and modern Node use ES modules (import/export); older Node code uses CommonJS (require/module.exports), and you must recognise both.",
  why: "Every React file starts with imports, so shaky module syntax blocks everything and looks bad in interviews and live coding. Interviewers explicitly ask default vs named exports. Understanding extensions and package.json type also explains mysterious 'Cannot use import statement outside a module' errors.",
  usedIn: "A MERN codebase is dozens of modules: components import hooks and child components, Express routes import controllers and models, utilities are named-exported from helpers files. Correct imports are the plumbing connecting frontend, backend and shared code.",
  subs: [
    "Named exports: export const / export function, import { exactName } with braces",
    "Default export: export default Component, import Component without braces, any name",
    "One file with both: default component plus named helper exports",
    "Renaming on import: import { formatPrice as fmt } and on export with as",
    "Importing everything: import * as utils awareness",
    "File extensions: .js for logic, .jsx for files containing JSX; import paths with ./ ../",
    "Side-effect imports: import './index.css' (no bindings, just runs/loads)",
    "ESM vs CommonJS: import/export vs require/module.exports; package.json type: module",
  ],
  concepts: [
    ["Default vs named — the core rule", "Named exports keep their name: export const TAX = 0.18 must be imported as import { TAX } from './config.js' — braces, exact name (or renamed with as). A default export has no required name: export default function Cart(){} is imported as import Cart from './Cart.jsx' — no braces, name is your choice. Braces mean 'named', no braces mean 'default'; that one sentence fixes most import errors."],
    ["Paths and extensions", "Relative imports start with ./ (same folder) or ../ (parent folder): import Button from './components/Button.jsx'. In Vite projects the extension is often optional for .js/.jsx, but writing it is always safe and required in plain Node ESM. A .jsx extension signals the file contains JSX markup; plain logic, hooks without JSX and utilities stay .js. Wrong path or extension gives 'Failed to resolve import' — read that error literally."],
    ["ESM vs CommonJS", "ES modules (import/export) are the standard for browsers, Vite/React and modern Node. CommonJS (const express = require('express'); module.exports = router) is older Node style still seen in tutorials and some backends. Node decides by package.json: type module means .js files are ESM; without it, .js is CommonJS and import throws. Never mix both styles in one file."],
  ],
  code: `// ---- utils.js : named exports (many per file) ----
// export const TAX_RATE = 0.18;
// export function formatPrice(price) { return 'Rs ' + price; }
// export function applyTax(price) { return price * (1 + TAX_RATE); }

// ---- Cart.jsx : default export (one per file) + a named extra ----
// export const CART_LIMIT = 10;
// export default function Cart() { return null; } // JSX in real file

// ---- App.jsx : importing ----
// import Cart from './Cart.jsx';                    // default: NO braces
// import { TAX_RATE, formatPrice } from './utils.js'; // named: braces, exact names
// import { formatPrice as fmt } from './utils.js';    // rename on import
// import Cart, { CART_LIMIT } from './Cart.jsx';      // both together
// import './index.css';                               // side-effect import
// import { useState } from 'react';                   // named from a package

// ---- CommonJS (older Node backend style) ----
// const express = require('express');
// const router = express.Router();
// module.exports = router;
// const router = require('./routes/cartRoutes');

// Rule to memorise:
//   braces    -> named export, name must match (or use as)
//   no braces -> default export, name is your choice
//   one default per file, many named per file`,
  mistakes: [
    "Adding braces around a default import — import { Cart } when Cart is default-exported — giving undefined and a confusing render error.",
    "Importing a named export with a misspelled or invented name instead of the exact exported name (or renaming with as).",
    "Wrong relative path or missing extension: './components/Button' from the wrong folder, or forgetting ../ to go up a level.",
  ],
  task: "Cold, three files: utils.js with two named exports, ProductCard.jsx-style file with a default export plus one named export, and main file importing all of them correctly including one rename with as. Run the .js parts with Node (type module). Then deliberately break each import type once, read the exact error message aloud, and fix it.",
  done: "Given any export, you write the correct import first try — braces or not, exact name or as-rename, correct ./ ../ path and extension — and you can explain ESM vs CommonJS and the package.json type field.",
  problems: [
    { level: 'Easy', q: "File auth.js has: export const login = () => {}; export default function AuthPage() {}. Write both imports in App.jsx, renaming login to signIn.", solution: `// import AuthPage, { login as signIn } from './auth.js';
// Default (AuthPage) without braces first, named (login)
// in braces, renamed with as. Extension .js because the
// file is auth.js; use .jsx only if the file contains JSX
// and is named that way.` },
    { level: 'Medium', q: "Node throws: Cannot use import statement outside a module. What are the two fixes and when do you use each?", solution: `// Fix 1 (modern ESM): add "type": "module" to package.json,
// then import/export works in .js files. Use for new projects
// and Vite-style code.
// Fix 2 (CommonJS): rewrite with require/module.exports.
// Use when maintaining an older backend codebase.
// Never mix import and require in the same file.` },
  ],
  quiz: { q: "utils.js: export function formatPrice() {}. Which import is correct?", options: ["import formatPrice from './utils.js'", "import { formatPrice } from './utils.js'", "import { default } from './utils.js'", "const formatPrice = import('./utils.js')"], answer: 1, explain: "formatPrice is a named export, so it needs curly braces and the exact name. No braces would look for a default export that does not exist." },
  interview: [
    ["Default vs named exports?", "A file can have many named exports, imported with curly braces and exact names, optionally renamed with as. It can have one default export, imported without braces under any name. I default-export the main component of a file and named-export helpers/constants; braces in the import tell you it is named."],
    ["ES modules vs CommonJS?", "ESM uses import/export, is the browser and Vite standard, and Node enables it with type module in package.json. CommonJS uses require/module.exports and is older Node style still found in backends. I recognise both and never mix them in one file."],
  ],
  resources: [["MDN: JavaScript modules", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules"], ["MDN: import", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import"]],
}),
topic({
  id: 'js-dom-events', title: 'DOM & events', level: 'Revision', mins: 90,
  what: "querySelector, textContent, classList, addEventListener, the event object, bubbling/delegation and forms — the foundation React abstracts away.",
  overview: "The DOM is the browser's live object tree of your HTML; JavaScript reads and changes it to update the page. You select elements with querySelector/querySelectorAll, change text with textContent, toggle styles with classList, and react to users with addEventListener. Every listener receives an event object describing what happened — target, type, key, and preventDefault to stop default behaviour like form reloads. Events bubble up through ancestors, which enables delegation: one listener on a parent handling clicks for many children, including ones added later. Understanding this layer explains what React is doing for you and why keys, handlers and controlled inputs exist.",
  why: "Interviewers ask event bubbling/delegation and preventDefault constantly, and debugging React is easier when you know the underlying DOM. Vanilla DOM skill also proves fundamentals beyond framework copying, and small companies still have jQuery/vanilla pages to maintain.",
  usedIn: "React attaches listeners and updates the DOM for you, but concepts transfer directly: onClick is addEventListener, e.target.value is the input's DOM value, preventDefault stops form reload in both worlds. DevTools Elements inspection and occasional direct DOM work (focus, scroll) still need this knowledge.",
  subs: [
    "Select elements: getElementById, querySelector, querySelectorAll and NodeList looping",
    "Read/change content: textContent vs innerHTML (XSS danger of innerHTML)",
    "Attributes and styles: classList add/remove/toggle, dataset, style awareness",
    "Create and append elements with createElement/appendChild; remove elements",
    "addEventListener for click/input/submit; removing listeners awareness",
    "The event object: e.target, e.currentTarget, e.preventDefault, e.stopPropagation",
    "Bubbling and event delegation: one parent listener for dynamic list items",
    "Forms: submit event, reading input values, basic validation before submit",
  ],
  concepts: [
    ["Selecting and updating the DOM", "querySelector takes any CSS selector and returns the first match; querySelectorAll returns all matches as a NodeList you can forEach. textContent safely sets plain text, while innerHTML parses HTML and can inject scripts if given user input — a real XSS vulnerability. classList.toggle is the clean way to switch visual states like open/active/dark."],
    ["Events and the event object", "addEventListener('click', handler) registers a callback the browser calls with an event object. e.target is the actual element clicked, e.currentTarget is the element the listener is attached to — different under delegation. e.preventDefault() stops form submission reloads and link navigation; e.stopPropagation() stops the event bubbling further."],
    ["Bubbling and delegation", "A click on a button bubbles up through its parents to the document, triggering listeners at each level. Delegation exploits this: attach one listener to a list parent, check e.target to see which item was clicked, and it works even for items added later. React's synthetic events follow the same mental model, and delegation is a favourite interview topic."],
  ],
  code: `// HTML assumed:
// <button id="addBtn">Add</button>
// <input id="todoInput" placeholder="New todo" />
// <ul id="todoList"></ul>
// <form id="loginForm"><input name="email" /><button>Login</button></form>

const input = document.querySelector('#todoInput');
const list = document.querySelector('#todoList');
const addBtn = document.querySelector('#addBtn');

function addTodo() {
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.textContent = text;              // safe: no HTML parsing
  li.classList.add('todo-item');
  const del = document.createElement('button');
  del.textContent = 'Delete';
  del.classList.add('delete-btn');
  li.appendChild(del);
  list.appendChild(li);
  input.value = '';
  input.focus();
}
addBtn.addEventListener('click', addTodo);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodo();
});

// Delegation: ONE listener handles all current/future delete buttons
list.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    e.target.parentElement.remove();
  }
});

document.querySelector('#loginForm').addEventListener('submit', (e) => {
  e.preventDefault();                 // stop page reload
  const email = e.target.email.value.trim();
  console.log('Logging in:', email);
});`,
  mistakes: [
    "Using innerHTML with user input, opening an XSS hole; textContent is the safe default.",
    "Attaching listeners to elements that do not exist yet (script order / dynamic items) instead of delegation.",
    "Forgetting preventDefault on form submit, so the page reloads and state is lost.",
  ],
  task: "Blank HTML+JS, no framework: build a todo list — add via button and Enter, delete via delegation, toggle a done class on item click, show a live count, and a small form whose submit validates email and prevents reload. Write the JS from memory; only check selector syntax if truly stuck.",
  done: "You can select, create, update and remove DOM nodes, wire click/input/submit/keydown handlers, explain target vs currentTarget, bubbling and delegation, and state why innerHTML with user data is dangerous.",
  problems: [
    { level: 'Easy', q: "A list has 100 items added dynamically. Why is one delegated listener better than 100 individual listeners? Write the handler skeleton.", solution: `// One listener uses less memory, needs no rebinding when items
// are added/removed, and centralises the logic.
document.querySelector('#list').addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  console.log('Clicked item id:', item.dataset.id);
});` },
    { level: 'Medium', q: "Explain the output order when clicking a button inside a div, both with click listeners, with and without stopPropagation in the button handler.", solution: `// Without stopPropagation: button handler runs first, then the
// event bubbles up and the div handler runs. Order: button, div.
// With e.stopPropagation() in the button handler: only the
// button handler runs; bubbling to the div is stopped.
// preventDefault is different: it stops the browser default
// action (form reload, link navigation), not bubbling.` },
  ],
  quiz: { q: "In a delegated list handler, what is e.target?", options: ["The list element always", "The actual element that was clicked", "The document", "The handler function"], answer: 1, explain: "e.target is the deepest element clicked (e.g. the delete button); e.currentTarget is the list the listener is attached to. Delegation checks e.target to decide what was clicked." },
  interview: [
    ["What is event delegation?", "Attaching one listener to a parent instead of many to children, using bubbling: clicks on children bubble up, and e.target tells you which child was clicked. It saves memory and works for dynamically added elements without rebinding."],
    ["preventDefault vs stopPropagation?", "preventDefault stops the browser's default action, like a form reloading the page or a link navigating. stopPropagation stops the event continuing to bubble to ancestor listeners. They solve different problems and are sometimes both needed."],
  ],
  resources: [["MDN: Introduction to events", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events"], ["MDN: Document.querySelector", "https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector"]],
}),
topic({
  id: 'js-async-fetch', title: 'Async JavaScript: promises, async/await & fetch', level: 'Revision', mins: 120,
  what: "Callbacks to promises to async/await, try/catch, fetch GET/POST with JSON, and loading/error states — how every API call works.",
  overview: "JavaScript is single-threaded, so slow work like network requests must not block the page: asynchronous code starts an operation and continues, handling the result when it arrives. Callbacks were the original mechanism and led to nested 'callback hell'; promises represent a future value with then/catch; async/await is syntax over promises that reads like normal sequential code. fetch performs HTTP requests and returns a promise of a Response, whose body you parse with .json(). Real code always handles three states — loading, success, error — and checks response.ok because fetch does not reject on HTTP error statuses like 404 or 500.",
  why: "Every MERN feature is an API call, and async/await plus fetch error handling is asked in virtually every interview, including the fetch-does-not-reject trap. Weak async understanding shows up as undefined data, missing loading states and unhandled rejections in production.",
  usedIn: "React pages fetch products on mount, login forms POST credentials and store the returned token, dashboards load orders with loading spinners and error messages. Express handlers are async functions awaiting Mongoose queries, with try/catch forwarding errors.",
  subs: [
    "Synchronous vs asynchronous: why setTimeout/fetch do not block",
    "Callbacks and callback hell; how promises flatten the nesting",
    "Promise states (pending/fulfilled/rejected), then/catch/finally, Promise.all awareness",
    "async/await: await pauses the function, not the whole page; async returns a promise",
    "try/catch/finally around await; throwing errors with meaningful messages",
    "fetch GET: response.ok check, await response.json(), handling 404/500",
    "fetch POST: method, headers Content-Type application/json, JSON.stringify body",
    "Loading/error/data state pattern for UI; abort/race awareness",
  ],
  concepts: [
    ["Promises and async/await", "A promise is an object representing a value that will arrive later; then runs on success, catch on failure. async/await is cleaner syntax for the same thing: await fetch(...) pauses only that async function until the promise settles, while the rest of the page stays responsive. Forgetting await gives you a pending promise instead of data — the classic 'Promise {<pending>}' console bug."],
    ["fetch error handling", "fetch rejects only on network failure (offline, DNS, CORS block). HTTP errors like 401/404/500 still resolve, so you must check response.ok and throw yourself, ideally reading the server's error message from the JSON body. Skipping this means error responses get treated as successful data and crash later in confusing places."],
    ["Loading, error, data states", "Every data fetch has three UI states: show a spinner/skeleton while loading, an error message with retry on failure, and the data on success. Managing these three explicitly — in vanilla JS variables or React state — is what separates a tutorial demo from a usable product, and interviewers look for it."],
  ],
  code: `// GET with full error handling
async function fetchProducts() {
  try {
    const response = await fetch('https://api.example.com/products');
    if (!response.ok) {
      throw new Error('Request failed: ' + response.status);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Could not load products:', error.message);
    throw error;
  }
}

// POST login (the shape every MERN login uses)
async function login(email, password) {
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Login failed');
  }
  return data; // { token, user }
}

// Loading / error / data pattern
async function loadAndRender() {
  let loading = true;
  let error = null;
  let products = [];
  try {
    products = await fetchProducts();
  } catch (e) {
    error = e.message;
  } finally {
    loading = false;
  }
  console.log({ loading, error, count: products.length });
}
loadAndRender();

// Parallel requests with Promise.all
async function loadDashboard() {
  const [userRes, ordersRes] = await Promise.all([
    fetch('https://api.example.com/me'),
    fetch('https://api.example.com/orders'),
  ]);
  console.log(userRes.status, ordersRes.status);
}`,
  mistakes: [
    "Forgetting await and trying to use a pending promise as if it were data.",
    "Assuming fetch throws on 404/500 — it does not; check response.ok.",
    "No loading/error state, so users stare at a blank page or a crash when the API fails.",
  ],
  task: "Blank file: write fetchUsers with ok-check and try/catch against a public JSON API (or your own Express later), a POST helper sending JSON, and a load function managing loading/error/data variables with finally. Then simulate failure with a bad URL and a 404 URL and confirm both paths produce clear errors.",
  done: "You write async/await fetch GET and POST cold, check response.ok, parse JSON, handle errors with try/catch/finally, and explain promises, await, and why fetch does not reject on HTTP errors.",
  problems: [
    { level: 'Easy', q: "Write getUser(id) that fetches /api/users/ID, throws 'User not found' on 404, and returns parsed JSON otherwise.", solution: `async function getUser(id) {
  const response = await fetch('/api/users/' + id);
  if (response.status === 404) throw new Error('User not found');
  if (!response.ok) throw new Error('Request failed: ' + response.status);
  return response.json();
}` },
    { level: 'Medium', q: "Fetch products and categories in parallel, return both, and handle either failing with one clear error.", solution: `async function loadShop() {
  try {
    const [productsRes, categoriesRes] = await Promise.all([
      fetch('/api/products'),
      fetch('/api/categories'),
    ]);
    if (!productsRes.ok || !categoriesRes.ok) {
      throw new Error('Failed to load shop data');
    }
    const [products, categories] = await Promise.all([
      productsRes.json(),
      categoriesRes.json(),
    ]);
    return { products, categories };
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}` },
  ],
  quiz: { q: "fetch('/api/missing') returns HTTP 404. What happens?", options: ["The promise rejects and catch runs", "The promise resolves; response.ok is false and you must handle it", "It throws synchronously", "response.json() returns null automatically"], answer: 1, explain: "fetch only rejects on network-level failures. HTTP error statuses resolve normally with response.ok === false, so checking ok is mandatory." },
  interview: [
    ["What is a promise and how does async/await relate?", "A promise represents a future value with pending, fulfilled and rejected states, handled with then/catch. async/await is syntax over promises: an async function returns a promise, and await pauses that function until a promise settles, letting asynchronous code read sequentially with try/catch for errors."],
    ["Does fetch reject on HTTP errors?", "No. fetch rejects only on network failures like being offline or CORS blocks. A 404 or 500 resolves with response.ok false, so I always check ok and throw with the server's message before using the data."],
  ],
  resources: [["MDN: Using the Fetch API", "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"], ["MDN: async function", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function"]],
}),
topic({
  id: 'js-closures-this-classes', title: 'Closures, this, prototypes & classes', level: 'Revision', mins: 105,
  what: "Closure counters, the rules for this, bind/call/apply awareness, the prototype chain, and class/extends syntax.",
  overview: "A closure is a function that remembers variables from where it was created, even after the outer function finished — the mechanism behind private counters, memoisation and React hooks remembering state. The this keyword refers to the object a function is called on, determined by the call site for regular functions and lexically inherited for arrows; bind/call/apply let you set it explicitly. Objects inherit through a prototype chain: property lookup walks up from the object to its prototype to Object.prototype. Classes are cleaner syntax over prototypes, with constructor, methods, extends for inheritance and #private fields.",
  why: "Closures and this are the two most-asked advanced JavaScript interview topics, and prototype chain questions separate deep understanding from tutorial knowledge. React hooks are closures in disguise — stale closure bugs in useEffect are a real, common production issue you must be able to reason about.",
  usedIn: "Custom hooks close over state, Express middleware factories close over config, and debounce/throttle utilities are closures. Mongoose models and older React class components use classes; understanding prototypes explains why arrays have map and strings have includes without you defining them.",
  subs: [
    "Closure definition: inner function remembers outer variables after outer returns",
    "Private counter and bank-account patterns with closure-held state",
    "Stale closures: why a handler/effect can see an old value (React relevance)",
    "this rules: method call, plain function call, arrow inheritance, new, explicit binding",
    "call/apply/bind awareness: borrowing methods, fixing lost this",
    "Prototype chain: __proto__/Object.getPrototypeOf awareness, where map/includes come from",
    "class syntax: constructor, methods, static awareness, getters awareness",
    "extends and super for inheritance; #private fields awareness",
  ],
  concepts: [
    ["Closures", "When a function is created inside another, it keeps a reference to the outer variables it uses. Even after the outer function returns, those variables live on inside the closure. This gives private state without classes: a counter's count cannot be touched from outside, only through the returned functions. Every React hook and event handler relies on this same capture."],
    ["The this rules", "For regular functions, this is decided by how the function is called: obj.method() gives obj; a plain call gives undefined in strict mode/modules; new gives the new object; call/apply/bind set it explicitly. Arrow functions ignore all that and inherit this from their surrounding scope. Losing this when passing obj.method as a callback is the classic bug bind or an arrow wrapper fixes."],
    ["Prototypes and classes", "Every object links to a prototype; missing properties are looked up the chain until null. Array.prototype holds map/filter, which is why every array has them. class syntax wraps this: constructor initialises instance fields, methods live on the prototype (shared, not copied per instance), extends links prototypes for inheritance, and #field creates truly private state."],
  ],
  code: `// Closure: private counter
function createCounter(start = 0) {
  let count = start;                 // private, closure-held
  return {
    increment() { count += 1; return count; },
    decrement() { count -= 1; return count; },
    value() { return count; },
  };
}
const counter = createCounter(10);
console.log(counter.increment()); // 11
console.log(counter.value());     // 11
// counter.count is undefined - no direct access

// this: method call vs extracted function
const user = {
  name: 'Jaimin',
  greet() { return 'Hi, I am ' + this.name; },
};
console.log(user.greet());        // Hi, I am Jaimin
const extracted = user.greet;
// extracted() -> this is undefined in modules/strict: error or wrong
const bound = user.greet.bind(user);
console.log(bound());             // fixed with bind

// Prototype chain: where does map come from?
const nums = [1, 2, 3];
console.log(Object.getPrototypeOf(nums) === Array.prototype); // true
console.log(typeof nums.map);     // function, inherited

// Classes over prototypes
class Product {
  #stock;                          // private field
  constructor(name, price, stock) {
    this.name = name;
    this.price = price;
    this.#stock = stock;
  }
  isAvailable() { return this.#stock > 0; }
  label() { return this.name + ' - Rs ' + this.price; }
}
class DiscountedProduct extends Product {
  constructor(name, price, stock, discount) {
    super(name, price, stock);
    this.discount = discount;
  }
  finalPrice() { return this.price * (1 - this.discount); }
}
const shoes = new DiscountedProduct('Shoes', 1000, 5, 0.2);
console.log(shoes.label(), shoes.isAvailable(), shoes.finalPrice());`,
  mistakes: [
    "Passing obj.method as a callback and losing this, then blaming the framework.",
    "Thinking closures copy values — they capture variables, which is why stale values appear in effects/handlers.",
    "Defining methods inside the constructor per instance instead of on the class prototype.",
  ],
  task: "Blank file: build a closure-based bank account (deposit/withdraw/balance, balance truly private), demonstrate lost-this and fix it with bind and with an arrow wrapper, trace a prototype chain for an array and a string, and write a Product class with a private field plus a subclass using extends/super.",
  done: "You can build closure-private state cold, state the this rules with examples, fix lost this two ways, explain the prototype chain, and write class/extends with private fields unaided.",
  problems: [
    { level: 'Medium', q: "Write memoize(fn) using a closure cache so repeated calls with the same argument return the cached result.", solution: `function memoize(fn) {
  const cache = {};               // closure-held private cache
  return function (arg) {
    if (arg in cache) return cache[arg];
    const result = fn(arg);
    cache[arg] = result;
    return result;
  };
}
const square = memoize((n) => { console.log('computing'); return n * n; });
console.log(square(5)); // computing, 25
console.log(square(5)); // 25 from cache, no computing log` },
    { level: 'Easy', q: "Why does const fn = obj.method; fn() lose this, and give two fixes.", solution: `const obj = {
  name: 'Cart',
  show() { return this.name; },
};
const fn = obj.show;
// fn() -> this is undefined (plain call, strict/modules):
// the method was separated from its object.
// Fix 1: const fn1 = obj.show.bind(obj);
// Fix 2: const fn2 = () => obj.show(); // arrow wrapper keeps call site
console.log(obj.show.bind(obj)());   // Cart
console.log((() => obj.show())());   // Cart` },
  ],
  quiz: { q: "function outer() { let x = 5; return () => x; } const f = outer(); What is f() and why?", options: ["Error, x is gone", "5, because the inner function closes over x", "undefined", "5 only if outer is called again"], answer: 1, explain: "The returned arrow function forms a closure over x, keeping it alive after outer returns. That captured-variable mechanism is the definition of a closure." },
  interview: [
    ["What is a closure? Give a practical use.", "A closure is a function that retains access to variables from its lexical scope even after the outer function returns. Practical uses: private state like a counter or bank balance, memoisation caches, debounce timers, and React hooks/handlers capturing state values."],
    ["How is this determined in JavaScript?", "For regular functions, by the call site: method call gives the object, plain call gives undefined in strict mode, new gives the created object, and call/apply/bind set it explicitly. Arrow functions have no own this and inherit it from the enclosing scope."],
  ],
  resources: [["MDN: Closures", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures"], ["MDN: Classes", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes"]],
}),
topic({
  id: 'js-event-loop-errors', title: 'Event loop, error handling, JSON & localStorage', level: 'Revision', mins: 105,
  what: "Call stack, microtasks vs macrotasks, throw/try/catch/finally, JSON parse/stringify, and localStorage with its limits.",
  overview: "JavaScript runs one thing at a time on a call stack; when async work finishes, its callback waits in a queue until the stack is empty — that coordination is the event loop. Promise callbacks are microtasks and run before macrotasks like setTimeout, which explains famous output-order interview questions. Error handling uses throw to raise, try/catch to recover and finally for cleanup that always runs. JSON is the text format APIs exchange, converted with JSON.stringify and JSON.parse, and localStorage persists small string data in the browser across reloads — with strict limits and security caveats.",
  why: "Event-loop output prediction is a staple interview question, and misunderstanding it causes real bugs: state updates, timers and promise ordering behaving 'randomly'. JSON fluency is non-negotiable for APIs, and knowing localStorage limits (strings only, ~5MB, synchronous, XSS-exposed tokens) prevents bad auth/storage decisions.",
  usedIn: "Every fetch resolution, setTimeout debounce, and React render scheduling interacts with the event loop. APIs send/receive JSON bodies, Express parses them with express.json(), and frontends persist theme/cart/auth hints in localStorage.",
  subs: [
    "Call stack: function calls push/pop; long synchronous work blocks everything",
    "Web APIs + queues: setTimeout/fetch complete outside the stack, callbacks queue",
    "Microtasks (promises, queueMicrotask) run before macrotasks (setTimeout, events)",
    "Predict output order: sync, promise, setTimeout 0 combinations",
    "throw custom errors; try/catch/finally; rethrowing; error.message/stack",
    "JSON.stringify/parse, what JSON cannot hold (functions, undefined, Dates become strings)",
    "localStorage setItem/getItem/removeItem; storing objects via JSON",
    "localStorage limits: strings only, ~5MB, synchronous, same-origin, XSS token risk",
  ],
  concepts: [
    ["Event loop order", "Synchronous code runs first on the call stack. When the stack empties, the engine drains ALL microtasks (promise then/catch, await continuations) before taking the next macrotask (setTimeout, click). So Promise.resolve().then(...) always beats setTimeout(..., 0). A long synchronous loop blocks rendering and clicks because nothing else can run until the stack clears."],
    ["Error handling discipline", "throw new Error('message') raises; the nearest catch handles it; finally runs regardless, ideal for hiding loaders and closing resources. Catch only where you can meaningfully recover or add context, otherwise let it propagate to a central handler. Swallowing errors with empty catch blocks hides bugs and is a code-review red flag."],
    ["JSON and localStorage", "JSON.stringify turns objects into text for transport/storage; JSON.parse reverses it. Functions and undefined properties are dropped, Dates become strings, and circular references throw. localStorage stores strings per origin persistently; objects need stringify/parse, capacity is roughly 5MB, access is synchronous, and anything stored there is readable by any script on the page — so sensitive tokens there are XSS-exposed, a trade-off to state honestly in interviews."],
  ],
  code: `console.log('1 sync');
setTimeout(() => console.log('2 macrotask (setTimeout)'), 0);
Promise.resolve().then(() => console.log('3 microtask (promise)'));
console.log('4 sync');
// Output order: 1, 4, 3, 2

function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
}
try {
  console.log(divide(10, 2));  // 5
  console.log(divide(10, 0));  // throws
} catch (error) {
  console.error('Caught:', error.message);
} finally {
  console.log('finally always runs - hide loader here');
}

// JSON round-trip (API bodies, storage)
const cart = { items: [{ id: 1, qty: 2 }], total: 1998 };
const text = JSON.stringify(cart);
console.log(text);
const parsed = JSON.parse(text);
console.log(parsed.total); // 1998

// localStorage (browser): strings only, so stringify objects
// localStorage.setItem('cart', JSON.stringify(cart));
// const saved = JSON.parse(localStorage.getItem('cart') || 'null');
// localStorage.removeItem('cart');
// localStorage.setItem('theme', 'dark');
// console.log(localStorage.getItem('theme')); // 'dark'`,
  mistakes: [
    "Expecting setTimeout(fn, 0) to run immediately or before promise callbacks.",
    "Empty catch blocks that swallow errors, making failures invisible.",
    "Storing objects directly in localStorage without JSON.stringify, saving '[object Object]'.",
  ],
  task: "Blank file: write three output-prediction snippets mixing sync/promise/setTimeout and verify; a divide/validate function throwing custom errors handled with try/catch/finally; JSON round-trip of a cart; and (in browser console or a small page) localStorage save/load/remove of that cart with a null-safe parse.",
  done: "You predict sync/microtask/macrotask order correctly, throw and handle errors with finally cleanup, convert JSON both ways knowing its limits, and use localStorage with stringify/parse while stating its size/security limits.",
  problems: [
    { level: 'Medium', q: "Predict output: console.log('A'); setTimeout(()=>console.log('B')); Promise.resolve().then(()=>{console.log('C'); setTimeout(()=>console.log('D'));}); console.log('E');", solution: `// Output: A, E, C, B, D
// Sync first: A, E.
// Microtasks next: C (promise). Inside C, D is scheduled as a
// macrotask AFTER B was already queued.
// Macrotasks in queue order: B, then D.` },
    { level: 'Easy', q: "Write saveCart/loadCart helpers using localStorage + JSON, loadCart returning [] when nothing/invalid is stored.", solution: `function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}
function loadCart() {
  try {
    const raw = localStorage.getItem('cart');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return []; // corrupted data should not crash the app
  }
}` },
  ],
  quiz: { q: "Which runs first after synchronous code: setTimeout(fn, 0) or Promise.resolve().then(fn)?", options: ["setTimeout callback", "Promise callback (microtask)", "Whichever was written first", "They run simultaneously"], answer: 1, explain: "Promise callbacks are microtasks and the microtask queue drains completely before the next macrotask like setTimeout, regardless of the 0ms delay." },
  interview: [
    ["Explain the event loop.", "JavaScript executes on a single call stack. Async operations complete outside the stack and queue their callbacks. When the stack empties, the event loop first drains all microtasks (promise callbacks), then runs one macrotask (timer, event), repeating. That is why promises beat setTimeout 0 and why long synchronous work freezes the page."],
    ["localStorage limitations?", "It stores strings only (objects need JSON), roughly 5MB per origin, access is synchronous so large reads block, and any script on the origin can read it — so auth tokens stored there are exposed if an XSS bug exists. Fine for theme/cart, sensitive data needs care."],
  ],
  resources: [["MDN: Event loop", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop"], ["MDN: Window.localStorage", "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"]],
}),
// ===== Phase 2: HTML, CSS & Tailwind Essentials =====
topic({
  id: 'html-forms', title: 'Semantic HTML & forms', level: 'Core', mins: 75,
  what: "Semantic tags that mean something, labels/inputs/types done right, built-in validation, and accessibility basics.",
  overview: "Semantic HTML uses tags that describe meaning — header, nav, main, section, article, footer, button — instead of divs for everything, which helps accessibility tools, SEO and other developers. Forms collect user input through labelled fields: every input needs an associated label, the right type (email, password, number, tel, date, checkbox, radio, select, textarea) and name attributes for submission. Browsers provide free validation with required, minlength, pattern, min/max, and correct input types also give mobile users the right keyboard. Accessibility basics — alt text, focus visibility, heading order, aria only when needed — are professional requirements, not extras.",
  why: "Interviewers and reviewers notice div-soup and unlabelled inputs immediately; semantic, accessible markup signals professional frontend skill. Forms are where users sign up, log in and check out — broken labels and wrong types directly cost conversions and fail accessibility audits companies must pass.",
  usedIn: "Every MERN auth page, checkout, profile editor and admin panel is a form. React controlled components still render the same semantic elements underneath, and label/htmlFor association, input types and validation attributes carry over unchanged.",
  subs: [
    "Document structure: doctype, head/meta viewport/title, body landmarks",
    "Semantic layout tags: header/nav/main/section/article/aside/footer vs div",
    "Headings hierarchy h1-h6, paragraphs, lists, links vs buttons (navigation vs action)",
    "Images with meaningful alt; decorative images with empty alt",
    "Form anatomy: form, label for/id pairing, input types and name attributes",
    "Select, textarea, checkbox, radio groups with fieldset/legend awareness",
    "Built-in validation: required, type=email, minlength, min/max, pattern",
    "Accessibility basics: focus states, contrast, keyboard reachability, aria-label sparingly",
  ],
  concepts: [
    ["Semantics and landmarks", "Screen readers and search engines navigate by landmarks: one main, header/nav/footer regions, and a logical heading outline. A button performs an action, a link navigates — swapping them breaks keyboard behaviour and expectations. Semantic markup is also self-documenting code that teammates can read without class-name archaeology."],
    ["Labels and input types", "A label linked by for/id (htmlFor in React) makes the text clickable, announces correctly to screen readers, and is a legal accessibility requirement in many contexts. Correct types give free validation and mobile keyboards: type=email, tel, number, date, password. Placeholder text is not a label — it disappears while typing and fails accessibility."],
    ["Native validation first", "required, minlength, pattern and type checks block invalid submission with browser messages before any JavaScript runs. Use them as the first layer, then add custom validation for business rules. Always re-validate on the server too, because client validation can be bypassed — a full-stack point interviewers love."],
  ],
  code: `<!-- Semantic page + accessible form skeleton -->
<header>
  <nav aria-label="Main">
    <a href="/">Home</a>
    <a href="/products">Products</a>
  </nav>
</header>

<main>
  <section aria-labelledby="signup-heading">
    <h1 id="signup-heading">Create account</h1>

    <form action="/api/auth/register" method="post">
      <div>
        <label for="name">Full name</label>
        <input id="name" name="name" type="text"
               required minlength="3" autocomplete="name" />
      </div>
      <div>
        <label for="email">Email</label>
        <input id="email" name="email" type="email"
               required autocomplete="email" placeholder="you@example.com" />
      </div>
      <div>
        <label for="password">Password</label>
        <input id="password" name="password" type="password"
               required minlength="8" autocomplete="new-password" />
      </div>
      <div>
        <label for="city">City</label>
        <select id="city" name="city">
          <option value="bhavnagar">Bhavnagar</option>
          <option value="ahmedabad">Ahmedabad</option>
          <option value="pune">Pune</option>
        </select>
      </div>
      <label>
        <input type="checkbox" name="terms" required />
        I accept the terms
      </label>
      <button type="submit">Sign up</button>
    </form>
  </section>
</main>

<footer><p>Copyright 2026</p></footer>`,
  mistakes: [
    "Divs and spans for everything, with clickable divs instead of real buttons/links.",
    "Placeholder used as the only label; inputs without label association or name.",
    "type=text for email/password/number, losing validation, masking and mobile keyboards.",
  ],
  task: "Blank HTML file, no CSS framework: build a semantic page (header/nav/main/section/footer) containing a signup form with labelled name/email/password/phone/city-select/terms-checkbox, correct types, autocomplete and native validation. Tab through it with keyboard only and confirm every field is reachable and labelled.",
  done: "You write semantic landmarks, a correctly labelled validated form with proper input types cold, and explain link vs button, label association, alt text and why server-side validation is still required.",
  problems: [
    { level: 'Easy', q: "Fix this inaccessible snippet mentally: a div with onclick for submit, an input with only placeholder 'Email', and an img without alt. State the correct elements/attributes.", solution: `<!-- Submit action: real button -->
<button type="submit">Sign up</button>

<!-- Labelled email input; placeholder is only a hint -->
<label for="email">Email</label>
<input id="email" name="email" type="email" required
       placeholder="you@example.com" />

<!-- Meaningful image: descriptive alt. Decorative: alt="" -->
<img src="shoes.jpg" alt="Red running shoes, side view" />` },
  ],
  quiz: { q: "Why is placeholder not a substitute for a label?", options: ["Placeholders are slower", "It disappears while typing and screen readers may not announce it as the field name", "Labels are only for styling", "Placeholders break form submission"], answer: 1, explain: "Once typing starts the hint vanishes, and assistive tech relies on the associated label element. Placeholder is a supplementary hint only." },
  interview: [
    ["What is semantic HTML and why does it matter?", "Using tags that describe meaning — header, nav, main, article, button — instead of generic divs. It improves accessibility for screen readers, SEO, keyboard behaviour and code readability. A button does an action, a link navigates; semantics encode that contract."],
    ["How do you make a form accessible?", "Every input gets an associated label via for/id, correct input types, autocomplete attributes, visible focus, sufficient contrast, error messages linked to fields, and full keyboard operability. Native validation attributes help, with server-side validation as the real guard."],
  ],
  resources: [["MDN: HTML basics and semantics", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content"], ["MDN: Your first form", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form"]],
}),
topic({
  id: 'css-layout-responsive', title: 'CSS layout & responsive design', level: 'Core', mins: 105,
  what: "Box model, flexbox, grid, media queries, mobile-first thinking and units — layouts that work from phone to desktop.",
  overview: "CSS layout starts with the box model: every element is content plus padding, border and margin, and box-sizing: border-box makes width predictable. Flexbox arranges items in one direction (rows of nav links, centred cards, space-between headers) with justify-content and align-items. Grid arranges in two dimensions (product galleries, dashboards) with template columns and gaps. Responsive design adapts layout to screen size, best done mobile-first: base styles for small screens, min-width media queries adding complexity as space grows. Units matter: rem for scalable type/spacing, % and fr for fluid widths, vh/vw for viewport sizing.",
  why: "Most users arrive on phones, and a layout that breaks on mobile fails the product and the interview. Flexbox vs grid and mobile-first are standard frontend questions, and centring a div is still literally asked. Responsive skill is visible instantly in your portfolio on any device.",
  usedIn: "MERN storefronts use grid for product cards, flex for headers/cart rows/forms, media queries to collapse navigation and stack columns on phones. Tailwind's utilities are these exact concepts with shorthand names, so this foundation makes Tailwind readable instead of memorised.",
  subs: [
    "Box model: content/padding/border/margin, box-sizing: border-box reset",
    "Display values: block, inline, inline-block, none; width/max-width centring",
    "Flexbox container: direction, wrap, gap, justify-content, align-items",
    "Flex items: flex-grow/shrink/basis awareness, order awareness",
    "Grid: grid-template-columns with fr and repeat, gap, auto-fit/minmax responsive cards",
    "Positioning: static/relative/absolute/fixed/sticky and when each is right",
    "Media queries mobile-first with min-width breakpoints; fluid images max-width 100%",
    "Units: px vs rem/em, %, vh/vw, fr; avoid fixed heights that clip content",
  ],
  concepts: [
    ["Box model and border-box", "By default width sets only content width, so padding and border add on top and layouts overflow unexpectedly. box-sizing: border-box includes padding/border inside the declared width, making sizing predictable; virtually every modern codebase applies it globally. Margin collapses vertically between blocks, padding never does — knowing this explains spacing surprises."],
    ["Flexbox vs grid", "Flexbox is one-dimensional: a row OR a column, ideal for navbars, button groups, centring and distributing space. Grid is two-dimensional: rows and columns together, ideal for card galleries and page layouts. They combine freely — a grid of cards, each card a flex column. Choosing correctly is an interview staple."],
    ["Mobile-first responsive", "Write base CSS for the smallest screen, then add min-width media queries at breakpoints (e.g. 640px, 768px, 1024px) to expand columns and spacing. This forces content priority, loads simpler styles first, and matches how Tailwind's sm:/md:/lg: prefixes work. Fluid units and max-width containers prevent horizontal scrolling at in-between sizes."],
  ],
  code: `/* Global reset every project starts with */
* { box-sizing: border-box; margin: 0; padding: 0; }
img { max-width: 100%; display: block; }
body { font-family: system-ui, sans-serif; line-height: 1.5; }

.container { max-width: 72rem; margin: 0 auto; padding: 1rem; }

/* Flexbox: header row */
.header {
  display: flex;
  justify-content: space-between; /* logo left, nav right */
  align-items: center;
  gap: 1rem;
  padding: 1rem;
}
.nav { display: flex; gap: 1.5rem; }

/* Centre anything */
.centered {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}

/* Grid: responsive product cards without media queries */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.25rem;
}
.card { display: flex; flex-direction: column; gap: 0.5rem; padding: 1rem; }

/* Mobile-first: stack, then expand */
.layout { display: grid; gap: 1rem; }
@media (min-width: 768px) {
  .layout { grid-template-columns: 240px 1fr; } /* sidebar + content */
}
@media (min-width: 1024px) {
  .container { padding: 2rem; }
}`,
  mistakes: [
    "Fixed pixel widths/heights everywhere, causing overflow and clipped content on phones.",
    "Using floats or absolute positioning for main layout instead of flex/grid.",
    "Desktop-first CSS with max-width overrides piled up, instead of mobile-first min-width layers.",
  ],
  task: "Blank HTML+CSS, no framework: build a header (flex, space-between), a hero centred with flex, and a product grid using auto-fit/minmax that reflows from 1 to 4 columns. Add a mobile-first media query turning a stacked layout into sidebar+content at 768px. Test by resizing from 360px to 1280px with no horizontal scroll.",
  done: "You centre with flex, build a responsive card grid, explain box model/border-box, flex vs grid, mobile-first breakpoints and rem/%/vh units — all written cold and working at phone and desktop widths.",
  problems: [
    { level: 'Easy', q: "Write CSS to centre a login card horizontally and vertically in the viewport, card max-width 400px, fluid on mobile.", solution: `.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}
.login-card {
  width: 100%;
  max-width: 400px;
  padding: 2rem;
}` },
    { level: 'Medium', q: "A product grid must show 1 column on mobile, 2 on tablet, 4 on desktop, mobile-first. Write the CSS.", solution: `.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}
@media (min-width: 640px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(4, 1fr); }
}` },
  ],
  quiz: { q: "With box-sizing: border-box, an element width:200px, padding:20px, border:5px has content width of?", options: ["200px", "160px", "150px", "250px"], answer: 2, explain: "Border-box includes padding and border in the 200px: 200 - 40 padding - 10 border = 150px content. Without it, content stays 200px and total becomes 250px." },
  interview: [
    ["Flexbox vs grid — when each?", "Flexbox for one-dimensional layouts: navbars, rows of buttons, centring, distributing space along one axis. Grid for two-dimensional layouts: product galleries, dashboards, page structure with rows and columns. Real pages combine both."],
    ["What is mobile-first design?", "Base styles target small screens first, then min-width media queries progressively enhance layout for larger screens. It prioritises essential content, keeps CSS simpler, and matches Tailwind's responsive prefix model."],
  ],
  resources: [["MDN: CSS layout", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout"], ["MDN: Flexbox", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox"]],
}),
topic({
  id: 'tailwind', title: 'Tailwind CSS workflow', level: 'Core', mins: 90,
  what: "Utility classes, the spacing scale, responsive prefixes, hover/focus states, dark-mode awareness, and when to extract components.",
  overview: "Tailwind CSS styles elements with small utility classes directly in markup — flex, p-4, text-lg, bg-blue-600, rounded-xl — instead of writing custom CSS files. A consistent spacing scale (each step is 0.25rem) and colour palette keep design coherent without a designer. Responsive prefixes (sm:, md:, lg:) apply styles from that breakpoint up, mobile-first, and state variants (hover:, focus:, disabled:) handle interaction styling. Dark mode uses the dark: variant. The skill is composing utilities fluently and extracting repeated patterns into React components, not copy-pasting giant class strings everywhere.",
  why: "Tailwind is the default styling choice in a huge share of MERN job listings and startups, and you have already used it without depth — this topic makes it deliberate. Interviewers check responsive prefixes and whether you understand the utilities map to real CSS rather than memorised magic.",
  usedIn: "Product cards, dashboards, forms and landing pages in MERN apps are built with Tailwind utilities inside JSX className. Responsive grids (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4), hover states on buttons/cards and focus rings on inputs are daily patterns.",
  subs: [
    "Utility-first idea: compose p-4/m-2/text-*/font-*/bg-*/text-*/rounded-*/shadow-* in className",
    "Spacing scale: 1 unit = 0.25rem; p/m/px/py/gap/space awareness; arbitrary values awareness",
    "Layout utilities: flex/grid, items-*/justify-*, grid-cols-*, w-full/max-w-*, mx-auto",
    "Responsive prefixes sm/md/lg/xl mobile-first; hide/show with hidden md:block",
    "State variants: hover:, focus:, active:, disabled:, group-hover awareness",
    "Typography and colour palette shades; consistent design tokens",
    "Dark mode: dark: variant and class strategy awareness",
    "Extract repeated utility patterns into React components instead of duplicating class strings",
  ],
  concepts: [
    ["Utilities are real CSS", "flex is display:flex, items-center is align-items:center, p-4 is padding:1rem, md:grid-cols-3 is a min-width media query. Tailwind is shorthand for the CSS you already learned, generated only for classes you use, so the shipped CSS stays small. If you can translate a class to its CSS, you understand it; if not, look it up in the docs."],
    ["Responsive and state variants", "Prefixes stack mobile-first: grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 means 1 column by default, 2 from 640px, 4 from 1024px. Variants like hover:bg-blue-700 and focus:ring-2 apply styles only in that state, and they combine: md:hover:bg-blue-700. This replaces most hand-written media queries and pseudo-class CSS."],
    ["When to extract", "A button used ten times should be a React Button component containing the utility classes once, not ten copied class strings that drift apart. Tailwind's answer to repetition is component extraction (which React makes natural), keeping utilities for one-off layout. Long class lists are fine; duplicated long class lists are the smell."],
  ],
  code: `<!-- Product card: layout, spacing, states, responsive -->
<article class="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow
                hover:shadow-lg transition">
  <img class="w-full rounded-xl object-cover" src="shoes.jpg"
       alt="Running shoes" />
  <h3 class="text-lg font-semibold text-gray-900">Running Shoes</h3>
  <p class="text-sm text-gray-500">Lightweight daily trainers</p>
  <div class="mt-auto flex items-center justify-between">
    <span class="text-xl font-bold">Rs 999</span>
    <button class="rounded-lg bg-blue-600 px-4 py-2 text-white
                   hover:bg-blue-700 focus:outline-none focus:ring-2
                   focus:ring-blue-400 disabled:opacity-50">
      Add to cart
    </button>
  </div>
</article>

<!-- Responsive grid: 1 -> 2 -> 4 columns, mobile-first -->
<section class="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-4
                sm:grid-cols-2 lg:grid-cols-4">
  <!-- cards here -->
</section>

<!-- Header: nav hidden on mobile, shown from md up -->
<header class="flex items-center justify-between p-4">
  <span class="text-xl font-bold">Shop</span>
  <nav class="hidden gap-6 md:flex">
    <a class="hover:text-blue-600" href="/">Home</a>
    <a class="hover:text-blue-600" href="/cart">Cart</a>
  </nav>
  <button class="md:hidden">Menu</button>
</header>

<!-- Dark mode awareness: dark: variant -->
<div class="bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
  Adapts when dark class is on a parent (class strategy)
</div>`,
  mistakes: [
    "Copy-pasting the same 15-class string everywhere instead of extracting a component.",
    "Desktop-first thinking: writing lg styles as base and fighting prefixes, instead of mobile base + sm/md/lg layers.",
    "Arbitrary values for everything (w-[373px]) instead of the spacing scale, destroying design consistency.",
  ],
  task: "In a Vite+Tailwind page (or Tailwind Play), cold-build: responsive header with hidden mobile nav, product grid 1/2/4 columns, cards with hover shadow and focus-visible button, and a centred login form. Then extract the card into a reusable pattern and list the CSS each utility maps to for five classes you used.",
  done: "You compose layout/spacing/typography utilities fluently, layer sm/md/lg responsive prefixes mobile-first, use hover/focus/disabled variants, explain dark: awareness, and extract repeated patterns into components.",
  problems: [
    { level: 'Easy', q: "Write Tailwind classes for a container: centred, max width 6xl, padding 4 (8 on lg), grid 1 col mobile, 3 cols from md, gap 6.", solution: `<!-- class="mx-auto max-w-6xl p-4 lg:p-8 grid grid-cols-1 md:grid-cols-3 gap-6" -->
<!-- mx-auto centres, max-w-6xl caps width, p-4 base padding,
     lg:p-8 larger padding on desktop, grid-cols-1 mobile-first,
     md:grid-cols-3 from 768px up. -->` },
    { level: 'Medium', q: "Translate these utilities to plain CSS: flex items-center justify-between gap-4 px-6 py-3 rounded-xl bg-gray-100 hover:bg-gray-200.", solution: `/* display: flex;
   align-items: center;
   justify-content: space-between;
   gap: 1rem;
   padding-left: 1.5rem; padding-right: 1.5rem;
   padding-top: 0.75rem; padding-bottom: 0.75rem;
   border-radius: 0.75rem;
   background-color: #f3f4f6;
   hover: background-color: #e5e7eb; */` },
  ],
  quiz: { q: "class='grid-cols-1 md:grid-cols-3' means what?", options: ["3 columns on mobile, 1 on desktop", "1 column by default, 3 columns from the md breakpoint (768px) up", "Always 3 columns", "1 column only exactly at md width"], answer: 1, explain: "Tailwind is mobile-first: unprefixed classes are the base, md: applies from 768px upward. So phones get 1 column, tablets/desktops get 3." },
  interview: [
    ["Why Tailwind over custom CSS?", "Utilities keep styling consistent via a design scale, avoid naming and dead-CSS problems, colocate styles with markup so components are self-contained, and ship only used CSS. Repetition is handled by extracting React components. The trade-off is longer class strings, which component extraction controls."],
    ["How does Tailwind responsive design work?", "Mobile-first prefixes: base classes for small screens, sm/md/lg/xl variants apply from those min-width breakpoints upward. grid-cols-1 md:grid-cols-3 is one column on phones, three from 768px. State variants like hover: and focus: work the same way."],
  ],
  resources: [["Tailwind CSS documentation", "https://tailwindcss.com/docs"], ["Tailwind responsive design", "https://tailwindcss.com/docs/responsive-design"]],
}),
// ===== Phase 3: React with Vite =====
topic({
  id: 'react-components-jsx', title: 'React components & JSX', level: 'Core', mins: 105,
  what: "Create a Vite React app, write components in .jsx files, master JSX rules, fragments, expressions and composition.",
  overview: "React builds UIs from components: JavaScript functions that return JSX, a syntax that looks like HTML but is JavaScript — class becomes className, attributes are camelCase, tags must close, and expressions embed with curly braces {}. Vite is the modern build tool: npm create vite scaffolds the project, npm run dev serves it with instant hot reload. Files containing JSX use the .jsx extension, components are PascalCase functions, and each file default-exports its component for import elsewhere. Composition — small components nested inside bigger ones — is how real interfaces are structured.",
  why: "This is the entry point to every React interview and job task; a shaky Hello World (imports, extensions, JSX rules) undermines confidence in everything after. Interviewers check JSX-vs-HTML differences and component thinking before hooks. Fluency here makes the rest of React learnable instead of copy-pasted.",
  usedIn: "Every MERN frontend is a tree of components: App renders Layout, Layout renders Header and pages, pages render ProductCard lists. Vite serves development and builds the production bundle deployed to Vercel/Netlify.",
  subs: [
    "Scaffold with npm create vite (React template), npm install, npm run dev, project structure",
    "Component = PascalCase function returning JSX; default export; import in parent",
    "JSX rules: one root element or fragment <>, className, camelCase attrs, self-close tags",
    "Expressions in {}: variables, ternaries, function calls; comments in JSX {/* */}",
    "Fragments <>...</> to avoid extra wrapper divs",
    "Composition: Header/ProductCard/Footer nested inside App; component files organisation",
    ".jsx vs .js files; importing CSS and images in Vite",
    "main.jsx entry: createRoot render, StrictMode awareness",
  ],
  concepts: [
    ["JSX is JavaScript", "JSX compiles to function calls creating element descriptions; it is not HTML strings. That is why class is className (class is a reserved word), for is htmlFor, style takes an object {{ color: 'red' }}, and any JavaScript expression fits inside {}. Statements like if/for do not fit directly — use ternaries, && and map instead, which the lists topic covers."],
    ["Components and composition", "A component is a reusable function returning UI; capitalised names tell React it is a component, lowercase are HTML tags. Breaking a page into Header, ProductGrid, ProductCard and Footer keeps each file small, testable and reusable. Data flows down through props (next topic); composition is structure, props are data."],
    ["Vite workflow", "Vite scaffolds, serves with hot module replacement (edits appear instantly without losing state where possible), and builds optimised static files with npm run build. src/main.jsx mounts App into index.html's root div via createRoot. Knowing this entry chain explains blank-page errors: wrong import path, component not exported, or root id mismatch."],
  ],
  code: `// Terminal:
// npm create vite@latest my-app -- --template react
// cd my-app && npm install && npm run dev

// src/components/Header.jsx
export default function Header() {
  return (
    <header className="flex items-center justify-between p-4">
      <span className="text-xl font-bold">MyShop</span>
      <nav className="flex gap-4">
        <a href="/">Home</a>
        <a href="/cart">Cart</a>
      </nav>
    </header>
  );
}

// src/components/ProductCard.jsx
export default function ProductCard() {
  const name = 'Running Shoes';
  const price = 999;
  const inStock = true;
  return (
    <article className="rounded-2xl bg-white p-4 shadow">
      <h3>{name}</h3>
      <p>Rs {price}</p>
      <p>{inStock ? 'In stock' : 'Out of stock'}</p>
      <button disabled={!inStock}>Add to cart</button>
    </article>
  );
}

// src/App.jsx - composition + fragment
import Header from './components/Header.jsx';
import ProductCard from './components/ProductCard.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl p-4">
        <h1>Products</h1>
        <ProductCard />
        <ProductCard />
      </main>
    </>
  );
}`,
  mistakes: [
    "Lowercase component names or missing default export, so React treats it as an unknown HTML tag or import fails.",
    "class instead of className, unclosed tags, or multiple root elements without a fragment.",
    "Wrong import path/extension (./components/Header vs actual folder), the classic blank page.",
  ],
  task: "Cold from terminal: scaffold a Vite React app, delete the demo content, and build App composing Header, ProductCard (twice) and Footer from separate .jsx files with correct imports/exports, expressions and a fragment. Break one import path on purpose, read the error, fix it. No tutorial open.",
  done: "You scaffold Vite, create/import/export components across .jsx files, apply JSX rules (className, fragments, {} expressions, self-closing) and compose a page — the Hello World that previously errored now comes out clean first try.",
  problems: [
    { level: 'Easy', q: "Fix the JSX: function card() { return <div class='card'><h2>Shoes</h2><img src='a.jpg'></div> } and export it correctly.", solution: `export default function Card() {
  return (
    <div className="card">
      <h2>Shoes</h2>
      <img src="a.jpg" alt="Shoes" />
    </div>
  );
}
// Fixes: PascalCase Card, className not class,
// img self-closed with alt, default export added.` },
    { level: 'Medium', q: "Build a UserBadge component file and use it in App, showing name and role from variables with a ternary for admin label.", solution: `// src/components/UserBadge.jsx
export default function UserBadge() {
  const user = { name: 'Jaimin', role: 'admin' };
  return (
    <div className="flex items-center gap-2">
      <span>{user.name}</span>
      <span>{user.role === 'admin' ? 'Admin' : 'Member'}</span>
    </div>
  );
}

// src/App.jsx
// import UserBadge from './components/UserBadge.jsx';
// export default function App() {
//   return (<><h1>Dashboard</h1><UserBadge /></>);
// }` },
  ],
  quiz: { q: "Why must a component return a single root element or fragment?", options: ["CSS requires it", "JSX compiles to one function call returning one element tree", "Browsers reject multiple roots", "It is only a style convention"], answer: 1, explain: "A function returns one value; JSX is an expression producing one element tree. Fragments group siblings without adding a DOM node." },
  interview: [
    ["What is JSX?", "A syntax extension letting you write HTML-like markup inside JavaScript. It compiles to element-creation calls, supports embedded expressions in curly braces, uses className/htmlFor and camelCase attributes, and requires closed tags and a single root or fragment."],
    ["What does Vite do in a React project?", "Vite is the dev server and build tool: it scaffolds the project, serves it with hot module replacement for instant feedback, and bundles optimised static assets for production with npm run build."],
  ],
  resources: [["React: Your first component", "https://react.dev/learn/your-first-component"], ["Vite guide", "https://vite.dev/guide/"]],
}),
topic({
  id: 'react-props-state', title: 'Props & state with useState', level: 'Core', mins: 120,
  what: "Props flow down, children, useState updates (async/batched, functional form), lifting state up, and immutable updates.",
  overview: "Props are read-only inputs a parent passes to a child component — data flows down one way, and children is a special prop for nested content. State is a component's own memory: useState returns a [value, setter] pair, and calling the setter schedules a re-render with the new value. State updates are asynchronous and batched, so reading state immediately after setting it shows the old value; functional updates setCount(c => c + 1) always work from the latest value. When siblings need shared data, state lifts up to their common parent and flows down as props with callbacks. Objects/arrays in state must be replaced immutably with spread, never mutated.",
  why: "Props vs state is the first React interview question everywhere, and state-update pitfalls (stale reads, mutation, not lifting state) cause most beginner bugs. Every interactive feature — cart, forms, toggles, filters — is props plus state arranged correctly.",
  usedIn: "ProductCard receives product props and an onAdd callback; the cart state lives in a parent (or context/store) and flows down. Quantity steppers, wishlist toggles and search filters are useState with immutable updates.",
  subs: [
    "Pass props: strings, numbers, objects, functions; destructure in parameters",
    "children prop for layout/wrapper components",
    "useState basics: initial value, setter triggers re-render, state is per-component-instance",
    "Updates are async/batched: do not read state right after setting; functional updates",
    "Multiple state variables vs one state object; updating object state with spread",
    "Immutable array state: add with spread, remove with filter, update with map",
    "Lifting state up: shared state in parent, callbacks down to children",
    "Props are read-only: never mutate props; derive values instead of duplicating state",
  ],
  concepts: [
    ["Props down, events up", "Data flows parent to child via props; children communicate back by calling callback props the parent passed (onAdd, onDelete). This one-way flow makes apps predictable: state has a single owner, and every change traces to that owner. Mutating props breaks the contract and React will not re-render correctly."],
    ["State updates and batching", "Calling setCount(count + 1) three times in one handler increments once, because count is the same snapshot value each time and updates batch. setCount(c => c + 1) three times increments three times because each functional update receives the latest queued value. State is a snapshot per render — handlers see the values from when they were created."],
    ["Immutability and lifting state", "React detects change by reference, so state objects/arrays must be new references: setUser({ ...user, name }), setItems(items.filter(...)). When two components need the same data, move the state to their nearest common parent (lifting up) and pass value + callbacks down. Duplicating the same state in two places guarantees they drift out of sync."],
  ],
  code: `import { useState } from 'react';

// Props in, callback out; children for wrapper content
function Card({ title, children }) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function QuantityStepper({ qty, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <button onClick={() => onChange(qty - 1)}>-</button>
      <span>{qty}</span>
      <button onClick={() => onChange(qty + 1)}>+</button>
    </div>
  );
}

export default function CartItem() {
  const [qty, setQty] = useState(1);          // array destructuring
  const [liked, setLiked] = useState(false);
  const [user, setUser] = useState({ name: 'Jaimin', city: 'Bhavnagar' });

  function tripleIncrement() {
    setQty(q => q + 1);   // functional: always latest
    setQty(q => q + 1);
    setQty(q => q + 1);   // total +3 (batched correctly)
  }

  return (
    <Card title="Running Shoes">
      <p>Rs {999 * qty}</p>
      <QuantityStepper qty={qty} onChange={(v) => setQty(Math.max(1, v))} />
      <button onClick={tripleIncrement}>+3</button>
      <button onClick={() => setLiked(prev => !prev)}>
        {liked ? 'Liked' : 'Like'}
      </button>
      <button onClick={() => setUser({ ...user, city: 'Pune' })}>
        Move to Pune ({user.city})
      </button>
    </Card>
  );
}`,
  mistakes: [
    "Mutating state directly (items.push, user.name =) so React does not re-render.",
    "Reading state immediately after setting it and acting on the stale value.",
    "Duplicating props into state or keeping the same state in two components instead of lifting up.",
  ],
  task: "Blank Vite app: build a cart item with qty stepper (lifted state in parent, stepper child receives qty+onChange), like toggle, and an editable user object updated immutably. Prove batching: one button doing setQty(qty+1) thrice vs functional thrice; explain the difference in a comment. All cold.",
  done: "You pass/destructure props including children and callbacks, use useState with functional updates, update object/array state immutably, lift shared state up, and explain props vs state and batching unaided.",
  problems: [
    { level: 'Easy', q: "Counter starts 0. Handler: setCount(count+1); setCount(count+1); What shows after one click, and how to make it +2?", solution: `// Shows 1: both calls use the same snapshot count (0),
// so both queue the value 1, batched into one render.
// Fix with functional updates:
setCount(c => c + 1);
setCount(c => c + 1); // each receives latest -> +2` },
    { level: 'Medium', q: "Two sibling components, SearchInput and ProductList, must share a query. Sketch the structure with lifted state.", solution: `import { useState } from 'react';

function SearchInput({ query, onQueryChange }) {
  return (
    <input value={query}
      onChange={(e) => onQueryChange(e.target.value)}
      placeholder="Search products" />
  );
}
function ProductList({ query }) {
  return <p>Showing results for: {query || 'all'}</p>;
}
export default function Shop() {
  const [query, setQuery] = useState('');   // lifted to parent
  return (
    <>
      <SearchInput query={query} onQueryChange={setQuery} />
      <ProductList query={query} />
    </>
  );
}` },
  ],
  quiz: { q: "Why setItems([...items, newItem]) instead of items.push(newItem); setItems(items)?", options: ["push is slower", "React compares references; a mutated same-reference array may not trigger re-render", "push does not work on state", "Spread sorts the array"], answer: 1, explain: "React bails out when the new state is the same reference (Object.is). A new array via spread guarantees change detection and predictable rendering." },
  interview: [
    ["Props vs state?", "Props are read-only inputs passed from parent to child; state is a component's own mutable memory managed with useState, and changing it re-renders. Data flows down as props, events flow up via callback props. Shared state lifts to the common parent."],
    ["Why are state updates asynchronous?", "React batches updates within an event for performance and re-renders once with the new snapshot. The state variable in the current handler still holds the old value, so dependent updates should use the functional form setCount(c => c + 1)."],
  ],
  resources: [["React: Passing props to a component", "https://react.dev/learn/passing-props-to-a-component"], ["React: State, a component's memory", "https://react.dev/learn/state-a-components-memory"]],
}),
topic({
  id: 'react-events-forms', title: 'Events & controlled forms', level: 'Core', mins: 105,
  what: "onClick/onChange handlers, controlled vs uncontrolled inputs, submit with preventDefault, validation, one state object for many fields.",
  overview: "React events use camelCase props — onClick, onChange, onSubmit — receiving handler functions (not calls) and a synthetic event object with target/value. A controlled input's value comes from state and updates via onChange, making React the single source of truth: validation, formatting and disabling submit become trivial. Uncontrolled inputs manage their own DOM value, read via refs or FormData when needed. Form submission must preventDefault to stop page reload, then validate and send data. Multiple fields are usually one state object updated with a computed key from e.target.name.",
  why: "Login, signup, checkout, search — every MERN product surface is forms and events, and controlled components are a guaranteed interview topic. Passing handler() instead of handler, and uncontrolled/controlled confusion, are classic live-coding failures.",
  usedIn: "Auth forms POST controlled state to Express, search inputs filter as you type, quantity/select controls update cart state. Validation messages, loading-disabled submit buttons and error display all depend on controlled state.",
  subs: [
    "Event handlers: onClick={fn} not fn(); inline arrow when passing arguments",
    "Event object: e.target.value/name/checked; keyboard events awareness",
    "Controlled inputs: value from state + onChange updating state",
    "Controlled checkbox (checked), select, textarea differences",
    "Uncontrolled inputs and when they are acceptable (file inputs, simple forms)",
    "Form onSubmit with preventDefault; submit button type discipline",
    "One state object for many fields with computed-key update [e.target.name]",
    "Validation: error state, messages per field, disabling submit while invalid/loading",
  ],
  concepts: [
    ["Controlled components", "In a controlled input, React state owns the value: value={email} onChange={e => setEmail(e.target.value)}. Every keystroke round-trips through state, so you can validate, transform (trim/lowercase), show counts, or disable submit live. Forgetting onChange makes the input read-only — a famous beginner bug with a clear console warning."],
    ["Handler references vs calls", "onClick={handleClick} passes the function for React to call later; onClick={handleClick()} calls it during render and passes the return value. To pass an argument, wrap: onClick={() => deleteItem(id)}. This is the callback rule from plain JavaScript applied to JSX."],
    ["One-object form state", "A single form state object with a generic handler scales to any field count: const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value }). Each input needs a name matching its state key. Checkboxes use e.target.checked instead of value. Errors live in a parallel object keyed the same way."],
  ],
  code: `import { useState } from 'react';

export default function SignupForm() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value })); // computed key
  }

  function validate() {
    const next = {};
    if (form.name.trim().length < 3) next.name = 'Name too short';
    if (!form.email.includes('@')) next.email = 'Invalid email';
    if (form.password.length < 8) next.password = 'Min 8 characters';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();                 // stop page reload
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Signup failed');
      console.log('Registered:', data);
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} />
      </label>
      {errors.name && <p role="alert">{errors.name}</p>}
      <label>
        Email
        <input name="email" type="email" value={form.email}
               onChange={handleChange} />
      </label>
      {errors.email && <p role="alert">{errors.email}</p>}
      <label>
        Password
        <input name="password" type="password" value={form.password}
               onChange={handleChange} />
      </label>
      {errors.password && <p role="alert">{errors.password}</p>}
      {errors.form && <p role="alert">{errors.form}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? 'Creating account...' : 'Sign up'}
      </button>
    </form>
  );
}`,
  mistakes: [
    "onClick={fn()} invoking during render instead of onClick={fn} or an arrow wrapper.",
    "Controlled input without onChange (read-only) or value undefined flipping controlled/uncontrolled warnings.",
    "Forgetting preventDefault, reloading the page and losing all state on submit.",
  ],
  task: "Blank component: build a controlled signup form (name/email/password/city select/terms checkbox) with one state object and generic handler, per-field validation errors, submit that preventDefaults, simulates an API call with loading-disabled button, and shows a success/error message. Cold, no copying the example above.",
  done: "You wire handlers correctly with arguments, build controlled inputs of all types, manage multi-field form state with computed keys, validate with error display, and explain controlled vs uncontrolled unaided.",
  problems: [
    { level: 'Easy', q: "A delete button per row must call deleteItem(id). Write the onClick correctly and explain the wrong version.", solution: `// Correct: arrow wrapper defers the call until click
// <button onClick={() => deleteItem(item.id)}>Delete</button>
//
// Wrong: onClick={deleteItem(item.id)} calls deleteItem during
// render for every row and passes its return value as handler.` },
    { level: 'Medium', q: "Extend a generic form handler to support a checkbox field correctly.", solution: `function handleChange(e) {
  const { name, type, value, checked } = e.target;
  setForm(prev => ({
    ...prev,
    [name]: type === 'checkbox' ? checked : value,
  }));
}
// Input: <input type="checkbox" name="terms"
//          checked={form.terms} onChange={handleChange} />` },
  ],
  quiz: { q: "An input has value={email} but no onChange. What happens?", options: ["It works normally", "It becomes effectively read-only; typing does not change it", "React crashes", "It becomes uncontrolled automatically"], answer: 1, explain: "Controlled value is fixed by state; without onChange updating state, keystrokes cannot change the displayed value. React warns about this in the console." },
  interview: [
    ["Controlled vs uncontrolled components?", "Controlled inputs get their value from React state and update via onChange, making React the source of truth for validation and formatting. Uncontrolled inputs keep value in the DOM, read on demand via refs/FormData. I default to controlled for forms needing validation or live feedback."],
    ["How do you handle a form with many fields?", "One state object keyed by field name, one generic change handler using a computed key from e.target.name (checked for checkboxes), a parallel errors object, and onSubmit with preventDefault, validation, then the API call with loading state."],
  ],
  resources: [["React: Responding to events", "https://react.dev/learn/responding-to-events"], ["React: input component reference", "https://react.dev/reference/react-dom/components/input"]],
}),
topic({
  id: 'react-lists-conditional', title: 'Lists, keys & conditional rendering', level: 'Core', mins: 90,
  what: "Rendering lists with map, key rules that prevent subtle bugs, && / ternary / early-return conditionals, and empty states.",
  overview: "Lists render by mapping data arrays to elements: products.map(p => <ProductCard key={p.id} {...p} />). Keys give each item a stable identity so React can track additions, removals and reordering efficiently and preserve per-item state correctly; array index as key breaks when items reorder or delete from the middle. Conditional rendering chooses what to show with && for show/hide, ternary for either/or, and early returns for loading/error/empty screens. Professional UIs always design the empty state ('No products found') instead of a blank area.",
  why: "Rendering API lists is the core of every MERN frontend and a live-coding staple. Key misuse causes real bugs — wrong input values after deletion, lost component state — and interviewers probe exactly this. Conditional rendering patterns are asked directly and used in every component.",
  usedIn: "Product grids, cart rows, order history, admin tables and comment threads are mapped lists with database IDs as keys. Loading spinners, error banners, empty carts and admin-only buttons are conditional rendering.",
  subs: [
    "Map data to components/elements; implicit vs explicit return in map callbacks",
    "Keys: stable unique IDs from data; why index keys break on reorder/delete",
    "Passing item data as props from map; spreading props awareness",
    "&& conditional: show when truthy; the stray-0 pitfall and Boolean guard",
    "Ternary either/or rendering; avoid deeply nested ternaries, extract variables/components",
    "Early returns for loading/error/empty before main JSX",
    "Empty states and result counts for filtered lists",
    "Filtering/sorting before mapping without mutating original data",
  ],
  concepts: [
    ["Keys and identity", "React uses keys to match list items between renders. Stable IDs (MongoDB _id) keep each row's state attached to the right data when items are inserted, deleted or sorted. Index keys tie state to position instead, so deleting the first row shifts every row's state up — inputs show wrong values. Index is acceptable only for static, never-reordered lists."],
    ["Conditional patterns", "condition && <Banner/> renders when truthy, but if condition is 0 it renders 0 — guard with count > 0 && ... or a ternary. Ternary handles either/or (logged in ? Logout : Login). Early returns keep the main JSX clean: if loading return spinner; if error return message; then render data. Choosing the clearest pattern per case is a readability skill reviewers judge."],
    ["Derive, do not duplicate", "Filtered/sorted lists should be computed during render from source data (const visible = products.filter(...)) rather than stored as separate state that must be kept in sync. Sorting needs a copy ([...products].sort(...)) to avoid mutating props/state. Derived data is always consistent by construction."],
  ],
  code: `import { useState } from 'react';

const PRODUCTS = [
  { id: 'p1', name: 'Shoes', price: 999, inStock: true },
  { id: 'p2', name: 'Watch', price: 1499, inStock: false },
  { id: 'p3', name: 'Bag', price: 499, inStock: true },
];

export default function ProductList({ loading, error }) {
  const [query, setQuery] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);

  if (loading) return <p>Loading products...</p>;       // early return
  if (error) return <p role="alert">Error: {error}</p>; // early return

  const visible = PRODUCTS
    .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    .filter(p => !onlyInStock || p.inStock);

  return (
    <section>
      <input value={query} onChange={e => setQuery(e.target.value)}
             placeholder="Search products" />
      <label>
        <input type="checkbox" checked={onlyInStock}
               onChange={e => setOnlyInStock(e.target.checked)} />
        In stock only
      </label>

      {visible.length === 0 ? (
        <p>No products found. Try a different search.</p>  // empty state
      ) : (
        <ul>
          {visible.map(product => (
            <li key={product.id}>
              {product.name} - Rs {product.price}
              {!product.inStock && <span> (Out of stock)</span>}
              {product.price > 1000 ? <span> Premium</span> : null}
            </li>
          ))}
        </ul>
      )}
      <p>{visible.length} product(s)</p>
    </section>
  );
}`,
  mistakes: [
    "Using array index as key for deletable/reorderable lists, corrupting per-row state.",
    "{count && <p>...</p>} rendering a stray 0 when count is zero.",
    "Storing filtered results in state and syncing manually instead of deriving during render.",
  ],
  task: "Blank component: product list with search filter, in-stock toggle, sort-by-price (on a copy), stable ID keys, delete-row button proving state stays with correct rows, empty state, and loading/error early returns driven by props. Test deleting the first row while a row input holds text.",
  done: "You map lists with stable keys and explain index-key bugs, choose &&/ternary/early-return appropriately avoiding the 0 pitfall, derive filtered/sorted data, and always render an empty state.",
  problems: [
    { level: 'Easy', q: "Render todos [{id, text, done}] as list items, striking through done items, with 'All done' message when list is empty.", solution: `function TodoList({ todos }) {
  if (todos.length === 0) return <p>All done. Nothing pending.</p>;
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}
            style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
          {todo.text}
        </li>
      ))}
    </ul>
  );
}` },
    { level: 'Medium', q: "Why does {items.length && <List/>} sometimes render 0, and give two fixes?", solution: `// && returns the left value when falsy. items.length is 0,
// which React renders as the text '0'.
// Fix 1: {items.length > 0 && <List />}
// Fix 2: {items.length ? <List /> : <p>Empty</p>}
// Both ensure a boolean/element result, never a bare 0.` },
  ],
  quiz: { q: "Best key for cart rows that can be deleted and reordered?", options: ["Array index", "Product/database ID", "Math.random() each render", "Item name if duplicates exist"], answer: 1, explain: "Stable unique IDs preserve row identity/state across deletions and reordering. Index ties state to position; random keys remount everything every render." },
  interview: [
    ["Why do lists need keys and why not index?", "Keys give items stable identity so React can reconcile additions, deletions and reordering while preserving per-item state and DOM efficiently. Index keys attach state to position, so deleting or reordering shifts state to the wrong rows. Use data IDs; index only for static lists."],
    ["How do you conditionally render in React?", "&& for show/hide with a boolean guard, ternary for either/or, and early returns for loading/error/empty screens. I avoid nested ternaries by extracting variables or components, and always design an empty state."],
  ],
  resources: [["React: Rendering lists", "https://react.dev/learn/rendering-lists"], ["React: Conditional rendering", "https://react.dev/learn/conditional-rendering"]],
}),
topic({
  id: 'react-useeffect-fetch', title: 'useEffect & data fetching', level: 'Core', mins: 120,
  what: "Effect timing, the dependency array, cleanup, fetching in effects with loading/error, race awareness, StrictMode double-invoke.",
  overview: "useEffect synchronises a component with external systems — fetching data, subscriptions, timers, document title — running after render. The dependency array controls re-runs: no array means every render, empty array means once after mount, listed values mean re-run when they change. The cleanup function runs before re-running and on unmount, cancelling subscriptions/timers and ignoring stale fetch results. Fetching in an effect manages loading/error/data states and must handle race conditions where a slow earlier response overwrites a newer one. In development, StrictMode double-invokes effects to expose missing cleanup — not a bug in your code.",
  why: "useEffect is the most misunderstood hook and a top interview topic: dependency arrays, cleanup and infinite loops are asked constantly. Every MERN page fetches on mount or on param change; wrong dependencies cause stale data or request storms in production.",
  usedIn: "Product pages fetch by route ID, dashboards load orders on mount, search effects debounce queries, sockets/timers subscribe and clean up. Loading/error/empty states around these fetches define perceived quality.",
  subs: [
    "What effects are for (external sync) vs what belongs in render/handlers",
    "Dependency array: none vs [] vs [id, query]; exhaustive-deps lint awareness",
    "Fetch in effect: async inner function, loading/error/data states",
    "Cleanup function: clearInterval, unsubscribe, ignore-flag/AbortController for fetch",
    "Race conditions: slow response overwriting newer; ignore stale results",
    "Infinite loops: setting state in effect without proper dependencies",
    "StrictMode double-invoke in development and why production differs",
    "Effects vs event handlers: user actions belong in handlers, not effects",
  ],
  concepts: [
    ["Dependencies and stale values", "An effect closure captures values from the render when it was created. If it uses an id prop but id is not in dependencies, it keeps fetching the old id — stale closure bug. Listing every reactive value used inside is the rule; the ESLint exhaustive-deps rule enforces it. Empty array is a deliberate 'run once on mount', not a default to silence warnings."],
    ["Cleanup and races", "Cleanup runs before the effect re-runs and on unmount: clear timers, remove listeners, abort fetches. For fetch races, an ignore flag (let ignore = false; cleanup sets true; only set state if not ignore) or AbortController prevents an out-of-date response overwriting current data and setting state on unmounted components."],
    ["StrictMode double effects", "In development, React StrictMode mounts, unmounts and remounts components once, running effects twice to surface missing cleanup. Seeing two network requests in dev is expected; production runs once. The fix for real issues is proper cleanup/idempotent effects, not removing StrictMode."],
  ],
  code: `import { useEffect, useState } from 'react';

export default function ProductPage({ productId }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;               // race-condition guard
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          'http://localhost:5000/api/products/' + productId
        );
        if (!res.ok) throw new Error('Failed: ' + res.status);
        const data = await res.json();
        if (!ignore) setProduct(data);   // ignore stale response
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };     // cleanup on change/unmount
  }, [productId]);                       // re-run when id changes

  // Timer with cleanup
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  if (loading) return <p>Loading product...</p>;
  if (error) return <p role="alert">Error: {error}</p>;
  if (!product) return <p>Product not found.</p>;
  return (
    <article>
      <h1>{product.name}</h1>
      <p>Rs {product.price}</p>
      <p>On page for {seconds}s</p>
    </article>
  );
}`,
  mistakes: [
    "Missing dependencies causing stale data, or no dependency array causing fetch on every render/infinite loop.",
    "No cleanup for timers/subscriptions/fetches, leaking and setting state after unmount.",
    "Putting user-action logic (submit, click) in effects instead of event handlers.",
  ],
  task: "Blank component: fetch a product/user by ID prop with loading/error/data, ignore-flag cleanup and correct dependencies; add a seconds timer with cleanup; change the ID rapidly and confirm no stale overwrite; observe StrictMode double-fetch in dev Network tab and explain it in a comment.",
  done: "You write fetch effects with correct dependencies, cleanup and race guards, manage loading/error states, avoid infinite loops, and explain StrictMode double-invoke and effects-vs-handlers unaided.",
  problems: [
    { level: 'Easy', q: "An effect fetching /api/users/ID uses userId but has [] dependencies. What bug occurs when userId changes, and the fix?", solution: `// Bug: effect ran once with the first userId; when the prop
// changes the effect does not re-run, so stale user data shows.
// Fix: list the dependency so it re-runs on change:
// useEffect(() => { fetchUser(userId); }, [userId]);
// Plus cleanup/ignore flag so a slow old response cannot
// overwrite the new user's data.` },
    { level: 'Medium', q: "Write a useEffect that sets document.title from a count state and restores the original title on unmount.", solution: `useEffect(() => {
  const original = document.title;
  document.title = 'Cart (' + count + ')';
  return () => { document.title = original; };
}, [count]);
// Runs after render whenever count changes; cleanup restores
// the previous title before re-run and on unmount.` },
  ],
  quiz: { q: "In development your fetch effect fires twice. Most likely cause?", options: ["A bug in fetch", "React StrictMode double-invoking effects to expose missing cleanup", "The dependency array is ignored", "Vite duplicates requests"], answer: 1, explain: "StrictMode intentionally mounts/unmounts/remounts in development. Production fires once. Ensure cleanup makes the effect safe to re-run." },
  interview: [
    ["Explain useEffect dependencies and cleanup.", "The effect runs after render; dependencies list reactive values it uses, and it re-runs when they change — empty array means mount only. Cleanup runs before re-running and on unmount to cancel timers, subscriptions and stale fetches. Missing dependencies cause stale closures; missing cleanup causes leaks and race bugs."],
    ["How do you fetch data in React without a library?", "In useEffect with an async inner function, loading/error/data states, response.ok checking, correct dependencies, and an ignore flag or AbortController in cleanup to prevent race conditions and set-state-after-unmount. For larger apps I would use RTK Query or React Query for caching."],
  ],
  resources: [["React: Synchronizing with effects", "https://react.dev/learn/synchronizing-with-effects"], ["React: useEffect reference", "https://react.dev/reference/react/useEffect"]],
}),
topic({
  id: 'react-hooks-advanced', title: 'useRef, useMemo & useCallback', level: 'Advanced', mins: 105,
  what: "Refs vs state, DOM refs for focus/scroll, and memoisation with useMemo/useCallback/React.memo — only when it actually helps.",
  overview: "useRef holds a mutable value that persists across renders without triggering re-renders: DOM element references for focus/scroll/measurement, timer IDs, previous values. Changing ref.current never re-renders, unlike state. useMemo caches an expensive computed value between renders until dependencies change; useCallback caches a function identity, mainly so memoised children do not re-render unnecessarily. React.memo wraps a component to skip re-rendering when props are unchanged. Memoisation has costs and complexity — it helps with genuinely expensive computation or large lists, and is pointless or harmful sprinkled everywhere.",
  why: "Interviewers ask refs vs state and when memoisation helps to separate measured optimisation from cargo-culting. Focus management, scroll-to-error and timer handling need refs in real forms; unnecessary memoisation is a code-review smell senior developers flag.",
  usedIn: "Search inputs auto-focus via ref, checkout scrolls to the first error field, intervals store IDs in refs, large product lists memoise filtering/sorting, and stable callbacks keep memoised row components from re-rendering.",
  subs: [
    "useRef basics: { current } object, persists, mutation does not re-render",
    "DOM refs: ref={inputRef}, focus(), scrollIntoView(), measuring size awareness",
    "Refs for timer IDs, previous value, render count (non-UI mutable data)",
    "Ref vs state decision rule: does the UI need to re-render when it changes?",
    "useMemo for expensive derived data (filter/sort large lists) with dependencies",
    "useCallback for stable function identity passed to memoised children",
    "React.memo: skip re-render when props shallow-equal; when it fails (new object props)",
    "Measuring before optimising: React DevTools Profiler awareness",
  ],
  concepts: [
    ["Refs vs state", "State is for values the UI displays: changing it re-renders. Refs are for values the component must remember but not display directly: DOM nodes, timer IDs, previous props. Writing ref.current during render is discouraged; read/write it in effects and handlers. If you find yourself forcing updates after ref changes, it should have been state."],
    ["Memoisation economics", "useMemo/useCallback store values and compare dependencies each render — not free. They pay off when computation is expensive (sorting thousands of rows), or when identity stability prevents costly child re-renders via React.memo. For cheap calculations and non-memoised children they add complexity with zero benefit. Correct dependencies matter as much as in useEffect."],
    ["React.memo and prop identity", "React.memo shallow-compares props; a new object/array/function prop each render defeats it. That is the legitimate useCallback/useMemo pairing: stabilise props passed to a memoised expensive child. Without measuring, memoising everything is premature optimisation."],
  ],
  code: `import { memo, useCallback, useMemo, useRef, useState } from 'react';

const ProductRow = memo(function ProductRow({ product, onAdd }) {
  console.log('render row', product.id);
  return (
    <li>
      {product.name} - Rs {product.price}
      <button onClick={() => onAdd(product.id)}>Add</button>
    </li>
  );
});

export default function Shop({ products }) {
  const [query, setQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const searchRef = useRef(null);        // DOM ref
  const timerRef = useRef(null);         // mutable, no re-render

  // Expensive-ish derivation memoised on real dependencies
  const visible = useMemo(() => {
    return products
      .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => a.price - b.price);
  }, [products, query]);

  // Stable identity so memoised rows skip re-render
  const handleAdd = useCallback((id) => {
    setCartCount(c => c + 1);
    console.log('added', id);
  }, []);

  function focusSearch() {
    searchRef.current?.focus();          // imperative DOM via ref
  }
  function startReminder() {
    timerRef.current = setTimeout(() => alert('Still shopping?'), 60000);
  }
  function stopReminder() {
    clearTimeout(timerRef.current);
  }

  return (
    <section>
      <input ref={searchRef} value={query}
             onChange={e => setQuery(e.target.value)}
             placeholder="Search" />
      <button onClick={focusSearch}>Focus search</button>
      <p>Cart: {cartCount}</p>
      <ul>
        {visible.map(p => (
          <ProductRow key={p.id} product={p} onAdd={handleAdd} />
        ))}
      </ul>
      <button onClick={startReminder}>Remind me</button>
      <button onClick={stopReminder}>Cancel reminder</button>
    </section>
  );
}`,
  mistakes: [
    "Storing UI-displayed values in refs, then wondering why the screen does not update.",
    "Memoising everything by default, adding dependency bugs for no measured benefit.",
    "React.memo defeated by inline object/function props recreated every render.",
  ],
  task: "Blank component: search input focused on mount via ref, scroll-to-error on invalid submit, timer ID in ref with start/stop, memoised filtered+sorted list, and a memoised row with useCallback handler. Use console logs to prove rows skip re-render, then remove useCallback and observe the difference.",
  done: "You choose ref vs state correctly, use DOM refs for focus/scroll, apply useMemo/useCallback/React.memo with correct dependencies only where justified, and explain memoisation trade-offs unaided.",
  problems: [
    { level: 'Easy', q: "Track previous count value with a ref and display current and previous.", solution: `import { useEffect, useRef, useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const prevRef = useRef(0);
  useEffect(() => { prevRef.current = count; }, [count]);
  return (
    <div>
      <p>Current: {count}, Previous: {prevRef.current}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
    </div>
  );
}` },
    { level: 'Medium', q: "A memoised child re-renders every time despite React.memo. Parent passes style={{color:'red'}} and onClick={() => save(id)}. Why, and fixes?", solution: `// Inline object and arrow create NEW references every render,
// so shallow prop comparison fails and memo does nothing.
// Fixes: move static style outside the component or useMemo it;
// stabilise the handler with useCallback([id]); or accept the
// re-render if the child is cheap - memoisation must be earned.` },
  ],
  quiz: { q: "Changing ref.current triggers a re-render?", options: ["Yes, like state", "No, refs persist without re-rendering", "Only for DOM refs", "Only in StrictMode"], answer: 1, explain: "Refs are mutable containers outside the render cycle. That is their purpose for DOM nodes and timer IDs; displayed values belong in state." },
  interview: [
    ["useRef vs useState?", "State changes re-render and suit displayed values. Refs persist a mutable current value without re-rendering, suiting DOM access, timer IDs and previous values. Decision rule: if the UI must update when it changes, use state; otherwise ref."],
    ["When do useMemo/useCallback actually help?", "useMemo for genuinely expensive computations repeated across renders; useCallback to keep function identity stable for memoised children or effect dependencies. Both cost memory and dependency management, so I measure first and avoid memoising cheap work."],
  ],
  resources: [["React: Referencing values with refs", "https://react.dev/learn/referencing-values-with-refs"], ["React: useMemo reference", "https://react.dev/reference/react/useMemo"]],
}),
topic({
  id: 'react-custom-hooks', title: 'Custom hooks', level: 'Advanced', mins: 105,
  what: "Extract reusable logic into useFetch/useLocalStorage-style hooks, rules of hooks, and naming that communicates intent.",
  overview: "Custom hooks package stateful logic — fetching, localStorage sync, debounced search, window size, form handling — into reusable functions starting with use, callable from any component. They compose built-in hooks (useState, useEffect, useRef) and return values/functions like built-ins do. Each component calling a custom hook gets its own independent state; hooks share logic, not state (sharing state needs context/store). The rules of hooks apply: call hooks only at the top level of components/custom hooks, never in conditions, loops or nested functions, so React's call order stays stable.",
  why: "Writing a custom hook is a favourite practical interview task and the mark of code that scales: logic reused instead of copy-pasted across pages. Rules-of-hooks violations cause baffling bugs interviewers test for directly.",
  usedIn: "MERN apps extract useAuth, useCart, useFetch/useProducts, useDebounce for search, useLocalStorage for theme/cart persistence. Every page reuses them, and testing logic separate from UI becomes possible.",
  subs: [
    "Hook = function starting with use, calling other hooks, returning values",
    "Rules of hooks: top level only, no conditions/loops/nested functions; lint plugin",
    "Extract useLocalStorage: state synced to localStorage with JSON",
    "Extract useFetch: url in, { data, loading, error } out, cleanup/ignore flag",
    "useDebounce for search input: delayed value via setTimeout cleanup",
    "Each caller gets independent state; sharing state needs context/store",
    "Naming and API design: return object vs array, options parameters",
    "Composing hooks inside hooks (useFetch inside useProducts)",
  ],
  concepts: [
    ["Logic reuse, not state sharing", "Two components calling useLocalStorage('theme') each get their own state instance synchronised to the same storage key, but they do not live-sync with each other automatically. Custom hooks share the recipe; context or a store shares the actual state. Confusing these causes 'why did the other component not update' bugs."],
    ["Rules of hooks", "React tracks hooks by call order per component, so hooks must run unconditionally in the same order every render: top level only, never inside if/loops/callbacks, and only in components or custom hooks. The eslint-plugin-react-hooks catches violations. Conditional logic goes inside the hook/effect, not around the hook call."],
    ["Designing hook APIs", "Return an object { data, loading, error } when values are named and optional; return an array [value, setter] for useState-like pairs. Accept configuration as parameters with sensible defaults. A good hook hides effect/cleanup complexity behind a small, obvious interface."],
  ],
  code: `import { useEffect, useState } from 'react';

// useLocalStorage: state persisted across reloads
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full/unavailable: app keeps working in memory
    }
  }, [key, value]);
  return [value, setValue];
}

// useFetch: data/loading/error with race guard
export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed: ' + res.status);
        const json = await res.json();
        if (!ignore) setData(json);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [url]);

  return { data, loading, error };
}

// useDebounce: delayed value for search
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

// Usage in a component:
// const [theme, setTheme] = useLocalStorage('theme', 'light');
// const { data: products, loading, error } = useFetch('/api/products');
// const debouncedQuery = useDebounce(query, 300);`,
  mistakes: [
    "Calling hooks conditionally or in loops, breaking call order and crashing React.",
    "Expecting custom hooks to share state between components without context/store.",
    "Naming a plain utility useSomething when it calls no hooks, confusing readers and lint rules.",
  ],
  task: "Blank hooks file: write useLocalStorage, useFetch and useDebounce from memory, then a component using all three (persisted theme toggle, fetched list, debounced search filter). Deliberately call a hook inside an if once, read the lint/runtime error, and fix it.",
  done: "You extract stateful logic into well-named custom hooks with clean APIs, obey rules of hooks, compose hooks, and explain logic-sharing vs state-sharing unaided.",
  problems: [
    { level: 'Medium', q: "Write useToggle(initial) returning [value, toggle, setTrue, setFalse] with stable callbacks awareness.", solution: `import { useCallback, useState } from 'react';

export function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue(v => !v), []);
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  return [value, toggle, setTrue, setFalse];
}` },
    { level: 'Easy', q: "Why is this illegal and how to fix: if (isLoggedIn) { const [user, setUser] = useState(null); }", solution: `// Hooks must run unconditionally in the same order every
// render. A conditional hook changes call order when
// isLoggedIn flips, corrupting React's hook tracking.
// Fix: always call the hook at top level; condition the
// VALUE or effect inside instead:
// const [user, setUser] = useState(null);
// useEffect(() => { if (isLoggedIn) loadUser(); }, [isLoggedIn]);` },
  ],
  quiz: { q: "Two components call useCounter() custom hook. Do they share the count?", options: ["Yes, hooks share state globally", "No, each call gets independent state; hooks share logic", "Only if named identically", "Only in StrictMode"], answer: 1, explain: "Custom hooks reuse logic; each component instance has its own state. Sharing actual state requires context or a store like Redux/Zustand." },
  interview: [
    ["What are the rules of hooks?", "Call hooks only at the top level of React components or custom hooks — never in conditions, loops or nested functions — so call order is identical every render. React tracks hooks by order, and the ESLint plugin enforces the rules."],
    ["Why write custom hooks?", "To extract and reuse stateful logic — fetching, localStorage sync, debouncing, auth — behind a clean API instead of duplicating effects across components. Each caller gets independent state; shared state still needs context or a store."],
  ],
  resources: [["React: Reusing logic with custom hooks", "https://react.dev/learn/reusing-logic-with-custom-hooks"], ["React: Rules of hooks", "https://react.dev/reference/rules/rules-of-hooks"]],
}),
topic({
  id: 'react-context', title: 'Context API', level: 'Advanced', mins: 105,
  what: "createContext/provider/useContext for auth and theme, context vs prop drilling, and the re-render caveat.",
  overview: "Context passes data through the component tree without threading props through every intermediate level — prop drilling. You create a context, wrap a subtree in its Provider with a value, and any descendant reads it with useContext. Classic uses are authentication (current user, login/logout), theme, language and cart for small apps. The caveat: when the provider value changes, every consumer re-renders, so frequently-changing large state in one context can hurt performance; splitting contexts and memoising the value help. Context is dependency injection for the tree, not a full state-management library.",
  why: "Auth/theme context appears in nearly every MERN app and interview: 'how do you avoid prop drilling' expects context (or a store) with honest trade-offs. Your resume-level apps need a working AuthContext for protected routes and navbar user state.",
  usedIn: "AuthProvider wraps the app supplying user/token/login/logout; Navbar, profile and protected routes consume it. ThemeProvider supplies dark/light. Small carts live in context before graduating to Redux/Zustand.",
  subs: [
    "Prop drilling problem: passing through components that do not use the data",
    "createContext, Provider value, useContext consumption",
    "Custom hook wrapper useAuth() with missing-provider error guard",
    "Auth context: user state, login/logout, token persistence awareness",
    "Theme context with toggle persisted via useLocalStorage hook",
    "Provider placement: wrap only the subtree that needs it",
    "Re-render caveat: all consumers update on value change; memoise value, split contexts",
    "Context vs Redux/Zustand: frequency of updates, devtools, complexity trade-offs",
  ],
  concepts: [
    ["How context flows", "Provider value is available to every descendant; useContext reads the nearest provider above. No intermediate component needs to know or forward anything. If no provider exists, the default value from createContext is used — a custom hook guard throwing a clear error prevents silent undefined bugs."],
    ["Re-render behaviour", "Context is not selective: any consumer re-renders when the provider value identity changes, even if it uses only part of it. Memoising the value object with useMemo and splitting fast-changing state from stable actions into separate contexts reduces waste. For high-frequency global state, external stores (Redux/Zustand) with selectors are better tools."],
    ["Context is not state management", "Context transports a value; useState/useReducer still owns and updates it. It suits low-frequency global data (auth, theme, locale). Complex shared state with many actions, caching or devtools needs Redux Toolkit; server data needs RTK Query/React Query. Choosing appropriately is the interview point."],
  ],
  code: `import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
      return null;
    }
  });

  const login = useCallback((userData, token) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }, []);

  const value = useMemo(
    () => ({ user, isLoggedIn: Boolean(user), login, logout }),
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}

// App: wrap once near the root
// <AuthProvider><AppRoutes /></AuthProvider>

// Any descendant, no prop drilling:
// function Navbar() {
//   const { user, isLoggedIn, logout } = useAuth();
//   return isLoggedIn
//     ? <button onClick={logout}>Logout {user.name}</button>
//     : <a href="/login">Login</a>;
// }`,
  mistakes: [
    "One giant context for all app state, re-rendering every consumer on any change.",
    "Forgetting the Provider, then debugging undefined context values.",
    "New value object every render without useMemo, defeating consumer memoisation.",
  ],
  task: "Blank files: build AuthContext with provider + useAuth guard, login/logout persisting to localStorage, Navbar consuming it, and a ThemeContext toggle. Prove a deeply nested component reads auth with zero props passed through intermediates.",
  done: "You create providers/consumers with a guarded custom hook, build auth/theme contexts cold, place providers correctly, and explain prop drilling, re-render caveats and context-vs-store trade-offs.",
  problems: [
    { level: 'Easy', q: "Write a ThemeContext with theme state and toggleTheme, plus useTheme guard hook.", solution: `import { createContext, useContext, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const value = useMemo(() => ({
    theme,
    toggleTheme: () => setTheme(t => (t === 'light' ? 'dark' : 'light')),
  }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}` },
    { level: 'Medium', q: "Every consumer re-renders when cart count changes, even theme-only components in the same context. Diagnose and fix.", solution: `// One context holding cart + theme means any value change
// re-renders ALL consumers, including theme-only ones.
// Fixes: split into CartContext and ThemeContext; memoise
// provider values with useMemo; keep provider scope narrow.
// For high-frequency selective updates, use Zustand/Redux
// selectors instead of context.` },
  ],
  quiz: { q: "When provider value changes, which consumers re-render?", options: ["Only those using the changed field", "All components consuming that context", "None until refresh", "Only direct children"], answer: 1, explain: "Context has no selectors: every consumer of that context re-renders on value change. Split contexts and memoise values to limit impact." },
  interview: [
    ["Context API vs prop drilling vs Redux?", "Prop drilling threads data through intermediates that do not use it. Context injects values to any descendant, ideal for auth/theme/locale with infrequent updates. Redux adds structured actions, selectors, devtools and middleware for complex/high-frequency shared state. I choose by update frequency and complexity, not habit."],
    ["Context performance caveats?", "All consumers re-render when the provider value changes. I memoise the value, split unrelated state into separate contexts, scope providers narrowly, and move high-frequency state to a selector-based store when needed."],
  ],
  resources: [["React: Passing data deeply with context", "https://react.dev/learn/passing-data-deeply-with-context"], ["React: useContext reference", "https://react.dev/reference/react/useContext"]],
}),
topic({
  id: 'react-router', title: 'React Router', level: 'Core', mins: 105,
  what: "Routes, Link/NavLink, useParams, useNavigate, nested layout routes, and the protected-route pattern for auth pages.",
  overview: "React Router turns a single-page app into navigable pages without full reloads: BrowserRouter wraps the app, Routes/Route map URL paths to components, Link/NavLink navigate client-side (NavLink knows when it is active for styling). Dynamic segments like /products/:id are read with useParams, programmatic navigation (after login, after checkout) uses useNavigate, and query strings use useSearchParams. Nested routes with a Layout component and Outlet share headers/sidebars across pages. Protected routes wrap private pages, checking auth context and redirecting to login with Navigate.",
  why: "Every MERN frontend has routing; interviewers ask SPA routing, params, protected routes and Link vs anchor. Your portfolio/projects need clean URLs, product detail pages by ID and auth-guarded dashboards — this topic delivers all three.",
  usedIn: "Storefront: home, product list, /products/:id detail, cart, checkout, login, dashboard. Admin panels nest routes under a sidebar layout. Post-login redirects and 404 catch-all routes complete the pattern.",
  subs: [
    "Install react-router-dom; BrowserRouter, Routes, Route basics",
    "Link vs <a>: client navigation without reload; NavLink active styling",
    "Dynamic routes /products/:id with useParams; useSearchParams for ?query",
    "useNavigate for programmatic redirects after login/submit; navigate(-1) back",
    "Nested routes + Layout with Outlet (shared header/sidebar)",
    "Index routes, catch-all path='*' 404 page",
    "ProtectedRoute pattern with auth context + Navigate to /login",
    "Scroll restoration and route-based code splitting awareness",
  ],
  concepts: [
    ["SPA routing model", "The URL changes and React swaps components, but the page never reloads and state survives. Link renders an anchor that intercepts clicks; a plain <a href> forces full reload and loses app state. The server must serve index.html for unknown paths in production (SPA fallback) or deep links 404 — a deployment point worth stating."],
    ["Params, search params, navigation", "useParams reads path segments (/products/:id) for detail pages and data fetching dependencies. useSearchParams manages ?q=shoes&page=2 shareable filter state. useNavigate handles imperative moves after actions; Navigate component handles declarative redirects in render, as in protected routes."],
    ["Layouts and protection", "A Layout route renders shared chrome plus <Outlet/> where child routes appear, avoiding repeated headers. ProtectedRoute checks auth: if no user, return <Navigate to='/login' replace/>; else render children/Outlet. Remember client protection is UX only — the API must enforce auth on every request."],
  ],
  code: `// npm install react-router-dom
import {
  BrowserRouter, Link, NavLink, Navigate, Outlet,
  Route, Routes, useNavigate, useParams,
} from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';

function Layout() {
  return (
    <>
      <header className="flex gap-4 p-4">
        <NavLink to="/" className={({ isActive }) =>
          isActive ? 'font-bold text-blue-600' : ''}>Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
      </header>
      <main className="mx-auto max-w-6xl p-4">
        <Outlet />   {/* child route renders here */}
      </main>
    </>
  );
}

function ProductDetail() {
  const { id } = useParams();       // /products/:id
  return <h1>Product {id}</h1>;     // fetch by id in useEffect
}

function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return children;
}

function Login() {
  const navigate = useNavigate();
  function handleLogin() {
    // ... verify credentials, save token ...
    navigate('/dashboard');          // programmatic redirect
  }
  return <button onClick={handleLogin}>Login</button>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<h1>Home</h1>} />
            <Route path="products" element={<h1>Products</h1>} />
            <Route path="products/:id" element={<ProductDetail />} />
            <Route path="login" element={<Login />} />
            <Route path="dashboard" element={
              <ProtectedRoute><h1>Dashboard</h1></ProtectedRoute>
            } />
            <Route path="*" element={<h1>404 - Page not found</h1>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}`,
  mistakes: [
    "Using <a href> for internal navigation, reloading the SPA and losing state.",
    "Forgetting Outlet in layout routes, so child pages never appear.",
    "Treating protected routes as security — APIs must still verify auth server-side.",
  ],
  task: "Blank Vite app + router: Layout with NavLink active styles, home/products/product-detail(:id)/login/dashboard routes, protected dashboard using your AuthContext, post-login navigate, and 404 catch-all. Verify deep-linking /products/42 and back-button behaviour.",
  done: "You set up nested layout routing, dynamic params, search params awareness, programmatic navigation and protected routes cold, and explain Link vs anchor and SPA fallback on deployment.",
  problems: [
    { level: 'Easy', q: "Product cards link to detail pages. Write the Link and the detail route + param reading.", solution: `// In list: <Link to={'/products/' + product.id}>{product.name}</Link>
// Route: <Route path="products/:id" element={<ProductDetail />} />
function ProductDetail() {
  const { id } = useParams();
  // useEffect fetch '/api/products/' + id, dependency [id]
  return <h1>Product {id}</h1>;
}` },
    { level: 'Medium', q: "After checkout success, navigate to /orders/:orderId replacing history; also implement a back button.", solution: `function Checkout() {
  const navigate = useNavigate();
  async function placeOrder() {
    const order = await createOrder(); // API call
    navigate('/orders/' + order.id, { replace: true });
    // replace: back button will not return to checkout form
  }
  return (
    <>
      <button onClick={() => navigate(-1)}>Back</button>
      <button onClick={placeOrder}>Place order</button>
    </>
  );
}` },
  ],
  quiz: { q: "Why Link instead of <a href='/products'> inside a React SPA?", options: ["Link is faster to type", "Link navigates client-side without full page reload/state loss", "Anchors do not work in JSX", "Link improves SEO automatically"], answer: 1, explain: "Plain anchors reload the document and destroy SPA state. Link intercepts the click and lets the router swap components while updating the URL." },
  interview: [
    ["How does React Router work in an SPA?", "It maps URL paths to components and swaps them client-side without reloads. Link/NavLink navigate, useParams reads dynamic segments, useNavigate redirects programmatically, nested Layout routes share chrome via Outlet, and a catch-all route handles 404s. Production servers need SPA fallback to index.html for deep links."],
    ["How do you implement protected routes?", "A wrapper component checks auth context; unauthenticated users get Navigate to login (with replace), authenticated users see the page. It is UX gating only — backend APIs must verify the token on every request regardless."],
  ],
  resources: [["React Router documentation", "https://reactrouter.com/home"], ["React Router: useParams", "https://reactrouter.com/api/hooks/useParams"]],
}),
topic({
  id: 'state-management-choice', title: 'Choosing state management: client state vs server state', level: 'Advanced', mins: 60,
  what: "Decide ONE path: Redux Toolkit + RTK Query (Path A) or TanStack React Query (Path B), based on client vs server state and job listings.",
  overview: "State splits into two kinds with different needs. Client state is owned by the UI: cart contents before checkout, theme, sidebar open, form drafts, auth session. Server state is owned by the backend and merely cached in the browser: product lists, orders, user profile — it can go stale, needs refetching, caching, invalidation and loading/error handling. Redux Toolkit manages client state predictably with slices, and RTK Query adds server-state caching inside the same ecosystem. TanStack React Query specialises purely in server state with excellent caching/invalidation, paired with Context or Zustand for client state. You will complete ONE path fully; the other can be skipped without blocking phase completion.",
  why: "Choosing state tools by state type is a senior-level interview answer; choosing by habit is not. Job listings in India MERN roles most frequently name Redux/Redux Toolkit explicitly, with React Query growing in product startups. Your resume already lists Redux Toolkit/RTK Query, so Path A is the resume-consistent default: it makes your claimed skills genuinely true and interview-defensible. Path B suits roles emphasising React Query and simpler client state.",
  usedIn: "A MERN shop: cart/theme/auth are client state; products/orders/profile are server state cached from Express/MongoDB. Path A keeps both in Redux (slices + RTK Query). Path B caches server data in React Query and keeps cart/auth in Context/Zustand. Either architecture ships real products; mixing both fully is unnecessary complexity.",
  subs: [
    "Classify state: client (UI-owned) vs server (backend-owned, cached) with examples",
    "Server-state needs: caching, staleness, refetch, invalidation, loading/error, pagination",
    "Client-state needs: predictable updates, shared access, persistence, devtools",
    "Path A fit: Redux Toolkit slices + RTK Query; one ecosystem, resume-consistent",
    "Path B fit: React Query for server state + Context/Zustand for client state",
    "What listings ask: Redux Toolkit common in MERN JDs; React Query in product startups",
    "Decision criteria: existing codebase, team standard, state complexity, your resume claims",
    "Commit to ONE path, note the choice, skip the other without blocking completion",
  ],
  concepts: [
    ["Client vs server state", "Client state originates in the browser and is fully known: theme, cart draft, modal open. Server state is a cached copy of backend truth: it can be stale the moment another user changes it, so it needs cache lifetimes, background refetch and invalidation after mutations. Treating server data like ordinary useState everywhere causes duplicate fetches, stale screens and manual sync bugs."],
    ["When Path A (Redux Toolkit + RTK Query) fits", "Choose Path A when listings/codebase name Redux, client state is complex and shared widely, you want one devtools/time-travel story, or — your case — your resume already claims Redux Toolkit/RTK Query and interviews will probe it. RTK Query covers server caching within the same store, so one mental model handles both state kinds."],
    ["When Path B (TanStack React Query) fits", "Choose Path B when server data dominates, client state is simple, and the team values minimal boilerplate: React Query handles caching, retries, invalidation and optimistic updates superbly. It deliberately does not manage client state, so pair it with Context for auth/theme or Zustand for cart. Knowing this boundary is the key interview point."],
  ],
  code: `// Decision sketch - classify before choosing tools
const clientState = [
  'cart items (before checkout)',
  'theme: light/dark',
  'sidebar open/closed',
  'auth session (user + token presence)',
  'form draft values',
];
const serverState = [
  'product list from GET /api/products',
  'order history from GET /api/orders',
  'user profile from GET /api/me',
  // cached copies of backend truth: can go stale,
  // need refetch + invalidation after mutations
];

// Path A (resume-consistent default for Jaimin):
//   client state  -> Redux Toolkit slices (cart, auth)
//   server state  -> RTK Query endpoints + cache tags
// Path B:
//   server state  -> TanStack React Query (useQuery/useMutation)
//   client state  -> Context (auth/theme) or Zustand (cart)
//
// Rule: complete ONE path fully. Skipping the other does
// not block phase completion. Revisit the second only when
// a job listing or codebase demands it.`,
  mistakes: [
    "Learning both paths shallowly instead of one deeply enough to build and defend in interviews.",
    "Storing server data in Redux slices with manual fetch boilerplate when RTK Query/React Query caching exists.",
    "Claiming Redux Toolkit on a resume without being able to write a slice and an RTK Query endpoint cold.",
  ],
  task: "Write a one-page decision note: classify your current project's state into client vs server, check 5 real MERN job listings for Redux vs React Query mentions, and commit to Path A or B with reasons. Default is Path A because your resume lists Redux Toolkit/RTK Query — deviate only with listing evidence.",
  done: "You can classify any state as client vs server, compare Path A and Path B honestly, state what listings typically ask, and have committed to ONE path (Path A resume-consistent default) knowing the other is skippable without blocking completion.",
  problems: [
    { level: 'Easy', q: "Classify: theme, product list, cart, order history, sidebar open, user profile from API. State the tool per class in each path.", solution: `// Client state: theme, cart (pre-checkout), sidebar open.
//   Path A: Redux slices. Path B: Context/Zustand.
// Server state: product list, order history, user profile.
//   Path A: RTK Query. Path B: React Query.
// Auth session is client state holding server-issued identity.` },
  ],
  quiz: { q: "React Query primarily manages which kind of state?", options: ["Client/UI state", "Server state (cached backend data)", "Form state only", "Routing state"], answer: 1, explain: "TanStack React Query is a server-state cache: fetching, staleness, refetch and invalidation. Client state still needs Context, Zustand or Redux alongside it." },
  interview: [
    ["Redux Toolkit vs React Query — how do you choose?", "First I separate client state from server state. Redux Toolkit manages complex shared client state with slices and devtools, and RTK Query adds server caching in the same ecosystem. React Query specialises in server state only and pairs with Context/Zustand for client state. I follow the codebase/team standard and listing requirements; my current stack is Redux Toolkit with RTK Query."],
    ["What is server state and why is it different?", "Data owned by the backend and cached in the browser — products, orders, profile. It can go stale, needs loading/error handling, refetching and invalidation after mutations, unlike client state the UI fully owns. Dedicated tools (RTK Query, React Query) handle that lifecycle."],
  ],
  resources: [["Redux Toolkit documentation", "https://redux-toolkit.js.org/"], ["TanStack Query documentation", "https://tanstack.com/query/latest"]],
}),
topic({
  id: 'react-redux-rtk', title: 'Path A (Optional — choose one): Redux Toolkit & RTK Query', level: 'Advanced', mins: 150,
  optional: true, optionalGroup: 'state-path',
  what: "Store, slices, reducers, useSelector/useDispatch, async thunks awareness, and RTK Query endpoints with cache tags/invalidation.",
  overview: "Complete ONE state-management path: this Path A, or Path B (TanStack React Query). The other can be skipped without blocking phase completion. Redux Toolkit is the official, modern Redux: configureStore creates the store, createSlice defines state plus reducer functions that may 'mutate' drafts safely via Immer, and generated action creators dispatch updates. Components read with useSelector (selectors limit re-renders) and dispatch actions with useDispatch. createAsyncThunk handles async flows manually, while RTK Query — built into Toolkit — fetches and caches server data with generated hooks, cache tags and automatic invalidation/refetching after mutations. This path makes your resume's Redux Toolkit/RTK Query claim genuinely teachable and defensible.",
  why: "Redux Toolkit is the most-named state library in MERN job listings, and it is already on your resume — interviews will ask slices, store, thunks and RTK Query caching. Being able to build a cart slice and a products API slice cold turns a claimed skill into proven skill.",
  usedIn: "Cart and auth slices hold client state across pages; RTK Query endpoints fetch products/orders with caching so revisiting pages is instant and mutations invalidate stale lists automatically. Redux DevTools trace every action during debugging.",
  subs: [
    "Store setup: configureStore, Provider wrapping, Redux DevTools",
    "createSlice: name, initialState, reducers with Immer draft mutation, generated actions",
    "useSelector with narrow selectors; useDispatch dispatching action creators",
    "Cart slice: add/remove/updateQty/clear with derived totals via selectors",
    "createAsyncThunk awareness: pending/fulfilled/rejected, extraReducers",
    "RTK Query createApi: baseQuery, endpoints (query/mutation), generated hooks",
    "Cache tags: providesTags/invalidatesTags for automatic refetch after mutations",
    "RTK Query states: isLoading/isFetching/error/data; refetch and polling awareness",
  ],
  concepts: [
    ["Slices and Immer", "createSlice bundles state, reducers and action creators. Inside reducers you write state.items.push(...) as if mutating; Immer converts draft changes into a correct immutable update. Outside reducers, mutation rules remain strict. Actions describe what happened (cart/itemAdded), reducers decide the new state — predictable, traceable in DevTools."],
    ["Selectors and re-renders", "useSelector subscribes a component to a selected slice of state and re-renders only when that selection changes by reference. Narrow selectors (state.cart.items.length) re-render less than selecting whole objects recreated each time. Derived data like cart totals belongs in selectors, not duplicated in state."],
    ["RTK Query caching and tags", "createApi defines endpoints; generated hooks (useGetProductsQuery) fetch, cache by arguments, dedupe requests and expose loading/error states. Queries provideTags, mutations invalidateTags: adding a product invalidates the Product list tag and RTK Query refetches it automatically. This replaces hand-written fetch effects and manual cache sync for server state."],
  ],
  code: `// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../features/cart/cartSlice.js';
import { api } from '../services/api.js';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefault) => getDefault().concat(api.middleware),
});
// main.jsx: <Provider store={store}><App /></Provider>

// src/features/cart/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    itemAdded(state, action) {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) existing.qty += 1;        // Immer draft mutation
      else state.items.push({ ...action.payload, qty: 1 });
    },
    itemRemoved(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    qtyUpdated(state, action) {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) item.qty = Math.max(1, action.payload.qty);
    },
    cartCleared(state) { state.items = []; },
  },
});
export const { itemAdded, itemRemoved, qtyUpdated, cartCleared } =
  cartSlice.actions;
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);
export default cartSlice.reducer;

// src/services/api.js - RTK Query server state
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5000/api' }),
  tagTypes: ['Product'],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => '/products',
      providesTags: ['Product'],
    }),
    addProduct: builder.mutation({
      query: (body) => ({ url: '/products', method: 'POST', body }),
      invalidatesTags: ['Product'],   // list refetches automatically
    }),
  }),
});
export const { useGetProductsQuery, useAddProductMutation } = api;

// Component usage:
// const dispatch = useDispatch();
// const total = useSelector(selectCartTotal);
// const { data: products, isLoading, error } = useGetProductsQuery();
// dispatch(itemAdded(product));`,
  mistakes: [
    "Mutating state outside slice reducers, or storing derived totals that drift from items.",
    "Selecting whole state objects and re-rendering on every unrelated action.",
    "Hand-fetching server data into slices when RTK Query caching/tags already solve it.",
  ],
  task: "Blank Vite app (Path A only): configure store + Provider, cart slice with add/remove/qty/clear and total selector, components dispatching/selecting, then RTK Query products endpoint with tags and an add-product mutation proving automatic list refetch. Inspect actions in Redux DevTools. Skip Path B without blocking completion.",
  done: "Path A complete (or consciously skipped for Path B): you build store/slices/selectors cold, explain Immer and action/reducer flow, use RTK Query hooks with tag invalidation, and can defend every Redux claim on your resume. Completing this one path satisfies the state-management requirement; the other path is optional.",
  problems: [
    { level: 'Medium', q: "Write an auth slice with login/logout reducers and a selectIsLoggedIn selector.", solution: `import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, token: null },
  reducers: {
    loggedIn(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    loggedOut(state) {
      state.user = null;
      state.token = null;
    },
  },
});
export const { loggedIn, loggedOut } = authSlice.actions;
export const selectIsLoggedIn = (state) => Boolean(state.auth.token);
export default authSlice.reducer;` },
    { level: 'Medium', q: "Add a getProductById RTK Query endpoint with per-item tag and an update mutation invalidating it.", solution: `// Inside createApi endpoints builder:
// getProductById: builder.query({
//   query: (id) => '/products/' + id,
//   providesTags: (result, error, id) => [{ type: 'Product', id }],
// }),
// updateProduct: builder.mutation({
//   query: ({ id, ...body }) => ({
//     url: '/products/' + id, method: 'PUT', body,
//   }),
//   invalidatesTags: (result, error, { id }) =>
//     [{ type: 'Product', id }, 'Product'],
// }),
// Generated hooks: useGetProductByIdQuery(id),
// useUpdateProductMutation(). Updating invalidates the detail
// and list caches, triggering automatic refetch.` },
  ],
  quiz: { q: "Inside a createSlice reducer, state.items.push(x) is allowed because?", options: ["Redux state is mutable", "Immer turns draft mutations into immutable updates", "push does not mutate", "Reducers run outside React"], answer: 1, explain: "Redux Toolkit uses Immer: you write mutating-looking code on a draft, and Immer produces the next immutable state. Outside reducers, direct mutation remains forbidden." },
  interview: [
    ["Explain Redux Toolkit flow.", "Components dispatch actions created by slices; reducers (with Immer drafts) compute the next state in the single store; useSelector reads narrow selections and re-renders on change. configureStore wires reducers and middleware, and DevTools trace every action. Toolkit removes classic Redux boilerplate."],
    ["What does RTK Query add over manual fetching?", "Generated hooks per endpoint with argument-based caching, request deduping, loading/error states, and tag-based invalidation: mutations invalidate tags and affected queries refetch automatically. It manages server state so slices only hold true client state."],
  ],
  resources: [["Redux Toolkit documentation", "https://redux-toolkit.js.org/"], ["RTK Query overview", "https://redux-toolkit.js.org/rtk-query/overview"]],
}),
topic({
  id: 'react-tanstack-query', title: 'Path B (Optional — choose one): TanStack React Query', level: 'Advanced', mins: 150,
  optional: true, optionalGroup: 'state-path',
  what: "useQuery/useMutation, query keys, cache invalidation, optimistic updates, staleTime/gcTime — server state only, paired with Context/Zustand.",
  overview: "Complete ONE state-management path: this Path B, or Path A (Redux Toolkit + RTK Query). The other can be skipped without blocking phase completion. TanStack React Query manages server state: useQuery fetches and caches data under a query key, exposing data/loading/error with background refetching when data goes stale. useMutation performs creates/updates/deletes and invalidates affected query keys so lists refresh automatically; optimistic updates show changes instantly and roll back on error. staleTime controls freshness, gcTime controls how long unused cache survives. Crucially, React Query covers SERVER state only — client state (cart, theme, auth UI) pairs with Context or a small Zustand store, covered as an awareness sub-topic.",
  why: "React Query is increasingly named in product-startup listings and is the cleanest server-state tool in the React ecosystem. Interviewers value candidates who know its boundary — server state only — and can explain query keys, invalidation and optimistic updates with a real mutation example.",
  usedIn: "Product lists/details, orders and profile data cache and refetch intelligently across pages; add-to-cart mutations invalidate cart queries; admin edits update optimistically. Auth/theme stay in Context, cart in Zustand if Context re-renders bite.",
  subs: [
    "QueryClient + QueryClientProvider setup; devtools awareness",
    "useQuery: queryKey, queryFn, data/isPending/isError/isFetching states",
    "Query keys as cache identity: ['products'], ['product', id], filters in keys",
    "staleTime (freshness) vs gcTime (cache retention); refetch on focus/mount awareness",
    "useMutation: mutate/mutateAsync, onSuccess invalidation with queryClient.invalidateQueries",
    "Optimistic updates: onMutate snapshot, rollback onError, settle invalidation",
    "Pagination/infinite queries awareness; dependent queries with enabled flag",
    "Client-state pairing: Context for auth/theme; Zustand awareness (tiny store, selectors)",
  ],
  concepts: [
    ["Query keys and cache identity", "The query key uniquely identifies cached data: ['products'] for the list, ['product', id] per detail, ['products', { category }] per filter. Same key shares cache across components and dedupes fetches; different key means different data. Keys must include every variable the queryFn depends on, like effect dependencies."],
    ["Staleness and invalidation", "Data is fresh for staleTime, then stale: stale data still renders instantly while React Query refetches in the background. Mutations invalidate keys (invalidateQueries({ queryKey: ['products'] })) marking them stale and refetching active ones — the list updates without manual state sync. gcTime keeps inactive cache around for back-navigation before garbage collection."],
    ["Optimistic updates and the client-state boundary", "Optimistic mutation updates the cache immediately, snapshots previous data, rolls back on error and invalidates on settle — instant-feeling UI with correctness. React Query deliberately ignores client state: theme/auth suit Context, a cart with frequent updates suits Zustand's selector-based tiny store. Stating this pairing is the complete Path B architecture."],
  ],
  code: `// npm install @tanstack/react-query
import { QueryClient, QueryClientProvider, useMutation,
         useQuery, useQueryClient } from '@tanstack/react-query';

const queryClient = new QueryClient();
// main.jsx: <QueryClientProvider client={queryClient}><App /></QueryClientProvider>

async function fetchProducts() {
  const res = await fetch('http://localhost:5000/api/products');
  if (!res.ok) throw new Error('Failed: ' + res.status);
  return res.json();
}

export function ProductList() {
  const { data: products, isPending, isError, error, isFetching } =
    useQuery({
      queryKey: ['products'],          // cache identity
      queryFn: fetchProducts,
      staleTime: 60_000,               // fresh for 1 minute
    });

  if (isPending) return <p>Loading products...</p>;
  if (isError) return <p role="alert">Error: {error.message}</p>;
  return (
    <section>
      {isFetching && <span>Refreshing...</span>}
      <ul>
        {products.map(p => <li key={p.id}>{p.name} - Rs {p.price}</li>)}
      </ul>
    </section>
  );
}

export function AddProductButton() {
  const client = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (body) => {
      const res = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Create failed');
      return res.json();
    },
    onSuccess: () => {
      // Mark list stale -> active list refetches automatically
      client.invalidateQueries({ queryKey: ['products'] });
    },
  });
  return (
    <button disabled={mutation.isPending}
      onClick={() => mutation.mutate({ name: 'Cap', price: 299 })}>
      {mutation.isPending ? 'Adding...' : 'Add product'}
    </button>
  );
}

// Zustand awareness for CLIENT state (cart) - tiny selector store:
// import { create } from 'zustand';
// const useCart = create((set) => ({
//   items: [],
//   add: (item) => set((s) => ({ items: [...s.items, item] })),
// }));
// const items = useCart((s) => s.items); // selective re-render`,
  mistakes: [
    "Putting client state (theme, cart UI) into React Query, or server data into Context/useState everywhere.",
    "Query keys missing variables (id/filter), serving wrong cached data.",
    "Mutating without invalidating affected keys, leaving stale lists on screen.",
  ],
  task: "Blank Vite app (Path B only): QueryClientProvider, products useQuery with staleTime, detail query keyed by id, add-product mutation with invalidation, one optimistic delete with rollback, and auth/theme in Context (note Zustand as cart alternative). Skip Path A without blocking completion.",
  done: "Path B complete (or consciously skipped for Path A): you use query keys, staleTime/gcTime, mutations with invalidation and optimistic updates cold, and clearly state React Query is server-state only, paired with Context/Zustand for client state. Completing this one path satisfies the requirement; the other is optional.",
  problems: [
    { level: 'Medium', q: "Write useProduct(id) with correct key and enabled guard, plus delete mutation invalidating list and detail.", solution: `function useProduct(id) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const res = await fetch('/api/products/' + id);
      if (!res.ok) throw new Error('Failed: ' + res.status);
      return res.json();
    },
    enabled: Boolean(id),   // do not fetch without an id
  });
}
// Delete mutation onSuccess:
// client.invalidateQueries({ queryKey: ['products'] });
// client.invalidateQueries({ queryKey: ['product', id] });` },
    { level: 'Hard', q: "Sketch an optimistic toggle-favourite mutation with snapshot and rollback.", solution: `const mutation = useMutation({
  mutationFn: toggleFavouriteApi,
  onMutate: async (id) => {
    await client.cancelQueries({ queryKey: ['products'] });
    const previous = client.getQueryData(['products']);
    client.setQueryData(['products'], (old) =>
      old?.map(p => p.id === id ? { ...p, favourite: !p.favourite } : p)
    );
    return { previous };
  },
  onError: (err, id, context) => {
    client.setQueryData(['products'], context.previous); // rollback
  },
  onSettled: () => {
    client.invalidateQueries({ queryKey: ['products'] });
  },
});` },
  ],
  quiz: { q: "staleTime vs gcTime?", options: ["Same thing", "staleTime: how long data stays fresh; gcTime: how long inactive cache is kept before deletion", "gcTime controls refetch interval", "staleTime deletes cache"], answer: 1, explain: "Fresh data (within staleTime) is served without refetch; stale data renders while refetching in background. gcTime retains unused cache for back-navigation, then garbage-collects it." },
  interview: [
    ["What problem does React Query solve?", "Server-state caching: fetching, deduping, background refetch when stale, loading/error states, mutation invalidation and optimistic updates, keyed by query keys. It removes hand-written fetch effects and manual cache sync. Client state still needs Context/Zustand/Redux."],
    ["How do optimistic updates work?", "On mutate, cancel in-flight queries, snapshot cached data, apply the expected change immediately, roll back to the snapshot on error, and invalidate on settle to resync with the server. UI feels instant while staying correct."],
  ],
  resources: [["TanStack Query documentation", "https://tanstack.com/query/latest"], ["TanStack Query: important defaults", "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"]],
}),
topic({
  id: 'react-patterns-performance', title: 'Component patterns, error boundaries & lazy loading', level: 'Advanced', mins: 105,
  what: "Composition over prop-drilling, container/presentational awareness, ErrorBoundary, React.lazy/Suspense code splitting, and resetting state with keys.",
  overview: "Mature React code favours composition: passing children and slots instead of endless configuration props, and small focused components over giant ones. The container/presentational split — logic/data components wrapping pure UI components — remains a useful awareness pattern even with hooks. Error boundaries catch render errors in a subtree and show fallback UI instead of a white screen; they are still class components (or a library) because hooks cannot catch render errors yet. React.lazy with Suspense code-splits routes/heavy components so initial bundles stay small, loading chunks on demand. Changing a component's key forces remount, cleanly resetting its state — the correct trick for form resets per record.",
  why: "These patterns separate tutorial React from production React in interviews and code reviews: white-screen prevention, bundle size, and component architecture are senior signals. Lazy routes and error boundaries are expected in any deployed MERN frontend you show recruiters.",
  usedIn: "Dashboards lazy-load admin/chart routes, error boundaries wrap page sections so one broken widget cannot kill checkout, composition builds flexible Card/Modal layouts, and key-reset reinitialises edit forms when switching records.",
  subs: [
    "Composition: children/slots vs configuration props; flexible Card/Modal patterns",
    "Container/presentational awareness: data/logic vs pure UI components",
    "ErrorBoundary class component: getDerivedStateFromError, fallback UI, reset/retry",
    "Where boundaries go: route/page/widget level; what they do not catch (async/handlers)",
    "React.lazy + Suspense fallback for route/component code splitting",
    "Bundle awareness: lazy heavy libraries (charts/editors), route-level splitting first",
    "Resetting state with key: key={userId} remount pattern vs effect syncing",
    "Colocation: keep state/logic near usage; lift only when shared",
  ],
  concepts: [
    ["Composition over configuration", "A Modal accepting title, footer, onClose and children composes any content, while a Modal with twenty boolean props fits nothing well. Children/slots invert control: parent decides content, component owns structure/behaviour. This also reduces prop drilling because content is created where data lives and passed as elements."],
    ["Error boundaries", "A boundary catches render/lifecycle errors below it and renders fallback with a retry/reset, preventing a full white screen. It does not catch event-handler or async errors — those need try/catch and error state. Granularity matters: page-level plus risky-widget-level boundaries balance safety and blast radius."],
    ["Lazy loading and key resets", "React.lazy(() => import('./Admin.jsx')) splits that code into a chunk fetched on first render, with Suspense showing fallback meanwhile; route-level splitting gives the biggest initial-load win. Separately, changing key remounts a component with fresh state — key={productId} on an edit form resets fields per product without effect-based syncing bugs."],
  ],
  code: `import { Component, Suspense, lazy, useState } from 'react';

// Error boundary (class component - hooks cannot do this yet)
class ErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) {
    console.error('Boundary caught:', error, info);
    // send to logging service in production
  }
  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          <p>Something went wrong in this section.</p>
          <button onClick={() => this.setState({ hasError: false })}>
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Lazy route: separate chunk, loaded on demand
const AdminDashboard = lazy(() => import('./pages/AdminDashboard.jsx'));

// Composition: Modal owns structure, parent owns content
function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <div className="rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2>{title}</h2>
          <button onClick={onClose} aria-label="Close">X</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// Key reset: fresh form state per product
function EditProductForm({ product }) {
  const [name, setName] = useState(product.name);
  return (
    <input value={name} onChange={e => setName(e.target.value)} />
  );
}
// Usage: <EditProductForm key={product.id} product={product} />
// Switching product remounts -> name resets correctly, no effect.

// App wiring:
// <ErrorBoundary>
//   <Suspense fallback={<p>Loading dashboard...</p>}>
//     <AdminDashboard />
//   </Suspense>
// </ErrorBoundary>`,
  mistakes: [
    "No error boundary, so one component crash white-screens the whole app.",
    "Lazy-loading tiny components everywhere, adding waterfalls for no bundle benefit.",
    "Syncing props to state with effects instead of remounting via key or deriving values.",
  ],
  task: "In your practice app: add an ErrorBoundary around a deliberately crashing widget with retry fallback, lazy-load one route with Suspense fallback and verify the separate chunk in Network tab, build a composition Modal, and use key-reset on an edit form switching between two products. Explain each pattern aloud as if in interview.",
  done: "You compose with children/slots, place error boundaries with fallbacks, lazy-split routes with Suspense, reset state via key, and explain container/presentational awareness and what boundaries cannot catch.",
  problems: [
    { level: 'Medium', q: "An edit form shows previous product values when switching products. Diagnose effect-sync vs key-reset solutions.", solution: `// useState(product.name) only initialises on mount; switching
// the product prop does not reset state.
// Effect sync (useEffect setName on product change) works but
// adds render cycles and stale-state bugs.
// Preferred: remount with key at the call site:
// <EditProductForm key={product.id} product={product} />
// New key = new component instance = fresh state.` },
    { level: 'Easy', q: "Where do you place error boundaries and Suspense for lazy admin routes, and what fallback each shows?", solution: `// ErrorBoundary outside, Suspense inside (or boundary per route):
// <ErrorBoundary fallback={<p>Dashboard failed. Retry.</p>}>
//   <Suspense fallback={<p>Loading dashboard...</p>}>
//     <AdminDashboard />
//   </Suspense>
// </ErrorBoundary>
// Suspense fallback shows while the chunk loads; boundary
// fallback shows if rendering/loading throws. Async handler
// errors still need try/catch - boundaries do not catch them.` },
  ],
  quiz: { q: "Error boundaries catch which errors?", options: ["All errors including click handlers", "Render/lifecycle errors in their subtree", "Network failures automatically", "Syntax errors"], answer: 1, explain: "Boundaries catch errors during rendering and lifecycle of descendants. Event-handler and async errors need try/catch and error state handling." },
  interview: [
    ["How do you prevent a white screen from one broken component?", "Error boundaries around routes and risky widgets render fallback UI with retry instead of crashing the app, and log the error. Handler/async errors are handled with try/catch and error states since boundaries do not catch those."],
    ["What is code splitting with React.lazy?", "React.lazy dynamically imports a component into a separate bundle chunk loaded on demand, with Suspense showing fallback while it loads. Route-level splitting cuts initial bundle size and speeds first paint; I lazy-load heavy routes/libraries, not tiny components."],
  ],
  resources: [["React: lazy reference", "https://react.dev/reference/react/lazy"], ["React: Component reference (error boundaries)", "https://react.dev/reference/react/Component"]],
}),
];
