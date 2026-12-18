const PY_TESTS_HEAD=r`

# ---- tests: do not edit below this line ----
results = []
def t(name, fn, want):
    try:
        got = fn()
    except Exception as e:
        got = "error: " + repr(e)
    ok = got == want
    results.append(ok)
    print(("PASS  " if ok else "FAIL  ") + name + ("" if ok else f"   got {got!r}, want {want!r}"))
`;
const PY_TESTS_END=r`
print("ALL TESTS PASSED" if all(results) else f"{results.count(False)} test(s) failing. Keep going.")
`;
const JS_TESTS_HEAD=r`

// ---- tests: do not edit below this line ----
const results = [];
function t(name, fn, want) {
  let got;
  try { got = fn(); } catch (e) { got = "error: " + e.message; }
  const ok = JSON.stringify(got) === JSON.stringify(want);
  results.push(ok);
  console.log((ok ? "PASS  " : "FAIL  ") + name + (ok ? "" : "   got " + JSON.stringify(got) + ", want " + JSON.stringify(want)));
}
`;
const JS_TESTS_END=r`
console.log(results.every(Boolean) ? "ALL TESTS PASSED" : results.filter(r => !r).length + " test(s) failing. Keep going.");
`;

const PJ1_T=PY_TESTS_HEAD+r`
def make():
    s = []
    add_expense(s, "lunch", 12.5, "food")
    add_expense(s, "bus", 3, "travel")
    add_expense(s, "dinner", 20, "food")
    return s

def rejects(fn):
    try:
        fn()
    except ValueError:
        return True
    except Exception:
        return False
    return False

t("add_expense stores a dict", lambda: make()[0], {"name": "lunch", "amount": 12.5, "category": "food"})
t("rejects zero amount", lambda: rejects(lambda: add_expense([], "x", 0, "misc")), True)
t("rejects negative amount", lambda: rejects(lambda: add_expense([], "x", -5, "misc")), True)
t("total_by_category", lambda: total_by_category(make()), {"food": 32.5, "travel": 3})
t("top_category", lambda: top_category(make()), "food")
t("top_category on empty store", lambda: top_category([]), None)
t("report lines", lambda: report(make()), [f"{'food':<10}{32.5:>8.2f}", f"{'travel':<10}{3:>8.2f}"])
`+PY_TESTS_END;

const PJ1_START=r`
def add_expense(store, name, amount, category):
    """Append {"name", "amount", "category"} to store. Raise ValueError if amount <= 0."""
    raise NotImplementedError

def total_by_category(store):
    """Return a dict like {"food": 32.5, "travel": 3}."""
    raise NotImplementedError

def top_category(store):
    """Return the category with the biggest total, or None when store is empty."""
    raise NotImplementedError

def report(store):
    """Return one line per category, biggest total first (ties: A to Z).
    Each line: category left-aligned in 10 characters, total right-aligned
    in 8 characters with 2 decimals. Example: f"{cat:<10}{total:>8.2f}"."""
    raise NotImplementedError
`;
const PJ1_SOL=r`
def add_expense(store, name, amount, category):
    if amount <= 0:
        raise ValueError("amount must be positive")
    store.append({"name": name, "amount": amount, "category": category})

def total_by_category(store):
    totals = {}
    for e in store:
        totals[e["category"]] = totals.get(e["category"], 0) + e["amount"]
    return totals

def top_category(store):
    totals = total_by_category(store)
    return max(totals, key=totals.get) if totals else None

def report(store):
    totals = total_by_category(store)
    rows = sorted(totals.items(), key=lambda kv: (-kv[1], kv[0]))
    return [f"{cat:<10}{amt:>8.2f}" for cat, amt in rows]
`;

