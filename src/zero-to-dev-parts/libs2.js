/* ===================== batch 2: TypeScript and Rust optional lessons ===================== */

/* ---------- TypeScript ---------- */
X({id:'tsx1',lv:'b',t:'Literal types, enums and as const',file:'literal_types.ts',
x:r`<p>A type can be a <strong>specific value</strong>: <code>"up" | "down"</code> means only those two strings are allowed, so a typo becomes a compile error instead of a runtime bug. <code>as const</code> freezes an array or object into its exact literal types, and <code>typeof ROLES[number]</code> turns that array into a union type, so the list and the type can never drift apart. A string <code>enum</code> gives named constants; many teams prefer a literal union or <code>as const</code> object because they leave no extra code in the output.</p><p>A <strong>type predicate</strong> (<code>x is Role</code>) is a function that tells TypeScript "if I return true, this value is a Role".</p>`,
tr:r`Add <code>isRole(x: string): x is Role</code> and <code>nextLevel(l: Level): Level</code> that cycles 1, 2, 3, 1.`,
c:r`
type Direction = "up" | "down" | "left" | "right";
type Level = 1 | 2 | 3;

function move(dir: Direction, steps: Level): string {
  return dir + ":" + steps;
}
console.log(move("up", 2));

enum Color { Red = "RED", Green = "GREEN" }
console.log(Color.Red, Object.values(Color));

const ROLES = ["admin", "editor", "viewer"] as const;
type Role = typeof ROLES[number];
const first: Role = ROLES[0];
console.log(first, ROLES.length);

const config = { retries: 3, mode: "fast" } as const;
console.log(config.mode);
`,
o:r`
up:2
RED ["RED","GREEN"]
admin 3
fast
`,
q:['What does <code>as const</code> do to <code>["a", "b"]</code>?',['Makes it a readonly tuple of the exact values "a" and "b"','Converts it to an object','Nothing, it only matters at runtime'],0,'The type becomes <code>readonly ["a", "b"]</code>, which you can turn into a union with <code>typeof arr[number]</code>.'],
sol:r`
type Direction = "up" | "down" | "left" | "right";
type Level = 1 | 2 | 3;

function move(dir: Direction, steps: Level): string {
  return dir + ":" + steps;
}
console.log(move("up", 2));

enum Color { Red = "RED", Green = "GREEN" }
console.log(Color.Red, Object.values(Color));

const ROLES = ["admin", "editor", "viewer"] as const;
type Role = typeof ROLES[number];
const first: Role = ROLES[0];
console.log(first, ROLES.length);

const config = { retries: 3, mode: "fast" } as const;
console.log(config.mode);

function isRole(x: string): x is Role {
  return (ROLES as readonly string[]).includes(x);
}
function nextLevel(l: Level): Level {
  return l === 3 ? 1 : ((l + 1) as Level);
}
`,
ck:[['defines isRole and nextLevel',c=>/isRole/.test(c)&&/nextLevel/.test(c)],['uses a type predicate (x is Role)',/:\s*\w+\s+is\s+\w+/,'n'],['uses the Level type in your new code',/Level/,'n']],
test:r`
t('isRole accepts admin',()=>isRole("admin"),true)
t('isRole accepts viewer',()=>isRole("viewer"),true)
t('isRole rejects root',()=>isRole("root"),false)
t('nextLevel(1) is 2',()=>nextLevel(1),2)
t('nextLevel(2) is 3',()=>nextLevel(2),3)
t('nextLevel(3) wraps to 1',()=>nextLevel(3),1)`,
hint:'isRole: check whether the ROLES array includes x. nextLevel: return 1 when l is 3, otherwise l + 1 (cast the result with as Level).',
build:'Write isRole and nextLevel, then try calling move("sideways", 1) and read the error your editor shows.'});

X({id:'tsx2',lv:'i',t:'unknown and type guards',file:'unknown_guards.ts',
x:r`<p>Data from outside your program (JSON, user input, an API) has no trustworthy type. Typing it <code>any</code> turns the checker off. Type it <strong><code>unknown</code></strong> instead: TypeScript then refuses to let you use it until you <em>narrow</em> it with <code>typeof</code>, <code>Array.isArray</code>, <code>in</code> or your own <strong>type guard</strong> function (<code>v is User</code>). This is the single most useful habit for safe TypeScript: check at the border, trust inside.</p>`,
tr:r`Add <code>parsePoint(input: unknown): Point | null</code> (an object with numeric x and y, or text like <code>"3,4"</code>) and <code>describe(v: unknown): string</code> ("number", "text", "list of 2", "object", "nothing").`,
c:r`
function parseAge(input: unknown): number | null {
  if (typeof input === "number" && input >= 0) return input;
  if (typeof input === "string" && /^\d+$/.test(input)) return Number(input);
  return null;
}
console.log(parseAge(42), parseAge("17"), parseAge("x"), parseAge(null));

interface User { name: string; age: number }
function isUser(v: unknown): v is User {
  return typeof v === "object" && v !== null
    && typeof (v as User).name === "string" && typeof (v as User).age === "number";
}
const raw: unknown = JSON.parse('{"name":"Ada","age":36}');
if (isUser(raw)) console.log(raw.name.toUpperCase(), raw.age + 1);
`,
o:r`
42 17 null null
ADA 37
`,
q:['Why prefer <code>unknown</code> over <code>any</code> for parsed JSON?',['unknown is faster','unknown forces you to check the value before using it','any is not allowed in TypeScript'],1,'<code>any</code> silently disables checking; <code>unknown</code> makes the compiler demand a check first.'],
sol:r`
function parseAge(input: unknown): number | null {
  if (typeof input === "number" && input >= 0) return input;
  if (typeof input === "string" && /^\d+$/.test(input)) return Number(input);
  return null;
}
console.log(parseAge(42), parseAge("17"), parseAge("x"), parseAge(null));

interface User { name: string; age: number }
function isUser(v: unknown): v is User {
  return typeof v === "object" && v !== null
    && typeof (v as User).name === "string" && typeof (v as User).age === "number";
}
const raw: unknown = JSON.parse('{"name":"Ada","age":36}');
if (isUser(raw)) console.log(raw.name.toUpperCase(), raw.age + 1);

type Point = { x: number; y: number };
function parsePoint(input: unknown): Point | null {
  if (typeof input === "string") {
    const [a, b, ...rest] = input.split(",").map(Number);
    return rest.length === 0 && Number.isFinite(a) && Number.isFinite(b) ? { x: a, y: b } : null;
  }
  if (typeof input === "object" && input !== null) {
    const o = input as Record<string, unknown>;
    if (typeof o.x === "number" && typeof o.y === "number") return { x: o.x, y: o.y };
  }
  return null;
}
function describe(v: unknown): string {
  if (v === null || v === undefined) return "nothing";
  if (typeof v === "number") return "number";
  if (typeof v === "string") return "text";
  if (Array.isArray(v)) return "list of " + v.length;
  return "object";
}
`,
ck:[['defines parsePoint and describe',c=>/parsePoint/.test(c)&&/describe/.test(c)],['takes unknown input',/:\s*unknown/,'n'],['narrows with typeof, Array.isArray or a guard in your new code',/typeof\s|Array\.isArray|\bin\s/,'n']],
test:r`
t('parsePoint reads an object',()=>parsePoint({x:1,y:2}),{x:1,y:2})
t('parsePoint reads text',()=>parsePoint("3,4"),{x:3,y:4})
t('parsePoint rejects a string coordinate',()=>parsePoint({x:"1",y:2}),null)
t('parsePoint rejects null',()=>parsePoint(null),null)
t('parsePoint rejects one number',()=>parsePoint("3"),null)
t('parsePoint rejects three numbers',()=>parsePoint("1,2,3"),null)
t('describe a number',()=>describe(5),"number")
t('describe text',()=>describe("a"),"text")
t('describe a list',()=>describe([1,2]),"list of 2")
t('describe an object',()=>describe({}),"object")
t('describe null and undefined',()=>[describe(null),describe(undefined)],["nothing","nothing"])`,
hint:'Check the type step by step: typeof input === "string" (split on the comma and convert with Number), typeof input === "object" && input !== null (then read x and y and check each is a number), else null.',
build:'Write parsePoint and describe. Feed them JSON.parse results of five different strings.'});

