/* ---------------- RUST ---------------- */
{id:'rs',name:'Rust',run:null,play:'https://play.rust-lang.org',how:'Install Rust from <a href="https://rustup.rs" target="_blank" rel="noopener">rustup.rs</a>. Run <code>cargo new app</code>, paste the code into <code>src/main.rs</code>, then <code>cargo run</code>.',blurb:'Fast like C++, safe by design. Loved by developers and growing in systems, infrastructure and tooling. Read, predict, reveal.',lessons:[
L('rs1','b','Hello, Cargo',
r`<p>Rust programs start in <code>fn main()</code>. <code>println!</code> ends in <code>!</code> because it is a <strong>macro</strong>. <code>{}</code> inserts a value, and <code>{name}</code> inserts a variable by name. <strong>Cargo</strong> is Rust's build tool and package manager: <code>cargo run</code> builds and runs.</p>`,
r`Predict all three lines.`,
r`
fn main() {
    println!("Hello, world!");
    let name = "Ferris";
    println!("Hello, {name}!");
    println!("{} + {} = {}", 2, 3, 2 + 3);
}
`,r`
Hello, world!
Hello, Ferris!
2 + 3 = 5
`,['What does the <code>!</code> in <code>println!</code> mean?',['It is a macro, not a function','It negates the text','It marks an error'],0,'Macros expand into code at compile time, which is how <code>println!</code> accepts any number of arguments.']),
L('rs2','b','Variables, mutability and types',
r`<p>Variables are <strong>immutable</strong> by default. Add <code>mut</code> to change one. <strong>Shadowing</strong> (<code>let x = x * 2</code>) creates a new variable with the same name. Integer types state their size: <code>i32</code>, <code>u8</code>, <code>u64</code>. Overflow is a bug, so Rust gives checked operations like <code>checked_add</code> that return an <code>Option</code>.</p>`,
r`Why does <code>checked_add</code> print None?`,
r`
fn main() {
    let x = 5;
    let mut y = 10;
    y += x;
    println!("{x} {y}");

    let t: (i32, f64) = (7, 2.5);
    println!("{} {}", t.0, t.1);

    let arr = [1, 2, 3];
    println!("{}", arr.len());

    let shadow = 5;
    let shadow = shadow * 2;
    println!("{shadow}");

    let big: u8 = 255;
    println!("{:?}", big.checked_add(1));
}
`,r`
5 15
7 2.5
3
10
None
`,['What happens if you try to change a variable declared with plain <code>let</code>?',['It works','The compiler rejects it','It changes silently to mut'],1,'Immutability is the default. You opt in to change with <code>mut</code>.']),
L('rs3','i','Ownership and borrowing',
r`<p>Rust's big idea: every value has exactly <strong>one owner</strong>. Assigning or passing a <code>String</code> by value <em>moves</em> it, and the old name stops working. To use a value without taking it, <strong>borrow</strong> it with <code>&amp;</code>. You may have many shared borrows <em>or</em> one mutable borrow (<code>&amp;mut</code>), never both at once. This is how Rust avoids memory bugs without a garbage collector.</p>`,
r`Why can <code>a</code> not be printed after <code>takes(a)</code>?`,
r`
fn takes(s: String) {
    println!("took {s}");
}

fn borrow(s: &String) -> usize {
    s.len()
}

fn main() {
    let a = String::from("hi");
    let n = borrow(&a);
    println!("{a} {n}");

    let b = a.clone();
    takes(a);
    println!("{b}");

    let mut s = String::from("x");
    {
        let r = &mut s;
        r.push('y');
    }
    println!("{s}");
}
`,r`
hi 2
took hi
hi
xy
`,['What happens to <code>a</code> after <code>takes(a)</code> moves it?',['It is copied automatically','It can no longer be used','It becomes mutable'],1,'Ownership moved into the function. The compiler stops you from using the moved value.']),
L('rs4','i','Structs, enums and match',
r`<p>A <code>struct</code> groups named fields. An <code>enum</code> is a value that is exactly one of several variants, and each variant can carry data. <code>match</code> must cover every variant, so you cannot forget a case. <code>impl</code> adds methods. <code>#[derive(Debug)]</code> lets <code>{:?}</code> print the value.</p>`,
r`Why is the second area printed as 12, not 12.0?`,
r`
#[derive(Debug)]
enum Shape {
    Circle(f64),
    Rect { w: f64, h: f64 },
}

impl Shape {
    fn area(&self) -> f64 {
        match self {
            Shape::Circle(r) => 3.14 * r * r,
            Shape::Rect { w, h } => w * h,
        }
    }
}

struct User {
    name: String,
    age: u32,
}

fn main() {
    let shapes = vec![Shape::Circle(2.0), Shape::Rect { w: 3.0, h: 4.0 }];
    for s in &shapes {
        println!("{:?} -> {}", s, s.area());
    }
    let u = User { name: "Ada".to_string(), age: 36 };
    println!("{} {}", u.name, u.age);
}
`,r`
Circle(2.0) -> 12.56
Rect { w: 3.0, h: 4.0 } -> 12
Ada 36
`,['What does Rust force you to do in a <code>match</code> on an enum?',['Handle every variant','Use only two arms','Return a string'],0,'A non-exhaustive match is a compile error, so adding a variant shows you every place to update.']),
L('rs5','i','Option, Result and the ? operator',
r`<p>Rust has no null and no exceptions. A value that may be missing is <code>Option&lt;T&gt;</code> (<code>Some(x)</code> or <code>None</code>). An operation that may fail returns <code>Result&lt;T, E&gt;</code> (<code>Ok(x)</code> or <code>Err(e)</code>). The <code>?</code> operator returns the error early, so error handling stays short.</p>`,
r`Trace what <code>parse_sum("2", "x")</code> does at the second <code>?</code>.`,
r`
fn divide(a: i32, b: i32) -> Result<i32, String> {
    if b == 0 { Err("divide by zero".to_string()) } else { Ok(a / b) }
}

fn first_even(v: &[i32]) -> Option<i32> {
    v.iter().copied().find(|n| n % 2 == 0)
}

fn parse_sum(a: &str, b: &str) -> Result<i32, std::num::ParseIntError> {
    Ok(a.parse::<i32>()? + b.parse::<i32>()?)
}

fn main() {
    println!("{:?}", divide(10, 2));
    println!("{:?}", divide(1, 0));
    println!("{:?} {:?}", first_even(&[1, 3, 4]), first_even(&[1, 3]));
    println!("{:?}", parse_sum("2", "3"));
    match parse_sum("2", "x") {
        Ok(n) => println!("{n}"),
        Err(e) => println!("error: {e}"),
    }
}
`,r`
Ok(5)
Err("divide by zero")
Some(4) None
Ok(5)
error: invalid digit found in string
`,['What does <code>?</code> do on an <code>Err</code>?',['Ignores it','Returns the error from the current function','Panics'],1,'It unwraps <code>Ok</code> values and returns early with the error otherwise.']),
L('rs6','a','Traits and generics',
r`<p>A <strong>trait</strong> describes behavior that types can share, like an interface. A <strong>generic</strong> function with a trait bound (<code>T: Speak</code>) works for any type that implements it, and the compiler generates fast specialized code. <code>Box&lt;dyn Trait&gt;</code> gives dynamic dispatch when you need a mixed collection.</p>`,
r`What does <code>T: PartialOrd + Copy</code> require of T?`,
r`
trait Speak {
    fn speak(&self) -> String;
}

struct Dog;
struct Cat;

impl Speak for Dog { fn speak(&self) -> String { "Woof".into() } }
impl Speak for Cat { fn speak(&self) -> String { "Meow".into() } }

fn talk<T: Speak>(t: &T) -> String {
    format!("says {}", t.speak())
}

fn largest<T: PartialOrd + Copy>(v: &[T]) -> T {
    let mut m = v[0];
    for &x in v {
        if x > m { m = x; }
    }
    m
}

fn main() {
    println!("{}", talk(&Dog));
    let zoo: Vec<Box<dyn Speak>> = vec![Box::new(Dog), Box::new(Cat)];
    for a in &zoo {
        println!("{}", a.speak());
    }
    println!("{} {}", largest(&[3, 9, 4]), largest(&[1.5, 0.5]));
}
`,r`
says Woof
Woof
Meow
9 1.5
`,['When do you need <code>Box&lt;dyn Trait&gt;</code>?',['Never','When one collection holds different types with the same trait','Only for numbers'],1,'Generics need one concrete type per use. <code>dyn</code> lets different types share a list.']),
L('rs7','a','Iterators and closures',
r`<p>Iterators are lazy chains: <code>iter()</code>, then <code>map</code>, <code>filter</code>, <code>fold</code>, finally <code>collect()</code> or <code>sum()</code> to produce a result. Closures (<code>|x| x * factor</code>) capture variables from their surroundings. Iterator chains compile to code as fast as a hand-written loop.</p>`,
r`Which step actually runs the chain?`,
r`
fn main() {
    let v = vec![1, 2, 3, 4, 5, 6];

    let evens: Vec<i32> = v.iter().filter(|&&n| n % 2 == 0).cloned().collect();
    println!("{:?}", evens);

    let sum: i32 = v.iter().map(|n| n * n).sum();
    println!("{sum}");

    let factor = 3;
    let times = |x: i32| x * factor;
    println!("{}", times(5));

    let words = vec!["a", "bb", "ccc"];
    let lens: Vec<usize> = words.iter().map(|w| w.len()).collect();
    println!("{:?}", lens);

    let total = v.iter().fold(0, |acc, n| acc + n);
    println!("{total}");
}
`,r`
[2, 4, 6]
91
15
[1, 2, 3]
21
`,['When does an iterator chain do its work?',['When each adapter like <code>map</code> is written','When a consumer like <code>collect</code> or <code>sum</code> runs','Never, it is only a description'],1,'Adapters are lazy. A consumer pulls the values through the whole chain.']),
L('rs8','a','Threads and shared state',
r`<p>Rust's ownership rules also prevent <strong>data races</strong> at compile time. To share a counter across threads, wrap it in <code>Arc</code> (shared ownership) and <code>Mutex</code> (one writer at a time). <code>thread::spawn</code> starts a thread, and <code>join</code> waits for it and returns its result.</p>`,
r`Why is the total always 4000?`,
r`
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..4 {
        let c = Arc::clone(&counter);
        handles.push(thread::spawn(move || {
            for _ in 0..1000 {
                *c.lock().unwrap() += 1;
            }
        }));
    }
    for h in handles {
        h.join().unwrap();
    }
    println!("{}", *counter.lock().unwrap());

    let h = thread::spawn(|| 6 * 7);
    println!("{}", h.join().unwrap());
}
`,r`
4000
42
`,['What does <code>Mutex</code> guarantee?',['Only one thread changes the data at a time','Threads run faster','Data is copied per thread'],0,'A thread must hold the lock to touch the value, so increments never overlap.'])
]},

