// MERN Quest — Content B: TypeScript, Node/Express, MongoDB/Mongoose, Auth & Integration
// Progress rule: a topic counts only when you can code it cold from a blank file and explain it aloud.

const topic = (o) => ({ level: 'Core', mins: 60, resources: [], problems: [], interview: [], mistakes: [], ...o });

export const TOPICS_B = [
topic({
  id: 'ts-basics', title: 'TypeScript basics: why & core types', level: 'Core', mins: 75,
  what: 'TypeScript is JavaScript with types checked before the code runs, so whole classes of bugs are caught in your editor instead of in production.',
  overview: 'TypeScript adds a type system on top of JavaScript and then compiles (transpiles) away — the browser and Node only ever run plain JavaScript. You annotate values with types like string, number, boolean, arrays and tuples, and the compiler checks every usage against those declarations. Type inference means you often do not need to write the annotation: const price = 499 is already known to be a number. The special types any, unknown and never describe how much the compiler knows: any switches checking off, unknown means "could be anything, check before use", and never means "this value can never occur". Tools like tsx or ts-node run TypeScript files directly during development by transpiling on the fly.',
  why: 'Most serious MERN job descriptions now list TypeScript, and interviewers ask why teams adopt it. Being able to explain compile-time safety versus runtime behaviour separates you from candidates who only copied types from a tutorial.',
  usedIn: 'In a real project every component prop, API response and function argument gets a type, so renaming a field breaks the build everywhere it is used instead of silently breaking one screen. Your own Next.js work already used TypeScript — this topic makes that usage deliberate instead of copied.',
  subs: ['Why TypeScript exists: catching bugs before runtime', 'Core types: string, number, boolean, null, undefined', 'Arrays: string[] and Array<number>', 'Tuples: fixed-length, fixed-position types like [string, number]', 'any vs unknown vs never — and why any is a trap', 'Type inference: when annotations are unnecessary', 'Function parameter and return types', 'Compiling with tsc and running files with tsx'],
  concepts: [
    ['Compile-time vs runtime', 'TypeScript types exist only while you write and build code; they are erased from the emitted JavaScript. That means types cannot validate data arriving from an API or a form at runtime — you still need runtime checks (like zod) for untrusted data. Interviewers love this distinction because it shows you understand what the tool actually does.'],
    ['any vs unknown', 'Both can hold any value, but any disables all checking, so typos and wrong method calls pass silently. unknown forces you to narrow with typeof or a type guard before using the value, which is the safe way to handle data whose shape you do not control, such as JSON.parse results or catch-clause errors.'],
    ['Type inference', 'When you initialise a variable, TypeScript infers its type from the value, and later assignments must match. Good TypeScript style relies on inference for locals and writes explicit types at boundaries: function parameters, return values, props and API shapes. Over-annotating everything makes code noisy without adding safety.'],
    ['Tuples', 'A tuple is an array with a known length and a type per position, for example [string, number] for a name-age pair or the [value, setValue] pair React hooks return. Unlike a normal array, swapping positions or adding a third element is a compile error.'],
  ],
  code: `// Core types + inference
const productName: string = 'Wireless Mouse';
const price = 499;              // inferred: number
const inStock: boolean = true;
const tags: string[] = ['electronics', 'sale'];
const scores: Array<number> = [90, 85, 77];

// Tuple: position matters
const userPair: [string, number] = ['Jaimin', 21];

// Function types
function formatPrice(amount: number, currency: string): string {
  return currency + ' ' + amount.toFixed(2);
}
formatPrice(price, 'Rs.');      // OK
// formatPrice('499', 'Rs.');   // Error: string is not number

// unknown forces a check before use
function printValue(value: unknown): void {
  if (typeof value === 'string') {
    console.log(value.toUpperCase()); // narrowed to string
  }
}

// any disables checking — avoid
let anything: any = 'hello';
anything = 42;
anything.thisMethodDoesNotExist(); // no compile error, crashes at runtime`,
  mistakes: ['Using any everywhere to silence errors, which removes the entire benefit of TypeScript', 'Believing types validate API or form data at runtime — they are erased after compilation', 'Annotating every local variable instead of trusting inference and typing only boundaries'],
  task: 'From a blank .ts file, write a typed cart item (name, price, quantity, tags), a function totalPrice(items) returning a number, and a printValue(unknown) that narrows with typeof. Run it with tsx, then deliberately pass a string where a number belongs and read the compiler error aloud.',
  done: 'You can explain why TypeScript exists, write core/array/tuple types unaided, state the any vs unknown difference, and show a compile error being caught before running the code.',
  problems: [
    { level: 'Easy', q: 'Type a function greet(name, age) that returns "Name is Age years old", with explicit parameter and return types.', solution: `function greet(name: string, age: number): string {
  return name + ' is ' + age + ' years old';
}` },
    { level: 'Medium', q: 'Write parseId(value: unknown): number that returns the number if value is a number, converts it if it is a numeric string, and throws otherwise.', solution: `function parseId(value: unknown): number {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && value.trim() !== '' && !Number.isNaN(Number(value))) {
    return Number(value);
  }
  throw new Error('Invalid id');
}` },
  ],
  quiz: { q: 'What happens to TypeScript types when code is compiled to JavaScript?', options: ['They become runtime checks in the browser', 'They are completely erased', 'They are stored in a separate .types file the browser loads', 'They slow down every function call'], answer: 1, explain: 'Types are compile-time only and are erased during transpilation, which is why runtime validation (zod) is still needed for external data.' },
  interview: [
    ['Why does TypeScript help in a large codebase?', 'It catches mismatched data shapes at compile time — renaming a field or passing the wrong argument fails the build everywhere, instead of crashing one screen for a user. It also documents intent and powers editor autocomplete and safe refactoring. It does not validate runtime data, so API inputs still need runtime validation.'],
    ['What is the difference between any and unknown?', 'Both accept any value, but any turns off type checking entirely while unknown forces narrowing (typeof, instanceof, type guards) before use. Prefer unknown for untrusted data like parsed JSON or caught errors.'],
  ],
  resources: [['TypeScript Handbook — Everyday Types', 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html'], ['TypeScript Docs', 'https://www.typescriptlang.org/docs/']],
}),
topic({
  id: 'ts-interfaces-unions', title: 'Interfaces, type aliases & unions', level: 'Core', mins: 90,
  what: 'Interfaces and type aliases describe the shape of objects, and union types let a value be one of several precise options instead of a loose string.',
  overview: 'An interface describes an object shape — its properties, which are optional (?), and which are readonly. A type alias can name any type, including unions, primitives and tuples, not just objects. Union types like string | number, and especially literal unions like "pending" | "paid" | "shipped", model real states precisely so invalid values cannot compile. Discriminated unions add a shared literal field (for example status or kind) so TypeScript narrows each branch automatically in a switch. Narrowing — typeof, in, equality checks — is how you safely use a union value.',
  why: 'Props, API responses, order statuses and form states are all object shapes and unions; this is the TypeScript you will write daily. Interviewers routinely ask interface vs type and how you would model an order status.',
  usedIn: 'A Product interface is shared by the React card, the API response type and the cart logic, so one change updates every usage. Order status as a literal union prevents typos like "shiped" from ever reaching the database layer of your frontend code.',
  subs: ['interface for object shapes', 'type alias for any type, including unions', 'Optional (?) and readonly properties', 'Union types: string | number', 'Literal types: "pending" | "paid" | "shipped"', 'Discriminated unions with a shared kind/status field', 'Narrowing with typeof, in and equality checks', 'Enums vs union literals — prefer literals in modern code'],
  concepts: [
    ['Interface vs type alias', 'Interfaces can only describe object shapes and support declaration merging (reopening the same interface adds fields), which libraries use for extensibility. Type aliases can name anything — unions, tuples, primitives, mapped types. Practical rule: interface for object/props shapes, type for unions and everything else; consistency in a codebase matters more than dogma.'],
    ['Literal unions over enums', 'A union of string literals gives the same safety as an enum with zero runtime code and values that are plain strings in JSON and databases. Enums emit real JavaScript objects and can surprise you with numeric reverse mappings. Most modern MERN codebases prefer literal unions for statuses and roles.'],
    ['Discriminated unions', 'When each member of a union has a common field with a distinct literal value, checking that field narrows the whole object. This models API results ({ status: "success", data } | { status: "error", message }) and UI states so impossible combinations — success with an error message — cannot be represented.'],
    ['Optional vs nullable', 'An optional property (phone?: string) may be absent entirely, while phone: string | null must be present but may be null. APIs often return null for empty fields, so matching the real payload matters; guessing wrong causes "cannot read property of undefined" style bugs the compiler could have prevented.'],
  ],
  code: `interface Product {
  readonly id: string;
  name: string;
  price: number;
  discount?: number;        // optional
  tags: string[];
}

type OrderStatus = 'pending' | 'paid' | 'shipped' | 'delivered';

interface Order {
  id: string;
  status: OrderStatus;
  total: number;
}

function statusLabel(order: Order): string {
  switch (order.status) {
    case 'pending': return 'Waiting for payment';
    case 'paid': return 'Payment received';
    case 'shipped': return 'On the way';
    case 'delivered': return 'Delivered';
  }
}

// Discriminated union: impossible states cannot compile
type ApiResult =
  | { status: 'success'; data: Product[] }
  | { status: 'error'; message: string };

function handle(result: ApiResult) {
  if (result.status === 'success') {
    console.log(result.data.length);   // narrowed: data exists
  } else {
    console.log(result.message);       // narrowed: message exists
  }
}`,
  mistakes: ['Typing status/role fields as plain string, allowing any typo to compile', 'Confusing optional (?) with nullable (| null) and mismatching the real API payload', 'Reaching for enums by default when a literal union is simpler and JSON-friendly'],
  task: 'Cold-code a User interface (readonly id, optional phone), a Role literal union ("admin" | "customer"), and a discriminated union for a login result (success with token / error with message) plus a function that handles both branches. Break it on purpose with an invalid role and read the error.',
  done: 'You can model an object shape, an optional/readonly field, a status literal union and a discriminated union unaided, and explain interface vs type and enum vs literal union in your own words.',
  problems: [
    { level: 'Easy', q: 'Define a Todo interface with readonly id, title, completed boolean, and optional dueDate string. Create two todos, one without dueDate.', solution: `interface Todo {
  readonly id: string;
  title: string;
  completed: boolean;
  dueDate?: string;
}
const t1: Todo = { id: '1', title: 'Revise TS', completed: false };
const t2: Todo = { id: '2', title: 'Build API', completed: false, dueDate: '2026-12-20' };` },
    { level: 'Medium', q: 'Model a payment result as a discriminated union: success carries transactionId, failure carries reason. Write a function returning a message for each.', solution: `type PaymentResult =
  | { ok: true; transactionId: string }
  | { ok: false; reason: string };

function paymentMessage(r: PaymentResult): string {
  return r.ok ? 'Paid: ' + r.transactionId : 'Failed: ' + r.reason;
}` },
  ],
  quiz: { q: 'Which type best models an order status that can only be pending, paid or shipped?', options: ['string', 'any', "'pending' | 'paid' | 'shipped'", 'object'], answer: 2, explain: 'A literal union restricts the value to exactly those strings, so typos and invalid states fail at compile time.' },
  interview: [
    ['Interface vs type alias — when do you use which?', 'Interface describes object shapes and supports declaration merging, so I use it for props and models. Type alias can name unions, tuples and primitives too, so I use it for status unions and combined types. In practice either works for objects; consistency matters most.'],
    ['What is a discriminated union and why is it useful?', 'A union where each member shares a literal field like status: "success" | "error". Checking that field narrows the type, so each branch only exposes its own fields. It makes impossible states unrepresentable, which is ideal for API results and UI state.'],
  ],
  resources: [['TypeScript Handbook — Object Types', 'https://www.typescriptlang.org/docs/handbook/2/objects.html'], ['TypeScript Handbook — Narrowing', 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html']],
}),
topic({
  id: 'ts-generics-utility', title: 'Generics & utility types', level: 'Advanced', mins: 90,
  what: 'Generics let one function or type work safely with many data types, and utility types like Partial and Pick transform existing types instead of duplicating them.',
  overview: 'A generic is a type parameter — a placeholder like <T> that is filled in at each use site, so a function can accept and return the same unknown type without falling back to any. You already use generics in useState<Product[]>([]) and Promise<User>. Utility types derive new types from old ones: Partial makes all fields optional (perfect for update payloads), Pick and Omit select or drop fields, Record builds dictionary types, and ReturnType extracts a function return type. keyof produces the union of an object keys, and as const freezes a value into literal types.',
  why: 'Generic API helpers (apiGet<T>), reusable hooks and update-form types are everyday senior-leaning code, and Partial/Pick/Omit are favourite interview questions. They also stop you copy-pasting near-identical interfaces that drift apart.',
  usedIn: 'One typed fetch helper serves products, orders and users; a ProductUpdate type is Partial<Product> instead of a hand-maintained copy; a status-label map is Record<OrderStatus, string> so adding a status forces you to add its label.',
  subs: ['Generic functions: <T> as a type placeholder', 'Generics you already use: useState<T>, Promise<T>, Array<T>', 'Generic constraints: <T extends { id: string }>', 'Partial<T> for update payloads', 'Pick<T, K> and Omit<T, K> for subsets', 'Record<K, V> for lookup maps', 'keyof and safe property access', 'as const for literal, readonly values'],
  concepts: [
    ['Why generics beat any', 'With any, a helper that takes a Product and returns it is typed as returning anything, so callers lose autocomplete and checking. With <T>, the compiler remembers the exact type passed in and guarantees the same type comes back. Same flexibility, full safety — that trade is the whole point.'],
    ['Partial, Pick, Omit in practice', 'Create forms need every field, update forms need any subset (Partial), list cards need a few fields (Pick), and public user responses must drop the password (Omit<User, "password">). Deriving these from one source interface means a field rename updates every derived type automatically.'],
    ['Record for exhaustive maps', 'Record<OrderStatus, string> requires a label for every status; add a new status to the union and the compiler flags the missing label. That exhaustiveness check turns "forgot to update the UI" bugs into compile errors.'],
    ['keyof and constraints', 'keyof Product is "id" | "name" | "price" | ..., so a getField(obj, key) helper can restrict key to real properties and return the correct value type. Constraints like <T extends { id: string }> promise the generic has at least those fields, letting you safely access t.id inside.'],
  ],
  code: `interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

// Generic helper: type in = type out, no any
async function apiGet<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Request failed: ' + res.status);
  return res.json() as Promise<T>;
}
// const products = await apiGet<Product[]>('/api/products');

// Utility types derived from one source
type ProductUpdate = Partial<Product>;              // all optional
type ProductCard = Pick<Product, 'id' | 'name' | 'price'>;
type NewProduct = Omit<Product, 'id'>;              // server creates id

type OrderStatus = 'pending' | 'paid' | 'shipped';
const statusLabels: Record<OrderStatus, string> = {
  pending: 'Waiting for payment',
  paid: 'Payment received',
  shipped: 'On the way',
  // removing one line = compile error
};

// keyof + constraint
function getById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

const roles = ['admin', 'customer'] as const;
type Role = (typeof roles)[number]; // 'admin' | 'customer'`,
  mistakes: ['Writing a generic that is only used once with one type — just use the concrete type', 'Using Partial for create payloads, letting required fields be missing', 'Hand-copying interfaces for card/update/public shapes instead of deriving with Pick/Omit/Partial'],
  task: 'Cold-code: a generic firstItem<T>(arr) and getById with an id constraint, then derive UserUpdate (Partial), PublicUser (Omit password) and a Record<Role, string> label map. Delete one Record entry and confirm the compiler complains.',
  done: 'You can write a generic function with a constraint, derive Partial/Pick/Omit/Record types from a base interface, and explain why generics are safer than any — all unaided.',
  problems: [
    { level: 'Easy', q: 'Write a generic wrapInArray<T>(value: T): T[] and show it used with a string and a Product.', solution: `function wrapInArray<T>(value: T): T[] {
  return [value];
}
const a = wrapInArray('hello');   // string[]
const b = wrapInArray(499);       // number[]` },
    { level: 'Medium', q: 'Given interface User { id, name, email, password, role }, derive PublicUser (no password), UserPreview (id + name) and UserUpdate (all optional except id required).', solution: `interface User { id: string; name: string; email: string; password: string; role: string }
type PublicUser = Omit<User, 'password'>;
type UserPreview = Pick<User, 'id' | 'name'>;
type UserUpdate = Partial<Omit<User, 'id'>> & { id: string };` },
  ],
  quiz: { q: 'Which utility type makes every property of Product optional, ideal for an update payload?', options: ['Pick<Product>', 'Partial<Product>', 'Record<Product>', 'Omit<Product>'], answer: 1, explain: 'Partial<T> makes all properties optional, matching PATCH/update payloads where any subset of fields may be sent.' },
  interview: [
    ['What problem do generics solve?', 'They let a function or type work with many types while preserving the relationship between input and output — apiGet<Product[]> returns Promise<Product[]> with full checking. Without generics you would duplicate code per type or fall back to any and lose safety.'],
    ['How do you type an update-user payload?', 'Derive it: Partial<Omit<User, "id" | "password">> makes editable fields optional and excludes fields clients must never set. Deriving from the base type keeps everything in sync when fields change.'],
  ],
  resources: [['TypeScript Handbook — Generics', 'https://www.typescriptlang.org/docs/handbook/2/generics.html'], ['TypeScript — Utility Types', 'https://www.typescriptlang.org/docs/handbook/utility-types.html']],
}),
topic({
  id: 'ts-react', title: 'Typing React: props, state, events & hooks', level: 'Core', mins: 90,
  what: 'Typing props, state and events turns React components into checked contracts, so passing the wrong prop or mishandling a form event fails before you run the app.',
  overview: 'Each component declares a props interface, and TypeScript checks every usage site against it. useState infers simple types from the initial value but needs an explicit generic for arrays, objects and nullable values, such as useState<Product[]>([]) or useState<User | null>(null). Event handlers use React event types — ChangeEvent<HTMLInputElement> for inputs, FormEvent for form submission — so e.target.value is correctly typed. Children are typed as ReactNode, and useRef is typed by what it holds: useRef<HTMLInputElement>(null) for DOM nodes or useRef<number>(0) for mutable values.',
  why: 'React + TypeScript is the default frontend stack in MERN job posts, and "how do you type props and useState?" is a standard screening question. It is also exactly where your earlier Next.js/TypeScript work was shallow — this makes it solid.',
  usedIn: 'A ProductCard with typed props cannot be rendered without a price; a login form with typed change/submit handlers catches e.target mistakes in the editor; a typed useRef focuses the search input safely with optional chaining.',
  subs: ['Props interfaces and destructuring props', 'Optional props and default values', 'children: ReactNode', 'useState inference vs explicit generics', 'Nullable state: useState<User | null>(null)', 'ChangeEvent and FormEvent handler types', 'Typing callback props: onAdd: (id: string) => void', 'useRef for DOM elements and mutable values'],
  concepts: [
    ['Props as a contract', 'A props interface documents exactly what a component needs and makes every parent prove it supplies those values with the right types. Optional props (?) plus defaults handle variations without any. This contract is what makes refactoring a component safe across a big codebase.'],
    ['When useState needs a generic', 'useState(0) infers number and useState("") infers string, so no annotation is needed. But useState([]) infers never[] and useState(null) infers null, so arrays, objects and nullable state need explicit generics: useState<Product[]>([]), useState<User | null>(null). Forgetting this is the most common beginner TypeScript-in-React error.'],
    ['Event types', 'React wraps native events in synthetic types parameterised by the element: ChangeEvent<HTMLInputElement> gives e.target.value as string, ChangeEvent<HTMLSelectElement> for dropdowns, FormEvent<HTMLFormElement> for onSubmit where you call e.preventDefault(). Typing the handler parameter correctly is what makes form code autocomplete properly.'],
    ['useRef typing', 'A DOM ref starts null and later holds the element, so it is useRef<HTMLInputElement>(null) and you access it with ref.current?.focus(). A value ref like useRef(0) holds a mutable number that does not trigger re-renders. The generic tells TypeScript which of these you mean.'],
  ],
  code: `import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';

interface Product { id: string; name: string; price: number }

interface ProductCardProps {
  product: Product;
  onAdd: (id: string) => void;
  badge?: string;
}

function ProductCard({ product, onAdd, badge }: ProductCardProps) {
  return (
    <div>
      <h3>{product.name}</h3>
      <p>Rs. {product.price}</p>
      {badge && <span>{badge}</span>}
      <button onClick={() => onAdd(product.id)}>Add to cart</button>
    </div>
  );
}

function SearchBox({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setQuery(e.target.value);
  }
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log('Searching:', query, results.length, selected?.name);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input ref={inputRef} value={query} onChange={handleChange} />
      <button type="button" onClick={() => inputRef.current?.focus()}>Focus</button>
      {children}
    </form>
  );
}`,
  mistakes: ['useState([]) without a generic, inferring never[] so pushing items errors', 'Typing props as any or inline object types repeated in every file instead of a named interface', 'Using e: any in handlers, losing typed e.target.value and autocomplete'],
  task: 'Cold-build a typed TodoItem component (props: todo, onToggle(id), onDelete(id)), a parent holding useState<Todo[]>([]), and a typed add-todo form with ChangeEvent/FormEvent. Remove a required prop at the usage site and read the error.',
  done: 'You can type props (incl. callbacks and children), state (incl. arrays and nullable), form events and a DOM ref from a blank file, and explain when useState needs an explicit generic.',
  problems: [
    { level: 'Easy', q: 'Type state for: a counter, a list of product names, and a possibly-logged-out current user { name: string }.', solution: `const [count, setCount] = useState(0);                       // inferred number
const [names, setNames] = useState<string[]>([]);
const [user, setUser] = useState<{ name: string } | null>(null);` },
    { level: 'Medium', q: 'Write a typed LoginForm with email/password state, a generic change handler for both inputs, and a submit handler that prevents default and logs values.', solution: `function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' });
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log(form.email, form.password.length);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input name="email" value={form.email} onChange={handleChange} />
      <input name="password" type="password" value={form.password} onChange={handleChange} />
      <button type="submit">Login</button>
    </form>
  );
}` },
  ],
  quiz: { q: 'Why does useState([]) cause errors when you later set an array of products?', options: ['React forbids arrays in state', 'TypeScript infers never[] from the empty array', 'useState needs a key prop', 'Arrays must be stored in useRef'], answer: 1, explain: 'An empty array literal gives no element type, so TypeScript infers never[]. Supply the generic: useState<Product[]>([]).' },
  interview: [
    ['How do you type props and state in React with TypeScript?', 'Props get a named interface (with optional fields and callback signatures like onAdd: (id: string) => void, children as ReactNode). useState relies on inference for primitives and explicit generics for arrays, objects and nullable values, e.g. useState<User | null>(null).'],
    ['How do you type a form change handler?', 'The parameter is ChangeEvent<HTMLInputElement> (element type varies: HTMLSelectElement, HTMLTextAreaElement), giving typed e.target.name/value. Submit handlers use FormEvent<HTMLFormElement> and call preventDefault.'],
  ],
  resources: [['React Docs — TypeScript', 'https://react.dev/learn/typescript'], ['TypeScript Handbook — JSX', 'https://www.typescriptlang.org/docs/handbook/jsx.html']],
}),
topic({
  id: 'ts-api-migration', title: 'Typing API responses, tsconfig & migrating JS to TS', level: 'Advanced', mins: 75,
  what: 'API responses get interfaces for compile-time safety plus zod for runtime proof, tsconfig strict mode sets the safety level, and JS projects migrate file by file.',
  overview: 'Typing a fetch result with an interface only tells the compiler what you hope the server sent — the actual JSON could be anything, so critical boundaries validate at runtime with zod and infer the TypeScript type from the schema with z.infer, keeping one source of truth. tsconfig.json controls the compiler: strict mode turns on the valuable checks (strictNullChecks, noImplicitAny), and flags like noUncheckedIndexedAccess add more. Migrating a JavaScript project is incremental: enable allowJs, rename files to .ts/.tsx one at a time starting with utilities and types, fix errors, and tighten strictness gradually instead of a big-bang rewrite.',
  why: 'Interviewers ask how you handle untrusted API data and what strict mode does; both answers show production maturity. Migration skill also matters because many real MERN codebases are half-JavaScript.',
  usedIn: 'Your React app validates the products response with zod before rendering, so a backend change fails loudly in development instead of rendering undefined prices. A strict tsconfig is the default in Vite/Next templates you will inherit on the job.',
  subs: ['Response interfaces for fetch/axios results', 'Why compile-time types cannot prove runtime data', 'zod schemas + z.infer as single source of truth', 'tsconfig essentials: strict, target, module, jsx', 'strictNullChecks and noImplicitAny in practice', 'allowJs and incremental file-by-file migration', 'Migration order: utils and types first, components later', 'Handling third-party JS without types (@types packages)'],
  concepts: [
    ['Types vs runtime validation', 'An interface on a fetch result is an assertion, not a check: if the API renames price to amount, TypeScript stays silent and the UI breaks. Zod parses the actual JSON at runtime and throws or reports errors when the shape is wrong. Use interfaces for code you control and zod at trust boundaries — API responses, form input, env variables.'],
    ['z.infer: one source of truth', 'Writing a zod schema and deriving the type with z.infer<typeof schema> means the runtime validator and compile-time type can never drift apart. This pattern is used on both sides of a MERN app: the same schema idea validates request bodies on Express and responses on React.'],
    ['Strict mode', '"strict": true enables a family of checks, most importantly strictNullChecks (null/undefined must be handled explicitly) and noImplicitAny (parameters cannot silently be any). New projects should start strict; the small upfront friction prevents the most common production crashes.'],
    ['Incremental migration', 'With allowJs, .js and .ts files coexist, so you rename leaf utilities first, add types at boundaries, and let errors guide you file by file. Trying to convert everything and enable strict on day one stalls a project; gradual migration with checkJs off and strict tightened later is how real teams do it.'],
  ],
  code: `import { z } from 'zod';

// One schema = runtime validation + compile-time type
const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number().positive(),
  tags: z.array(z.string()).default([]),
});
type Product = z.infer<typeof ProductSchema>;

async function fetchProducts(): Promise<Product[]> {
  const res = await fetch('/api/products');
  if (!res.ok) throw new Error('Failed: ' + res.status);
  const json: unknown = await res.json();
  return z.array(ProductSchema).parse(json); // throws if shape is wrong
}

// tsconfig.json (the parts that matter most)
// {
//   "compilerOptions": {
//     "strict": true,
//     "target": "ES2022",
//     "module": "ESNext",
//     "moduleResolution": "bundler",
//     "jsx": "react-jsx",
//     "allowJs": true,
//     "noUncheckedIndexedAccess": true
//   }
// }`,
  mistakes: ['Trusting a typed fetch result without runtime validation at the boundary', 'Turning strict off to silence errors instead of fixing null/any issues properly', 'Attempting a big-bang JS-to-TS rewrite instead of allowJs incremental migration'],
  task: 'Take a small JS utility file, migrate it to TypeScript with allowJs on, then write a zod schema for a User API response, derive its type with z.infer, and feed it a deliberately wrong payload to see parse fail. Explain strictNullChecks with one example.',
  done: 'You can type and runtime-validate an API response with zod + z.infer, explain strict mode flags, and describe a safe incremental migration plan unaided.',
  problems: [
    { level: 'Easy', q: 'Write a zod schema for a login request { email, password min 6 } and derive its TypeScript type.', solution: `import { z } from 'zod';
const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
type LoginInput = z.infer<typeof LoginSchema>;` },
    { level: 'Medium', q: 'A function getUserName(user) crashes when user is null. Show how strictNullChecks forces a fix and write the safe version.', solution: `interface User { name: string }
// With strictNullChecks, user: User | null cannot be used as User.
function getUserName(user: User | null): string {
  if (!user) return 'Guest';
  return user.name; // narrowed to User here
}` },
  ],
  quiz: { q: 'You type a fetch result as Product[]. The API actually returns price as a string. What happens?', options: ['TypeScript throws at runtime', 'The browser converts it automatically', 'Nothing catches it — types are erased, so you need runtime validation like zod', 'fetch rejects the promise'], answer: 2, explain: 'Interfaces are compile-time assertions only. Runtime validation (zod parse) is what actually checks incoming JSON.' },
  interview: [
    ['How do you make API responses type-safe?', 'I define a zod schema at the boundary, parse the unknown JSON with it, and derive the TypeScript type via z.infer so validator and type stay in sync. Plain interfaces alone only assert the shape; they cannot prove what the server sent.'],
    ['How would you migrate a JavaScript React app to TypeScript?', 'Enable allowJs so JS and TS coexist, start strict off if needed, rename utility/type files first, then components leaf-up, adding types at props and API boundaries. Tighten strict flags gradually once errors are manageable — never a big-bang rewrite.'],
  ],
  resources: [['Zod Docs', 'https://zod.dev/'], ['TypeScript — tsconfig Reference', 'https://www.typescriptlang.org/tsconfig/']],
}),
topic({
  id: 'node-runtime-npm', title: 'Node.js runtime & npm', level: 'Core', mins: 75,
  what: 'Node.js runs JavaScript outside the browser on the V8 engine, with an event loop built for handling many network requests without blocking.',
  overview: 'Node.js embeds Chrome V8 engine plus system APIs (files, network, processes) so JavaScript can run servers and tools. Its single-threaded event loop with non-blocking I/O means one process can handle thousands of concurrent connections: while one request waits on the database, Node serves others instead of sitting idle. npm manages packages through package.json, which records dependencies (needed in production), devDependencies (build/test tools), scripts (npm run dev) and version ranges using semver. nodemon restarts the server automatically on file changes during development.',
  why: '"What is Node and how does the event loop work?" opens almost every backend interview. package.json literacy — dependencies vs devDependencies, scripts, semver — is checked implicitly the moment you touch a real repo.',
  usedIn: 'Every Express API, build tool and script in a MERN project runs on Node; npm scripts are how you start dev servers, run builds and seed databases. Understanding non-blocking I/O explains why Express code is async everywhere.',
  subs: ['What Node is: V8 + system APIs outside the browser', 'Event loop and non-blocking I/O, honestly explained', 'Why Node suits APIs and struggles with CPU-heavy work', 'package.json anatomy: name, scripts, dependencies', 'dependencies vs devDependencies', 'npm install, npm run, npx', 'Semver: ^1.2.3, ~1.2.3, exact versions, package-lock.json', 'nodemon for auto-restart in development'],
  concepts: [
    ['Event loop in plain words', 'Node runs your JavaScript on one thread, but I/O operations (database, files, network) are handed off and their callbacks queued when done. The event loop keeps picking ready callbacks, so waiting never blocks other requests. CPU-heavy loops, however, do block everything — that is Node main weakness and why heavy computation goes to workers or other services.'],
    ['dependencies vs devDependencies', 'Dependencies (express, mongoose) are needed when the app runs in production; devDependencies (nodemon, typescript, eslint) are only for building and developing. Installing a runtime package as a devDependency can break production deploys that skip dev packages, and vice versa bloats them.'],
    ['Semver and the lockfile', 'Versions are MAJOR.MINOR.PATCH: ^4.18.2 allows compatible minor/patch updates, ~4.18.2 allows patch only. package.json states ranges, package-lock.json records the exact installed tree so every machine and CI installs identical versions — always commit the lockfile.'],
    ['Scripts as the project interface', 'npm scripts (dev, start, build, seed) standardise how a project is run so teammates and deployment platforms do not need to know internal commands. npm run dev executes the dev entry; plain npm start/test have shortcuts. Reading package.json scripts is the first step in any new repo.'],
  ],
  code: `// package.json — the project contract
// {
//   "name": "shop-api",
//   "version": "1.0.0",
//   "type": "module",
//   "scripts": {
//     "dev": "nodemon src/index.js",
//     "start": "node src/index.js",
//     "seed": "node src/seed.js"
//   },
//   "dependencies": {
//     "express": "^4.19.2",
//     "mongoose": "^8.5.0"
//   },
//   "devDependencies": {
//     "nodemon": "^3.1.0"
//   }
// }

// Non-blocking I/O: the timer does not freeze other work
console.log('1: request received');
setTimeout(() => console.log('3: slow DB reply handled'), 100);
console.log('2: next request can be served meanwhile');
// Output order: 1, 2, 3`,
  mistakes: ['Blocking the event loop with heavy synchronous loops or sync file reads in request handlers', 'Installing runtime packages as devDependencies (or nodemon as a production dependency)', 'Deleting or not committing package-lock.json, causing "works on my machine" version drift'],
  task: 'From an empty folder: npm init, install express (dependency) and nodemon (devDependency), add dev/start scripts, and write a tiny HTTP server. Explain aloud why the setTimeout example prints 1, 2, 3 and what ^ means in a version.',
  done: 'You can explain the event loop and non-blocking I/O simply, set up package.json with correct dependency types and scripts, and read semver ranges unaided.',
  problems: [
    { level: 'Easy', q: 'Predict the output order: console.log("A"); setTimeout(() => console.log("B"), 0); Promise.resolve().then(() => console.log("C")); console.log("D");', solution: `// A, D, C, B
// Sync code first (A, D), then microtasks (Promise C), then timers (B).` },
    { level: 'Medium', q: 'Your production deploy crashes with "Cannot find module nodemon" in start script, and express is missing. Diagnose from package.json habits.', solution: `// Likely causes:
// 1. start script uses nodemon (a devDependency, skipped in production).
//    Fix: "start": "node src/index.js", keep nodemon only in "dev".
// 2. express was installed with -D, so production install skipped it.
//    Fix: npm install express (moves it to dependencies) and commit lockfile.` },
  ],
  quiz: { q: 'Why can one Node process handle many concurrent API requests?', options: ['It spawns a thread per request', 'Non-blocking I/O lets the event loop serve other requests while waiting', 'JavaScript runs on the GPU', 'Express caches every response'], answer: 1, explain: 'I/O waits are handed off and callbacks queued; the single-threaded event loop keeps serving other work instead of blocking.' },
  interview: [
    ['Explain the Node.js event loop.', 'Node runs JS on one thread. Async I/O (DB, network, files) is delegated to the system/libuv, and when it completes, its callback is queued. The event loop continuously processes ready callbacks, so the process never idles waiting. The trade-off: CPU-heavy synchronous code blocks all requests.'],
    ['dependencies vs devDependencies?', 'Dependencies are required to run the app in production (express, mongoose). DevDependencies are development-only tools (nodemon, TypeScript, linters) and are typically skipped in production installs. Putting a runtime package in devDependencies breaks deploys.'],
  ],
  resources: [['Node.js Docs', 'https://nodejs.org/docs/latest/api/'], ['npm Docs — package.json', 'https://docs.npmjs.com/cli/v10/configuring-npm/package-json']],
}),
topic({
  id: 'node-modules-fs-env', title: 'Node modules, fs, path & environment variables', level: 'Core', mins: 75,
  what: 'Node code is organised into modules (CommonJS or ESM), uses built-in fs/path modules for files, and reads secrets and config from environment variables.',
  overview: 'Node historically used CommonJS (require/module.exports); modern projects use ES modules (import/export) enabled by "type": "module" in package.json or .mjs files — mixing them carelessly causes classic errors. Built-in modules need no install: fs/promises for async file work, path for OS-safe path joining, http, os, crypto and others. Configuration and secrets come from environment variables via process.env, loaded locally from a .env file with dotenv. The .env file is never committed to git; a .env.example documents required keys without values.',
  why: 'Every backend repo you join will have env-based config and a module system choice; "how do you store secrets?" is a standard interview and code-review checkpoint. fs/path basics appear in upload, logging and seeding code.',
  usedIn: 'Your Express server reads PORT, MONGO_URI and JWT_SECRET from process.env, serves uploaded files using path joins, and seeds data by reading JSON with fs. Deploying to Render/Railway means setting the same variables in their dashboards.',
  subs: ['CommonJS: require and module.exports', 'ES modules in Node: import/export, "type": "module"', 'Built-in modules: fs, path, http, os, crypto', 'fs/promises: readFile, writeFile with async/await', 'path.join and __dirname equivalents in ESM', 'process.env and reading config', 'dotenv and .env files', '.env in .gitignore + .env.example pattern'],
  concepts: [
    ['CJS vs ESM in Node', 'CommonJS loads synchronously with require and is the older default; ESM is the standard JavaScript module system with import/export and top-level await. A project picks one via package.json type field; importing ESM-only packages from CJS (or forgetting file extensions in ESM relative imports) are the usual friction points. New MERN projects should use ESM.'],
    ['Async fs over sync fs', 'fs.readFileSync blocks the event loop until the disk responds — acceptable in a startup script, harmful inside a request handler. fs/promises with await lets other requests proceed while the file loads. Rule: sync only at startup, async everywhere else.'],
    ['path.join for safe paths', 'Hard-coding slashes breaks across operating systems and invites traversal bugs. path.join(__dirname, "uploads", filename) builds correct paths anywhere, and path.resolve gives absolute paths. In ESM, __dirname is recreated from import.meta.url.'],
    ['Secrets via environment', 'Database URLs, JWT secrets and API keys differ per environment and must never live in code or git history. process.env reads them at runtime; dotenv loads a local .env for development; production platforms inject real variables. Commit .env.example with key names only so teammates know what to set.'],
  ],
  code: `import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import 'dotenv/config'; // loads .env into process.env

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) throw new Error('MONGO_URI is not set in .env');

async function loadSeedProducts() {
  const file = path.join(__dirname, 'data', 'products.json');
  const text = await readFile(file, 'utf-8');
  return JSON.parse(text);
}

async function saveReport(report) {
  const file = path.join(__dirname, 'reports', 'latest.json');
  await writeFile(file, JSON.stringify(report, null, 2));
}

console.log('Server will run on port', PORT);`,
  mistakes: ['Committing .env with real secrets to GitHub — bots scan for leaked keys within minutes', 'Using readFileSync inside request handlers, blocking every other request', 'Mixing require and import in one project without understanding the type field'],
  task: 'Cold-build a small ESM script: load PORT and a fake API_KEY from .env via dotenv, read a products.json with fs/promises + path.join, print names, and write a summary file. Add .env to .gitignore and create .env.example.',
  done: 'You can set up ESM vs CJS correctly, read/write files asynchronously with safe paths, and handle env config with the .env/.env.example pattern unaided.',
  problems: [
    { level: 'Easy', q: 'Write code that reads process.env.PORT with a 5000 fallback and throws a clear error if JWT_SECRET is missing.', solution: `const PORT = Number(process.env.PORT) || 5000;
if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}` },
    { level: 'Medium', q: 'A teammate clones your repo and the app crashes: MONGO_URI undefined, and their .env was never created. What repo files prevent this confusion?', solution: `// Commit .env.example listing required keys with dummy values:
// PORT=5000
// MONGO_URI=mongodb://localhost:27017/shop
// JWT_SECRET=change-me
// Keep real .env in .gitignore, and validate env at startup with
// clear errors naming the missing variable.` },
  ],
  quiz: { q: 'Where should a production JWT secret live?', options: ['Hard-coded in auth.js', 'In a committed .env file', 'In environment variables set on the server/platform', 'In the frontend bundle'], answer: 2, explain: 'Secrets come from environment variables injected by the platform; code and git history must never contain them.' },
  interview: [
    ['CommonJS vs ES modules in Node?', 'CommonJS uses require/module.exports and loads synchronously; ESM uses import/export, supports top-level await, and is enabled with "type": "module". ESM relative imports need file extensions. New projects should standardise on ESM; older codebases may still be CommonJS.'],
    ['How do you manage configuration and secrets?', 'Through environment variables read via process.env, loaded from .env locally with dotenv and injected by the platform in production. .env is gitignored, .env.example documents required keys, and the app validates required variables at startup.'],
  ],
  resources: [['Node.js Docs — File System', 'https://nodejs.org/docs/latest/api/fs.html'], ['Node.js Docs — Modules', 'https://nodejs.org/docs/latest/api/modules.html']],
}),
topic({
  id: 'http-rest', title: 'HTTP & REST API design', level: 'Core', mins: 90,
  what: 'REST APIs are built from HTTP methods, status codes and resource URLs — get these conventions right and any frontend or interviewer can predict your API.',
  overview: 'HTTP is a request/response protocol: the client sends a method, URL, headers and optional body; the server replies with a status code, headers and usually JSON. REST organises URLs around resources (nouns): GET /api/products lists, POST /api/products creates, GET /api/products/:id reads one, PUT/PATCH updates, DELETE removes. Data travels in three places — path params identify a resource, query strings filter/sort/paginate, and the body carries create/update payloads. Status codes communicate outcome precisely: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 500 Server Error. REST is stateless: each request carries everything needed, including the auth token.',
  why: 'API design questions appear in every full-stack interview, and wrong methods/status codes are the fastest way to look junior in a take-home task. This mental model must be solid before Express controllers make sense.',
  usedIn: 'Your React app calls GET /api/orders?status=paid&page=2 with an Authorization header and expects 201 on checkout creation, 401 when the token expires, and a consistent JSON error otherwise. Every MERN feature is this pattern repeated.',
  subs: ['Request/response anatomy: method, URL, headers, body', 'Methods: GET, POST, PUT, PATCH, DELETE', 'Status codes: 2xx success, 4xx client error, 5xx server error', 'Resource naming: plural nouns, no verbs in URLs', 'Path params vs query string vs request body', 'Headers: Content-Type, Authorization', 'Idempotency: which methods are safe to retry', 'Statelessness and why tokens travel with every request'],
  concepts: [
    ['Methods carry meaning', 'GET reads and must not change data; POST creates; PUT replaces a whole resource; PATCH partially updates; DELETE removes. Using POST for everything (or GET to delete) breaks caching, retries and every client expectation. Interviewers check this first when reviewing API code.'],
    ['Status codes are the contract', 'Returning 200 with { error: "not found" } forces clients to parse bodies to detect failure. Correct codes let frontends branch reliably: 201 after creation, 400 for validation, 401 for missing/expired auth, 403 for authenticated-but-not-allowed, 404 for missing resources, 409 for conflicts like duplicate email, 500 only for genuine server faults.'],
    ['Where data belongs', 'Path params identify which resource (/products/123), query params modify how a list is returned (?search=mouse&page=2&sort=price), and the body carries the payload for create/update. Putting filters in the body of a GET or ids only in the body breaks conventions and tooling.'],
    ['Idempotency and statelessness', 'Idempotent operations can be retried safely with the same result: GET, PUT and DELETE are idempotent, POST generally is not (retrying may create duplicates — hence payment idempotency keys). Statelessness means the server keeps no session memory between requests; the JWT or cookie rides along every time, which is what lets APIs scale horizontally.'],
  ],
  code: `// REST resource design for a shop API
// GET    /api/products                 list (query: ?search=&page=&sort=)
// POST   /api/products                 create        -> 201
// GET    /api/products/:id             read one      -> 200 / 404
// PATCH  /api/products/:id             partial update
// DELETE /api/products/:id             delete        -> 200 / 204
// GET    /api/users/:userId/orders     nested collection
// POST   /api/orders                   checkout      -> 201
// PATCH  /api/orders/:id/status        { "status": "shipped" }

// Example exchange
// Request:
//   POST /api/products
//   Content-Type: application/json
//   Authorization: Bearer <token>
//   { "name": "Wireless Mouse", "price": 499, "stock": 50 }
//
// Response: 201 Created
//   { "success": true, "data": { "id": "p1", "name": "Wireless Mouse", "price": 499 } }
//
// Error response: 400 Bad Request
//   { "success": false, "message": "Price must be a positive number" }`,
  mistakes: ['Returning 200 for errors, or 500 for validation/auth problems', 'Verb URLs like /api/getProducts or /api/deleteProduct/5 instead of resource + method', 'Using GET requests that mutate data (delete via link) — crawlers and retries will fire them'],
  task: 'On paper, design the full REST API for todos and for shop orders: methods, URLs, query options, request bodies, success and error status codes. Then explain each choice aloud as if in an interview, including where search/pagination data goes and why.',
  done: 'You can design resource URLs with correct methods, place data in path/query/body correctly, choose precise status codes, and explain idempotency and statelessness unaided.',
  problems: [
    { level: 'Easy', q: 'A user registers with an email that already exists. Which status code and why — 400, 401, 403 or 409?', solution: `// 409 Conflict: the request is valid but conflicts with current
// server state (duplicate unique email). 400 is for malformed input,
// 401 missing auth, 403 authenticated but not allowed.` },
    { level: 'Medium', q: 'Design endpoints for: list products with search + category filter, get one product, admin creates product, customer places order, admin updates order status.', solution: `// GET    /api/products?search=mouse&category=electronics&page=1&limit=20
// GET    /api/products/:id
// POST   /api/products            (admin)  -> 201
// POST   /api/orders              (customer, body: items) -> 201
// PATCH  /api/orders/:id/status   (admin, body: { status }) -> 200` },
  ],
  quiz: { q: 'Which request correctly deletes product 42 in a REST API?', options: ['GET /api/deleteProduct/42', 'POST /api/products/delete with id in body', 'DELETE /api/products/42', 'GET /api/products/42?action=delete'], answer: 2, explain: 'The method carries the action and the URL names the resource: DELETE /api/products/42.' },
  interview: [
    ['PUT vs PATCH?', 'PUT replaces the entire resource with the payload sent; PATCH applies a partial update with only changed fields. PATCH is what most MERN update endpoints actually implement, even when casually labelled PUT. PUT is idempotent; PATCH may or may not be depending on implementation.'],
    ['401 vs 403?', '401 Unauthorized means not authenticated — missing or invalid/expired token, so the client should log in again. 403 Forbidden means authenticated but not allowed — for example a customer hitting an admin route. Returning the right one lets the frontend react correctly.'],
  ],
  resources: [['MDN — HTTP Overview', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview'], ['MDN — HTTP Status Codes', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status']],
}),
topic({
  id: 'express-routing-middleware', title: 'Express routing & middleware', level: 'Core', mins: 90,
  what: 'Express turns Node HTTP handling into routes and middleware: small functions chained in order that read the request, act, and pass control with next().',
  overview: 'Express is a minimal web framework: you create an app, register middleware with app.use, define routes per method and path, and listen on a port. Middleware functions receive (req, res, next) and run in registration order — express.json() parses JSON bodies, logging middleware records requests, auth middleware guards routes, and route handlers finally respond. Handlers read input from req.params (path), req.query (query string) and req.body (parsed JSON). As APIs grow, routes split into files using express.Router, mounted under prefixes like /api/products.',
  why: 'This is the core backend skill in every MERN job description; interviewers ask you to explain middleware and often to write a small API live. It is also the skeleton every later topic (validation, auth, uploads) plugs into.',
  usedIn: 'Your shop API mounts product, order and auth routers; a logger and JSON parser run first, auth middleware protects order routes, and controllers return JSON. The support panel style CRUD you built is exactly this pattern.',
  subs: ['Creating an Express app and listening on a port', 'Routes: app.get/post/patch/delete with paths', 'req.params, req.query, req.body', 'res.json, res.status, res.send', 'Middleware concept and the next() chain', 'express.json() body parsing (and why req.body is undefined without it)', 'Splitting routes with express.Router', 'Mounting routers: app.use("/api/products", productRouter)'],
  concepts: [
    ['Middleware chain order', 'Middleware runs in the exact order registered, and each must either respond or call next() — forgetting next() hangs the request forever. Global middleware (json parsing, cors, logging) is registered before routes; error handlers go last. Order bugs are the most common Express beginner issue.'],
    ['req and res anatomy', 'req carries params, query, body, headers and anything middleware attaches (like req.user). res sends the reply: res.status(201).json({...}) chains status and JSON body. Sending twice throws "headers already sent", so handlers return after responding, especially in conditionals.'],
    ['Router for structure', 'express.Router creates a mini-app per resource: productRoutes.js defines GET /, POST /, GET /:id, and the main app mounts it at /api/products. This keeps files small and mirrors the resource design from the REST topic.'],
    ['Why express.json() exists', 'HTTP bodies arrive as raw bytes; Express does not parse JSON automatically. app.use(express.json()) reads and parses application/json bodies into req.body. Without it req.body is undefined — a rite-of-passage bug every MERN developer hits once.'],
  ],
  code: `import express from 'express';

const app = express();
app.use(express.json()); // parse JSON bodies into req.body

// Custom middleware: runs for every request, then next()
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

let products = [
  { id: '1', name: 'Wireless Mouse', price: 499 },
  { id: '2', name: 'Keyboard', price: 1299 },
];

// GET /api/products?search=mouse
app.get('/api/products', (req, res) => {
  const { search } = req.query;
  const result = search
    ? products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    : products;
  res.json({ success: true, data: result });
});

// GET /api/products/:id  -> req.params.id
app.get('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  res.json({ success: true, data: product });
});

// POST /api/products  -> req.body
app.post('/api/products', (req, res) => {
  const { name, price } = req.body;
  const product = { id: String(Date.now()), name, price };
  products.push(product);
  res.status(201).json({ success: true, data: product });
});

app.listen(5000, () => console.log('API running on http://localhost:5000'));`,
  mistakes: ['Forgetting express.json(), then wondering why req.body is undefined', 'Middleware that neither responds nor calls next(), hanging requests silently', 'Registering routes before body-parsing/auth middleware so they run unprotected or unparsed'],
  task: 'Cold-build an in-memory todos API: list with ?completed filter, get one (404 handling), create (201), toggle complete, delete — plus a request-logger middleware. Test every route with curl or Postman/Thunder Client, then split todos into a Router file.',
  done: 'You can build an Express app with middleware, params/query/body handling, correct status codes and Router-split files from a blank folder, and explain the next() chain.',
  problems: [
    { level: 'Easy', q: 'Write a middleware that blocks requests without an x-api-key header equal to "secret123" with 401, otherwise calls next().', solution: `function requireApiKey(req, res, next) {
  if (req.headers['x-api-key'] !== 'secret123') {
    return res.status(401).json({ success: false, message: 'Invalid API key' });
  }
  next();
}` },
    { level: 'Medium', q: 'Build PATCH /api/todos/:id that updates title/completed only if provided, returns 404 for unknown id, and never allows changing id.', solution: `app.patch('/api/todos/:id', (req, res) => {
  const todo = todos.find((t) => t.id === req.params.id);
  if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
  const { title, completed } = req.body;
  if (title !== undefined) todo.title = title;
  if (completed !== undefined) todo.completed = completed;
  res.json({ success: true, data: todo });
});` },
  ],
  quiz: { q: 'What happens if a middleware neither sends a response nor calls next()?', options: ['Express skips to the route automatically', 'The request hangs until timeout', 'Express returns 500', 'The next middleware runs twice'], answer: 1, explain: 'Control only moves forward via next() or a response; doing neither leaves the request hanging.' },
  interview: [
    ['What is middleware in Express?', 'Functions with (req, res, next) that run in registration order before route handlers. They parse bodies, log, authenticate, validate, or handle errors, then call next() to continue the chain or respond directly to stop it. Order of registration defines execution order.'],
    ['params vs query vs body?', 'Params identify a resource in the path (/products/:id), query modifies list requests (?search=&page=), and body carries create/update payloads parsed by express.json(). Each has a distinct job in REST design.'],
  ],
  resources: [['Express Docs — Routing', 'https://expressjs.com/en/guide/routing.html'], ['Express Docs — Using Middleware', 'https://expressjs.com/en/guide/using-middleware.html']],
}),
topic({
  id: 'express-validation-errors', title: 'Validation (zod) & error-handling middleware', level: 'Core', mins: 90,
  what: 'Never trust client input: zod schemas validate request bodies, and one central error handler turns every failure into consistent JSON with the right status code.',
  overview: 'Validation checks that incoming data has the right shape and sensible values before it touches business logic or the database — required fields, email format, positive prices, string lengths. Zod schemas declare these rules once; safeParse returns success or detailed issues without throwing, letting you reply 400 with clear messages. Errors elsewhere are forwarded with next(err) to a central error-handling middleware (four arguments: err, req, res, next) registered last, which logs the error and sends one consistent shape like { success: false, message }. Async handlers need a wrapper (or Express 5 behaviour) so rejected promises reach that handler instead of crashing or hanging. A final 404 handler catches unmatched routes.',
  why: 'Validation and error handling separate demo code from production code, and interviewers probe both: "how do you validate input?" and "how do you handle errors in Express?" Consistent error JSON is also what your React frontend depends on.',
  usedIn: 'Register/login/product forms are validated server-side even though React also checks, because anyone can call the API directly with curl. Every error — validation, not found, duplicate email, database failure — returns the same shape your frontend toast system expects.',
  subs: ['Why server-side validation is non-negotiable', 'Zod schemas for request bodies', 'safeParse vs parse and formatting issues', 'Validation middleware factory: validate(schema)', 'Central error handler with 4 arguments', 'Custom ApiError with statusCode', 'Async handler wrapper for rejected promises', '404 handler for unknown routes + consistent error JSON'],
  concepts: [
    ['Validate at the boundary', 'Frontend validation is user experience; backend validation is security and data integrity, because APIs can be called directly. Every req.body, params and query input is untrusted until a schema proves its shape. This also protects the database from garbage that Mongoose would otherwise store happily.'],
    ['safeParse flow', 'schema.safeParse(req.body) returns { success: true, data } with cleaned/typed data, or { success: false, error } listing every issue. Responding 400 with the first clear message (or all field errors) helps frontend forms display problems next to fields. Using parsed data — not raw req.body — also strips unknown fields clients should not set, like role or isAdmin.'],
    ['Central error handling', 'Instead of try/catch + res.status in every controller, handlers throw or next(new ApiError(404, "Product not found")) and one error middleware formats everything. It distinguishes known ApiErrors (send their status/message) from unexpected errors (log fully, send generic 500 without leaking internals).'],
    ['Async errors need forwarding', 'Express 4 does not catch rejected promises from async handlers automatically; an unhandled rejection can hang the request. A small asyncHandler wrapper catches and forwards to next(err). Knowing this detail signals real Express experience in interviews.'],
  ],
  code: `import express from 'express';
import { z } from 'zod';

const app = express();
app.use(express.json());

class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const createProductSchema = z.object({
  name: z.string().trim().min(2, 'Name is too short'),
  price: z.number().positive('Price must be positive'),
  stock: z.number().int().min(0).default(0),
});

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const message = result.error.issues.map((i) => i.message).join(', ');
    return next(new ApiError(400, message));
  }
  req.body = result.data; // cleaned, typed, unknown fields stripped
  next();
};

app.post('/api/products', validate(createProductSchema),
  asyncHandler(async (req, res) => {
    const product = { id: String(Date.now()), ...req.body };
    res.status(201).json({ success: true, data: product });
  }));

app.use((req, res, next) => next(new ApiError(404, 'Route not found')));

// Central error handler — 4 args, registered last
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    success: false,
    message: status === 500 ? 'Internal server error' : err.message,
  });
});

app.listen(5000);`,
  mistakes: ['Trusting frontend validation and storing raw req.body directly (mass-assignment: role/isAdmin injection)', 'Scattering inconsistent error shapes/statuses across controllers', 'Leaking stack traces or database errors to clients in 500 responses'],
  task: 'Cold-build register + create-product endpoints with zod validation middleware, an ApiError class, asyncHandler and central error + 404 handlers. Test: missing fields, negative price, extra isAdmin field (must be stripped), unknown route — verify status codes and JSON shape each time.',
  done: 'You can write zod validation middleware, a central error handler with consistent JSON, and explain safeParse, async error forwarding and why server validation matters — unaided.',
  problems: [
    { level: 'Easy', q: 'Write a zod schema for creating a todo: title required 1-100 chars, completed optional boolean default false.', solution: `const createTodoSchema = z.object({
  title: z.string().trim().min(1).max(100),
  completed: z.boolean().default(false),
});` },
    { level: 'Medium', q: 'A controller does: const user = await User.findById(id); res.json(user) — for a missing user it returns null with 200. Fix it properly with ApiError + asyncHandler.', solution: `const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');
  res.json({ success: true, data: user });
});` },
  ],
  quiz: { q: 'How does Express recognise an error-handling middleware?', options: ['Its name contains "error"', 'It has four parameters: err, req, res, next', 'It is registered with app.error()', 'It returns a rejected promise'], answer: 1, explain: 'The four-argument signature is how Express distinguishes error handlers; they must also be registered after routes.' },
  interview: [
    ['How do you validate input in Express?', 'With zod schemas in a reusable validate middleware using safeParse: invalid input gets 400 with clear messages, valid input replaces req.body with cleaned data so unknown fields like isAdmin are stripped. Frontend validation is UX; server validation is the actual guard.'],
    ['How do you handle errors centrally?', 'Controllers throw typed ApiErrors (status + message) or forward with next(err); an async wrapper catches rejected promises. One four-argument error middleware registered last formats consistent JSON, logs unexpected errors, and returns generic 500s without leaking internals.'],
  ],
  resources: [['Express Docs — Error Handling', 'https://expressjs.com/en/guide/error-handling.html'], ['Zod Docs', 'https://zod.dev/']],
}),
topic({
  id: 'express-cors-uploads-logging', title: 'CORS, file uploads & logging', level: 'Core', mins: 75,
  what: 'CORS controls which frontends may call your API from a browser, multer handles file uploads, and logging tells you what your server actually did.',
  overview: 'Browsers block cross-origin JavaScript requests unless the server opts in via CORS headers — your React app on localhost:5173 calling an API on localhost:5000 is cross-origin, so Express needs the cors middleware configured with allowed origins and, for cookies, credentials: true with an exact origin (never *). File uploads arrive as multipart/form-data, which express.json cannot parse; multer parses them to disk or memory storage with size and type limits. Request logging with morgan in development (and structured loggers like winston/pino in production) records method, path, status and response time for debugging.',
  why: 'CORS errors are the first wall every MERN beginner hits when connecting React to Express, and explaining them correctly is a classic interview check. Uploads appear in most real projects — profile photos, product images, resumes.',
  usedIn: 'Your Vite frontend origin is whitelisted in CORS, product images upload through multer then onward to Cloudinary, and morgan logs show exactly which requests your React app made when something looks wrong.',
  subs: ['Same-origin policy and why CORS exists', 'cors middleware: origin whitelist', 'credentials: true and why * breaks with cookies', 'Preflight OPTIONS requests, briefly', 'multipart/form-data vs JSON bodies', 'Multer disk vs memory storage', 'Upload limits: file size, count, type filter', 'Morgan request logging; winston/pino awareness'],
  concepts: [
    ['CORS is a browser rule', 'CORS does not protect your API from curl or other servers — it stops malicious websites from reading responses in a victim browser. The server declares allowed origins via headers; the browser enforces it. That is why Postman works while the browser blocks: Postman is not bound by same-origin policy.'],
    ['Origins and credentials', 'For token-in-header APIs, a simple origin whitelist suffices. For cookie auth, the frontend must send credentials: "include" and the server must reply with the exact origin plus Access-Control-Allow-Credentials — wildcard * is rejected by browsers in credentialed mode. Misconfiguring this pair causes endless login-cookie bugs.'],
    ['Multer storage choices', 'Disk storage writes files to your server (simple, but lost on many cloud deploys and does not scale); memory storage keeps a buffer ideal for forwarding to Cloudinary/S3. Either way enforce limits (fileSize, files count) and a fileFilter for allowed types, or uploads become a denial-of-service and malware hole.'],
    ['Logging levels', 'Morgan dev format prints one line per request — perfect while building. Production wants structured logs (JSON, levels like info/warn/error, no passwords/tokens) via winston or pino, shipped somewhere searchable. console.log everywhere is not a logging strategy.'],
  ],
  code: `import express from 'express';
import cors from 'cors';
import multer from 'multer';
import morgan from 'morgan';

const app = express();

app.use(morgan('dev')); // GET /api/products 200 12ms
app.use(cors({
  origin: ['http://localhost:5173', 'https://jaiminsoni.in'],
  credentials: true, // allow cookies; origin must be exact, not *
}));
app.use(express.json());

// Memory storage: buffer forwarded to Cloudinary later
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files are allowed'));
  },
});

// Field name in form-data must be "image"
app.post('/api/products/image', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No image uploaded' });
  res.json({
    success: true,
    data: { originalName: req.file.originalname, size: req.file.size },
  });
});

app.listen(5000);`,
  mistakes: ['Setting cors origin "*" together with credentials/cookies and debugging for hours', 'Accepting uploads without size/type limits', 'Logging request bodies containing passwords or tokens'],
  task: 'Cold-build an API with origin-whitelisted CORS + morgan, and a multer image-upload endpoint (2 MB limit, images only). Call it from a tiny HTML page on another port to see CORS pass/fail, and test oversized and wrong-type uploads.',
  done: 'You can configure CORS (incl. credentials rules), accept a validated file upload with multer, add request logging, and explain why Postman ignores CORS — unaided.',
  problems: [
    { level: 'Easy', q: 'Your React app (5173) gets a CORS error calling the API (5000), but Postman works. Explain and fix.', solution: `// Browsers enforce same-origin policy; Postman does not.
// Fix on the server: app.use(cors({ origin: 'http://localhost:5173' }))
// registered before routes. For cookies add credentials: true on
// server and credentials: 'include' / withCredentials on client.` },
    { level: 'Medium', q: 'Configure multer for a resume upload: PDF only, max 1 MB, stored in memory, field name "resume".', solution: `const uploadResume = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 1 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') cb(null, true);
    else cb(new Error('Only PDF resumes are allowed'));
  },
});
app.post('/api/apply', uploadResume.single('resume'), handler);` },
  ],
  quiz: { q: 'Why does a request succeed in Postman but fail with a CORS error in the browser?', options: ['Postman uses a different API key', 'CORS is enforced by browsers, not by servers or Postman', 'The server is down for browsers', 'JSON is blocked cross-origin'], answer: 1, explain: 'Same-origin policy is a browser security feature; non-browser clients are not bound by it.' },
  interview: [
    ['What is CORS and how do you configure it?', 'Browsers block cross-origin reads unless the server sends CORS headers allowing that origin. In Express I use the cors middleware with an explicit origin whitelist; for cookie auth I add credentials: true and an exact origin, since wildcard is invalid with credentials.'],
    ['How do file uploads work in Express?', 'Uploads use multipart/form-data, parsed by multer into req.file/req.files. I enforce size/count limits and a type filter, use memory storage when forwarding to Cloudinary/S3, and never trust the client-provided filename or type blindly.'],
  ],
  resources: [['Express Docs — CORS middleware', 'https://expressjs.com/en/resources/middleware/cors.html'], ['Multer on GitHub', 'https://github.com/expressjs/multer']],
}),
topic({
  id: 'express-api-structure', title: 'API structure, pagination, search & filtering', level: 'Core', mins: 90,
  what: 'A layered API (routes, controllers, services, models) with pagination, search, filtering and sorting is the shape of every production MERN backend.',
  overview: 'As endpoints multiply, code separates into layers: routes map URLs to controllers, controllers handle HTTP concerns (input, status, response), services hold business logic, and models talk to the database. List endpoints never return everything: pagination with page/limit (skip = (page-1)*limit) bounds response size and returns metadata like total and totalPages. Search, filtering and sorting are driven by query params translated into database queries — never by interpolating raw user input. A consistent response envelope ({ success, data, pagination }) lets the frontend handle every endpoint the same way.',
  why: '"How would you structure a Node API?" and "how does pagination work?" are staple interview questions, and take-home tasks grade list-endpoint quality heavily. This structure is also what makes your own projects maintainable.',
  usedIn: 'Your product listing supports ?search=mouse&category=electronics&sort=price&page=2&limit=12, the admin orders page filters by status, and controllers stay thin because services own rules like stock checks.',
  subs: ['Layered structure: routes / controllers / services / models', 'Thin controllers, logic in services', 'Pagination: page, limit, skip, total, totalPages', 'Sorting with sort query param (whitelisted fields)', 'Filtering by category/status/price range', 'Search with case-insensitive regex (and its limits)', 'Consistent response envelope', 'Validating and capping query params (max limit)'],
  concepts: [
    ['Why layers exist', 'Routes answer "which URL", controllers answer "what HTTP in/out", services answer "what are the business rules", models answer "how is data stored". Keeping rules out of controllers makes them testable and reusable (the same createOrder service can serve REST today and a queue tomorrow). For small apps routes+controllers+models is enough — add services when logic grows.'],
    ['Pagination mechanics', 'Clients request page and limit; the server skips (page-1)*limit records and returns limit records plus total count so the UI can render page buttons. Always cap limit (e.g. max 100) or a client can request limit=1000000 and hammer the database. Cursor pagination suits infinite scroll/feeds; offset suits admin tables.'],
    ['Safe query building', 'Query params are strings and untrusted: convert numbers explicitly, whitelist sortable/filterable fields, and escape regex special characters in search terms. Passing req.query straight into a Mongo query invites NoSQL injection (for example ?price[$gt]=0 tricks) — build the filter object field by field.'],
    ['Response envelope', 'Every success returns { success: true, data, pagination? } and every error { success: false, message }. Predictability lets frontend code share one API helper and one error-toast path across the whole app.'],
  ],
  code: `// Structure:
// src/routes/product.routes.js
// src/controllers/product.controller.js
// src/services/product.service.js
// src/models/product.model.js

// Controller: HTTP in/out only
export const listProducts = asyncHandler(async (req, res) => {
  const result = await productService.list(req.query);
  res.json({ success: true, data: result.items, pagination: result.pagination });
});

// Service: query building + pagination math
async function list(query) {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 12));
  const filter = {};
  if (query.category) filter.category = query.category;
  if (query.search) {
    const safe = query.search.replace(/[.*+?^$()|[\\]\\\\]/g, '\\\\$&');
    filter.name = { $regex: safe, $options: 'i' };
  }
  if (query.minPrice || query.maxPrice) {
    filter.price = {};
    if (query.minPrice) filter.price.$gte = Number(query.minPrice);
    if (query.maxPrice) filter.price.$lte = Number(query.maxPrice);
  }
  const allowedSorts = { price: { price: 1 }, '-price': { price: -1 }, newest: { createdAt: -1 } };
  const sort = allowedSorts[query.sort] || { createdAt: -1 };

  const total = await Product.countDocuments(filter);
  const items = await Product.find(filter)
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(limit);
  return {
    items,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  };
}`,
  mistakes: ['Returning entire collections without pagination, then timing out as data grows', 'Passing req.query directly into Mongo queries (NoSQL injection and weird filters)', 'Fat controllers with business logic copy-pasted across endpoints'],
  task: 'Refactor a flat products API into routes/controllers/services/models, then cold-add search + category + price-range filtering, whitelisted sorting and page/limit pagination with metadata. Test edge cases: page beyond end, limit=10000 (capped), search with regex characters.',
  done: 'You can structure a layered API and implement safe search/filter/sort/pagination with a consistent envelope from scratch, and explain offset vs cursor pagination basics.',
  problems: [
    { level: 'Easy', q: 'Page 3, limit 20: how many records are skipped, and which record numbers are returned?', solution: `// skip = (3 - 1) * 20 = 40. Returns records 41-60 (if they exist).` },
    { level: 'Medium', q: 'Why is Product.find(req.query) dangerous, and what do you do instead?', solution: `// req.query is untrusted: ?price[$gt]=0 or ?role=admin style input
// can inject operators/fields (NoSQL injection) and break types.
// Instead build the filter field-by-field with whitelists and
// explicit Number/Boolean conversion, as in the service example.` },
  ],
  quiz: { q: 'A client requests ?page=2&limit=10. How many documents should the query skip?', options: ['2', '10', '20', '0'], answer: 1, explain: 'skip = (page - 1) * limit = (2 - 1) * 10 = 10, returning records 11-20.' },
  interview: [
    ['How do you structure an Express API?', 'Routes map URLs, controllers handle HTTP input/output, services hold business logic, models define data access. Middleware handles cross-cutting concerns (auth, validation, errors). Small apps may merge service into controller, but the separation keeps rules testable as it grows.'],
    ['How do you implement pagination, search and filtering?', 'Parse page/limit from query with caps, compute skip, count total for metadata, build filters field-by-field from whitelisted params with type conversion, escape search regex, and whitelist sort fields. Responses use a consistent envelope with pagination metadata.'],
  ],
  resources: [['Express Docs — Routing', 'https://expressjs.com/en/guide/routing.html'], ['MongoDB Docs — Query Documents', 'https://www.mongodb.com/docs/manual/tutorial/query-documents/']],
}),
topic({
  id: 'mongo-basics-crud', title: 'MongoDB basics & CRUD', level: 'Core', mins: 90,
  what: 'MongoDB stores JSON-like documents in collections instead of rows in tables, which maps naturally onto JavaScript objects in a MERN app.',
  overview: 'MongoDB is a document database: a database contains collections, collections contain documents (BSON, a binary superset of JSON with types like ObjectId and Date). Each document has a unique _id, by default an ObjectId generated client-side. CRUD maps to insertOne/insertMany, find/findOne, updateOne/updateMany with operators like $set, and deleteOne/deleteMany. Compared with SQL, MongoDB trades joins and strict schemas for flexible documents and easy horizontal scaling; SQL remains stronger for highly relational, transactional data — honest trade-offs matter in interviews. mongosh is the shell for ad-hoc queries and Compass is the GUI for browsing data.',
  why: 'MongoDB is the M in MERN and appears in nearly every job description you target. Interviewers ask NoSQL vs SQL and basic CRUD fluency; fumbling $set or ObjectId signals tutorial-only knowledge.',
  usedIn: 'Products, users and orders live as documents whose nested fields (order items, addresses) sit inside one document instead of spread across joined tables. Compass is where you verify what your API actually saved when debugging.',
  subs: ['NoSQL vs SQL: honest trade-offs', 'Database > collection > document hierarchy', 'BSON types and ObjectId', 'insertOne / insertMany', 'find / findOne basics', 'updateOne with $set, $inc, $push', 'deleteOne / deleteMany', 'mongosh shell and Compass GUI'],
  concepts: [
    ['Documents vs rows', 'A SQL order needs orders + order_items + products tables joined at read time; a Mongo order document can embed its items array directly, so one read returns the whole order. The cost: duplicated data (product name copied into the order — actually desirable for receipts) and weaker guarantees across documents. Choose per access pattern, not fashion.'],
    ['ObjectId', 'Every document _id defaults to a 12-byte ObjectId encoding a timestamp, random value and counter, generated without asking the server — so inserts never wait for an id sequence. In URLs it travels as a 24-character hex string; querying by it needs conversion (Mongoose does this for you, raw driver needs new ObjectId(id)).'],
    ['$set vs replacement', 'updateOne(filter, { $set: { price: 599 } }) changes only named fields; passing a plain object without operators in older APIs replaced the whole document and wiped other fields. $inc increments numbers atomically (stock: -1), $push appends to arrays — atomic operators avoid read-modify-write race conditions.'],
    ['Flexible schema, disciplined app', 'MongoDB itself accepts any document shape, which speeds prototyping but lets inconsistent data creep in. Real MERN apps impose discipline with Mongoose schemas and zod validation at the API boundary — flexibility is for evolution, not chaos.'],
  ],
  code: `// mongosh / driver CRUD on a shop database
db.products.insertOne({
  name: 'Wireless Mouse',
  price: 499,
  stock: 50,
  category: 'electronics',
  tags: ['wireless', 'sale'],
  createdAt: new Date(),
});

db.products.find({ category: 'electronics' });
db.products.findOne({ name: 'Wireless Mouse' });

// Update only price and decrement stock atomically
db.products.updateOne(
  { name: 'Wireless Mouse' },
  { $set: { price: 449 }, $inc: { stock: -1 } }
);

// Add a tag without duplicating
db.products.updateOne(
  { name: 'Wireless Mouse' },
  { $addToSet: { tags: 'bestseller' } }
);

db.products.deleteOne({ name: 'Old Product' });
db.products.countDocuments({ stock: { $gt: 0 } });`,
  mistakes: ['Updating without $set and wiping the rest of the document', 'Treating _id as a plain string in raw driver queries without ObjectId conversion', 'Claiming MongoDB is always better than SQL instead of explaining access-pattern trade-offs'],
  task: 'In mongosh or Compass, create a shop database: insert 5 products with varied categories/prices, find by category, update one price with $set, decrement stock with $inc, add a tag with $addToSet, delete one product, and count in-stock items. Repeat the same operations from a Node script using the driver or Mongoose later.',
  done: 'You can perform all CRUD operations with update operators, explain documents/collections/ObjectId, and give an honest NoSQL vs SQL comparison unaided.',
  problems: [
    { level: 'Easy', q: 'Write queries: insert a todo { title, completed: false }, find all incomplete todos, mark one complete by _id.', solution: `db.todos.insertOne({ title: 'Revise MongoDB', completed: false });
db.todos.find({ completed: false });
db.todos.updateOne({ _id: ObjectId('...') }, { $set: { completed: true } });` },
    { level: 'Medium', q: 'Decrease stock by 2 only if stock is at least 2, in one atomic update. Why is checking first in app code risky?', solution: `db.products.updateOne(
  { _id: ObjectId('...'), stock: { $gte: 2 } },
  { $inc: { stock: -2 } }
);
// Check-then-update in app code races: two requests can both pass
// the check and oversell. The filter+inc above is atomic.` },
  ],
  quiz: { q: 'What does updateOne(filter, { $set: { price: 449 } }) do to other fields?', options: ['Deletes them', 'Leaves them unchanged', 'Sets them to null', 'Duplicates the document'], answer: 1, explain: '$set modifies only the named fields; the rest of the document is preserved.' },
  interview: [
    ['MongoDB vs SQL — when each?', 'MongoDB suits document-shaped data read as a whole (products, orders with items, content), flexible/evolving schemas and horizontal scaling. SQL suits highly relational data with complex joins and strict multi-table transactions (banking, inventory accounting). I choose by access patterns and consistency needs, not hype.'],
    ['What is an ObjectId?', 'The default _id type: 12 bytes containing a timestamp, random value and counter, generated client-side so inserts need no central sequence. It is roughly time-ordered and appears as 24 hex characters in URLs/JSON.'],
  ],
  resources: [['MongoDB Docs — CRUD Operations', 'https://www.mongodb.com/docs/manual/crud/'], ['MongoDB Docs', 'https://www.mongodb.com/docs/']],
}),
topic({
  id: 'mongo-queries-indexes', title: 'Query operators & indexes', level: 'Core', mins: 90,
  what: 'Query operators filter precisely, projection/sort/limit shape results, and indexes turn slow collection scans into fast lookups — at a write cost.',
  overview: 'MongoDB filters use operators: comparison ($gt, $gte, $lt, $lte, $ne), membership ($in, $nin), logical ($or, $and, $not), element ($exists) and evaluation ($regex for pattern search). Projection selects which fields return, sort orders results, and limit/skip paginate. Without an index, queries scan every document (COLLSCAN); an index on the queried/sorted fields lets MongoDB jump straight to matches (IXSCAN), which explain() reveals. Indexes are not free: each one slows writes and consumes RAM/disk, so index fields you actually query — unique indexes additionally enforce constraints like one account per email.',
  why: 'Filtering, searching and sorting power every list endpoint you build, and "what is an index and when do you add one?" is a guaranteed backend interview question. Unique email indexes also underpin auth correctness.',
  usedIn: 'Product search uses $regex, category filters use $in, price ranges use $gte/$lte, admin lists sort by createdAt with pagination, and users.email carries a unique index so duplicate registrations fail at the database even under race conditions.',
  subs: ['Comparison operators: $gt $gte $lt $lte $ne', 'Membership and logic: $in $nin $or $and', 'Pattern search with $regex (case-insensitive)', 'Projection: returning only needed fields', 'sort, limit, skip for ordered pages', 'What an index is and collection scans', 'Compound and unique indexes', 'explain() awareness and index costs'],
  concepts: [
    ['Operators compose', 'Filters are documents, so conditions combine naturally: { category: "electronics", price: { $gte: 500, $lte: 2000 } } means AND across fields, while $or takes an array of alternative filter documents. $in matches any of a list — ideal for category/status multi-select filters from the frontend.'],
    ['Projection saves bandwidth', 'find(filter, { name: 1, price: 1 }) returns only those fields plus _id (exclude with _id: 0). List endpoints should project card fields instead of shipping descriptions, password hashes or huge arrays to every client. In Mongoose this is .select().'],
    ['Indexes: read speed, write cost', 'An index is a sorted structure (B-tree) mapping field values to documents, turning scans into lookups. Every insert/update must also update each index, so indexing everything slows writes and bloats storage. Index query filters, sort fields and unique constraints — then verify with explain() that queries use IXSCAN.'],
    ['Compound index order matters', 'An index on { category: 1, price: 1 } serves category-only and category+price queries, and sorting by price within a category, but not price-only queries efficiently. Design compound indexes around real query shapes: equality fields first, then sort/range fields.'],
  ],
  code: `// Price range + category list
db.products.find({
  category: { $in: ['electronics', 'accessories'] },
  price: { $gte: 500, $lte: 2000 },
});

// Case-insensitive search, only card fields, cheapest first, page 1
db.products.find(
  { name: { $regex: 'mouse', $options: 'i' } },
  { name: 1, price: 1, category: 1 }
).sort({ price: 1 }).limit(12);

// Either condition
db.orders.find({
  $or: [{ status: 'pending' }, { total: { $gt: 5000 } }],
});

// Indexes: unique email, compound for category+price queries
db.users.createIndex({ email: 1 }, { unique: true });
db.products.createIndex({ category: 1, price: 1 });
db.orders.createIndex({ user: 1, createdAt: -1 });

// Check the query plan: look for IXSCAN, not COLLSCAN
db.products.find({ category: 'electronics' }).explain('executionStats');`,
  mistakes: ['Indexing every field "just in case", slowing all writes', 'Unanchored $regex searches on huge collections without understanding scan cost', 'Relying on app-level duplicate checks instead of a unique index for email'],
  task: 'Seed 50+ products, then cold-write queries: price range, $in categories, $or conditions, regex search with projection, sorted pagination. Create a compound index and a unique email index, prove duplicates fail, and compare explain() before/after indexing.',
  done: 'You can write operator filters, projection/sort/pagination, create compound/unique indexes, read explain() at a basic level, and state index trade-offs unaided.',
  problems: [
    { level: 'Easy', q: 'Find products that are in stock (stock > 0), cost under 1000, sorted by price descending, returning only name and price.', solution: `db.products.find(
  { stock: { $gt: 0 }, price: { $lt: 1000 } },
  { name: 1, price: 1, _id: 0 }
).sort({ price: -1 });` },
    { level: 'Medium', q: 'An orders list filters by user and sorts newest first, and it is slow at 100k orders. What index and why that field order?', solution: `db.orders.createIndex({ user: 1, createdAt: -1 });
// Equality field (user) first narrows to one user, then the index
// already stores their orders newest-first, avoiding an in-memory sort.` },
  ],
  quiz: { q: 'What is the main cost of adding many indexes?', options: ['Reads become slower', 'Writes slow down and storage grows, since every index updates on insert/update', 'Documents become read-only', 'Queries need $or'], answer: 1, explain: 'Indexes speed reads but each must be maintained on writes and consumes storage/RAM — index deliberately.' },
  interview: [
    ['What is an index and when do you add one?', 'A B-tree structure mapping field values to documents so queries look up instead of scanning the collection. I index fields used in filters, sorts and unique constraints (like email), design compound indexes around real query shapes, and verify with explain(). Cost: slower writes and more storage.'],
    ['How do you implement product search?', 'For simple cases, case-insensitive $regex on name with escaped input and pagination; it cannot use indexes well for substring search at scale, so larger systems use text indexes or a search engine like Atlas Search/Elasticsearch. I would state that limit honestly.'],
  ],
  resources: [['MongoDB Docs — Query Operators', 'https://www.mongodb.com/docs/manual/reference/operator/query/'], ['MongoDB Docs — Indexes', 'https://www.mongodb.com/docs/manual/indexes/']],
}),
topic({
  id: 'mongo-aggregation', title: 'Aggregation pipeline', level: 'Advanced', mins: 90,
  what: 'The aggregation pipeline processes documents through stages — match, group, sort, project, lookup — to compute counts, sums, averages and joined reports.',
  overview: 'Aggregation is MongoDB analytics engine: documents flow through an array of stages, each transforming the stream. $match filters early (like find), $group buckets documents by a key and computes accumulators ($sum, $avg, $count, $max), $sort and $limit order and trim, $project reshapes fields, $unwind expands arrays into one document per element, and $lookup joins another collection. Pipeline thinking means ordering stages deliberately: filter first to shrink data, group to summarise, sort/project last for presentation. This powers dashboards: revenue per month, orders per status, top-selling products.',
  why: 'Dashboards and admin reports are where aggregation appears in real jobs, and interviewers use it to test whether you can think in data pipelines rather than fetching everything into JavaScript. Even basic $match+$group fluency stands out.',
  usedIn: 'Admin panels show total revenue, orders grouped by status, best-selling products (unwind order items, group by product, sum quantity), and monthly sales charts — all computed in the database instead of shipping raw orders to the frontend.',
  subs: ['Pipeline thinking: stages transform a stream', '$match: filter early', '$group with _id key and accumulators', '$sum, $avg, $count, $max/$min', '$sort and $limit for top-N', '$project: reshape and compute fields', '$unwind arrays before grouping', '$lookup: joining collections'],
  concepts: [
    ['Stage order is performance', '$match first reduces documents every later stage must process, and matching on indexed fields uses indexes. Grouping before filtering, or sorting huge intermediate results, is the classic slow pipeline. Read a pipeline top-to-bottom asking: how many documents exist after this stage?'],
    ['$group semantics', 'The _id field of $group is the bucket key — a field like "$status", a computed value like month of createdAt, or null for one grand-total bucket. Accumulators compute per bucket: { $sum: "$total" } adds values, { $sum: 1 } counts documents, $avg averages. Output documents contain only _id plus accumulator fields.'],
    ['$unwind for array analytics', 'To total quantity sold per product, order items arrays must first be unwound into one document per item, then grouped by product id. Forgetting $unwind and grouping on the array itself is the most common aggregation mistake.'],
    ['$lookup joins', '$lookup pulls matching documents from another collection into an array field — MongoDB equivalent of a left join. It is powerful for reports but slower than embedding; frequent lookups on hot paths suggest the data model should embed or denormalise instead.'],
  ],
  code: `// Orders per status with revenue
db.orders.aggregate([
  { $match: { createdAt: { $gte: new Date('2026-12-01') } } },
  { $group: {
      _id: '$status',
      count: { $sum: 1 },
      revenue: { $sum: '$total' },
      avgOrder: { $avg: '$total' },
  } },
  { $sort: { revenue: -1 } },
]);

// Top 5 selling products: unwind items, group, sort, limit
db.orders.aggregate([
  { $match: { status: { $in: ['paid', 'shipped', 'delivered'] } } },
  { $unwind: '$items' },
  { $group: {
      _id: '$items.product',
      name: { $first: '$items.name' },
      qtySold: { $sum: '$items.quantity' },
      revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
  } },
  { $sort: { qtySold: -1 } },
  { $limit: 5 },
]);

// Grand totals for a dashboard card
db.orders.aggregate([
  { $group: { _id: null, totalOrders: { $sum: 1 }, totalRevenue: { $sum: '$total' } } },
]);`,
  mistakes: ['Fetching all documents and aggregating in JavaScript instead of the pipeline', 'Grouping on an array field without $unwind first', 'Putting $match after $group, processing far more documents than needed'],
  task: 'Seed orders with statuses, totals, dates and items arrays. Cold-write pipelines: revenue by status, top 3 products by quantity, monthly order counts, and average order value. Predict each output before running and explain every stage aloud.',
  done: 'You can build $match/$group/$sort/$limit/$unwind pipelines for dashboard-style questions and explain stage ordering and accumulator choices unaided.',
  problems: [
    { level: 'Easy', q: 'Count products per category.', solution: `db.products.aggregate([
  { $group: { _id: '$category', count: { $sum: 1 } } },
  { $sort: { count: -1 } },
]);` },
    { level: 'Medium', q: 'Average product price per category, only categories with at least 3 products, rounded presentation left to app.', solution: `db.products.aggregate([
  { $group: { _id: '$category', avgPrice: { $avg: '$price' }, count: { $sum: 1 } } },
  { $match: { count: { $gte: 3 } } },
  { $sort: { avgPrice: -1 } },
]);
// Note: $match after $group filters buckets — correct here.` },
  ],
  quiz: { q: 'In $group, what does { $sum: 1 } compute?', options: ['Sum of a field named 1', 'Count of documents in each group', 'Always returns 1', 'Sum of _id values'], answer: 1, explain: 'Adding 1 per document counts group size; { $sum: "$total" } would sum a field instead.' },
  interview: [
    ['Explain the aggregation pipeline with an example.', 'Documents flow through stages that filter ($match), bucket and compute ($group with $sum/$avg), reshape ($project), expand arrays ($unwind) and join ($lookup). Example: match paid orders, unwind items, group by product summing quantity, sort descending, limit 5 — top sellers computed in the database.'],
    ['Aggregation vs fetching and computing in Node?', 'Aggregation runs beside the data, uses indexes for early $match, and returns only summaries — far less network and memory. Fetching everything into Node is simpler for tiny data but collapses at scale and is a red flag in reviews.'],
  ],
  resources: [['MongoDB Docs — Aggregation', 'https://www.mongodb.com/docs/manual/aggregation/'], ['MongoDB Docs — Aggregation Stages', 'https://www.mongodb.com/docs/manual/reference/operator/aggregation-pipeline/']],
}),
topic({
  id: 'mongoose-schemas', title: 'Mongoose schemas, models & validation', level: 'Core', mins: 90,
  what: 'Mongoose gives MongoDB structure from Node: schemas define fields and validation, models provide CRUD methods, and hooks/virtuals add behaviour.',
  overview: 'Mongoose is the ODM (Object Data Modeling) library most MERN backends use: you connect once, define a schema per collection (types, required, default, enum, min/max, unique, trim/lowercase), and compile it into a model with methods like create, find, findById, findByIdAndUpdate. Timestamps automatically maintain createdAt/updatedAt. Schema validation runs on save/create (and on updates only with runValidators), complementing zod API validation. Pre-save hooks run logic before persisting — the classic use is hashing passwords — virtuals compute derived fields without storing them, and instance/static methods attach reusable behaviour to documents and models.',
  why: 'Mongoose is named in most MERN job posts and interviews probe schema design, validation and hooks. It is also where your API data integrity actually lives day to day.',
  usedIn: 'User, Product and Order models define your whole backend data layer: enums for status/role, defaults for stock, unique email, timestamps for sorting, and a pre-save hook ensuring passwords are only ever stored hashed.',
  subs: ['Connecting Mongoose to MongoDB', 'Schema types: String, Number, Boolean, Date, ObjectId, arrays', 'required, default, enum, min/max, unique, trim', 'timestamps: createdAt / updatedAt', 'Model CRUD: create, find, findById, findByIdAndUpdate', 'Validation timing and runValidators on updates', 'Pre-save hooks (password hashing pattern)', 'Virtuals, instance and static methods awareness'],
  concepts: [
    ['Schema vs model', 'A schema is the blueprint (fields, rules, hooks); a model is the compiled class you query with. One schema per collection, one model file per resource is the standard MERN layout. Mongoose pluralises the model name into the collection name (Product -> products).'],
    ['unique is an index, not a validator', 'unique: true creates a unique index; violations throw a duplicate-key error (code 11000) at save time rather than a friendly validation message. Handle that error in your central handler and convert it to 409 Conflict — a detail interviewers appreciate.'],
    ['Update validation trap', 'findByIdAndUpdate skips schema validators by default and does not run save hooks. Pass { new: true, runValidators: true } to return the updated document and enforce rules. Password hashing in a pre-save hook likewise does not fire on update queries — handle password changes through document save.'],
    ['Hooks and virtuals', 'pre("save") hooks run before persistence and suit hashing, slug generation or derived fields; they must call next() or be async. Virtuals like fullName or discountedPrice compute on access without storage — enable virtuals in toJSON if the API should expose them.'],
  ],
  code: `import mongoose from 'mongoose';

await mongoose.connect(process.env.MONGO_URI);

const productSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true },
  price: { type: Number, required: true, min: [0, 'Price cannot be negative'] },
  stock: { type: Number, default: 0, min: 0 },
  category: { type: String, required: true, lowercase: true, trim: true },
  status: { type: String, enum: ['active', 'draft', 'archived'], default: 'active' },
  tags: [{ type: String }],
}, { timestamps: true });

productSchema.virtual('inStock').get(function () {
  return this.stock > 0;
});

const Product = mongoose.model('Product', productSchema);

// CRUD through the model
const created = await Product.create({ name: 'Mouse', price: 499, category: 'Electronics' });
const list = await Product.find({ status: 'active' }).sort({ createdAt: -1 }).limit(12);
const one = await Product.findById(created._id);
const updated = await Product.findByIdAndUpdate(
  created._id,
  { price: 449 },
  { new: true, runValidators: true }
);
await Product.findByIdAndDelete(created._id);`,
  mistakes: ['Expecting unique to produce validation errors instead of handling duplicate-key 11000 as 409', 'findByIdAndUpdate without runValidators/new, silently bypassing rules and returning stale data', 'Hashing passwords in controllers inconsistently instead of a pre-save hook guarded by isModified'],
  task: 'Cold-build User and Product Mongoose models with enums, defaults, unique email and timestamps; connect to local/Atlas Mongo; run full CRUD from a script; trigger validation and duplicate-key errors and print them; add an inStock virtual.',
  done: 'You can define schemas with validation/defaults/enums, use model CRUD correctly (incl. update options), explain hooks/virtuals and the unique-index behaviour unaided.',
  problems: [
    { level: 'Easy', q: 'Define a Todo schema: title required trimmed, completed default false, priority enum low/medium/high default medium, timestamps.', solution: `const todoSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  completed: { type: Boolean, default: false },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
}, { timestamps: true });` },
    { level: 'Medium', q: 'Registering twice with same email throws code 11000. Show central-handler conversion to a clean 409 response.', solution: `// In central error middleware:
if (err.code === 11000) {
  const field = Object.keys(err.keyValue || {})[0] || 'field';
  return res.status(409).json({
    success: false,
    message: field + ' already exists',
  });
}` },
  ],
  quiz: { q: 'What does unique: true in a Mongoose schema actually create?', options: ['A validator with friendly messages', 'A unique index; violations throw duplicate-key error 11000', 'A frontend check', 'A SQL constraint'], answer: 1, explain: 'unique builds an index. Handle error code 11000 and return 409 Conflict.' },
  interview: [
    ['How does Mongoose validation work?', 'Schemas declare required, enum, min/max, match etc. Validators run on create/save; update queries need runValidators: true. API-level zod validation still runs first for clean 400s, and unique is an index whose 11000 errors I map to 409.'],
    ['What are Mongoose hooks and virtuals?', 'Hooks (pre/post save) run logic around persistence — classically hashing a password only when modified. Virtuals are computed properties not stored in MongoDB, like inStock from stock, optionally exposed in JSON output.'],
  ],
  resources: [['Mongoose Docs — Schemas', 'https://mongoosejs.com/docs/schematypes.html'], ['Mongoose Docs', 'https://mongoosejs.com/docs/']],
}),
topic({
  id: 'mongoose-relationships-atlas', title: 'Relationships, populate & MongoDB Atlas', level: 'Core', mins: 90,
  what: 'Model relationships by embedding or referencing with populate, then host the database on Atlas with proper users, network access and connection strings.',
  overview: 'MongoDB relationships are a design choice: embed related data inside the document when it is read together and bounded in size (order items, addresses), or reference another collection by ObjectId when data is shared, large or independently queried (orders referencing users/products). Mongoose ref + populate() replaces stored ids with the referenced documents at query time, selecting only needed fields. Multi-document transactions exist but are a last resort — good document design usually avoids them. MongoDB Atlas is the managed cloud: create a cluster, a database user, allow network access (IP whitelist), and use the mongodb+srv connection string in your env — never in code.',
  why: 'Embedding vs referencing is a favourite data-modelling interview question, and Atlas setup is required to deploy any MERN project you show recruiters. Populate misuse also causes real performance bugs.',
  usedIn: 'Orders reference the user and embed item snapshots (name/price at purchase time); product reviews may reference users; your deployed API connects to Atlas via MONGO_URI with credentials only in environment variables.',
  subs: ['Embedding: when data is read together and bounded', 'Referencing with ObjectId + ref', 'populate() and selecting fields', 'Embedding vs referencing decision checklist', 'Denormalisation: snapshot name/price in orders', 'Transactions awareness: when truly needed', 'Atlas: cluster, DB user, network access', 'Connection string in env, backups awareness'],
  concepts: [
    ['The core decision', 'Ask: is the related data read together with the parent, bounded in growth, and owned by the parent? Embed (order items, user addresses). Is it shared across many parents, unbounded, or queried independently? Reference (orders -> user, products -> category at scale). Unbounded arrays inside documents (all comments on a viral post) eventually hit the 16MB document limit.'],
    ['populate is a join in app clothing', 'populate() runs extra queries to fetch referenced documents and stitches them in — convenient, but populating large lists or deep paths costs performance. Always select only needed fields (populate("user", "name email")) and never populate password hashes into responses.'],
    ['Snapshot vs live reference', 'An order must preserve the price paid even if the product price changes tomorrow, so order items embed name/price snapshots while still referencing product id. Knowing when to copy data deliberately is senior-level modelling.'],
    ['Atlas security basics', 'Three gates protect an Atlas cluster: database user credentials, IP network access list, and TLS in the connection string. 0.0.0.0/0 (allow anywhere) is common for student deploys but must be paired with a strong password and understood as a trade-off; production restricts IPs. Automated backups/snapshots are a paid-tier/awareness item — know they exist.'],
  ],
  code: `import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,      // snapshot at purchase time
    price: Number,     // snapshot: survives later price changes
    quantity: { type: Number, min: 1 },
  }],
  total: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'paid', 'shipped', 'delivered'], default: 'pending' },
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);

// Populate only safe user fields
const orders = await Order.find({ status: 'paid' })
  .populate('user', 'name email')
  .sort({ createdAt: -1 });

// .env (never committed):
// MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/shop?retryWrites=true&w=majority
await mongoose.connect(process.env.MONGO_URI);`,
  mistakes: ['Embedding unbounded growing arrays (all orders inside user) until documents bloat', 'Populating whole user documents including password hashes into API responses', 'Hard-coding the Atlas connection string with password in code or GitHub'],
  task: 'Model a shop: User, Product, Order (user ref + embedded item snapshots). Seed data, query orders with populate("user", "name email"), and justify each embed/reference choice aloud. Create a free Atlas cluster, DB user and network rule, and connect via .env.',
  done: 'You can choose embedding vs referencing with reasons, use ref/populate safely with field selection, and set up Atlas connection via env unaided.',
  problems: [
    { level: 'Easy', q: 'Blog posts have comments. Embed or reference if a post can get thousands of comments and comments are paginated separately?', solution: `// Reference: comments in their own collection with post: ObjectId ref.
// Unbounded growth + independent pagination make embedding wrong
// (document bloat, 16MB limit, rewriting huge documents).` },
    { level: 'Medium', q: 'Fetch a user orders newest first, each with product names from items snapshots — no populate needed. Write the query and explain why snapshots help.', solution: `const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
// Item name/price snapshots were embedded at purchase time, so the
// receipt stays correct even if products are renamed/repriced/deleted,
// and no join/populate is needed for order history.` },
  ],
  quiz: { q: 'Which data should be embedded in an order document?', options: ['The entire user profile with password', 'Item name/price snapshots at purchase time', 'All other orders by the user', 'The full product catalogue'], answer: 1, explain: 'Snapshots preserve what was actually bought and paid; user is referenced, unrelated collections stay separate.' },
  interview: [
    ['Embedding vs referencing in MongoDB?', 'Embed data read together, bounded and owned by the parent (order items, addresses). Reference shared, unbounded or independently queried data (order -> user) and populate selectively. I also snapshot values that must not change historically, like price paid.'],
    ['How do you connect a deployed API to MongoDB Atlas?', 'Create cluster, database user and IP network access rules; put the mongodb+srv string in MONGO_URI environment variable on the host, never in code. Restrict IPs where possible and use a strong unique DB password.'],
  ],
  resources: [['Mongoose Docs — Populate', 'https://mongoosejs.com/docs/populate.html'], ['MongoDB Atlas Docs', 'https://www.mongodb.com/docs/atlas/']],
}),
topic({
  id: 'auth-bcrypt-jwt', title: 'Password hashing & JWT authentication', level: 'Core', mins: 120,
  what: 'Passwords are stored only as bcrypt hashes, and login issues a signed JWT — header, payload, signature — that proves identity on every request without server session state.',
  overview: 'Authentication answers "who are you?": register hashes the password with bcrypt (random salt per password, deliberately slow cost factor) and stores only the hash; login compares the submitted password against the hash with bcrypt.compare. On success the server signs a JWT: three base64url parts — header (algorithm/type), payload (claims like sub/userId, role, iat, exp) and signature (HMAC with a server secret). Anyone can decode header/payload, so the payload must never contain passwords, secrets or sensitive personal data; the signature only proves the token was issued by the server and not tampered with. Short-lived access tokens (minutes) are paired with longer refresh tokens; auth middleware verifies the Authorization: Bearer token on each request and attaches req.user, and RBAC middleware then checks roles. Because JWTs are stateless, they cannot be instantly revoked before expiry — mitigations are short expiry, refresh-token rotation with server-side storage, and denylists for logout/compromise.',
  why: 'Auth is the highest-value backend topic in MERN interviews: hashing, JWT structure, expiry, storage and revocation are asked in depth, and weak answers (plain passwords, tokens that never expire) are instant red flags. Your resume claims JWT/RBAC — you must be able to defend every part cold.',
  usedIn: 'Register/login endpoints hash and compare passwords, issue access+refresh tokens, and every protected route (orders, profile, admin) runs auth middleware verifying the Bearer token before controllers execute. Role claims drive admin-only product management.',
  subs: ['bcrypt: salt, cost factor, hash and compare', 'Register flow: validate, check duplicate, hash, save', 'Login flow: find user, compare, generic error messages', 'JWT structure: header / payload / signature', 'Payload claims (sub, role, iat, exp) and what must never go in payload', 'Signing and verifying with a server secret; expiry', 'Access token vs refresh token: lifetimes and jobs', 'Authorization: Bearer header and auth middleware flow', 'Storage trade-offs: memory vs localStorage vs httpOnly cookie', 'Revocation problem: short expiry, denylist, refresh rotation', 'RBAC: role checks after authentication'],
  concepts: [
    ['Hashing is not encryption', 'Encryption is reversible with a key; bcrypt hashing is one-way, so even a database leak does not reveal passwords. A unique random salt per password defeats rainbow tables, and the cost factor makes brute force slow while login stays acceptable (~100-300ms). Never store plain passwords, never log them, and never invent your own hashing — use bcrypt/argon2.'],
    ['JWT anatomy: header.payload.signature', 'Header declares alg (e.g. HS256) and typ. Payload carries claims: sub (user id), role, iat (issued at), exp (expiry). Signature = HMAC(header + payload, secret). Verification recomputes the signature and checks exp; any tampering (e.g. changing role to admin) breaks the signature. Crucially, payload is only base64-encoded, not encrypted — decode any JWT at jwt.io — so never put passwords, OTPs, card data or private details in it.'],
    ['Access vs refresh tokens', 'Access tokens are short-lived (5-15 min) and sent on every API request; if stolen, damage window is small. Refresh tokens live longer (days), are sent only to a refresh endpoint (ideally httpOnly cookie), and mint new access tokens so users stay logged in. Rotation issues a new refresh token each use and invalidates the old one, so reuse of an old token signals theft and can revoke the whole family.'],
    ['The revocation problem', 'Stateless JWTs are valid until exp no matter what — logout, password change or banning a user does not kill an issued access token. Answers, in order of strength: keep access expiry short; store refresh tokens server-side (hashed) so sessions can be revoked; maintain a denylist of revoked token ids (jti) checked in middleware for logout/compromise; rotate refresh tokens. Pure statelessness and instant revocation are fundamentally in tension — say so honestly.'],
    ['Auth middleware flow + RBAC', 'Middleware extracts the Bearer token (or cookie), verifies signature/expiry, loads or trusts claims, sets req.user = { id, role }, and calls next(); failures return 401. A separate authorize(...roles) middleware then returns 403 when the role is insufficient — authentication (who) before authorisation (allowed). Ownership checks (this order belongs to req.user) are a third, per-resource layer.'],
    ['Token storage trade-offs', 'localStorage is simple and works cross-domain but any XSS bug can steal the token. httpOnly cookies cannot be read by JavaScript (XSS-resistant for theft) but need SameSite/CSRF care and exact CORS credentials config. In-memory access token + httpOnly refresh cookie is the strong modern pattern; whichever you choose, explain the trade-off instead of claiming one is simply "secure".'],
  ],
  code: `import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// --- Register: hash, never store plain password ---
const salt = await bcrypt.genSalt(10);
const passwordHash = await bcrypt.hash(password, salt);
const user = await User.create({ name, email, password: passwordHash, role: 'customer' });

// --- Login: compare + generic error (do not reveal which part failed) ---
const found = await User.findOne({ email }).select('+password');
if (!found || !(await bcrypt.compare(password, found.password))) {
  throw new ApiError(401, 'Invalid email or password');
}

// --- Issue tokens: payload has ids/role only, NO secrets ---
const accessToken = jwt.sign(
  { sub: found._id.toString(), role: found.role },
  process.env.JWT_ACCESS_SECRET,
  { expiresIn: '15m' }
);
const refreshToken = jwt.sign(
  { sub: found._id.toString() },
  process.env.JWT_REFRESH_SECRET,
  { expiresIn: '7d' }
);
// Store a HASH of refreshToken server-side for rotation/revocation.

// --- Auth middleware: verify Bearer token, attach req.user ---
function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ success: false, message: 'Login required' });
  try {
    const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    req.user = { id: payload.sub, role: payload.role };
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
}

// --- RBAC middleware: runs after requireAuth ---
const requireRole = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: 'Forbidden' });
  }
  next();
};
// app.post('/api/products', requireAuth, requireRole('admin'), createProduct);`,
  mistakes: ['Putting sensitive data in the JWT payload — it is readable by anyone holding the token', 'Long-lived access tokens (30 days) with no refresh/revocation story', 'Different login errors for "email not found" vs "wrong password", leaking which emails are registered'],
  task: 'Cold-build register/login with bcrypt hashing, 15-minute access + 7-day refresh tokens, requireAuth and requireRole("admin") middleware, and a protected /api/auth/me plus admin-only route. Decode your token payload, tamper the role, prove verification fails, and explain the revocation problem and your mitigations aloud.',
  done: 'You can implement hashing + JWT issue/verify + auth/RBAC middleware unaided, name header/payload/signature and forbidden payload contents, and explain access vs refresh, storage trade-offs and revocation answers.',
  problems: [
    { level: 'Easy', q: 'A JWT payload decodes to { sub: "u1", role: "customer", password: "secret123" }. What is wrong and what should payload contain?', solution: `// Payload is base64-encoded, NOT encrypted — anyone can read it.
// Remove password and all secrets/sensitive data. Keep minimal claims:
// { sub: userId, role, iat, exp } signed with a server secret.` },
    { level: 'Medium', q: 'User logs out but their access token still works for 14 more minutes. Explain why and give two mitigations.', solution: `// JWTs are stateless: validity = signature + exp, server keeps no
// session to delete. Mitigations: (1) short access expiry + revoke
// the server-stored refresh token so no new access tokens issue;
// (2) denylist the token jti in Redis/DB checked by auth middleware
// until exp. Refresh rotation also limits stolen-token lifetime.` },
    { level: 'Hard', q: 'Design refresh-token rotation: what is stored server-side, what happens on each refresh, and what does reuse of an old refresh token mean?', solution: `// Store hashed refresh token (or token family id) per user/session.
// On refresh: verify token, compare with stored hash, issue NEW
// access + NEW refresh, replace stored hash (old one now invalid).
// If an already-rotated token is presented again, treat as theft:
// revoke the whole family/session and force re-login.` },
  ],
  quiz: { q: 'What does the JWT signature guarantee?', options: ['Payload is encrypted and unreadable', 'Token was issued by the server and payload was not tampered with', 'Token can be revoked instantly', 'Password inside payload is safe'], answer: 1, explain: 'Signature proves authenticity/integrity only. Payload is readable base64, and stateless tokens remain valid until expiry unless you add denylist/refresh controls.' },
  interview: [
    ['Explain JWT structure and what goes in the payload.', 'Header (alg/typ), payload (claims), signature (HMAC of header+payload with server secret), joined as base64url parts. Payload holds minimal claims — sub/user id, role, iat, exp — never passwords or sensitive data because it is readable by anyone. Verification checks signature and expiry; tampering breaks the signature.'],
    ['Access token vs refresh token?', 'Access tokens are short-lived (minutes), sent on every request, and limit theft damage. Refresh tokens live days, go only to the refresh endpoint (httpOnly cookie), are stored hashed server-side, and mint new access tokens with rotation — each refresh invalidates the previous refresh token, and reuse signals theft.'],
    ['How do you log out / revoke a JWT?', 'Pure stateless JWTs cannot be instantly revoked; they expire. I keep access tokens short, revoke the server-stored refresh token on logout/password change, rotate refresh tokens, and denylist token ids when instant kill is required. That trade-off is inherent to stateless auth.'],
    ['How does your auth middleware + RBAC flow work?', 'requireAuth extracts the Bearer token, verifies signature/expiry, attaches req.user { id, role }, else 401. requireRole(...roles) then checks authorisation, else 403. Per-resource ownership checks follow in controllers/services.'],
  ],
  resources: [['JWT.io — Introduction', 'https://jwt.io/introduction'], ['OWASP — Authentication Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html']],
}),
topic({
  id: 'auth-cookies-refresh-rbac', title: 'Cookies vs localStorage, refresh tokens & RBAC', level: 'Advanced', mins: 90,
  what: 'Where tokens live decides which attacks you face: httpOnly cookies resist XSS theft but invite CSRF, localStorage is simple but stealable — choose with eyes open.',
  overview: 'After login the client must store credentials somehow. localStorage tokens are attached manually as Bearer headers and are immune to CSRF, but any XSS vulnerability lets attacker JavaScript read and exfiltrate them. httpOnly cookies are invisible to JavaScript, so XSS cannot steal them directly, but browsers send cookies automatically, creating CSRF risk mitigated by SameSite=Lax/Strict, CSRF tokens and CORS discipline. The strong pattern combines both worlds: short access token in memory, refresh token in an httpOnly, Secure, SameSite cookie, rotated on each use. RBAC layers role middleware (admin/customer) over authentication, plus ownership checks so customers only touch their own orders.',
  why: 'Storage and CSRF/XSS trade-offs are senior-leaning interview material and the exact place tutorials teach dangerous defaults. Explaining them honestly distinguishes you from candidates who only followed a login tutorial.',
  usedIn: 'Your shop keeps users logged in across reloads via refresh cookie, protects admin product routes by role, and ensures GET /api/orders/:id returns 403/404 when the order belongs to someone else — even with a valid token.',
  subs: ['localStorage tokens: simple, CSRF-immune, XSS-stealable', 'httpOnly cookies: XSS-resistant, CSRF needs mitigation', 'Cookie flags: httpOnly, Secure, SameSite, Path, Max-Age', 'Access-in-memory + refresh-in-httpOnly-cookie pattern', 'Refresh endpoint and rotation flow', 'CORS credentials configuration for cookies', 'RBAC middleware: requireRole("admin")', 'Ownership checks beyond roles'],
  concepts: [
    ['XSS vs CSRF, concretely', 'XSS means attacker script runs in your page: it can read localStorage tokens and call APIs as the user; httpOnly cookies cannot be read, though script can still make requests while the page is open. CSRF means a malicious site tricks the browser into sending your cookies to your API; Bearer-header APIs are immune because the attacker cannot set the header cross-site. SameSite cookies largely neutralise CSRF for modern browsers.'],
    ['Cookie flags that matter', 'httpOnly blocks JavaScript access, Secure restricts to HTTPS, SameSite=Lax sends cookies on top-level GET navigation but not cross-site POSTs (Strict is tighter, None requires Secure and is for true cross-site). Path can scope the refresh cookie to /api/auth so it is not sent on every request.'],
    ['Refresh flow end to end', 'Access token expires -> frontend calls POST /api/auth/refresh with cookie -> server verifies + rotates refresh token, sets new cookie, returns new access token -> frontend retries original request once. Failure means session over: clear cookie, redirect to login. Interceptors automate this, carefully avoiding infinite retry loops.'],
    ['RBAC plus ownership', 'Roles answer "can customers delete products? No." Ownership answers "can this customer view that order? Only if order.user equals req.user.id." Both checks are required; role-only systems leak other users data to any logged-in account (IDOR vulnerability).'],
  ],
  code: `// Login: refresh token in httpOnly cookie, access token in body
res.cookie('refreshToken', refreshToken, {
  httpOnly: true,                 // JavaScript cannot read it
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',                // CSRF mitigation
  path: '/api/auth',              // only sent to auth endpoints
  maxAge: 7 * 24 * 60 * 60 * 1000,
});
res.json({ success: true, data: { accessToken, user: publicUser } });

// Refresh: verify cookie, rotate, issue new access token
app.post('/api/auth/refresh', asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) throw new ApiError(401, 'Session expired');
  const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  // Compare with stored hash, rotate: new refresh replaces old.
  // Reuse of an old token => revoke session family.
  const accessToken = signAccessToken(payload.sub, payload.role);
  res.json({ success: true, data: { accessToken } });
}));

// Ownership check beyond role
const order = await Order.findById(req.params.id);
if (!order) throw new ApiError(404, 'Order not found');
if (req.user.role !== 'admin' && order.user.toString() !== req.user.id) {
  throw new ApiError(403, 'Forbidden');
}`,
  mistakes: ['Storing long-lived tokens in localStorage and calling it secure', 'Cookie auth without SameSite/CSRF thinking and wildcard CORS', 'Role checks without ownership checks, leaking other users orders (IDOR)'],
  task: 'Implement login with httpOnly refresh cookie + in-memory access token, a rotating /refresh endpoint, logout clearing cookie + revoking stored refresh, admin RBAC, and an ownership-checked order endpoint. Test CSRF-relevant flags in devtools and explain XSS/CSRF trade-offs aloud.',
  done: 'You can implement cookie refresh flow with correct flags, rotation and logout revocation, layer RBAC + ownership, and explain localStorage vs cookie trade-offs unaided.',
  problems: [
    { level: 'Easy', q: 'Which cookie flags for a production refresh-token cookie, and what does each do?', solution: `// httpOnly: JS cannot read (XSS theft protection)
// Secure: HTTPS only
// SameSite=Lax (or Strict): limits cross-site sending (CSRF)
// Path=/api/auth: only sent to auth routes
// Max-Age: matches refresh lifetime` },
    { level: 'Medium', q: 'Any logged-in customer can view any order by changing the id in the URL. Name the vulnerability class and fix it.', solution: `// IDOR / broken access control: authentication without ownership.
// Fix: after loading order, require order.user === req.user.id
// (or admin role), else 403/404. Apply on every per-resource route.` },
  ],
  quiz: { q: 'Why can httpOnly cookies not be stolen by XSS script?', options: ['They are encrypted', 'JavaScript cannot read httpOnly cookies via document.cookie', 'Browsers block all scripts', 'They expire instantly'], answer: 1, explain: 'httpOnly removes cookie access from JavaScript; CSRF is then the risk to mitigate with SameSite/tokens.' },
  interview: [
    ['Cookies vs localStorage for tokens?', 'localStorage is simple and CSRF-immune via Bearer headers but any XSS steals the token. httpOnly cookies resist XSS theft but need SameSite/CSRF and CORS-credentials care. I prefer short access token in memory plus rotating refresh token in httpOnly Secure SameSite cookie.'],
    ['What is RBAC and what does it not solve?', 'Role-based access control gates routes by role (admin vs customer) after authentication, returning 403. It does not solve per-resource ownership — I additionally check resource owner equals req.user to prevent IDOR.'],
  ],
  resources: [['OWASP — Session Management Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html'], ['MDN — Using HTTP Cookies', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies']],
}),
topic({
  id: 'sessions-oauth-web-security', title: 'Sessions vs JWT, OAuth2 & web security (CORS/CSRF/XSS)', level: 'Advanced', mins: 120,
  what: 'Server sessions and JWTs are two answers to staying logged in; OAuth2 delegates login to Google; CORS, CSRF and XSS are the browser attacks every MERN dev must handle by name.',
  overview: 'Server sessions store login state server-side (memory/Redis/DB) and give the browser an opaque session-id cookie; JWTs store signed claims client-side and verify statelessly. Sessions revoke instantly and keep data private but need shared storage to scale; JWTs scale without lookups but cannot be instantly revoked and expose readable payloads. OAuth2 (Google login) delegates authentication via the authorization code flow: redirect to Google, user consents, Google returns a code, your server exchanges it for tokens and creates your own session/JWT — libraries like NextAuth/Auth.js or Passport handle this safely instead of hand-rolling. Browser security completes the picture: CORS preflight governs cross-origin calls, CSRF exploits automatically-sent cookies, XSS injects script — countered by SameSite/tokens, output escaping, httpOnly cookies, helmet headers, rate limiting and strict input validation including NoSQL operator injection defence.',
  why: 'This is the systems-concepts layer interviewers use to separate tutorial followers from engineers: session vs JWT trade-offs, how Google login actually works, and naming CORS/CSRF/XSS defences. It also protects real users of anything you deploy.',
  usedIn: 'Your portfolio/shop may offer Google login via NextAuth, API routes sit behind helmet + rate limiting + CORS whitelist, forms validate with zod, and user-generated content renders escaped in React so stored XSS cannot execute.',
  subs: ['Server sessions: opaque cookie id + server-side store', 'Sessions vs JWT comparison: revocation, scaling, payload privacy', 'When to choose sessions, JWT, or hybrid refresh pattern', 'OAuth2 authorization code flow in plain language', 'Google login: NextAuth/Passport vs hand-rolled', 'CORS preflight (OPTIONS) and allowed headers/methods', 'CSRF: attack, SameSite, CSRF tokens', 'XSS: stored/reflected, escaping, httpOnly, dangerouslySetInnerHTML danger', 'Helmet security headers and rate limiting', 'Validation/sanitisation: zod + Mongo operator injection awareness'],
  concepts: [
    ['Sessions vs JWT — comparison table', 'Storage: session data server-side (Redis/DB) vs signed claims client-side. Revocation: sessions instant (delete record) vs JWT until expiry (denylist/refresh controls). Scaling: sessions need shared store/sticky sessions vs JWT any server verifies with secret. Payload privacy: session id reveals nothing vs JWT payload readable. Size: small cookie vs larger token sent each request. Mobile/API clients: JWT/Bearer convenient vs cookies natural for browsers. Neither is universally better — requirements decide.'],
    ['OAuth2 authorization code flow', 'User clicks "Continue with Google" -> redirect to Google with client id + redirect URI + scopes -> user logs in and consents on Google (password never touches your app) -> Google redirects back with a short-lived code -> your server exchanges code + client secret for tokens server-to-server -> fetch profile (email, name, Google sub id) -> create/find your user and issue your own session/JWT. OAuth2 is authorisation delegation; OpenID Connect adds identity on top. Use NextAuth/Auth.js or Passport — hand-rolled OAuth is a security bug farm.'],
    ['CORS preflight', 'Simple cross-origin requests go directly, but requests with Authorization headers, JSON content-type or non-GET methods trigger a preflight OPTIONS request asking permission; server replies with allowed origin/methods/headers and max-age, then browser sends the real request. Configuring cors middleware correctly (exact origins, credentials, allowed headers) makes preflight invisible; misconfiguration looks like random API failure in browser only.'],
    ['CSRF vs XSS defences', 'CSRF rides automatically-sent cookies from a malicious site: defend with SameSite=Lax/Strict, CSRF tokens on state-changing forms, and checking Origin/Referer; Bearer-header APIs are naturally resistant. XSS injects attacker script into your pages: defend by escaping output (React does by default), never using dangerouslySetInnerHTML with user data, sanitising rich text, httpOnly cookies, and Content-Security-Policy via helmet.'],
    ['Rate limiting, helmet, injection defence', 'Helmet sets security headers (CSP, X-Content-Type-Options, frame protection) in one middleware. Rate limiting caps attempts per IP/user on login/OTP/API routes against brute force and abuse. Validation with zod plus building Mongo queries field-by-field prevents operator injection (e.g. email: { $gt: "" } bypassing login lookups) — never pass raw req.body objects into queries.'],
  ],
  code: `import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

const app = express();

// Security headers (CSP, no-sniff, frame protection, ...)
app.use(helmet());

// CORS: exact origins, credentials for cookies, preflight handled
app.use(cors({
  origin: ['http://localhost:5173', 'https://jaiminsoni.in'],
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Rate limit auth routes hard, general API gently
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many attempts, try again later' },
});
app.use('/api/auth', authLimiter);

app.use(express.json({ limit: '100kb' }));

// Operator-injection defence: validate types with zod, query by
// explicit string fields only — never User.findOne(req.body).
// const { email, password } = loginSchema.parse(req.body);
// const user = await User.findOne({ email }); // email is a string`,
  mistakes: ['Hand-rolling OAuth2/Google login instead of NextAuth/Passport', 'Rendering user content with dangerouslySetInnerHTML, creating stored XSS', 'Passing raw request objects into Mongo queries, allowing $gt operator injection'],
  task: 'Add helmet, CORS whitelist with credentials, and rate limiting to your auth API; trigger the limiter with repeated login attempts; attempt an operator-injection login payload ({ email: { $gt: "" } }) and prove zod blocks it. Draw the OAuth2 code flow and sessions-vs-JWT table from memory and explain both aloud.',
  done: 'You can compare sessions vs JWT across revocation/scaling/privacy, narrate OAuth2 code flow and library choice, and implement/explain CORS preflight, CSRF, XSS, helmet, rate-limit and injection defences unaided.',
  problems: [
    { level: 'Easy', q: 'A comment containing a script tag is saved and executes for every visitor. Name the attack and two defences.', solution: `// Stored XSS. Defences: React default escaping (render as text,
// never dangerouslySetInnerHTML with user data), sanitise rich text
// if HTML is required, plus CSP via helmet and httpOnly cookies.` },
    { level: 'Medium', q: 'Login query is User.findOne({ email: req.body.email }). Attacker sends email as { "$gt": "" }. What happens and how do you stop it?', solution: `// NoSQL operator injection: $gt matches first user, potentially
// bypassing lookup assumptions. Stop it by validating with zod
// (email must be a string in email format) before querying, and
// building query objects field-by-field from validated values.` },
    { level: 'Hard', q: 'Choose auth for: (a) server-rendered admin panel needing instant logout/ban, (b) mobile app + public API across many servers. Justify each.', solution: `// (a) Server sessions in Redis + httpOnly cookie: instant revocation,
// private data, browser-natural. (b) Short JWT access + rotating
// refresh: stateless verification across servers, Bearer-friendly
// for mobile; accept revocation via refresh store/denylist.` },
  ],
  quiz: { q: 'Which statement about server sessions vs JWT is correct?', options: ['JWTs revoke instantly, sessions cannot', 'Sessions revoke instantly by deleting server record; JWTs stay valid until expiry without extra controls', 'JWT payloads are encrypted', 'Sessions cannot work with cookies'], answer: 1, explain: 'Server-side state is deletable; stateless signed tokens remain valid until exp unless denylist/refresh controls are added.' },
  interview: [
    ['JWT vs session — which and why?', 'Sessions store state server-side with an opaque cookie id: instant revocation and private data, but need shared store (Redis) to scale. JWTs carry signed readable claims client-side: stateless scaling and Bearer-friendly for mobile/APIs, but no instant revocation and payload privacy limits. Browser apps needing control: sessions or httpOnly refresh hybrid. Distributed APIs/mobile: short JWT access + rotating refresh. I choose by revocation, scaling and client needs.'],
    ['How does Google login (OAuth2) work?', 'Authorization code flow: redirect user to Google with client id/scopes, they consent there, Google returns a code to my redirect URI, my server exchanges code + secret for tokens, fetches profile, then creates my own user session/JWT. I use NextAuth/Passport rather than hand-rolling, and never see the Google password.'],
    ['Explain CORS, CSRF and XSS with defences.', 'CORS: browser blocks cross-origin reads unless server whitelists origin; preflight OPTIONS checks non-simple requests. CSRF: malicious site rides cookies; defend SameSite, CSRF tokens, Bearer headers. XSS: injected script runs in page; defend output escaping, no dangerouslySetInnerHTML on user data, httpOnly cookies, CSP/helmet.'],
  ],
  resources: [['OWASP Cheat Sheet Series', 'https://cheatsheetseries.owasp.org/'], ['MDN — CORS', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS']],
}),
topic({
  id: 'fullstack-connect', title: 'Connecting React to your Express API', level: 'Core', mins: 90,
  what: 'A configured axios instance, token handling, protected routes and honest loading/error/empty states turn two separate apps into one product.',
  overview: 'Frontend-backend integration centres on one axios instance with baseURL from environment (VITE_API_URL), request interceptors attaching the access token, and response interceptors handling 401 by refreshing once and retrying or redirecting to login. Protected React routes check auth state and redirect unauthenticated users, while role-gated UI hides admin screens (real enforcement stays server-side). Every data screen handles four states — loading, error, empty, success — instead of assuming the happy path. CORS, env variables and consistent API envelopes from earlier topics all meet here in practice.',
  why: 'This is literally the MERN job: wiring React to Express securely with good UX states. Interviewers ask how you handle token expiry and API errors in the frontend; take-home tasks are graded on these states.',
  usedIn: 'Your shop frontend lists products from the API, logs in and stores access token in memory/context, attaches it automatically, silently refreshes on expiry, guards checkout/admin routes, and shows skeletons, error banners and empty-cart messages appropriately.',
  subs: ['Axios instance with baseURL from VITE_API_URL', 'Request interceptor: attach Authorization header', 'Response interceptor: 401 refresh-and-retry once', 'Auth context/state: user, access token, login/logout', 'Protected routes and role-based UI gating', 'Loading, error, empty and success states', 'Form submission to API with server error display', 'CORS and env configuration in practice'],
  concepts: [
    ['One API client, configured once', 'A shared axios instance centralises baseURL, headers, interceptors and error shaping so components call api.get("/products") instead of repeating fetch boilerplate and token logic. Changing API domain becomes one env variable, not a codebase search.'],
    ['401 refresh-and-retry', 'When an access token expires mid-session, the response interceptor calls the refresh endpoint (cookie-based), stores the new access token, and replays the original request once. A flag prevents infinite loops, and refresh failure clears auth and redirects to login. Queueing concurrent 401s behind one refresh is the polished version.'],
    ['Route protection is UX, API protection is security', 'Hiding admin pages and redirecting guests improves experience, but anyone can call the API directly — server auth/RBAC middleware is the actual enforcement. Never rely on frontend checks for security decisions.'],
    ['Four-state UI discipline', 'Every fetch can be loading, failed, empty or successful; rendering only success causes blank screens, layout jumps and confused users. Skeletons/spinners, retryable error messages using server message, and designed empty states are what make an app feel professional in demos and interviews.'],
  ],
  code: `import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // http://localhost:5000/api
  withCredentials: true,                 // send refresh cookie
});

let accessToken = null;
export const setAccessToken = (token) => { accessToken = token; };

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = 'Bearer ' + accessToken;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        const { data } = await api.post('/auth/refresh');
        setAccessToken(data.data.accessToken);
        return api(original); // replay once with new token
      } catch {
        setAccessToken(null);
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;

// Component usage with four states:
// const [state, setState] = useState({ status: 'loading', products: [], error: '' });
// useEffect(() => { api.get('/products')
//   .then((res) => setState({ status: 'success', products: res.data.data, error: '' }))
//   .catch((err) => setState({ status: 'error', products: [],
//     error: err.response?.data?.message || 'Something went wrong' }));
// }, []);`,
  mistakes: ['Scattering raw fetch calls with hard-coded localhost URLs and manual token headers everywhere', 'Infinite refresh-retry loops on persistent 401s', 'Treating hidden admin UI as security while API routes stay unprotected'],
  task: 'Cold-wire your React app to your Express API: axios instance + env baseURL, login storing access token in context, interceptors with refresh-retry, protected checkout route, admin-only UI, and product list with loading/error/empty states. Expire the access token deliberately and watch silent refresh work.',
  done: 'You can build the full integration layer — client, interceptors, auth state, protected routes, four-state UI — from blank files and explain token-expiry handling unaided.',
  problems: [
    { level: 'Easy', q: 'Why must the API base URL come from VITE_API_URL instead of hard-coded localhost?', solution: `// Local, staging and production APIs live at different origins.
// Env config lets the same build code point anywhere; hard-coded
// localhost breaks every deployment and teammate machine.` },
    { level: 'Medium', q: 'Five parallel requests all 401 when the token expires. What goes wrong with naive refresh-per-request and what is the fix?', solution: `// Five refresh calls race; rotation invalidates earlier refresh
// tokens, causing spurious logouts. Fix: single shared refresh
// promise — first 401 starts refresh, others await the same
// promise, then all retry with the new access token.` },
  ],
  quiz: { q: 'Where is admin access actually enforced?', options: ['Hiding the admin link in React', 'Protected React route component', 'Server auth + RBAC middleware on the API', 'localStorage role flag'], answer: 2, explain: 'Frontend gating is UX only; anyone can call the API directly, so server middleware must enforce roles.' },
  interview: [
    ['How do you handle token expiry in React?', 'Axios response interceptor catches 401, calls the refresh endpoint once (shared promise for parallel requests), stores the new access token, replays the original request, and redirects to login if refresh fails. A retry flag prevents loops.'],
    ['How do you structure API calls in React?', 'One axios instance with env baseURL, credentials and interceptors; feature-level service functions wrap endpoints; components handle loading/error/empty/success states and display server error messages from the consistent envelope.'],
  ],
  resources: [['Axios Docs', 'https://axios-http.com/docs/intro'], ['React Router Docs', 'https://reactrouter.com/']],
}),
topic({
  id: 'security-uploads-payments', title: 'Security hardening, Cloudinary uploads & payments awareness', level: 'Advanced', mins: 90,
  what: 'Production hardening — helmet, rate limits, sanitisation, secrets — plus Cloudinary image flow and payment checkout/webhook awareness complete the backend picture.',
  overview: 'Hardening layers small controls: helmet security headers, rate limiting on auth/API routes, zod validation and query sanitisation against injection, payload size limits, and secrets only in environment variables with rotation when leaked. Image uploads flow browser -> Express (multer memory, validated) -> Cloudinary (stored, transformed, CDN-served) -> URL saved in MongoDB; signed uploads keep API secrets server-side. Payments via Razorpay/Stripe follow create-order-on-server, checkout on provider, verify signature/webhook server-side, then mark paid — amounts are always computed server-side from database prices, never trusted from the client, and webhooks (not browser redirects) are the source of truth.',
  why: 'Security basics and upload/payment awareness appear in interviews and on your resume (Cloudinary, JWT/RBAC claims) — you must explain these flows honestly. They are also what separates a deployable project from a demo.',
  usedIn: 'Product images upload to Cloudinary with optimised URLs in MongoDB, login endpoints are rate-limited, secrets live in host env settings, and checkout creates a Razorpay order server-side with webhook-verified payment before confirming the order.',
  subs: ['Helmet headers and hiding framework fingerprints', 'Rate limiting login/OTP/API abuse', 'Input sanitisation and NoSQL injection defence', 'Secrets management and leak response', 'Cloudinary flow: multer -> upload -> URL in DB', 'Signed vs unsigned uploads', 'Razorpay/Stripe checkout flow awareness', 'Webhooks as source of truth; never trust client amounts'],
  concepts: [
    ['Defence in depth', 'No single control saves you: validation stops bad input, helmet reduces browser attack surface, rate limiting slows brute force, httpOnly/SameSite cookies protect sessions, least-privilege DB users limit blast radius. Interviewers want this layered thinking, not one magic package.'],
    ['Cloudinary upload flow', 'Client sends multipart image; Express validates type/size with multer memory storage; server uploads buffer to Cloudinary using API key/secret from env; Cloudinary returns secure_url + public_id; MongoDB stores those, and transformations (resize, format, quality) happen via URL parameters/CDN. Deleting/replacing images uses public_id. Secrets never ship to the frontend — signed upload parameters are generated server-side when direct browser upload is needed.'],
    ['Payments: server computes, webhook confirms', 'Server creates payment order from DB prices, client opens Razorpay/Stripe checkout with that order id, provider collects money, and your server verifies signature and/or receives a signed webhook to mark the order paid. Browser success callbacks can be faked or lost; webhooks with signature verification and idempotent handling are authoritative. Never accept amount/total from the client.'],
    ['Secrets hygiene', 'API keys, JWT secrets and DB passwords live in host environment variables, differ per environment, and are rotated immediately if committed or shared. A leaked secret in git history stays leaked even after deletion — rotation, not just removal, is the fix.'],
  ],
  code: `import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { v2 as cloudinary } from 'cloudinary';

app.use(helmet());
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, max: 20 }));
app.use(express.json({ limit: '100kb' }));

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET, // server only
});

// After multer memory upload + validation:
async function uploadProductImage(fileBuffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'shop/products', resource_type: 'image' },
      (error, result) => (error ? reject(error) : resolve(result))
    );
    stream.end(fileBuffer);
  });
}
// Save result.secure_url + result.public_id on the product document.

// Payments awareness (Razorpay shape):
// 1. Server computes total from DB cart prices.
// 2. Server creates Razorpay order { amount: total * 100, currency: 'INR' }.
// 3. Client opens checkout with order id (key_id is public).
// 4. Server verifies payment signature / webhook secret.
// 5. Only then mark order paid (idempotently).`,
  mistakes: ['Trusting client-sent amounts/totals in payment or order creation', 'Marking orders paid from browser callback without signature/webhook verification', 'Exposing Cloudinary API secret or other secrets in frontend code/env'],
  task: 'Harden your API (helmet, auth rate limit, body size limit, zod everywhere), implement Cloudinary image upload for products storing secure_url/public_id, and write the Razorpay checkout + webhook sequence from memory with server-computed amounts. Explain secret-leak response aloud.',
  done: 'You can apply core hardening controls, implement/explain the Cloudinary upload flow, and narrate payment checkout + webhook verification with server-side amounts unaided.',
  problems: [
    { level: 'Easy', q: 'Client sends { productId, amount: 1 } for a Rs. 4999 product at checkout. What must the server do?', solution: `// Ignore client amount entirely. Load product/cart from DB,
// compute total server-side, create payment order for that amount.
// Client amounts are attacker-controlled.` },
    { level: 'Medium', q: 'Payment succeeds but user closes the tab before your success page loads. How does the order still get marked paid?', solution: `// Provider sends a signed webhook server-to-server; handler
// verifies webhook signature, finds order by provider order id,
// marks paid idempotently (safe if webhook repeats). Browser
// redirect is UX only, never the source of truth.` },
  ],
  quiz: { q: 'What is the source of truth that a payment succeeded?', options: ['Browser success callback', 'Client-sent amount matching', 'Verified provider webhook/signature on the server', 'User screenshot'], answer: 2, explain: 'Only server-side signature/webhook verification proves payment; client signals can be faked or lost.' },
  interview: [
    ['How do image uploads work in your MERN projects?', 'Multer parses multipart into memory with size/type limits, server uploads to Cloudinary with env-held credentials, and MongoDB stores secure_url + public_id. Transformations/CDN delivery come from Cloudinary URLs; secrets never reach the frontend.'],
    ['How would you integrate Razorpay/Stripe safely?', 'Server computes amount from DB prices and creates the provider order; client completes checkout; server verifies signature and processes signed webhooks idempotently to mark paid. Client amounts and browser callbacks are never trusted.'],
    ['How do you harden an Express API?', 'Helmet headers, rate limiting auth routes, zod validation and field-by-field query building against injection, body size limits, secure cookie flags, CORS whitelist, secrets in env with rotation, and generic 500s without internal leaks.'],
  ],
  resources: [['Cloudinary Docs', 'https://cloudinary.com/documentation'], ['OWASP — REST Security Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html']],
}),
];