X({id:'tsx3',lv:'i',t:'Classes, access modifiers and abstract classes',file:'classes_ts.ts',
x:r`<p>TypeScript adds <code>private</code>, <code>protected</code>, <code>public</code> and <code>readonly</code> to classes. A <strong>parameter property</strong> (<code>constructor(public readonly owner: string)</code>) declares and assigns a field in one go. <code>static</code> members belong to the class, getters (<code>get total()</code>) look like fields, and returning <code>this</code> from a method lets callers chain: <code>acc.deposit(5).deposit(5)</code>. An <code>abstract</code> class cannot be created directly; it defines methods that subclasses must supply.</p><p><code>private</code> is checked by the compiler only. At runtime the field still exists (use <code>#field</code> for true privacy).</p>`,
tr:r`Add <code>class Inventory</code>: <code>add(name, qty)</code> and <code>remove(name, qty)</code> (both return <code>this</code>), <code>get(name)</code>, and a <code>size</code> getter. <code>add</code> throws <code>RangeError("qty must be positive")</code>; <code>remove</code> throws <code>Error("not enough " + name)</code>; an item whose count reaches 0 is deleted.`,
c:r`
class Account {
  private balance = 0;
  static count = 0;
  constructor(public readonly owner: string, start = 0) {
    this.balance = start;
    Account.count++;
  }
  deposit(n: number): this {
    if (n <= 0) throw new RangeError("amount must be positive");
    this.balance += n;
    return this;
  }
  get total(): number { return this.balance; }
}
const acc = new Account("Ada", 10).deposit(5).deposit(5);
console.log(acc.owner, acc.total, Account.count);

abstract class Shape {
  abstract area(): number;
  describe(): string { return this.constructor.name + " " + this.area().toFixed(1); }
}
class Sq extends Shape {
  constructor(private side: number) { super(); }
  area() { return this.side ** 2; }
}
console.log(new Sq(3).describe());
`,
o:r`
Ada 20 1
Sq 9.0
`,
q:['What does <code>abstract</code> on a class mean?',['It cannot be extended','It cannot be instantiated directly; subclasses must implement its abstract methods','It has no constructor'],1,'It is a blueprint: <code>new Shape()</code> is an error, <code>new Sq(3)</code> is fine.'],
sol:r`
class Account {
  private balance = 0;
  static count = 0;
  constructor(public readonly owner: string, start = 0) {
    this.balance = start;
    Account.count++;
  }
  deposit(n: number): this {
    if (n <= 0) throw new RangeError("amount must be positive");
    this.balance += n;
    return this;
  }
  get total(): number { return this.balance; }
}
const acc = new Account("Ada", 10).deposit(5).deposit(5);
console.log(acc.owner, acc.total, Account.count);

abstract class Shape {
  abstract area(): number;
  describe(): string { return this.constructor.name + " " + this.area().toFixed(1); }
}
class Sq extends Shape {
  constructor(private side: number) { super(); }
  area() { return this.side ** 2; }
}
console.log(new Sq(3).describe());

class Inventory {
  private items = new Map<string, number>();
  add(name: string, qty: number): this {
    if (qty <= 0) throw new RangeError("qty must be positive");
    this.items.set(name, this.get(name) + qty);
    return this;
  }
  remove(name: string, qty: number): this {
    if (this.get(name) < qty) throw new Error("not enough " + name);
    const left = this.get(name) - qty;
    if (left === 0) this.items.delete(name);
    else this.items.set(name, left);
    return this;
  }
  get(name: string): number {
    return this.items.get(name) ?? 0;
  }
  get size(): number {
    return this.items.size;
  }
}
`,
ck:[['defines class Inventory',/class\s+Inventory/],['uses private and returns this for chaining',c=>/\bprivate\b|#\w+/.test(c)&&/:\s*this\b/.test(c),'n'],['has a getter and throws errors',c=>/\bget\s+\w+\s*\(/.test(c)&&/throw\s+new/.test(c),'n']],
test:r`
const _err = (f: () => unknown) => { try { f(); return "no error"; } catch (e) { return (e as Error).message; } };
t('add then get',()=>new Inventory().add("a",2).add("a",3).get("a"),5)
t('missing items count as 0',()=>new Inventory().get("zz"),0)
t('remove reduces the count',()=>new Inventory().add("a",5).remove("a",2).get("a"),3)
t('removing everything drops the item',()=>new Inventory().add("a",2).remove("a",2).size,0)
t('size counts distinct items',()=>new Inventory().add("a",1).add("b",1).add("a",1).size,2)
t('add rejects zero',()=>_err(()=>new Inventory().add("a",0)),"qty must be positive")
t('remove rejects too much',()=>_err(()=>new Inventory().add("a",1).remove("a",2)),"not enough a")`,
hint:'Keep a private Map<string, number>. get(name) returns items.get(name) ?? 0. add checks qty first. remove checks that enough exists, subtracts, and deletes the key when it hits 0. Return this from add and remove.',
build:'Write Inventory. Then try to read inv.items from outside the class and read the compiler error.'});

X({id:'tsx4',lv:'i',t:'Async code and Promise types',file:'async_types.ts',
x:r`<p>An <code>async</code> function always returns a <code>Promise&lt;T&gt;</code>; <code>await</code> unwraps it to <code>T</code>. Put the result type in the signature (<code>Promise&lt;User&gt;</code>) and TypeScript checks every caller. Make failures part of the type with a <strong>result union</strong> (<code>{ ok: true; value: T } | { ok: false; error: string }</code>) so callers cannot forget to handle them: check <code>.ok</code> and TypeScript narrows the rest. Generic helpers like <code>safe&lt;T&gt;(p: Promise&lt;T&gt;)</code> work for any type.</p>`,
tr:r`Add <code>settleAll&lt;T&gt;(ps)</code> (every promise to a Result, never rejects), <code>mapSeries(items, fn)</code> (one at a time, in order) and <code>mapParallel(items, fn)</code> (all together).`,
c:r`
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const sleep = (ms: number) => new Promise<void>(res => setTimeout(res, ms));

async function fetchUser(id: number): Promise<{ id: number; name: string }> {
  await sleep(10);
  if (id < 0) throw new Error("bad id");
  return { id, name: "user" + id };
}

async function safe<T>(p: Promise<T>): Promise<Result<T>> {
  try {
    return { ok: true, value: await p };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

async function main() {
  const good = await safe(fetchUser(1));
  const bad = await safe(fetchUser(-1));
  console.log(good.ok ? good.value.name : good.error, bad.ok ? "?" : bad.error);
  const all = await Promise.all([fetchUser(1), fetchUser(2)]);
  console.log(all.map(u => u.name));
}
main();
`,
o:r`
user1 bad id
["user1","user2"]
`,
q:['Why return a <code>Result</code> union instead of throwing?',['It is faster','The type forces callers to handle the failure case','Throwing is not allowed with async'],1,'You cannot read <code>.value</code> without first checking <code>.ok</code>, so the error path cannot be forgotten.'],
sol:r`
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const sleep = (ms: number) => new Promise<void>(res => setTimeout(res, ms));

async function fetchUser(id: number): Promise<{ id: number; name: string }> {
  await sleep(10);
  if (id < 0) throw new Error("bad id");
  return { id, name: "user" + id };
}

async function safe<T>(p: Promise<T>): Promise<Result<T>> {
  try {
    return { ok: true, value: await p };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

async function main() {
  const good = await safe(fetchUser(1));
  const bad = await safe(fetchUser(-1));
  console.log(good.ok ? good.value.name : good.error, bad.ok ? "?" : bad.error);
  const all = await Promise.all([fetchUser(1), fetchUser(2)]);
  console.log(all.map(u => u.name));
}
main();

function settleAll<T>(ps: Promise<T>[]): Promise<Result<T>[]> {
  return Promise.all(ps.map(p => safe(p)));
}
async function mapSeries<T, U>(items: T[], fn: (x: T) => Promise<U>): Promise<U[]> {
  const out: U[] = [];
  for (const x of items) out.push(await fn(x));
  return out;
}
function mapParallel<T, U>(items: T[], fn: (x: T) => Promise<U>): Promise<U[]> {
  return Promise.all(items.map(fn));
}
`,
post:r`
(async () => {
  const r = await settleAll([Promise.resolve(1), Promise.reject(new Error("no")), Promise.resolve(3)]);
  console.log("SETTLE", JSON.stringify(r));
  const order: number[] = [];
  const out = await mapSeries([30, 10, 20], async n => { await sleep(n); order.push(n); return n * 2; });
  console.log("SERIES", JSON.stringify(out), JSON.stringify(order));
  const t0 = Date.now();
  const par = await mapParallel([30, 30, 30, 30], async n => { await sleep(n); return n; });
  console.log("PARALLEL", JSON.stringify(par), Date.now() - t0 < 100);
})();`,
ck:[['defines settleAll, mapSeries and mapParallel',c=>/settleAll/.test(c)&&/mapSeries/.test(c)&&/mapParallel/.test(c)],['uses generics (type parameters) in your new code',/<\s*T\b/,'n'],['settleAll turns a rejection into { ok: false, error }',/SETTLE \[\{"ok":true,"value":1\},\{"ok":false,"error":"no"\},\{"ok":true,"value":3\}\]/,'o'],['mapSeries runs one at a time, in order',/SERIES \[60,20,40\] \[30,10,20\]/,'o'],['mapParallel runs them together',/PARALLEL \[30,30,30,30\] true/,'o']],
hint:'settleAll: Promise.all(ps.map(safe)). mapSeries: a for...of loop that awaits fn(x) and pushes the result. mapParallel: Promise.all(items.map(fn)).',
build:'Write the three helpers. Time mapSeries against mapParallel with four 30 ms tasks.'});

X({id:'tsx7',lv:'a',t:'keyof, indexed access and template literal types',file:'type_level.ts',
x:r`<p>Types can be computed. <code>keyof T</code> is the union of a type's keys; <code>T[K]</code> is the type of one property. A generic <code>K extends keyof T</code> ties a key argument to its object, so <code>getProp(user, "nmae")</code> is an error and <code>getProp(user, "name")</code> is known to be a string. <strong>Mapped types</strong> rebuild a type key by key (<code>{ [K in keyof T]: ... }</code>), <strong>conditional types</strong> choose a type (<code>T extends X ? A : B</code>), <code>infer</code> pulls a type out of another, and <strong>template literal types</strong> build string types (<code>"on" + Capitalize&lt;S&gt;</code>). This is how libraries like React and Prisma get their precise types.</p>`,
tr:r`Add <code>pick(obj, keys)</code> (copy only the named keys; typed as <code>Pick&lt;T, K&gt;</code>) and <code>eventName(s)</code> that turns "click" into "onClick" and whose return type is a template literal type ("on" followed by <code>Capitalize&lt;S&gt;</code>).`,
c:r`
type User = { id: number; name: string; email?: string };
type Keys = keyof User;
type NameType = User["name"];

type Getters<T> = { [K in keyof T as ‵get§{Capitalize<string & K>}‵]: () => T[K] };
type G = Getters<{ a: number; b: string }>;
const g: G = { getA: () => 1, getB: () => "x" };
console.log(g.getA(), g.getB());

type ElementOf<T> = T extends (infer U)[] ? U : never;
type N = ElementOf<number[]>;
const n: N = 5;

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
console.log(getProp({ id: 1, name: "Ada" }, "name"), n);
`,
o:r`
1 x
Ada 5
`,
q:['What is the type of <code>getProp({ id: 1, name: "Ada" }, "name")</code>?',['any','string','string | number'],1,'<code>K</code> is inferred as the literal <code>"name"</code>, so <code>T[K]</code> is <code>string</code>.'],
sol:r`
type User = { id: number; name: string; email?: string };
type Keys = keyof User;
type NameType = User["name"];

type Getters<T> = { [K in keyof T as ‵get§{Capitalize<string & K>}‵]: () => T[K] };
type G = Getters<{ a: number; b: string }>;
const g: G = { getA: () => 1, getB: () => "x" };
console.log(g.getA(), g.getB());

type ElementOf<T> = T extends (infer U)[] ? U : never;
type N = ElementOf<number[]>;
const n: N = 5;

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
console.log(getProp({ id: 1, name: "Ada" }, "name"), n);

function pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const out = {} as Pick<T, K>;
  for (const k of keys) out[k] = obj[k];
  return out;
}
function eventName<S extends string>(s: S): ‵on§{Capitalize<S>}‵ {
  return (‵on§{s.charAt(0).toUpperCase()}§{s.slice(1)}‵) as ‵on§{Capitalize<S>}‵;
}
`,
ck:[['defines pick and eventName',c=>/function\s+pick|pick\s*=/.test(c)&&/eventName/.test(c)],['uses keyof with a generic constraint (K extends keyof T)',/extends\s+keyof/,'n'],['uses Pick or Capitalize in your new code',/Pick<|Capitalize</,'n']],
test:r`
t('pick copies only the named keys',()=>pick({a:1,b:2,c:3},["a","c"]),{a:1,c:3})
t('pick with no keys is empty',()=>pick({a:1},[]),{})
t('pick keeps values as they are',()=>pick({a:[1,2],b:"x"},["a"]).a.length,2)
t('eventName click',()=>eventName("click"),"onClick")
t('eventName of one letter',()=>eventName("x"),"onX")`,
hint:'pick: start from an empty object cast to Pick<T, K>, then loop over keys copying obj[k]. eventName: capitalise the first letter, add "on" in front, and cast the result to the template literal type.',
build:'Write pick and eventName. Hover over the results in your editor to see the exact types.'});

X({id:'tsx5',lv:'a',t:'Validating data at the boundary (a mini zod)',file:'validator.ts',
x:r`<p>Types disappear when the program runs, so data from a network call is only <em>claimed</em> to match your type. Libraries such as <strong>zod</strong> fix this: you describe the shape once as a <strong>parser</strong>, and get both a runtime check and the TypeScript type. Here you build the idea yourself in a few lines: a <code>Parser&lt;T&gt;</code> is a function from <code>unknown</code> to <code>T</code> that throws when the data is wrong, and small parsers compose into bigger ones (<code>object</code>, <code>arrayOf</code>). Notice how <code>object({...})</code> <em>infers</em> the result type from the parsers you pass.</p>`,
tr:r`Add <code>optional(p)</code> (allows undefined), <code>oneOf(...values)</code> (error message <code>"expected one of a, b"</code>) and <code>parseOr(p, input, fallback)</code> (fallback when parsing throws).`,
c:r`
type Parser<T> = (input: unknown) => T;

const str: Parser<string> = v => {
  if (typeof v !== "string") throw new Error("expected string");
  return v;
};
const num: Parser<number> = v => {
  if (typeof v !== "number" || Number.isNaN(v)) throw new Error("expected number");
  return v;
};
function arrayOf<T>(item: Parser<T>): Parser<T[]> {
  return v => {
    if (!Array.isArray(v)) throw new Error("expected array");
    return v.map(item);
  };
}
function object<T>(shape: { [K in keyof T]: Parser<T[K]> }): Parser<T> {
  return v => {
    if (typeof v !== "object" || v === null) throw new Error("expected object");
    const out = {} as T;
    for (const key in shape) out[key] = shape[key]((v as Record<string, unknown>)[key]);
    return out;
  };
}

const User = object({ name: str, scores: arrayOf(num) });
type User = ReturnType<typeof User>;
const u: User = User(JSON.parse('{"name":"Ada","scores":[1,2]}'));
console.log(u.name, u.scores.length);
try { User({ name: 1 }); } catch (e) { console.log((e as Error).message); }
`,
o:r`
Ada 2
expected string
`,
q:['Why is a TypeScript type alone not enough for data from an API?',['Types are erased at runtime, so nothing checks the real data','APIs always return the wrong type','TypeScript cannot describe JSON'],0,'After compiling, types are gone. A runtime parser is what actually verifies the data.'],
sol:r`
type Parser<T> = (input: unknown) => T;

const str: Parser<string> = v => {
  if (typeof v !== "string") throw new Error("expected string");
  return v;
};
const num: Parser<number> = v => {
  if (typeof v !== "number" || Number.isNaN(v)) throw new Error("expected number");
  return v;
};
function arrayOf<T>(item: Parser<T>): Parser<T[]> {
  return v => {
    if (!Array.isArray(v)) throw new Error("expected array");
    return v.map(item);
  };
}
function object<T>(shape: { [K in keyof T]: Parser<T[K]> }): Parser<T> {
  return v => {
    if (typeof v !== "object" || v === null) throw new Error("expected object");
    const out = {} as T;
    for (const key in shape) out[key] = shape[key]((v as Record<string, unknown>)[key]);
    return out;
  };
}

const User = object({ name: str, scores: arrayOf(num) });
type User = ReturnType<typeof User>;
const u: User = User(JSON.parse('{"name":"Ada","scores":[1,2]}'));
console.log(u.name, u.scores.length);
try { User({ name: 1 }); } catch (e) { console.log((e as Error).message); }

function optional<T>(p: Parser<T>): Parser<T | undefined> {
  return v => (v === undefined ? undefined : p(v));
}
function oneOf<T extends string>(...values: T[]): Parser<T> {
  return v => {
    if (typeof v === "string" && (values as string[]).includes(v)) return v as T;
    throw new Error("expected one of " + values.join(", "));
  };
}
function parseOr<T>(p: Parser<T>, input: unknown, fallback: T): T {
  try {
    return p(input);
  } catch {
    return fallback;
  }
}
`,
ck:[['defines optional, oneOf and parseOr',c=>/optional/.test(c)&&/oneOf/.test(c)&&/parseOr/.test(c)],['uses Parser<T> in your new code',/Parser<\s*T/,'n'],['uses try/catch in parseOr',/try\s*\{[\s\S]*catch/,'n']],
test:r`
const _msg = (f: () => unknown) => { try { f(); return "no error"; } catch (e) { return (e as Error).message; } };
t('optional allows undefined',()=>optional(num)(undefined),undefined)
t('optional still validates',()=>_msg(()=>optional(num)("x")),"expected number")
t('oneOf accepts a listed value',()=>oneOf("a","b")("b"),"b")
t('oneOf rejects other values',()=>_msg(()=>oneOf("a","b")("c")),"expected one of a, b")
t('parseOr returns the fallback on failure',()=>parseOr(num,"x",7),7)
t('parseOr returns the parsed value',()=>parseOr(num,5,7),5)`,
hint:'optional: return v => v === undefined ? undefined : p(v). oneOf: check that v is one of the listed strings, else throw new Error("expected one of " + values.join(", ")). parseOr: try { return p(input) } catch { return fallback }.',
build:'Write the three parsers, then describe a "Product" with name, price and an optional tag using object().'});

X({id:'tsx6',lv:'a',t:'tsconfig, strict mode and the compiler',nocode:true,
x:r`<p>So far an editor or this app transpiled your code. In a real project the TypeScript compiler <code>tsc</code> reads a <code>tsconfig.json</code>. Create it with <code>npx tsc --init</code>. The one setting that matters most is <code>"strict": true</code>: it turns on <code>strictNullChecks</code> (no surprise <code>undefined</code>), <code>noImplicitAny</code> and more. Also know <code>"target"</code> (which JavaScript to produce), <code>"module"</code>, <code>"outDir"</code> and <code>"include"</code>. <code>npx tsc --noEmit</code> only checks types and writes nothing; most teams run it in CI and use a bundler or <code>tsx</code>/<code>ts-node</code> to run the code.</p><p>Try it: install TypeScript, write a file with a deliberate type error (<code>const n: number = "5";</code>), run the check, read the error, fix it.</p>`,
tr:'',c:'',
q:['What does <code>tsc --noEmit</code> do?',['Compiles and runs your program','Checks the types and writes no output files','Removes type errors automatically'],1,'It is the "type check only" command used in editors and CI.'],
ck:[['shows TypeScript being set up (npm install or tsc --init)',/tsc\s+--init|npm\s+(install|i)\b[^\n]*typescript|tsconfig/i],['shows the compiler reporting an error (TS2322 or "is not assignable")',/TS\d{4}|not assignable|error/i],['shows tsc running (tsc or npx tsc)',/\btsc\b/i],['has at least 6 lines of real terminal text',c=>c.split('\n').filter(s=>s.trim()).length>=6]],
proof:'Paste what your terminal printed (no screenshots). Include npm install, tsc --init, and a tsc --noEmit run that shows a type error.',
hint:'In an empty folder: npm init -y, npm install -D typescript, npx tsc --init, create a.ts with const n: number = "5";, then npx tsc --noEmit. Copy the terminal text into the box.',
build:'Set up a TypeScript project with strict mode, cause one type error on purpose, and paste the terminal text.'});

/* ---------- Rust ---------- */
X({id:'rsx1',lv:'i',t:'Strings: String vs &str and formatting',file:'strings_demo.rs',
x:r`<p>Rust has two main string types. <code>&amp;str</code> is a <em>borrowed view</em> of text (string literals are <code>&amp;'static str</code>); <code>String</code> is <em>owned</em>, growable text on the heap. Take <code>&amp;str</code> as a function parameter (it accepts both) and return <code>String</code> when you build new text. Strings are UTF-8, so you cannot index by character: use <code>.chars()</code>, <code>.char_indices()</code> or <code>.split(...)</code>. <code>format!</code> builds a <code>String</code>; <code>println!</code> prints it. Format specs: <code>{:&gt;8}</code> right-align, <code>{:&lt;8}</code> left, <code>{:^8}</code> centre, <code>{:.2}</code> decimals, <code>{:05}</code> zero-pad, <code>{:?}</code> debug.</p>`,
tr:r`Add <code>fn initials(name: &amp;str) -&gt; String</code> ("ada lovelace" gives "A.L.") and <code>fn pad_center(s: &amp;str, width: usize) -&gt; String</code>, then print both from <code>main</code>.`,
c:r`
fn main() {
    let literal: &str = "hello";
    let mut owned: String = String::from("hello");
    owned.push_str(", world");
    owned.push('!');
    println!("{literal} | {owned} | {}", owned.len());

    let name = "Ada";
    let age = 36;
    let line = format!("{name} is {age} years old");
    println!("{line}");
    println!("{:>8}|{:<8}|{:^8}|", "right", "left", "mid");
    println!("{:.2} {:05} {:#x} {:?}", 3.14159, 42, 255, "quoted");

    let words: Vec<&str> = "a,b,,c".split(',').collect();
    println!("{:?} {}", words, "Straße".to_uppercase());
    for (i, ch) in "héy".char_indices() {
        println!("{i}:{ch}");
    }
}
`,
o:r`
hello | hello, world! | 13
Ada is 36 years old
   right|left    |  mid   |
3.14 00042 0xff "quoted"
["a", "b", "", "c"] STRASSE
0:h
1:é
3:y
`,
q:['Why does a function usually take <code>&amp;str</code> instead of <code>String</code>?',['&str is faster to type','It accepts both string literals and borrowed Strings without taking ownership','String cannot be passed to functions'],1,'A <code>&amp;String</code> converts to <code>&amp;str</code> automatically, so <code>&amp;str</code> parameters are the most flexible.'],
sol:r`
fn main() {
    let literal: &str = "hello";
    let mut owned: String = String::from("hello");
    owned.push_str(", world");
    owned.push('!');
    println!("{literal} | {owned} | {}", owned.len());

    let name = "Ada";
    let age = 36;
    let line = format!("{name} is {age} years old");
    println!("{line}");
    println!("{:>8}|{:<8}|{:^8}|", "right", "left", "mid");
    println!("{:.2} {:05} {:#x} {:?}", 3.14159, 42, 255, "quoted");

    let words: Vec<&str> = "a,b,,c".split(',').collect();
    println!("{:?} {}", words, "Straße".to_uppercase());
    for (i, ch) in "héy".char_indices() {
        println!("{i}:{ch}");
    }
    println!("{} [{}]", initials("ada lovelace"), pad_center("hi", 6));
}

fn initials(name: &str) -> String {
    name.split_whitespace()
        .filter_map(|w| w.chars().next())
        .map(|c| format!("{}.", c.to_uppercase()))
        .collect()
}

fn pad_center(s: &str, width: usize) -> String {
    format!("{:^width$}", s, width = width)
}
`,
ck:[['defines initials and pad_center taking &str and returning String',c=>/fn\s+initials\s*\(\s*\w+\s*:\s*&str\s*\)\s*->\s*String/.test(c)&&/fn\s+pad_center\s*\(\s*\w+\s*:\s*&str\s*,\s*\w+\s*:\s*usize\s*\)\s*->\s*String/.test(c)],['uses format! in your new code',/format!\s*\(/,'n'],['walks the words or chars (split_whitespace, chars or char_indices)',/split_whitespace|\.chars\s*\(|char_indices/,'n'],['prints a result from main',/println!\s*\([^)]*(initials|pad_center)/]],
hint:'initials: split_whitespace(), take the first char of each word with chars().next(), uppercase it, add ".", and collect into a String. pad_center: format!("{:^width$}", s, width = width).',
build:'Write initials and pad_center. Predict the output, then paste the code into play.rust-lang.org and compare.'});

X({id:'rsx2',lv:'i',t:'Collections: Vec, HashMap, HashSet and friends',file:'collections_demo.rs',
x:r`<p>Beyond <code>Vec</code> the standard library gives you <code>HashMap&lt;K, V&gt;</code> (fast lookup, <em>no</em> order), <code>HashSet&lt;T&gt;</code> (unique values), <code>BTreeMap</code> (sorted by key) and <code>VecDeque</code> (a queue). The <strong>entry API</strong> is the idiom you will use daily: <code>*map.entry(key).or_insert(0) += 1</code> means "get the value for this key, creating 0 if missing, then add 1". <code>insert</code> on a set returns <code>false</code> if the value was already there. Bring them in with <code>use std::collections::HashMap;</code>.</p><p>HashMap order changes from run to run, so sort the keys (or use <code>BTreeMap</code>) before printing.</p>`,
tr:r`Add <code>fn word_count(text: &amp;str) -&gt; BTreeMap&lt;String, usize&gt;</code> (lowercase words) and <code>fn has_duplicates(items: &amp;[i32]) -&gt; bool</code> (use a HashSet), and print both from <code>main</code>.`,
c:r`
use std::collections::{BTreeMap, HashMap, HashSet, VecDeque};

fn main() {
    let mut stock: HashMap<String, u32> = HashMap::new();
    stock.insert("apple".to_string(), 3);
    *stock.entry("apple".to_string()).or_insert(0) += 2;
    stock.entry("pear".to_string()).or_insert(1);
    let mut keys: Vec<_> = stock.keys().cloned().collect();
    keys.sort();
    println!("{:?} apple={}", keys, stock["apple"]);

    let set: HashSet<i32> = [1, 2, 2, 3].into_iter().collect();
    println!("{}", set.len());

    let mut sorted = BTreeMap::new();
    for w in ["pear", "apple", "fig"] {
        sorted.insert(w, w.len());
    }
    println!("{:?}", sorted);

    let mut queue = VecDeque::from([1, 2, 3]);
    queue.push_back(4);
    println!("{:?} {:?}", queue.pop_front(), queue);
}
`,
o:r`
["apple", "pear"] apple=5
3
{"apple": 5, "fig": 3, "pear": 4}
Some(1) [2, 3, 4]
`,
q:['What does <code>*map.entry(k).or_insert(0) += 1</code> do?',['Always resets the value to 1','Adds 1 to the value for k, starting from 0 if k is missing','Removes k from the map'],1,'It is the standard way to count things without checking whether the key exists.'],
sol:r`
use std::collections::{BTreeMap, HashMap, HashSet, VecDeque};

fn main() {
    let mut stock: HashMap<String, u32> = HashMap::new();
    stock.insert("apple".to_string(), 3);
    *stock.entry("apple".to_string()).or_insert(0) += 2;
    stock.entry("pear".to_string()).or_insert(1);
    let mut keys: Vec<_> = stock.keys().cloned().collect();
    keys.sort();
    println!("{:?} apple={}", keys, stock["apple"]);

    let set: HashSet<i32> = [1, 2, 2, 3].into_iter().collect();
    println!("{}", set.len());

    let mut sorted = BTreeMap::new();
    for w in ["pear", "apple", "fig"] {
        sorted.insert(w, w.len());
    }
    println!("{:?}", sorted);

    let mut queue = VecDeque::from([1, 2, 3]);
    queue.push_back(4);
    println!("{:?} {:?}", queue.pop_front(), queue);

    println!("{:?}", word_count("The cat the hat"));
    println!("{} {}", has_duplicates(&[1, 2, 3]), has_duplicates(&[1, 2, 1]));
}

fn word_count(text: &str) -> BTreeMap<String, usize> {
    let mut counts = BTreeMap::new();
    for w in text.split_whitespace() {
        *counts.entry(w.to_lowercase()).or_insert(0) += 1;
    }
    counts
}

fn has_duplicates(items: &[i32]) -> bool {
    let mut seen = HashSet::new();
    items.iter().any(|x| !seen.insert(*x))
}
`,
ck:[['defines word_count and has_duplicates with the right signatures',c=>/fn\s+word_count\s*\(\s*\w+\s*:\s*&str\s*\)\s*->\s*BTreeMap\s*<\s*String\s*,\s*usize\s*>/.test(c)&&/fn\s+has_duplicates\s*\(\s*\w+\s*:\s*&\[i32\]\s*\)\s*->\s*bool/.test(c)],['uses the entry API in your new code',/\.entry\s*\(/,'n'],['uses a HashSet and insert in your new code',c=>/HashSet/.test(c)&&/\.insert\s*\(/.test(c),'n'],['prints both results from main',c=>/println!\s*\([^;]*word_count/.test(c)&&/println!\s*\([^;]*has_duplicates/.test(c)]],
hint:'word_count: for each word from split_whitespace, *counts.entry(w.to_lowercase()).or_insert(0) += 1. has_duplicates: HashSet::new() and check whether insert returns false for any item.',
build:'Write word_count and has_duplicates. Predict the output, then check it in the Rust playground.'});

X({id:'rsx3',lv:'i',t:'Modules, use and crates',file:'modules_demo.rs',
x:r`<p>Rust code is organised in <strong>modules</strong>. <code>mod shapes { ... }</code> creates one; everything inside is <strong>private by default</strong> and becomes visible with <code>pub</code>. <code>use shapes::Rect;</code> brings a name into scope, <code>use std::collections::HashMap;</code> does the same for the standard library. A bigger project is split over files (<code>mod shapes;</code> loads <code>shapes.rs</code>) and over <strong>crates</strong>: packages from crates.io that you add with <code>cargo add</code>. <code>Cargo.toml</code> lists them; <code>cargo build</code> downloads and compiles them.</p>`,
tr:r`Add <code>mod geometry</code> with a public <code>perimeter(w, h)</code> and a public struct <code>Circle</code> with a public <code>area()</code> method, bring them in with <code>use</code>, and print them from <code>main</code>.`,
c:r`
mod shapes {
    pub struct Rect {
        pub w: f64,
        pub h: f64,
    }
    impl Rect {
        pub fn area(&self) -> f64 {
            self.w * self.h
        }
    }
    pub mod util {
        pub fn double(x: f64) -> f64 {
            x * 2.0
        }
    }
}

use shapes::util::double;
use shapes::Rect;
use std::fmt::Write as _;

fn main() {
    let r = Rect { w: 2.0, h: 3.5 };
    println!("{} {}", r.area(), double(r.area()));
    let mut out = String::new();
    write!(out, "{}-{}", 1, 2).unwrap();
    println!("{out}");
}
`,
o:r`
7 14
1-2
`,
q:['What happens if you forget <code>pub</code> on a function inside a module?',['It is public anyway','It is private: code outside the module cannot call it','The program is slower'],1,'Everything is private by default. Make only what others need <code>pub</code>.'],
sol:r`
mod shapes {
    pub struct Rect {
        pub w: f64,
        pub h: f64,
    }
    impl Rect {
        pub fn area(&self) -> f64 {
            self.w * self.h
        }
    }
    pub mod util {
        pub fn double(x: f64) -> f64 {
            x * 2.0
        }
    }
}

mod geometry {
    pub fn perimeter(w: f64, h: f64) -> f64 {
        2.0 * (w + h)
    }
    pub struct Circle {
        pub r: f64,
    }
    impl Circle {
        pub fn area(&self) -> f64 {
            std::f64::consts::PI * self.r * self.r
        }
    }
}

use geometry::{perimeter, Circle};
use shapes::util::double;
use shapes::Rect;
use std::fmt::Write as _;

fn main() {
    let r = Rect { w: 2.0, h: 3.5 };
    println!("{} {}", r.area(), double(r.area()));
    let mut out = String::new();
    write!(out, "{}-{}", 1, 2).unwrap();
    println!("{out}");
    println!("{} {:.2}", perimeter(2.0, 3.5), Circle { r: 1.0 }.area());
}
`,
ck:[['defines mod geometry',/mod\s+geometry\s*\{/],['makes things public with pub fn and pub struct',c=>/pub\s+fn\s+perimeter/.test(c)&&/pub\s+struct\s+Circle/.test(c)],['brings the names in with use geometry',/use\s+geometry::/],['prints from main',/println!\s*\([^;]*(perimeter|Circle)/]],
hint:'Write mod geometry { pub fn perimeter(...) ... pub struct Circle { pub r: f64 } impl Circle { pub fn area(&self) ... } }. Then use geometry::{perimeter, Circle}; and print them in main.',
build:'Write mod geometry and call it from main. Then try removing one pub and read the compiler error.'});

X({id:'rsx4',lv:'i',t:'Files, input and the ? operator in practice',file:'files_io.rs',
x:r`<p>Reading and writing files is where <code>Result</code> and <code>?</code> earn their keep. <code>std::fs::read_to_string(path)?</code> returns the whole file or an error; <code>fs::write</code> writes one; <code>BufReader::lines()</code> reads line by line without loading everything. Functions that can fail return <code>Result&lt;T, E&gt;</code>. When two different error types meet in one function, use <code>Box&lt;dyn std::error::Error&gt;</code> as the error type and <code>?</code> converts both. For parsing, <code>"42".parse::&lt;i64&gt;()</code> returns a <code>Result</code> too.</p>`,
tr:r`Add <code>fn sum_lines(text: &amp;str) -&gt; Result&lt;i64, std::num::ParseIntError&gt;</code> (one integer per line, blank lines ignored) and <code>fn read_sum(path: &amp;str) -&gt; Result&lt;i64, Box&lt;dyn std::error::Error&gt;&gt;</code> that reads the file and sums it. Use <code>?</code>.`,
c:r`
use std::fs;
use std::io::{self, BufRead, Write};

fn main() -> io::Result<()> {
    let dir = std::env::temp_dir().join("z2d_rs_demo");
    fs::create_dir_all(&dir)?;
    let file = dir.join("notes.txt");
    fs::write(&file, "one\ntwo\nthree\n")?;
    let text = fs::read_to_string(&file)?;
    println!("{} lines", text.lines().count());

    let mut f = fs::OpenOptions::new().append(true).open(&file)?;
    writeln!(f, "four")?;
    let reader = io::BufReader::new(fs::File::open(&file)?);
    for line in reader.lines() {
        println!("> {}", line?);
    }
    fs::remove_file(&file)?;
    match fs::read_to_string("/definitely/missing.txt") {
        Ok(_) => println!("found?"),
        Err(e) => println!("error kind: {:?}", e.kind()),
    }
    Ok(())
}
`,
o:r`
3 lines
> one
> two
> three
> four
error kind: NotFound
`,
q:['What does the <code>?</code> after <code>fs::read_to_string(path)</code> do?',['Ignores any error','Returns the error to the caller if there is one, otherwise gives you the value','Prints the error and continues'],1,'<code>?</code> is shorthand for "if this is an Err, return it from my function now".'],
sol:r`
use std::fs;
use std::io::{self, BufRead, Write};

fn main() -> io::Result<()> {
    let dir = std::env::temp_dir().join("z2d_rs_demo");
    fs::create_dir_all(&dir)?;
    let file = dir.join("notes.txt");
    fs::write(&file, "one\ntwo\nthree\n")?;
    let text = fs::read_to_string(&file)?;
    println!("{} lines", text.lines().count());

    let mut f = fs::OpenOptions::new().append(true).open(&file)?;
    writeln!(f, "four")?;
    let reader = io::BufReader::new(fs::File::open(&file)?);
    for line in reader.lines() {
        println!("> {}", line?);
    }
    fs::remove_file(&file)?;
    match fs::read_to_string("/definitely/missing.txt") {
        Ok(_) => println!("found?"),
        Err(e) => println!("error kind: {:?}", e.kind()),
    }
    println!("{:?} {}", sum_lines("1\n2\n\n3"), sum_lines("1\nx").is_err());
    println!("{}", read_sum("/definitely/missing.txt").is_err());
    Ok(())
}

fn sum_lines(text: &str) -> Result<i64, std::num::ParseIntError> {
    let mut total = 0;
    for line in text.lines().filter(|l| !l.trim().is_empty()) {
        total += line.trim().parse::<i64>()?;
    }
    Ok(total)
}

fn read_sum(path: &str) -> Result<i64, Box<dyn std::error::Error>> {
    let text = fs::read_to_string(path)?;
    Ok(sum_lines(&text)?)
}
`,
ck:[['defines sum_lines and read_sum returning Result',c=>/fn\s+sum_lines[^{]*->\s*Result\s*</.test(c)&&/fn\s+read_sum[^{]*->\s*Result\s*</.test(c)],['uses the ? operator in your new code',/\?\s*[;)\n]/,'n'],['parses numbers with parse::<i64>() or parse()',/\.parse\s*(::\s*<\s*i64\s*>)?\s*\(\s*\)/,'n'],['read_sum uses Box<dyn Error> and fs::read_to_string',c=>/Box\s*<\s*dyn\s+(std::error::)?Error\s*>/.test(c)&&/read_to_string/.test(c)]],
hint:'sum_lines: loop over the non-blank lines, total += line.trim().parse::<i64>()?; then Ok(total). read_sum: let text = fs::read_to_string(path)?; Ok(sum_lines(&text)?).',
build:'Write sum_lines and read_sum. Make a real numbers.txt on your computer and sum it.'});

X({id:'rsx5',lv:'a',t:'Display, Debug and operator traits',file:'display_ops.rs',
x:r`<p>Standard-library traits let your types behave like built-in ones. <code>#[derive(Debug)]</code> gives <code>{:?}</code> output for free. <code>impl fmt::Display</code> defines the human-friendly <code>{}</code> text (and gives you <code>.to_string()</code>). <code>impl Add for Point</code> makes <code>a + b</code> work; <code>Sub</code>, <code>Mul</code>, <code>Neg</code> and friends live in <code>std::ops</code>. Also derive <code>Clone</code>, <code>Copy</code>, <code>PartialEq</code>, <code>Eq</code>, <code>Hash</code> and <code>Default</code> where they make sense, so your type works as a map key or compares with <code>==</code>.</p>`,
tr:r`Add <code>struct Money(i64)</code> (cents) with <code>Display</code> showing <code>$12.34</code> and <code>Add</code> so two Money values can be added. Print <code>Money(1234) + Money(5)</code> from <code>main</code>.`,
c:r`
use std::fmt;
use std::ops::Add;

#[derive(Debug, Clone, Copy, PartialEq)]
struct Point {
    x: i32,
    y: i32,
}

impl fmt::Display for Point {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "({}, {})", self.x, self.y)
    }
}

impl Add for Point {
    type Output = Point;
    fn add(self, other: Point) -> Point {
        Point { x: self.x + other.x, y: self.y + other.y }
    }
}

fn main() {
    let a = Point { x: 1, y: 2 };
    let b = Point { x: 10, y: 20 };
    println!("{} {:?} {}", a + b, a, a == b);
    println!("{}", a.to_string().len());
}
`,
o:r`
(11, 22) Point { x: 1, y: 2 } false
6
`,
q:['What do you get for free after <code>impl fmt::Display for T</code>?',['A <code>.to_string()</code> method','Comparison with ==','Copying'],0,'<code>ToString</code> is implemented for every type that implements <code>Display</code>.'],
sol:r`
use std::fmt;
use std::ops::Add;

#[derive(Debug, Clone, Copy, PartialEq)]
struct Point {
    x: i32,
    y: i32,
}

impl fmt::Display for Point {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "({}, {})", self.x, self.y)
    }
}

impl Add for Point {
    type Output = Point;
    fn add(self, other: Point) -> Point {
        Point { x: self.x + other.x, y: self.y + other.y }
    }
}

#[derive(Debug, Clone, Copy, PartialEq)]
struct Money(i64);

impl fmt::Display for Money {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "§{}.{:02}", self.0 / 100, self.0 % 100)
    }
}

impl Add for Money {
    type Output = Money;
    fn add(self, other: Money) -> Money {
        Money(self.0 + other.0)
    }
}

fn main() {
    let a = Point { x: 1, y: 2 };
    let b = Point { x: 10, y: 20 };
    println!("{} {:?} {}", a + b, a, a == b);
    println!("{}", a.to_string().len());
    println!("{}", Money(1234) + Money(5));
}
`,
ck:[['defines struct Money',/struct\s+Money\s*\(/],['implements Display for Money',/impl\s+(fmt::|std::fmt::)?Display\s+for\s+Money/],['implements Add for Money',/impl\s+(ops::|std::ops::)?Add\s+for\s+Money/],['prints a Money sum from main',/println!\s*\([^;]*Money\s*\(/]],
hint:'impl fmt::Display for Money with write!(f, "${}.{:02}", self.0 / 100, self.0 % 100). impl Add for Money with type Output = Money; and fn add(self, other: Money) -> Money { Money(self.0 + other.0) }.',
build:'Write Money with Display and Add. Then add Sub so you can subtract too.'});

X({id:'rsx6',lv:'a',t:'Smart pointers: Box, Rc and RefCell',file:'smart_pointers.rs',
x:r`<p>Ownership says one owner, but sometimes you need more. <code>Box&lt;T&gt;</code> puts a value on the heap (needed for recursive types like a linked list). <code>Rc&lt;T&gt;</code> is a reference-counted pointer: many owners, freed when the last one goes away (<code>Rc::clone(&amp;x)</code> only bumps a counter). <code>RefCell&lt;T&gt;</code> allows changing a value through a shared reference by checking the borrow rules <em>at runtime</em> (it panics if you break them). <code>Rc&lt;RefCell&lt;T&gt;&gt;</code> together is the classic "shared, mutable" combination. For threads use <code>Arc</code> and <code>Mutex</code> instead (you met them in the threads lesson).</p>`,
tr:r`Add <code>fn push_shared(list: &amp;Rc&lt;RefCell&lt;Vec&lt;i32&gt;&gt;&gt;, x: i32)</code> and <code>fn total_after(start: Vec&lt;i32&gt;, extra: Vec&lt;i32&gt;) -&gt; i32</code> that shares the list through <code>Rc::clone</code> handles, pushes every extra value and returns the sum. Print <code>total_after(vec![1], vec![2, 3])</code>.`,
c:r`
use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug)]
enum List {
    Cons(i32, Box<List>),
    Nil,
}
use List::{Cons, Nil};

fn main() {
    let list = Cons(1, Box::new(Cons(2, Box::new(Nil))));
    println!("{:?}", list);

    let shared = Rc::new(RefCell::new(vec![1, 2]));
    let a = Rc::clone(&shared);
    let b = Rc::clone(&shared);
    a.borrow_mut().push(3);
    b.borrow_mut().push(4);
    println!("{:?} owners={}", shared.borrow(), Rc::strong_count(&shared));
}
`,
o:r`
Cons(1, Cons(2, Nil))
[1, 2, 3, 4] owners=3
`,
q:['What does <code>Rc::clone(&amp;x)</code> do?',['Copies the whole value','Creates another owner of the same value by increasing a counter','Moves the value'],1,'It is cheap: only a reference count changes, the data is shared.'],
sol:r`
use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug)]
enum List {
    Cons(i32, Box<List>),
    Nil,
}
use List::{Cons, Nil};

fn main() {
    let list = Cons(1, Box::new(Cons(2, Box::new(Nil))));
    println!("{:?}", list);

    let shared = Rc::new(RefCell::new(vec![1, 2]));
    let a = Rc::clone(&shared);
    let b = Rc::clone(&shared);
    a.borrow_mut().push(3);
    b.borrow_mut().push(4);
    println!("{:?} owners={}", shared.borrow(), Rc::strong_count(&shared));
    println!("{}", total_after(vec![1], vec![2, 3]));
}

fn push_shared(list: &Rc<RefCell<Vec<i32>>>, x: i32) {
    list.borrow_mut().push(x);
}

fn total_after(start: Vec<i32>, extra: Vec<i32>) -> i32 {
    let shared = Rc::new(RefCell::new(start));
    for x in extra {
        let handle = Rc::clone(&shared);
        push_shared(&handle, x);
    }
    let total: i32 = shared.borrow().iter().sum();
    total
}
`,
ck:[['defines push_shared and total_after with the right types',c=>/fn\s+push_shared\s*\(\s*\w+\s*:\s*&Rc\s*<\s*RefCell\s*<\s*Vec\s*<\s*i32\s*>\s*>\s*>/.test(c)&&/fn\s+total_after\s*\([^)]*\)\s*->\s*i32/.test(c)],['shares with Rc::clone in your new code',/Rc::clone\s*\(/,'n'],['changes the list through borrow_mut',/borrow_mut\s*\(\s*\)/,'n'],['prints total_after from main',/println!\s*\([^;]*total_after/]],
hint:'In total_after: let shared = Rc::new(RefCell::new(start)); for each extra value make a handle with Rc::clone(&shared) and call push_shared(&handle, x). At the end sum with shared.borrow().iter().sum() into a typed let.',
build:'Write push_shared and total_after. Predict the output, then run it in the Rust playground.'});

X({id:'rsx7',lv:'a',t:'Testing in Rust',file:'tests_demo.rs',
x:r`<p>Rust has testing built in. A function marked <code>#[test]</code> is a test; it passes unless it panics. Put tests in a <code>#[cfg(test)] mod tests</code> at the bottom of the file, and <code>use super::*;</code> to reach the code above. <code>assert_eq!(a, b)</code> and <code>assert!(cond)</code> panic with a helpful message on failure; <code>#[should_panic(expected = "...")]</code> checks that code panics. Run them with <code>cargo test</code> (not <code>cargo run</code>). Tests are compiled only for testing, so they add nothing to your release build.</p>`,
tr:r`Add <code>fn clamp(n: i32, lo: i32, hi: i32) -&gt; i32</code> and <code>fn is_palindrome(s: &amp;str) -&gt; bool</code> (ignore case and non-letters), plus at least 3 <code>#[test]</code> functions for them.`,
c:r`
fn add(a: i32, b: i32) -> i32 {
    a + b
}

fn divide(a: i32, b: i32) -> Result<i32, String> {
    if b == 0 {
        Err("divide by zero".to_string())
    } else {
        Ok(a / b)
    }
}

fn main() {
    println!("{} {:?} {:?}", add(2, 3), divide(7, 2), divide(1, 0));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn adds() {
        assert_eq!(add(2, 3), 5);
    }

    #[test]
    fn divides() {
        assert_eq!(divide(7, 2), Ok(3));
    }

    #[test]
    #[should_panic(expected = "boom")]
    fn panics() {
        panic!("boom");
    }
}
`,
o:r`
5 Ok(3) Err("divide by zero")
`,
q:['Which command runs your <code>#[test]</code> functions?',['cargo run','cargo test','cargo build'],1,'<code>cargo test</code> compiles the tests and runs them; <code>cargo run</code> runs <code>main</code>.'],
sol:r`
fn add(a: i32, b: i32) -> i32 {
    a + b
}

fn divide(a: i32, b: i32) -> Result<i32, String> {
    if b == 0 {
        Err("divide by zero".to_string())
    } else {
        Ok(a / b)
    }
}

fn clamp(n: i32, lo: i32, hi: i32) -> i32 {
    n.max(lo).min(hi)
}

fn is_palindrome(s: &str) -> bool {
    let letters: Vec<char> = s
        .chars()
        .filter(|c| c.is_alphabetic())
        .flat_map(|c| c.to_lowercase())
        .collect();
    letters.iter().eq(letters.iter().rev())
}

fn main() {
    println!("{} {:?} {:?}", add(2, 3), divide(7, 2), divide(1, 0));
    println!("{} {}", clamp(15, 0, 10), is_palindrome("A man, a plan, a canal: Panama"));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn adds() {
        assert_eq!(add(2, 3), 5);
    }

    #[test]
    fn divides() {
        assert_eq!(divide(7, 2), Ok(3));
    }

    #[test]
    #[should_panic(expected = "boom")]
    fn panics() {
        panic!("boom");
    }

    #[test]
    fn clamps_high_and_low() {
        assert_eq!(clamp(15, 0, 10), 10);
        assert_eq!(clamp(-5, 0, 10), 0);
        assert_eq!(clamp(5, 0, 10), 5);
    }

    #[test]
    fn palindromes() {
        assert!(is_palindrome("Racecar"));
        assert!(!is_palindrome("hello"));
    }

    #[test]
    fn empty_is_a_palindrome() {
        assert!(is_palindrome(""));
    }
}
`,
ck:[['defines clamp and is_palindrome',c=>/fn\s+clamp\s*\(\s*\w+\s*:\s*i32\s*,\s*\w+\s*:\s*i32\s*,\s*\w+\s*:\s*i32\s*\)\s*->\s*i32/.test(c)&&/fn\s+is_palindrome\s*\(\s*\w+\s*:\s*&str\s*\)\s*->\s*bool/.test(c)],['has at least 3 #[test] functions in total',c=>(c.match(/#\[test\]/g)||[]).length>=3],['uses assert! or assert_eq! at least 3 times',c=>(c.match(/\bassert(_eq|_ne)?!\s*\(/g)||[]).length>=3],['keeps the tests in a #[cfg(test)] module',/#\[cfg\(test\)\]/]],
hint:'clamp: n.max(lo).min(hi). is_palindrome: keep only the letters, lowercase them, and compare the list with itself reversed. Then add #[test] functions that call them with assert_eq!/assert!.',
build:'Write clamp, is_palindrome and the tests. If you have Rust installed, run them with cargo test.'});

X({id:'rsx8',lv:'a',t:'Crates you will meet: cargo add, serde, clap',nocode:true,
x:r`<p>Real Rust projects lean on crates. The ones you will see everywhere: <strong>serde</strong> and <strong>serde_json</strong> (turn structs into JSON and back with <code>#[derive(Serialize, Deserialize)]</code>), <strong>clap</strong> (command-line arguments from a struct), <strong>anyhow</strong> (easy error handling in apps), <strong>thiserror</strong> (clean error types in libraries), <strong>rand</strong>, <strong>chrono</strong> (dates) and <strong>tokio</strong> (async runtime). Add one with <code>cargo add serde_json</code>; the version lands in <code>Cargo.toml</code>, the exact versions in <code>Cargo.lock</code>. <code>cargo doc --open</code> shows a crate's documentation, and <a href="https://docs.rs" target="_blank" rel="noopener">docs.rs</a> hosts them all.</p><p>Try it: create a project, add <code>serde_json</code>, and print a JSON value built with <code>serde_json::json!</code>.</p>`,
tr:'',c:'',
q:['Where does <code>cargo add serde_json</code> record the dependency?',['In Cargo.toml (and the exact version in Cargo.lock after a build)','In main.rs','In the target folder'],0,'<code>Cargo.toml</code> is the project description; <code>Cargo.lock</code> pins the exact versions.'],
ck:[['shows a project being created (cargo new or cargo init)',/cargo\s+(new|init)/i],['shows a crate being added (cargo add or Cargo.toml)',/cargo\s+add|Cargo\.toml|\[dependencies\]/i],['shows the program being built and run (Compiling, Finished or Running)',/Compiling|Finished|Running/i],['has at least 6 lines of real terminal text',c=>c.split('\n').filter(s=>s.trim()).length>=6]],
proof:'Paste what your terminal printed (no screenshots). Include cargo new, cargo add serde_json and cargo run with its output.',
hint:'Run: cargo new demo, cd demo, cargo add serde_json. In src/main.rs: println!("{}", serde_json::json!({"name": "Ada"}));. Then cargo run. Copy the terminal text into the box.',
build:'Create a Cargo project, add serde_json, print a JSON value, and paste the terminal text.'});