const PJ2_T=JS_TESTS_HEAD+r`
const one = [{ id: 1, text: "a", done: false }];
t("addTodo on empty list", () => addTodo([], "a"), one);
t("addTodo picks next id", () => addTodo([{ id: 5, text: "x", done: true }], "y").map(x => x.id), [5, 6]);
t("addTodo does not mutate", () => { const s = []; addTodo(s, "a"); return s.length; }, 0);
t("toggleTodo flips done", () => toggleTodo(one, 1)[0].done, true);
t("toggleTodo does not mutate", () => { toggleTodo(one, 1); return one[0].done; }, false);
t("removeTodo", () => removeTodo([...one, { id: 2, text: "b", done: false }], 1).map(x => x.id), [2]);
const mix = [{ id: 1, text: "a", done: true }, { id: 2, text: "b", done: false }, { id: 3, text: "c", done: false }];
t("stats", () => stats(mix), { total: 3, done: 1, left: 2 });
t("filterTodos open", () => filterTodos(mix, "open").map(x => x.id), [2, 3]);
t("filterTodos done", () => filterTodos(mix, "done").map(x => x.id), [1]);
t("filterTodos all", () => filterTodos(mix, "all").length, 3);
`+JS_TESTS_END;
const PJ2_START=r`
// State is an array of { id, text, done }. Never change the array you are given:
// return a new one (use map, filter and the spread operator).

function addTodo(state, text) {
  // new todo gets id = (highest id) + 1, or 1 if the list is empty
  throw new Error("not implemented");
}
function toggleTodo(state, id) {
  throw new Error("not implemented");
}
function removeTodo(state, id) {
  throw new Error("not implemented");
}
function stats(state) {
  // return { total, done, left }
  throw new Error("not implemented");
}
function filterTodos(state, mode) {
  // mode is "all", "done" or "open"
  throw new Error("not implemented");
}
`;
const PJ2_SOL=r`
function addTodo(state, text) {
  const id = state.length ? Math.max(...state.map(todo => todo.id)) + 1 : 1;
  return [...state, { id, text, done: false }];
}
function toggleTodo(state, id) {
  return state.map(todo => todo.id === id ? { ...todo, done: !todo.done } : todo);
}
function removeTodo(state, id) {
  return state.filter(todo => todo.id !== id);
}
function stats(state) {
  const done = state.filter(todo => todo.done).length;
  return { total: state.length, done, left: state.length - done };
}
function filterTodos(state, mode) {
  if (mode === "done") return state.filter(todo => todo.done);
  if (mode === "open") return state.filter(todo => !todo.done);
  return state;
}
`;

const PJ4_DATA=r`
DATA = """name,team,score
Ada,red,90
Linus,blue,70
Grace,red,80
Alan,blue,100
Edsger,green,60"""
`;
const PJ4_T=PY_TESTS_HEAD+r`
t("parse_csv row count", lambda: len(parse_csv(DATA)), 5)
t("parse_csv first row", lambda: parse_csv(DATA)[0], {"name": "Ada", "team": "red", "score": "90"})
avg = lambda: average_by(parse_csv(DATA), "team", "score")
t("average_by", avg, {"red": 85.0, "blue": 85.0, "green": 60.0})
t("format_table", lambda: format_table(avg()), [f"{'blue':<8}{85.0:>6.1f}", f"{'red':<8}{85.0:>6.1f}", f"{'green':<8}{60.0:>6.1f}"])
`+PY_TESTS_END;
const PJ4_START=PJ4_DATA+r`
def parse_csv(text):
    """Turn CSV text into a list of dicts, using the first line as the keys.
    All values stay strings."""
    raise NotImplementedError

def average_by(rows, key, field):
    """Group rows by row[key] and return {group: average of float(row[field])}."""
    raise NotImplementedError

def format_table(averages):
    """Return lines sorted by average (highest first, ties A to Z).
    Each line: f"{name:<8}{value:>6.1f}"."""
    raise NotImplementedError
`;
const PJ4_SOL=PJ4_DATA+r`
def parse_csv(text):
    lines = [ln.strip() for ln in text.strip().splitlines()]
    header = lines[0].split(",")
    return [dict(zip(header, ln.split(","))) for ln in lines[1:]]

def average_by(rows, key, field):
    sums, counts = {}, {}
    for r in rows:
        k = r[key]
        sums[k] = sums.get(k, 0) + float(r[field])
        counts[k] = counts.get(k, 0) + 1
    return {k: sums[k] / counts[k] for k in sums}

def format_table(averages):
    rows = sorted(averages.items(), key=lambda kv: (-kv[1], kv[0]))
    return [f"{k:<8}{v:>6.1f}" for k, v in rows]
`;