/* ---------------- ALGORITHMS ---------------- */
{id:'al',name:'Algorithms',run:'py',blurb:'The problem-solving patterns that every technical interview tests. Written in Python and runnable here.',lessons:[
L('al1','i','Big-O and hash maps',
r`<p><strong>Big-O</strong> describes how work grows with input size. Checking every pair is O(n²); one pass with a hash map (<code>dict</code>) is O(n), because looking up a key is O(1). Reach for a dict whenever you ask "have I seen this before?".</p>`,
r`Compare the two timings. Then raise the list size.`,
r`
from collections import Counter
import time

def two_sum(nums, target):
    seen = {}                       # value -> index
    for i, n in enumerate(nums):
        need = target - n
        if need in seen:
            return seen[need], i
        seen[n] = i
    return None

def two_sum_slow(nums, target):     # O(n^2): checks every pair
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return i, j

print(two_sum([2, 7, 11, 15], 9))

data = list(range(3000))
for fn in (two_sum_slow, two_sum):
    start = time.perf_counter()
    fn(data, 5997)
    print(fn.__name__, round((time.perf_counter() - start) * 1000, 2), "ms")

print(Counter("mississippi").most_common(2))
`,'',['Why is a dict lookup fast?',['It scans the whole dict','It jumps straight to the key\'s slot using a hash','It sorts first'],1,'A hash turns the key into a position, so lookup time does not grow with size.']),
L('al2','i','Stacks, queues and linked lists',
r`<p>A <strong>stack</strong> is last-in, first-out (<code>list.append</code> and <code>pop</code>). A <strong>queue</strong> is first-in, first-out (<code>collections.deque</code>). A <strong>linked list</strong> chains nodes by reference. Matching brackets is the classic stack problem.</p>`,
r`Run it, then add a check for an empty string.`,
r`
from collections import deque

def balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

print(balanced("{[()]}"), balanced("([)]"), balanced("(("))

queue = deque(["a", "b", "c"])
queue.append("d")
print(queue.popleft(), list(queue))

class Node:
    def __init__(self, value, next=None):
        self.value, self.next = value, next

def reverse(head):
    prev = None
    while head:
        head.next, prev, head = prev, head, head.next
    return prev

node = reverse(Node(1, Node(2, Node(3))))
vals = []
while node:
    vals.append(node.value)
    node = node.next
print(vals)
`,'',['Which structure suits "undo" (last action first)?',['Queue','Stack','Set'],1,'The most recent action is on top, so popping it undoes it.']),
L('al3','i','Recursion and trees',
r`<p><strong>Recursion</strong> solves a problem by solving a smaller copy of it, with a base case that stops it. Caching results (<code>lru_cache</code>) avoids repeating work. A <strong>tree</strong> is naturally recursive: process the left side, the node, then the right side.</p>`,
r`Why is <code>fib(50)</code> instant with the cache?`,
r`
from functools import lru_cache

def factorial(n):
    return 1 if n <= 1 else n * factorial(n - 1)

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(factorial(5), fib(50))

tree = {"v": 8,
        "l": {"v": 3, "l": {"v": 1}, "r": {"v": 6}},
        "r": {"v": 10, "r": {"v": 14}}}

def inorder(t):
    if not t:
        return []
    return inorder(t.get("l")) + [t["v"]] + inorder(t.get("r"))

def height(t):
    return 0 if not t else 1 + max(height(t.get("l")), height(t.get("r")))

print(inorder(tree), height(tree))
`,'',['What must every recursive function have?',['A loop','A base case','A global variable'],1,'Without a base case the calls never stop.']),
L('al4','i','Sorting and binary search',
r`<p><strong>Merge sort</strong> splits the list, sorts each half, then merges: O(n log n). <strong>Binary search</strong> halves a <em>sorted</em> list each step: O(log n), so a million items need about 20 checks. In real code use <code>sorted()</code> with a <code>key</code>.</p>`,
r`Search for a value that is not in the list.`,
r`
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]

def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

data = merge_sort([5, 2, 9, 1, 5, 6])
print(data)
print(binary_search(data, 6), binary_search(data, 7))

people = [("Ada", 36), ("Linus", 28), ("Grace", 45)]
print(sorted(people, key=lambda p: p[1]))
`,'',['What must be true before you binary search a list?',['It is sorted','It has unique items','It has an even length'],0,'Halving only works if the order lets you discard one half.']),
L('al5','a','Graphs: BFS and DFS',
r`<p>A <strong>graph</strong> is nodes and connections, like maps, friends or dependencies. <strong>BFS</strong> (queue) explores level by level and finds the fewest-step path. <strong>DFS</strong> (recursion or stack) dives deep first. Track visited nodes to avoid loops.</p>`,
r`Add an edge <code>"A": ["B", "C", "F"]</code> and see how the shortest path changes.`,
r`
from collections import deque

graph = {"A": ["B", "C"], "B": ["D"], "C": ["D", "E"],
         "D": ["F"], "E": ["F"], "F": []}

def bfs_path(start, goal):
    queue = deque([[start]])
    seen = {start}
    while queue:
        path = queue.popleft()
        if path[-1] == goal:
            return path
        for nxt in graph[path[-1]]:
            if nxt not in seen:
                seen.add(nxt)
                queue.append(path + [nxt])

def dfs(node, seen=None):
    seen = seen if seen is not None else []
    seen.append(node)
    for nxt in graph[node]:
        if nxt not in seen:
            dfs(nxt, seen)
    return seen

print(bfs_path("A", "F"))
print(dfs("A"))
`,'',['Which search finds the path with the fewest steps?',['DFS','BFS','Binary search'],1,'BFS visits nodes in order of distance, so the first time it reaches the goal is the shortest path.']),
L('al6','a','Dynamic programming',
r`<p><strong>Dynamic programming</strong> solves a big problem from stored answers to smaller overlapping ones. Define the state ("best answer for amount a"), the way to move between states, and the order to fill them. It turns exponential brute force into polynomial time.</p>`,
r`How many coins make 63 cents with only 1 and 5 cent coins?`,
r`
def climb(n):                       # ways to climb n stairs, 1 or 2 steps at a time
    a, b = 1, 1
    for _ in range(n - 1):
        a, b = b, a + b
    return b

def coin_change(coins, amount):     # fewest coins that sum to amount
    best = [0] + [float("inf")] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                best[a] = min(best[a], best[a - c] + 1)
    return best[amount] if best[amount] != float("inf") else -1

print(climb(5))
print(coin_change([1, 5, 10, 25], 63), coin_change([2], 3))
`,'',['What is the core idea of dynamic programming?',['Guess and check','Reuse answers to overlapping subproblems','Sort everything first'],1,'Store each small answer once, then build bigger answers from them.'])
]},

/* ---------------- JOB TOOLKIT ---------------- */
{id:'jt',name:'Job toolkit',run:null,blurb:'The everyday skills employers expect on day one: terminal, Git, SQL, APIs, testing, and the job hunt itself.',lessons:[
L('jt1','b','The terminal',
r`<p>Developers work in a <strong>terminal</strong>: you type commands instead of clicking. The core ones: <code>pwd</code> (where am I), <code>ls</code> (list), <code>cd</code> (change folder), <code>mkdir</code> (make folder), <code>cat</code> (show a file), <code>echo "text" &gt; file</code> (write a file). Learn these and you can drive any server.</p>`,
r`Open a terminal on your computer and run every line. This is a build lesson: do it for real.`,
r`
pwd
mkdir -p projects/hello
cd projects/hello
echo "print('hi')" > hello.py
ls
cat hello.py
python3 hello.py
`,r`
/home/you
hello.py
print('hi')
hi
`,['Which command shows the folder you are in?',['ls','pwd','cd'],1,'<code>pwd</code> means "print working directory".'],{run:null}),
L('jt2','b','Git and GitHub',
r`<p><strong>Git</strong> records the history of your code. A <strong>commit</strong> is a saved snapshot. A <strong>branch</strong> is a parallel line of work, safe to experiment on. <strong>GitHub</strong> hosts your repositories online. Your GitHub profile is your public work history, and employers read it.</p>`,
r`Create a repo, make two commits and a branch, and merge it. Then push it to GitHub.`,
r`
git init
git add .
git commit -m "First commit"
git switch -c feature/login
echo "login" > login.txt
git add login.txt
git commit -m "Add login"
git switch main
git merge feature/login
git log --oneline
`,r`
(abridged, your commit ids will differ)
Initialized empty Git repository in .../.git/
[main (root-commit) a1b2c3d] First commit
Switched to a new branch 'feature/login'
[feature/login 4e5f6a7] Add login
Switched to branch 'main'
Updating a1b2c3d..4e5f6a7
Fast-forward
4e5f6a7 Add login
a1b2c3d First commit
`,['Why make a branch?',['To delete the project','To work on a change without disturbing the main code','To make Git faster'],1,'You can experiment, then merge when it works, or throw the branch away.'],{run:null}),
L('jt3','i','SQL: querying data',
r`<p>Almost every application stores data in a <strong>database</strong>, and <strong>SQL</strong> is how you talk to it. <code>CREATE TABLE</code> defines columns, <code>INSERT</code> adds rows, <code>SELECT … WHERE … ORDER BY</code> reads them, <code>GROUP BY</code> summarizes. This page runs real SQLite. End every statement with <code>;</code>.</p>`,
r`Add two more users and find the average age per city.`,
r`
CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL, age INTEGER, city TEXT);

INSERT INTO users (name, age, city) VALUES
  ('Ada', 36, 'London'),
  ('Linus', 28, 'Helsinki'),
  ('Grace', 45, 'New York'),
  ('Alan', 41, 'London');

SELECT * FROM users;
SELECT name, age FROM users WHERE age > 30 ORDER BY age DESC;
SELECT city, COUNT(*) AS people, AVG(age) AS avg_age FROM users GROUP BY city;

UPDATE users SET city = 'Cambridge' WHERE name = 'Alan';
DELETE FROM users WHERE name = 'Linus';
SELECT name, city FROM users;
`,'',['Which clause filters rows before they are grouped?',['WHERE','ORDER BY','LIMIT'],0,'<code>WHERE</code> filters rows. <code>HAVING</code> filters groups after <code>GROUP BY</code>.'],{run:'sql'}),
L('jt4','i','SQL: joins and design',
r`<p>Good design splits data into tables linked by keys: each book row stores an <code>author_id</code> pointing to an author. <strong>JOIN</strong> puts them back together. <code>LEFT JOIN</code> keeps rows with no match. An <strong>index</strong> makes lookups on a column fast.</p>`,
r`Add a book for "No Books Yet" and re-run the LEFT JOIN count.`,
r`
CREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT,
                    author_id INTEGER REFERENCES authors(id), year INTEGER);

INSERT INTO authors VALUES (1, 'Ursula Le Guin'), (2, 'Frank Herbert'), (3, 'No Books Yet');
INSERT INTO books VALUES (1, 'A Wizard of Earthsea', 1, 1968),
                         (2, 'Dune', 2, 1965),
                         (3, 'The Dispossessed', 1, 1974);

SELECT b.title, a.name FROM books b JOIN authors a ON a.id = b.author_id ORDER BY b.year;
SELECT a.name, COUNT(b.id) AS books FROM authors a LEFT JOIN books b ON b.author_id = a.id GROUP BY a.id;
SELECT name FROM authors WHERE id IN (SELECT author_id FROM books WHERE year < 1970);
CREATE INDEX idx_books_author ON books(author_id);
`,'',['What does <code>LEFT JOIN</code> keep that a plain <code>JOIN</code> drops?',['Rows from the left table with no match','Duplicate rows','Nothing'],0,'Authors with no books still appear, with a count of 0.'],{run:'sql'}),
L('jt5','i','HTTP, JSON and APIs',
r`<p>The web works by <strong>requests</strong> and <strong>responses</strong>. A request has a method (<code>GET</code> read, <code>POST</code> create, <code>PUT</code> update, <code>DELETE</code> remove), a path and often a JSON body. A response has a <strong>status code</strong>: 200 OK, 201 created, 400 or 422 bad input, 404 not found, 500 server error. A server is a function from request to response.</p>`,
r`Add a <code>DELETE /users</code> route that returns 204.`,
r`
const users = [];

function handle(req) {
  if (req.method === "GET" && req.path === "/users") {
    return { status: 200, body: JSON.stringify(users) };
  }
  if (req.method === "POST" && req.path === "/users") {
    let data;
    try { data = JSON.parse(req.body); }
    catch { return { status: 400, body: '{"error":"invalid JSON"}' }; }
    if (!data.name) return { status: 422, body: '{"error":"name required"}' };
    users.push({ id: users.length + 1, name: data.name });
    return { status: 201, body: JSON.stringify(users[users.length - 1]) };
  }
  return { status: 404, body: '{"error":"not found"}' };
}

console.log(handle({ method: "POST", path: "/users", body: '{"name":"Ada"}' }));
console.log(handle({ method: "POST", path: "/users", body: "{oops" }));
console.log(handle({ method: "POST", path: "/users", body: "{}" }));
console.log(handle({ method: "GET", path: "/users" }));
console.log(handle({ method: "GET", path: "/nope" }));
`,'',['Which status code means "created"?',['200','201','404'],1,'201 tells the client a new resource now exists.'],{run:'js'}),
L('jt6','i','Testing your code',
r`<p>A <strong>test</strong> is code that checks your code. Tests catch bugs before users do and let you change code without fear. Write one test per behavior: normal input, edge cases (empty, zero) and expected errors. Python includes <code>unittest</code>; JavaScript has Jest and Vitest; every language has one.</p>`,
r`Add a failing test on purpose, read the message, then fix it.`,
r`
import sys
import unittest

def slugify(text):
    return "-".join(text.lower().split())

def average(nums):
    if not nums:
        raise ValueError("empty list")
    return sum(nums) / len(nums)

class Tests(unittest.TestCase):
    def test_slugify(self):
        self.assertEqual(slugify("Hello Big World"), "hello-big-world")

    def test_average(self):
        self.assertEqual(average([2, 4, 6]), 4)

    def test_average_empty(self):
        with self.assertRaises(ValueError):
            average([])

suite = unittest.defaultTestLoader.loadTestsFromTestCase(Tests)
unittest.TextTestRunner(stream=sys.stdout, verbosity=2).run(suite)
`,'',['Which input is an "edge case" for <code>average</code>?',['[2, 4, 6]','An empty list','[1]'],1,'Edge cases sit at the boundaries: empty, zero, one item, very large.'],{run:'py'}),
L('jt7','a','Getting hired',
r`<p>Skills get you interviews only when people can see them. Aim for this by the time you apply:</p><ul><li><strong>3 to 5 finished projects</strong> on GitHub, each with a README (what it does, screenshot, how to run it) and tests.</li><li><strong>One deployed project</strong> with a live link a recruiter can click.</li><li><strong>A one-page résumé</strong>: projects first, each with a result ("handles 1,000 notes, 90% test coverage").</li><li><strong>50+ solved practice problems</strong> (Algorithms track), so interviews feel familiar.</li><li><strong>Applications every week</strong>, plus messages to real people: engineers, recruiters, meetup organizers.</li><li><strong>Mock interviews</strong> with a friend. Explain your thinking out loud.</li></ul><p>Expect many rejections. They are normal and do not mean you are not good enough.</p>`,
r`Open the <strong>Job path</strong> page and tick off what you already have.`,
'','',['What helps most on a junior résumé?',['A long list of languages','Finished projects with a live link and a README','A photo'],1,'Working, explained projects show you can ship. A list of keywords does not.'],{nocode:true})
]},