const PJ5_T=JS_TESTS_HEAD+r`
const post = title => handle({ method: "POST", path: "/notes", body: { title } });
t("POST creates a note", () => { reset(); return post(" Buy milk "); }, { status: 201, body: { id: 1, title: "Buy milk" } });
t("POST rejects blank title", () => { reset(); return post("   ").status; }, 422);
t("POST rejects missing body", () => { reset(); return handle({ method: "POST", path: "/notes" }).status; }, 422);
t("GET /notes lists notes", () => { reset(); post("a"); post("b"); return handle({ method: "GET", path: "/notes" }).body.map(n => n.title); }, ["a", "b"]);
t("GET /notes/2", () => { reset(); post("a"); post("b"); return handle({ method: "GET", path: "/notes/2" }).body.title; }, "b");
t("GET missing note is 404", () => { reset(); return handle({ method: "GET", path: "/notes/9" }).status; }, 404);
t("DELETE removes a note", () => { reset(); post("a"); const r = handle({ method: "DELETE", path: "/notes/1" }); return [r.status, handle({ method: "GET", path: "/notes" }).body.length]; }, [204, 0]);
t("unknown route is 404", () => handle({ method: "GET", path: "/nope" }).status, 404);
`+JS_TESTS_END;
const PJ5_START=r`
// A tiny in-memory API. A request looks like { method, path, body }.
// Return { status, body }.
//   POST   /notes      body { title }  -> 201 and the new note { id, title }  (422 if title is missing or blank)
//   GET    /notes                      -> 200 and the array of notes
//   GET    /notes/:id                  -> 200 and the note (404 if it does not exist)
//   DELETE /notes/:id                  -> 204 and body null (404 if it does not exist)
//   anything else                      -> 404
// Trim the title. Ids start at 1.

let notes = [];
let nextId = 1;
function reset() { notes = []; nextId = 1; }

function handle(req) {
  return { status: 501, body: { error: "not implemented" } };
}
`;
const PJ5_SOL=r`
let notes = [];
let nextId = 1;
function reset() { notes = []; nextId = 1; }

function handle(req) {
  const { method, path, body } = req;
  if (method === "POST" && path === "/notes") {
    if (!body || typeof body.title !== "string" || body.title.trim() === "") {
      return { status: 422, body: { error: "title required" } };
    }
    const note = { id: nextId++, title: body.title.trim() };
    notes.push(note);
    return { status: 201, body: note };
  }
  if (method === "GET" && path === "/notes") return { status: 200, body: notes };
  const m = path.match(/^\/notes\/(\d+)$/);
  if (m) {
    const id = Number(m[1]);
    const i = notes.findIndex(n => n.id === id);
    if (i === -1) return { status: 404, body: { error: "not found" } };
    if (method === "GET") return { status: 200, body: notes[i] };
    if (method === "DELETE") { notes.splice(i, 1); return { status: 204, body: null }; }
  }
  return { status: 404, body: { error: "not found" } };
}
`;

const PJ6_SETUP=r`
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE products  (id INTEGER PRIMARY KEY, name TEXT, price REAL);
CREATE TABLE orders    (id INTEGER PRIMARY KEY, customer_id INTEGER, product_id INTEGER, qty INTEGER);

INSERT INTO customers VALUES (1,'Ada'),(2,'Linus'),(3,'Grace'),(4,'Alan');
INSERT INTO products  VALUES (1,'Keyboard',50),(2,'Mouse',20),(3,'Monitor',200),(4,'Cable',5);
INSERT INTO orders    VALUES (1,1,1,1),(2,1,3,1),(3,2,2,3),(4,3,4,10),(5,3,2,1),(6,2,1,2);
`;