/* ---------------- BUILD LAB ---------------- */
{id:'pj',name:'Build lab',run:'py',blurb:'Real mini-projects with automatic tests. Make every test pass to finish the lesson. This is where the 80% happens.',lessons:[
L('pj1','b','Project: expense tracker (Python)',
r`<p>Build the core of an expense tracker. The functions are empty: your job is to fill them in until every test shows <strong>PASS</strong>. When all pass, the build box ticks itself. If you are stuck for 15 minutes, open the solution, read it, close it and write it again from memory.</p>`,
r`Fill in the four functions, press Run, fix failures one at a time.`,
PJ1_START+PJ1_T,'',['Why write the tests first, or at least read them first?',['They tell you exactly what "done" means','They make the program slower','They are optional decoration'],0,'A clear target makes building faster and gives instant feedback.'],{tests:true,sol:PJ1_SOL+PJ1_T,run:'py'}),
L('pj2','i','Project: todo store (JavaScript)',
r`<p>Real apps keep state in plain data and change it with small pure functions that return a <em>new</em> value. This is the idea behind React and Redux. Write the five functions; do not mutate the array you receive.</p>`,
r`Make all 10 tests pass. Then connect it to a page with buttons.`,
PJ2_START+PJ2_T,'',['Why return a new array instead of changing the old one?',['It is required by JavaScript','Old states stay intact, which makes bugs and undo easier to handle','It uses less memory'],1,'Predictable, immutable updates are easier to test and debug.'],{tests:true,sol:PJ2_SOL+PJ2_T,run:'js'}),
L('pj3','i','Project: personal portfolio page (HTML, CSS, JS)',
r`<p>A portfolio page is the first thing a recruiter opens. It needs a clear name and role, three project cards, a contact link, and it must look good on a phone. This starter is bare. Style it and make it yours.</p>`,
r`Checklist below. Build it here, then recreate it as real files on your computer.`,
r`
<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 24px; }
</style>
<h1>Your Name</h1>
<p>Junior developer. I build things with ...</p>
<h2>Projects</h2>
<ul><li>Project one</li></ul>
<h2>Contact</h2>
<p>you@example.com</p>
`,'',['Which is the best project description for a portfolio card?',['"Cool app"','"Expense tracker in Python: add, group and report spending. 12 tests. Live demo and code linked."','"Made with code"'],1,'Say what it does, how it is built, and give proof.'],{run:'html',inbuild:true,sol:r`
<style>
  :root { --bg:#f4f6f9; --ink:#141a23; --accent:#2f5bea; }
  body { font-family: system-ui, sans-serif; margin: 0; background: var(--bg); color: var(--ink); line-height: 1.6; }
  body.dark { --bg:#0c1118; --ink:#e6ebf2; --accent:#8ea8ff; }
  header, main { max-width: 760px; margin: 0 auto; padding: 24px; }
  header { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  button { padding: 8px 14px; border: 0; border-radius: 8px; background: var(--accent); color: white; font-size: 15px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 14px; }
  .card { background: rgba(127,127,127,.12); border-radius: 12px; padding: 16px; }
  a { color: var(--accent); }
  @media (max-width: 480px) { header { flex-direction: column; align-items: flex-start; } }
</style>
<header><div><h1 style="margin:0">Ada Lovelace</h1><p style="margin:0">Junior developer, Python and JavaScript</p></div>
<button id="mode">Dark mode</button></header>
<main>
  <h2>Projects</h2>
  <div class="grid">
    <div class="card"><h3>Expense tracker</h3><p>Python. Groups spending and prints reports. 7 tests.</p></div>
    <div class="card"><h3>Todo store</h3><p>JavaScript. Immutable state with 10 tests.</p></div>
    <div class="card"><h3>Notes API</h3><p>Routes, validation and status codes.</p></div>
  </div>
  <h2>Contact</h2>
  <p><a href="https://example.com">github.com/your-name</a> and you@example.com</p>
</main>
<script>
  document.getElementById("mode").addEventListener("click", () => document.body.classList.toggle("dark"));
<~/script>
`}),
L('pj4','i','Project: CSV report (Python)',
r`<p>A huge part of real work is turning messy text into a clean report. Parse CSV text, group the rows, average a column, and print a tidy table. Same pattern: make every test pass.</p>`,
r`Fill in the three functions. Then print the report with <code>print(*format_table(...), sep="\n")</code>.`,
PJ4_START+PJ4_T,'',['Why does <code>average_by</code> call <code>float(...)</code> on each value?',['CSV values are text, so they must be converted before doing math','To make numbers smaller','Floats are required by Python'],0,'Everything parsed from text starts as a string, and strings cannot be averaged.'],{tests:true,sol:PJ4_SOL+PJ4_T,run:'py'}),
L('pj5','a','Project: notes API (JavaScript)',
r`<p>Build a tiny REST API as a plain function, with routing, validation and correct status codes. This is the heart of every backend, whether written in Node, Python, Java, C# or Rust. Later you will put a real web framework around the same logic.</p>`,
r`Make all 8 tests pass. Then port it to a second language.`,
PJ5_START+PJ5_T,'',['Which status code fits "the note does not exist"?',['200','404','201'],1,'404 means the requested resource was not found.'],{tests:true,sol:PJ5_SOL+PJ5_T,run:'js'}),
L('pj6','a','Project: shop database (SQL)',
r`<p>Design a small shop database and answer business questions with SQL. The tables and data are ready. Write three queries below the comments: (1) revenue per customer, highest first, (2) the three best-selling products by units, (3) customers who never ordered. The solution has one possible answer.</p>`,
r`Write each query under its comment, one at a time, and run often.`,
PJ6_SETUP+r`
-- Task 1: revenue per customer, highest first (name, revenue)

-- Task 2: top 3 products by units sold (name, units)

-- Task 3: customers with no orders (name)

`,'',['What does <code>SUM(qty * price)</code> compute per group?',['The number of rows','The total revenue','The average price'],1,'Multiply quantity by price for each row and add them up.'],{run:'sql',inbuild:true,sol:PJ6_SETUP+r`
SELECT c.name, SUM(o.qty * p.price) AS revenue
FROM customers c JOIN orders o ON o.customer_id = c.id JOIN products p ON p.id = o.product_id
GROUP BY c.id ORDER BY revenue DESC;

SELECT p.name, SUM(o.qty) AS units
FROM products p JOIN orders o ON o.product_id = p.id
GROUP BY p.id ORDER BY units DESC LIMIT 3;

SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;
`}),
L('pj7','a','Capstones: projects that get interviews',
r`<p>Finish with bigger projects, built on your computer with real tools and deployed so anyone can use them. Pick one from each row, build it in a Git repo with tests and a README, then deploy it.</p><ul><li><strong>Web full-stack:</strong> a habit or budget tracker with login, a database (SQLite or PostgreSQL), a JSON API, and a TypeScript front end. Deploy it.</li><li><strong>Backend:</strong> a URL shortener or job queue in Java, C# or Python with tests, a database and an API.</li><li><strong>Systems:</strong> a command-line tool in Rust or C++ (a <code>grep</code> clone, a file search, a JSON parser), or a small interpreter in C.</li><li><strong>Algorithms in practice:</strong> a route finder on a real map file, a spell checker, a text search engine.</li><li><strong>Contribute:</strong> fix one "good first issue" in an open-source project and get a pull request merged.</li></ul>`,
r`Choose one project now, write its README first, and make the first commit today.`,
'','',['What makes a capstone convincing to an employer?',['It is big and unfinished','It works, has tests, a README and a live link','It uses the newest framework'],1,'Finished and explained beats ambitious and abandoned.'],{nocode:true})
]}
