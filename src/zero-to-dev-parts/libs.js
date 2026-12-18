/* ---------------- optional lessons: libraries and platform (placed into the main tracks by libs-build.js) ----------------
   Each entry: id, lv, t, x (explanation), tr (task), c (starter), q (quiz), sol, file,
   ck (check rules), test (hidden tests appended after your code), post (code run after yours), hint, build.
   libs-reg.js turns ck/test/post/hint/build into CHK, HT, HINT and BUILD. */
const LIBX=[];
const X=o=>LIBX.push(o);

/* ===================== PYTHON: standard library and packages ===================== */
X({id:'pyx1',lv:'b',t:'Imports, math and random',file:'imports_math_random.py',
x:r`<p>A <strong>module</strong> is a Python file full of ready-made tools. <code>import math</code> gives you <code>math.sqrt</code>; <code>from math import sqrt</code> lets you write <code>sqrt</code> directly; <code>import random as rnd</code> gives a shorter name. Python ships with hundreds of modules, called the <em>standard library</em>. Knowing what is in it is a big part of being fast.</p><p><code>random.seed(n)</code> makes "random" numbers repeatable, which is how you test code that uses chance. A separate <code>random.Random(seed)</code> object keeps its own sequence.</p>`,
tr:r`Add <code>circle_area(r)</code> (rounded to 2 decimals) and <code>dice(n, seed)</code> (n rolls from 1 to 6, the same every time for the same seed).`,
c:r`
import math
from math import sqrt, pi
import random as rnd

print(math.floor(3.7), math.ceil(3.2), round(pi, 4))
print(sqrt(144), math.gcd(12, 18), math.hypot(3, 4))

rnd.seed(42)            # same seed, same "random" numbers
print(rnd.randint(1, 6) in range(1, 7))
deck = ["A", "K", "Q", "J"]
rnd.shuffle(deck)
print(sorted(deck))
`,
q:['What does <code>import random as rnd</code> do?',['Creates a new module called rnd','Loads random and lets you call it rnd','Renames the file random.py'],1,'The module is the same; <code>as</code> only gives it a shorter local name.'],
sol:r`
import math
from math import sqrt, pi
import random as rnd

print(math.floor(3.7), math.ceil(3.2), round(pi, 4))
print(sqrt(144), math.gcd(12, 18), math.hypot(3, 4))

rnd.seed(42)            # same seed, same "random" numbers
print(rnd.randint(1, 6) in range(1, 7))
deck = ["A", "K", "Q", "J"]
rnd.shuffle(deck)
print(sorted(deck))

def circle_area(r):
    return round(math.pi * r ** 2, 2)

def dice(n, seed):
    gen = rnd.Random(seed)
    return [gen.randint(1, 6) for _ in range(n)]
`,
ck:[['defines circle_area and dice',c=>/def\s+circle_area/.test(c)&&/def\s+dice/.test(c)],['uses math.pi (or pi) in your new code',/math\.pi|\bpi\b/,'n'],['uses a seeded random generator in your new code',/Random\s*\(|\.seed\s*\(/,'n']],
test:r`
t('circle_area(1) is 3.14',lambda:circle_area(1),3.14)
t('circle_area(2) is 12.57',lambda:circle_area(2),12.57)
t('circle_area(0) is 0',lambda:circle_area(0),0)
t('dice returns n rolls',lambda:len(dice(5,1)),5)
t('every roll is 1 to 6',lambda:all(1<=v<=6 for v in dice(60,3)),True)
t('same seed gives the same rolls',lambda:dice(6,7)==dice(6,7),True)`,
hint:'circle_area: round(math.pi * r ** 2, 2). dice: make gen = random.Random(seed), then [gen.randint(1, 6) for _ in range(n)].',
build:'Write circle_area(r) and a seeded dice(n, seed). Run dice(5, 1) twice and confirm you get the same list.'});

X({id:'pyx2',lv:'b',t:'Dates and times',file:'dates_and_times.py',
x:r`<p>Never do date math by hand. <code>datetime.date</code> is a day, <code>datetime.datetime</code> is a day plus a time, and <code>timedelta</code> is a length of time. Subtracting two dates gives a <code>timedelta</code>; adding one to a date moves it. <code>strftime</code> turns a date into text and <code>strptime</code> parses text into a date. <code>date.fromisoformat("2026-03-14")</code> is the shortest way to read the standard format.</p><p><code>weekday()</code> returns 0 for Monday up to 6 for Sunday.</p>`,
tr:r`Add <code>days_until(a, b)</code> (ISO date strings, can be negative) and <code>add_workdays(iso, n)</code> that skips Saturdays and Sundays.`,
c:r`
from datetime import datetime, date, timedelta

d = date(2026, 3, 14)
print(d.isoformat(), d.strftime("%A %d %B %Y"))
print(d + timedelta(days=30))
start = datetime(2026, 1, 1, 9, 30)
end = datetime(2026, 1, 3, 17, 45)
print(end - start)
parsed = datetime.strptime("2026-12-24 18:00", "%Y-%m-%d %H:%M")
print(parsed.weekday())      # Monday is 0
`,
q:['What does <code>date(2026, 3, 20) - date(2026, 3, 10)</code> give?',['10','A timedelta of 10 days','A new date'],1,'Subtracting dates gives a <code>timedelta</code>. Use <code>.days</code> for the number.'],
sol:r`
from datetime import datetime, date, timedelta

d = date(2026, 3, 14)
print(d.isoformat(), d.strftime("%A %d %B %Y"))
print(d + timedelta(days=30))
start = datetime(2026, 1, 1, 9, 30)
end = datetime(2026, 1, 3, 17, 45)
print(end - start)
parsed = datetime.strptime("2026-12-24 18:00", "%Y-%m-%d %H:%M")
print(parsed.weekday())      # Monday is 0

def days_until(a, b):
    return (date.fromisoformat(b) - date.fromisoformat(a)).days

def add_workdays(iso, n):
    day = date.fromisoformat(iso)
    while n > 0:
        day += timedelta(days=1)
        if day.weekday() < 5:
            n -= 1
    return day.isoformat()
`,
ck:[['defines days_until and add_workdays',c=>/def\s+days_until/.test(c)&&/def\s+add_workdays/.test(c)],['parses the ISO strings with fromisoformat or strptime',/fromisoformat|strptime/,'n'],['uses timedelta or .days',/timedelta|\.days/,'n']],
test:r`
t('days_until counts a month',lambda:days_until("2026-01-01","2026-01-31"),30)
t('days_until can be negative',lambda:days_until("2026-03-01","2026-02-01"),-28)
t('days_until same day is 0',lambda:days_until("2026-05-05","2026-05-05"),0)
t('a Friday plus 1 workday is Monday',lambda:add_workdays("2026-03-13",1),"2026-03-16")
t('a Monday plus 5 workdays is next Monday',lambda:add_workdays("2026-03-09",5),"2026-03-16")
t('0 workdays changes nothing',lambda:add_workdays("2026-03-13",0),"2026-03-13")`,
hint:'Turn both strings into dates with date.fromisoformat, subtract, then take .days. For workdays: loop, add one day at a time, and only count it when weekday() is less than 5.',
build:'Write days_until and add_workdays. Check them against a real calendar for this month.'});

X({id:'pyx3',lv:'i',t:'collections: Counter, defaultdict, deque',file:'collections_tour.py',
x:r`<p>The <code>collections</code> module fixes the clumsy parts of lists and dicts. <code>Counter</code> counts anything; <code>defaultdict(list)</code> creates a missing value for you so you can append without checking; <code>deque</code> is a list that is fast at both ends and can have a <code>maxlen</code>; <code>namedtuple</code> is a tuple with field names.</p><p>Use <code>Counter(words).most_common(3)</code> instead of writing the counting loop yourself.</p>`,
tr:r`Add <code>top_words(text, n)</code> (lowercase, ignore punctuation, ties in alphabetical order) and <code>last_n(items, n)</code> using a <code>deque</code>.`,
c:r`
from collections import Counter, defaultdict, deque, namedtuple

words = "the cat and the hat and the bat".split()
print(Counter(words).most_common(2))

groups = defaultdict(list)
for w in words:
    groups[len(w)].append(w)
print(dict(groups))

recent = deque([1, 2, 3], maxlen=3)
recent.append(4)
print(recent)

Point = namedtuple("Point", "x y")
print(Point(2, 5).x)
`,
q:['Why use <code>defaultdict(list)</code>?',['It sorts the lists','Missing keys start as an empty list, so you can append straight away','It makes the dict immutable'],1,'No <code>if key not in d</code> check is needed.'],
sol:r`
from collections import Counter, defaultdict, deque, namedtuple

words = "the cat and the hat and the bat".split()
print(Counter(words).most_common(2))

groups = defaultdict(list)
for w in words:
    groups[len(w)].append(w)
print(dict(groups))

recent = deque([1, 2, 3], maxlen=3)
recent.append(4)
print(recent)

Point = namedtuple("Point", "x y")
print(Point(2, 5).x)

def top_words(text, n):
    cleaned = "".join(ch for ch in text.lower() if ch.isalnum() or ch.isspace())
    counts = Counter(cleaned.split())
    ranked = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))
    return [word for word, _ in ranked[:n]]

def last_n(items, n):
    return list(deque(items, maxlen=n))
`,
ck:[['defines top_words and last_n',c=>/def\s+top_words/.test(c)&&/def\s+last_n/.test(c)],['uses Counter in your new code',/Counter\s*\(/,'n'],['uses deque with maxlen in your new code',/deque\s*\([^)]*maxlen/,'n']],
test:r`
t('top_words finds the most common',lambda:top_words("The cat. The hat! the bat",1),["the"])
t('ties are alphabetical',lambda:top_words("b a b a c",2),["a","b"])
t('n larger than the vocabulary is fine',lambda:top_words("x y",5),["x","y"])
t('last_n keeps the last two',lambda:last_n([1,2,3,4,5],2),[4,5])
t('last_n of a short list',lambda:last_n([1],3),[1])`,
hint:'top_words: lowercase, keep only letters/digits/spaces, split, Counter, then sorted(..., key=lambda kv: (-kv[1], kv[0])). last_n: list(deque(items, maxlen=n)).',
build:'Write top_words and last_n. Try top_words on a paragraph you copy from any website.'});

X({id:'pyx4',lv:'i',t:'itertools and functools',file:'itertools_functools.py',
x:r`<p><code>itertools</code> builds loops without writing loops: <code>chain</code> joins sequences, <code>combinations</code> and <code>product</code> generate every pairing, <code>groupby</code> groups <em>neighbouring</em> equal items (sort first if you need all of them). <code>functools</code> adds <code>lru_cache</code> (remember results, which turns slow recursion into fast code), <code>partial</code> (pre-fill arguments) and <code>reduce</code>.</p>`,
tr:r`Add <code>run_lengths(s)</code> ("aaabcc" gives <code>[("a", 3), ("b", 1), ("c", 2)]</code>) using <code>groupby</code>, and <code>pairs_summing(nums, target)</code> using <code>combinations</code>.`,
c:r`
import itertools as it
from functools import lru_cache, partial, reduce

print(list(it.chain([1, 2], [3], [4, 5])))
print(list(it.combinations("abc", 2)))
print(list(it.product([0, 1], repeat=2)))
for key, grp in it.groupby("aabbbc"):
    print(key, len(list(grp)))

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
print(fib(60))

power = partial(pow, 2)
print(power(10), reduce(lambda a, b: a * b, range(1, 6)))
`,
q:['What does <code>groupby("aabaa")</code> produce?',['Three groups: a, b, a','Two groups: a and b','Five groups'],0,'It groups only <em>neighbours</em>: aa, b, aa. Sort first if you want one group per value.'],
sol:r`
import itertools as it
from functools import lru_cache, partial, reduce

print(list(it.chain([1, 2], [3], [4, 5])))
print(list(it.combinations("abc", 2)))
print(list(it.product([0, 1], repeat=2)))
for key, grp in it.groupby("aabbbc"):
    print(key, len(list(grp)))

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
print(fib(60))

power = partial(pow, 2)
print(power(10), reduce(lambda a, b: a * b, range(1, 6)))

def run_lengths(s):
    return [(k, len(list(g))) for k, g in it.groupby(s)]

def pairs_summing(nums, target):
    return [p for p in it.combinations(nums, 2) if sum(p) == target]
`,
ck:[['defines run_lengths and pairs_summing',c=>/def\s+run_lengths/.test(c)&&/def\s+pairs_summing/.test(c)],['uses groupby in your new code',/groupby\s*\(/,'n'],['uses combinations in your new code',/combinations\s*\(/,'n']],
test:r`
t('run_lengths of aaabcc',lambda:run_lengths("aaabcc"),[("a",3),("b",1),("c",2)])
t('run_lengths of an empty string',lambda:run_lengths(""),[])
t('run_lengths only groups neighbours',lambda:run_lengths("aba"),[("a",1),("b",1),("a",1)])
t('pairs_summing finds pairs in order',lambda:pairs_summing([1,2,3,4,5],6),[(1,5),(2,4)])
t('pairs_summing can find nothing',lambda:pairs_summing([1,1],5),[])`,
hint:'run_lengths: [(key, len(list(group))) for key, group in groupby(s)]. pairs_summing: filter combinations(nums, 2) where sum(pair) == target.',
build:'Write run_lengths and pairs_summing, then use run_lengths to compress "wwwwbbbw".'});

X({id:'pyx5',lv:'i',t:'Files, JSON and pathlib',file:'files_json_pathlib.py',
x:r`<p>Use <code>pathlib.Path</code> for file paths: <code>folder / "a.json"</code> joins them on any operating system, and it has <code>read_text()</code>, <code>write_text()</code>, <code>exists()</code>, <code>mkdir(parents=True, exist_ok=True)</code> and <code>glob()</code>. <code>json.dumps</code> turns Python data into text, <code>json.loads</code> turns text back into data. Always pass <code>encoding="utf-8"</code> when reading or writing text files.</p><p>Files you write while learning belong in a temp folder (<code>tempfile.mkdtemp()</code>), so you do not litter your project.</p>`,
tr:r`Add <code>save_json(path, obj)</code> (creates missing parent folders) and <code>load_json(path, default=None)</code> (returns the default if the file does not exist). Both must accept a string or a Path.`,
c:r`
import json
import tempfile
from pathlib import Path

data = {"name": "Ada", "langs": ["python", "c"], "age": 36}
text = json.dumps(data, indent=2, sort_keys=True)
print(text)
print(json.loads(text)["langs"][0])

folder = Path(tempfile.mkdtemp())
f = folder / "profile.json"
f.write_text(text, encoding="utf-8")
print(f.name, f.suffix, f.exists(), f.stat().st_size > 0)
print(json.loads(f.read_text(encoding="utf-8")) == data)
`,
q:['Why write <code>folder / "a.json"</code> instead of <code>folder + "\\\\a.json"</code>?',['It is shorter only','pathlib uses the right separator on every operating system','Strings cannot hold backslashes'],1,'Windows uses <code>\\</code>, Linux and macOS use <code>/</code>. <code>Path</code> handles it.'],
sol:r`
import json
import tempfile
from pathlib import Path

data = {"name": "Ada", "langs": ["python", "c"], "age": 36}
text = json.dumps(data, indent=2, sort_keys=True)
print(text)
print(json.loads(text)["langs"][0])

folder = Path(tempfile.mkdtemp())
f = folder / "profile.json"
f.write_text(text, encoding="utf-8")
print(f.name, f.suffix, f.exists(), f.stat().st_size > 0)
print(json.loads(f.read_text(encoding="utf-8")) == data)

def save_json(path, obj):
    p = Path(path)
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(obj, indent=2), encoding="utf-8")

def load_json(path, default=None):
    p = Path(path)
    if not p.exists():
        return default
    return json.loads(p.read_text(encoding="utf-8"))
`,
ck:[['defines save_json and load_json',c=>/def\s+save_json/.test(c)&&/def\s+load_json/.test(c)],['uses Path in your new code',/Path\s*\(/,'n'],['creates parent folders (mkdir with parents)',/mkdir\s*\([^)]*parents/,'n']],
test:r`
import tempfile
from pathlib import Path
_d = Path(tempfile.mkdtemp())
def _roundtrip():
    p = _d / "a" / "b.json"
    save_json(p, {"x": [1, 2]})
    return load_json(p)
def _strpath():
    save_json(str(_d / "s.json"), [1])
    return load_json(str(_d / "s.json"))
t('save_json then load_json round-trips (and creates folders)',_roundtrip,{"x":[1,2]})
t('load_json returns the default for a missing file',lambda:load_json(_d / "nope.json", default=5),5)
t('load_json default is None',lambda:load_json(_d / "nope.json"),None)
t('a str path works too',_strpath,[1])`,
hint:'Wrap the argument in Path(path). save_json: p.parent.mkdir(parents=True, exist_ok=True) then p.write_text(json.dumps(obj)). load_json: if not p.exists(): return default.',
build:'Write save_json and load_json, then store a small settings dict in a temp folder and read it back.'});

X({id:'pyx6',lv:'i',t:'Reading and writing CSV',file:'csv_basics.py',
x:r`<p><code>csv.DictReader</code> turns each row into a dict keyed by the header line; <code>csv.DictWriter</code> does the reverse. Never split lines on commas yourself: values like <code>"Smith, John"</code> contain commas inside quotes and the csv module handles that. Every value you read is a <strong>string</strong>, so convert numbers with <code>int()</code> or <code>float()</code>.</p><p><code>io.StringIO</code> lets you practise on text in memory without creating a file.</p>`,
tr:r`Add <code>best_per_team(text)</code> (columns team,name,points; returns <code>{team: name of the top scorer}</code>) and <code>to_csv(rows)</code> (list of dicts to CSV text, header first, "\n" line ends).`,
c:r`
import csv
import io

raw = "name,score\nAda,90\nLinus,72\nGrace,85\n"
rows = list(csv.DictReader(io.StringIO(raw)))
print(rows[0])
print(sum(int(r["score"]) for r in rows) / len(rows))

out = io.StringIO()
w = csv.writer(out, lineterminator="\n")
w.writerow(["a", "b,c"])        # the comma gets quoted for you
print(out.getvalue().strip())
`,
q:['After <code>csv.DictReader</code>, what type is <code>row["score"]</code>?',['int','float','str'],2,'The csv module never guesses types. Convert with <code>int()</code> or <code>float()</code>.'],
sol:r`
import csv
import io

raw = "name,score\nAda,90\nLinus,72\nGrace,85\n"
rows = list(csv.DictReader(io.StringIO(raw)))
print(rows[0])
print(sum(int(r["score"]) for r in rows) / len(rows))

out = io.StringIO()
w = csv.writer(out, lineterminator="\n")
w.writerow(["a", "b,c"])        # the comma gets quoted for you
print(out.getvalue().strip())

def best_per_team(text):
    best = {}
    for r in csv.DictReader(io.StringIO(text)):
        pts = int(r["points"])
        if r["team"] not in best or pts > best[r["team"]][0]:
            best[r["team"]] = (pts, r["name"])
    return {team: name for team, (pts, name) in best.items()}

def to_csv(rows):
    buf = io.StringIO()
    w = csv.DictWriter(buf, fieldnames=list(rows[0]), lineterminator="\n")
    w.writeheader()
    w.writerows(rows)
    return buf.getvalue()
`,
ck:[['defines best_per_team and to_csv',c=>/def\s+best_per_team/.test(c)&&/def\s+to_csv/.test(c)],['uses DictReader in your new code',/DictReader\s*\(/,'n'],['uses DictWriter in your new code',/DictWriter\s*\(/,'n']],
test:r`
_T = "team,name,points\nred,Ann,5\nred,Bo,9\nblue,Cy,7\n"
t('best_per_team picks the top scorer of each team',lambda:best_per_team(_T),{"red":"Bo","blue":"Cy"})
t('points are compared as numbers, so 10 beats 9',lambda:best_per_team("team,name,points\nx,a,9\nx,b,10\n"),{"x":"b"})
t('quoted commas survive reading',lambda:best_per_team('team,name,points\nx,"Doe, Jo",4\n'),{"x":"Doe, Jo"})
t('to_csv writes a header and rows',lambda:to_csv([{"a":1,"b":2},{"a":3,"b":4}]),"a,b\n1,2\n3,4\n")
t('to_csv quotes values that contain commas',lambda:to_csv([{"a":1,"b":"x,y"}]),'a,b\n1,"x,y"\n')`,
hint:'best_per_team: loop over csv.DictReader(io.StringIO(text)), int() the points, and remember the best (points, name) per team. to_csv: DictWriter with fieldnames=list(rows[0]) and lineterminator="\\n".',
build:'Write best_per_team and to_csv. Try them on a CSV you export from a spreadsheet.'});

X({id:'pyx7',lv:'i',t:'Regular expressions with re',file:'regex_basics.py',
x:r`<p>A regular expression describes a text pattern. In Python use raw strings (<code>r"..."</code>) so backslashes stay as written. The tools: <code>re.findall</code> (all matches), <code>re.search</code> (first match anywhere), <code>re.fullmatch</code> (the whole string must match), <code>re.sub</code> (replace). Parentheses make groups, <code>(?P&lt;name&gt;...)</code> names them, and <code>\d</code> digit, <code>\w</code> word character, <code>\s</code> space, <code>+</code> one or more, <code>{2,5}</code> two to five.</p><p>Start simple and test with real examples. A regex you cannot read is a bug waiting to happen.</p>`,
tr:r`Add <code>extract_emails(text)</code>, <code>mask_card(s)</code> (hide all but the last 4 digits, keep the spaces) and <code>is_valid_username(s)</code> (3 to 16 characters: letters, digits, underscore; must start with a letter).`,
c:r`
import re

text = "Mail ada@example.com or linus@kernel.org by 2026-03-14."
print(re.findall(r"[\w.]+@[\w.]+\.\w+", text))
m = re.search(r"(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})", text)
print(m.group("y"), m.groupdict())
print(re.sub(r"\d", "#", "call 555-0199"))
pattern = re.compile(r"^\w+$")
print(bool(pattern.match("hello_1")), bool(pattern.match("no spaces")))
`,
q:['Why write <code>r"\\d+"</code> with the <code>r</code> in front?',['It makes the pattern faster','Backslashes stay as written instead of being treated as escapes','It makes the match case-insensitive'],1,'Without <code>r</code>, Python would try to read <code>\\d</code> as a string escape first.'],
sol:r`
import re

text = "Mail ada@example.com or linus@kernel.org by 2026-03-14."
print(re.findall(r"[\w.]+@[\w.]+\.\w+", text))
m = re.search(r"(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})", text)
print(m.group("y"), m.groupdict())
print(re.sub(r"\d", "#", "call 555-0199"))
pattern = re.compile(r"^\w+$")
print(bool(pattern.match("hello_1")), bool(pattern.match("no spaces")))

def extract_emails(text):
    return re.findall(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", text)

def mask_card(s):
    return re.sub(r"\d(?=(?:\D*\d){4})", "*", s)

def is_valid_username(s):
    return re.fullmatch(r"[A-Za-z]\w{2,15}", s) is not None
`,
ck:[['defines extract_emails, mask_card and is_valid_username',c=>/def\s+extract_emails/.test(c)&&/def\s+mask_card/.test(c)&&/def\s+is_valid_username/.test(c)],['uses re.findall, re.sub and a full match',c=>/findall/.test(c)&&/\.sub\s*\(/.test(c)&&/fullmatch|\^[^"']*\$/.test(c)],['uses raw strings for patterns',/\br["']/,'n']],
test:r`
t('extract_emails finds two',lambda:extract_emails("a@b.co, x.y@z.org!"),["a@b.co","x.y@z.org"])
t('extract_emails finds none',lambda:extract_emails("no mail here"),[])
t('mask_card hides all but the last 4',lambda:mask_card("1234 5678 9012 3456"),"**** **** **** 3456")
t('mask_card on a short number',lambda:mask_card("12345"),"*2345")
t('valid username',lambda:is_valid_username("ada_1"),True)
t('username may not start with a digit',lambda:is_valid_username("1ada"),False)
t('username too short',lambda:is_valid_username("ab"),False)
t('username too long',lambda:is_valid_username("a"*17),False)
t('username with a dash',lambda:is_valid_username("a-b"),False)`,
hint:'extract_emails: findall with something like [\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+. mask_card: replace each digit that still has 4 digits after it. is_valid_username: fullmatch with [A-Za-z]\\w{2,15}.',
build:'Write the three functions and test each with at least two inputs of your own.'});

X({id:'pyx8',lv:'i',t:'Command-line tools with argparse',file:'argparse_tool.py',
x:r`<p>Real scripts take options: <code>python tool.py notes.txt --lines 5 -v</code>. <code>argparse</code> reads them for you and writes <code>--help</code> automatically. <code>add_argument("files", nargs="+")</code> is a positional argument taking one or more values; <code>type=int</code> converts; <code>action="store_true"</code> makes a flag. In a real script you call <code>parser.parse_args()</code>; to test, pass a list: <code>parse_args(["a.txt", "-v"])</code>.</p>`,
tr:r`Add <code>build_parser()</code> (files: one or more; <code>-n/--lines</code> int, default 10; <code>-v/--verbose</code> flag) and <code>parse(argv)</code> that returns the parsed args.`,
c:r`
import argparse

parser = argparse.ArgumentParser(description="Greeter")
parser.add_argument("name")
parser.add_argument("--times", type=int, default=1)
parser.add_argument("--shout", action="store_true")

args = parser.parse_args(["Ada", "--times", "2", "--shout"])   # normally: parse_args()
for _ in range(args.times):
    print(args.name.upper() if args.shout else args.name)
`,
q:['What does <code>action="store_true"</code> create?',['A required text option','A flag that is False unless you pass it','A list of values'],1,'<code>--shout</code> is <code>False</code> by default and <code>True</code> when present.'],
sol:r`
import argparse

parser = argparse.ArgumentParser(description="Greeter")
parser.add_argument("name")
parser.add_argument("--times", type=int, default=1)
parser.add_argument("--shout", action="store_true")

args = parser.parse_args(["Ada", "--times", "2", "--shout"])   # normally: parse_args()
for _ in range(args.times):
    print(args.name.upper() if args.shout else args.name)

def build_parser():
    p = argparse.ArgumentParser(prog="head")
    p.add_argument("files", nargs="+")
    p.add_argument("-n", "--lines", type=int, default=10)
    p.add_argument("-v", "--verbose", action="store_true")
    return p

def parse(argv):
    return build_parser().parse_args(argv)
`,
ck:[['defines build_parser and parse',c=>/def\s+build_parser/.test(c)&&/def\s+parse\s*\(/.test(c)],['uses nargs for several files',/nargs/,'n'],['uses store_true for the flag',/store_true/,'n']],
test:r`
t('files collects every name',lambda:parse(["a.txt","b.txt"]).files,["a.txt","b.txt"])
t('--lines defaults to 10',lambda:parse(["a"]).lines,10)
t('-n sets lines as an int',lambda:parse(["-n","3","a"]).lines,3)
t('--lines works too',lambda:parse(["--lines","7","a"]).lines,7)
t('-v turns verbose on',lambda:parse(["-v","a"]).verbose,True)
t('verbose is off by default',lambda:parse(["a"]).verbose,False)`,
hint:'p.add_argument("files", nargs="+"); p.add_argument("-n", "--lines", type=int, default=10); p.add_argument("-v", "--verbose", action="store_true"). parse(argv) returns build_parser().parse_args(argv).',
build:'Write build_parser and parse. Then save a script that calls parse_args() and run it from a terminal with --help.'});

X({id:'pyx9',lv:'i',t:'Enum and type hints',file:'enums_and_types.py',
x:r`<p>An <code>Enum</code> is a fixed set of named choices: better than magic strings like <code>"red"</code> that typo silently. <code>Color("red")</code> looks a member up by value and raises <code>ValueError</code> if it does not exist. <strong>Type hints</strong> (<code>def f(x: int) -> str</code>, <code>Optional[int]</code>, <code>list[str]</code>) do not change how Python runs, but editors and tools like <code>mypy</code> use them to catch bugs before you run the code.</p>`,
tr:r`Add <code>class Color(Enum)</code> with RED="red", GREEN="green", BLUE="blue", and <code>parse_color(text) -&gt; Optional[Color]</code> that ignores case and spaces and returns <code>None</code> for unknown text.`,
c:r`
from enum import Enum, auto
from typing import Optional

class Status(Enum):
    TODO = auto()
    DOING = auto()
    DONE = auto()

print(Status.DOING.name, Status["DONE"].value, Status(1) is Status.TODO)
print([s.name for s in Status])

def find_user(users: dict[str, int], name: str) -> Optional[int]:
    return users.get(name)

print(find_user({"ada": 1}, "ada"), find_user({}, "x"))
`,
q:['What happens with <code>Status(99)</code> when no member has that value?',['It returns None','It raises ValueError','It creates a new member'],1,'Catch the <code>ValueError</code> if the input is not trusted.'],
sol:r`
from enum import Enum, auto
from typing import Optional

class Status(Enum):
    TODO = auto()
    DOING = auto()
    DONE = auto()

print(Status.DOING.name, Status["DONE"].value, Status(1) is Status.TODO)
print([s.name for s in Status])

def find_user(users: dict[str, int], name: str) -> Optional[int]:
    return users.get(name)

print(find_user({"ada": 1}, "ada"), find_user({}, "x"))

class Color(Enum):
    RED = "red"
    GREEN = "green"
    BLUE = "blue"

def parse_color(text: str) -> Optional[Color]:
    try:
        return Color(text.strip().lower())
    except ValueError:
        return None
`,
ck:[['defines Color and parse_color',c=>/class\s+Color\s*\(\s*Enum/.test(c)&&/def\s+parse_color/.test(c)],['handles unknown text with try/except or a lookup',/except\s+ValueError|for\s+\w+\s+in\s+Color|in\s+Color/,'n'],['has a return type hint on parse_color',/def\s+parse_color\s*\([^)]*\)\s*->/]],
test:r`
t('parse_color finds RED',lambda:parse_color("RED") is Color.RED,True)
t('spaces and case are ignored',lambda:parse_color("  Green ") is Color.GREEN,True)
t('unknown text gives None',lambda:parse_color("pink") is None,True)
t('member values',lambda:[c.value for c in Color],["red","green","blue"])
t('member names',lambda:[c.name for c in Color],["RED","GREEN","BLUE"])`,
hint:'Color(text.strip().lower()) does the lookup by value. Wrap it in try/except ValueError and return None when it fails.',
build:'Write Color and parse_color. Run mypy on the file if you have it (pip install mypy).'});

X({id:'pyx10',lv:'a',t:'SQLite: a database in the standard library',file:'sqlite_store.py',
x:r`<p><code>sqlite3</code> gives you a real SQL database with no server: <code>connect("app.db")</code> for a file or <code>connect(":memory:")</code> for a temporary one. Always pass values with <strong><code>?</code> placeholders</strong> (<code>execute("... WHERE id = ?", (id,))</code>), never by pasting text into the SQL string. That one habit stops SQL injection. Call <code>commit()</code> to save changes. <code>cursor.lastrowid</code> gives the id of the row you just inserted.</p>`,
tr:r`Add <code>class TodoStore</code> with <code>add(title)</code> (returns the new id), <code>complete(id)</code> and <code>open_titles()</code> (titles not done, in insert order). Use <code>?</code> placeholders.`,
c:r`
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE todo (id INTEGER PRIMARY KEY, title TEXT, done INTEGER DEFAULT 0)")
db.executemany("INSERT INTO todo (title) VALUES (?)", [("write",), ("test",), ("ship",)])
db.execute("UPDATE todo SET done = 1 WHERE title = ?", ("write",))
db.commit()
for row in db.execute("SELECT id, title, done FROM todo ORDER BY id"):
    print(row)
db.row_factory = sqlite3.Row
print(db.execute("SELECT COUNT(*) AS n FROM todo WHERE done = 0").fetchone()["n"])
db.close()
`,
q:['Why use <code>WHERE id = ?</code> with a tuple instead of an f-string?',['It is faster to type','Values are never executed as SQL, which prevents injection','SQLite cannot read f-strings'],1,'The driver sends the SQL and the values separately.'],
sol:r`
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE todo (id INTEGER PRIMARY KEY, title TEXT, done INTEGER DEFAULT 0)")
db.executemany("INSERT INTO todo (title) VALUES (?)", [("write",), ("test",), ("ship",)])
db.execute("UPDATE todo SET done = 1 WHERE title = ?", ("write",))
db.commit()
for row in db.execute("SELECT id, title, done FROM todo ORDER BY id"):
    print(row)
db.row_factory = sqlite3.Row
print(db.execute("SELECT COUNT(*) AS n FROM todo WHERE done = 0").fetchone()["n"])
db.close()

class TodoStore:
    def __init__(self):
        self.db = sqlite3.connect(":memory:")
        self.db.execute("CREATE TABLE todo (id INTEGER PRIMARY KEY, title TEXT, done INTEGER DEFAULT 0)")

    def add(self, title):
        cur = self.db.execute("INSERT INTO todo (title) VALUES (?)", (title,))
        return cur.lastrowid

    def complete(self, todo_id):
        self.db.execute("UPDATE todo SET done = 1 WHERE id = ?", (todo_id,))

    def open_titles(self):
        rows = self.db.execute("SELECT title FROM todo WHERE done = 0 ORDER BY id")
        return [r[0] for r in rows]
`,
ck:[['defines class TodoStore with add, complete and open_titles',c=>/class\s+TodoStore/.test(c)&&/def\s+add/.test(c)&&/def\s+complete/.test(c)&&/def\s+open_titles/.test(c)],['uses ? placeholders',/\?/,'n'],['does not build SQL with f-strings or +',/f["'][^"'\n]*\b(INSERT|UPDATE|SELECT|DELETE)\b|["']\s*\+\s*\w+\s*\+?\s*["'][^"'\n]*\b(WHERE|VALUES)\b/i,'!']],
test:r`
def _ids():
    s = TodoStore()
    return [s.add("x"), s.add("y")]
def _open():
    s = TodoStore()
    s.add("a")
    b = s.add("b")
    s.add("c")
    s.complete(b)
    return s.open_titles()
def _order():
    s = TodoStore()
    s.add("z")
    s.add("a")
    return s.open_titles()
def _inject():
    s = TodoStore()
    s.add("x'); DROP TABLE todo;--")
    return s.open_titles()
t('add returns increasing ids',_ids,[1,2])
t('open_titles skips completed items',_open,["a","c"])
t('titles keep insert order',_order,["z","a"])
t('hostile text is stored as plain text',_inject,["x'); DROP TABLE todo;--"])`,
hint:'Create the table in __init__. add: cur = self.db.execute("INSERT ... VALUES (?)", (title,)); return cur.lastrowid. open_titles: SELECT title ... WHERE done = 0 ORDER BY id.',
build:'Write TodoStore. Then change connect(":memory:") to a file name and see the data survive a restart.'});

X({id:'pyx11',lv:'a',t:'Logging instead of print',file:'logging_setup.py',
x:r`<p><code>print</code> is for your program's output; <strong>logging</strong> is for what happened inside it. A logger has a <em>level</em> (DEBUG, INFO, WARNING, ERROR, CRITICAL) and <em>handlers</em> that decide where lines go (screen, file, network). <code>logger.info("order %s placed", 42)</code> only formats the text if the level is on. <code>logger.exception(...)</code> inside an <code>except</code> block records the traceback too.</p><p>Gotcha: calling <code>addHandler</code> twice on the same logger prints every line twice. Set <code>propagate = False</code> if you add your own handler and do not want the root logger to print it again.</p>`,
tr:r`Add <code>make_logger(name, stream, level="INFO")</code> that writes lines like <code>INFO: hi there</code> to the given stream, drops messages below the level, and does not duplicate lines if called twice for the same name.`,
c:r`
import io
import logging

stream = io.StringIO()
handler = logging.StreamHandler(stream)
handler.setFormatter(logging.Formatter("%(levelname)s:%(name)s:%(message)s"))
log = logging.getLogger("shop")
log.setLevel(logging.INFO)
log.addHandler(handler)
log.propagate = False

log.debug("hidden: below INFO")
log.info("order %s placed", 42)
try:
    1 / 0
except ZeroDivisionError:
    log.exception("math failed")
lines = stream.getvalue().splitlines()
print(lines[0])
print(lines[1])
`,
q:['A logger is set to WARNING. Which call is dropped?',['logger.error("x")','logger.warning("x")','logger.info("x")'],2,'INFO is below WARNING, so it is skipped.'],
sol:r`
import io
import logging

stream = io.StringIO()
handler = logging.StreamHandler(stream)
handler.setFormatter(logging.Formatter("%(levelname)s:%(name)s:%(message)s"))
log = logging.getLogger("shop")
log.setLevel(logging.INFO)
log.addHandler(handler)
log.propagate = False

log.debug("hidden: below INFO")
log.info("order %s placed", 42)
try:
    1 / 0
except ZeroDivisionError:
    log.exception("math failed")
lines = stream.getvalue().splitlines()
print(lines[0])
print(lines[1])

def make_logger(name, stream, level="INFO"):
    lg = logging.getLogger(name)
    lg.handlers.clear()
    h = logging.StreamHandler(stream)
    h.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))
    lg.addHandler(h)
    lg.setLevel(level)
    lg.propagate = False
    return lg
`,
ck:[['defines make_logger',/def\s+make_logger\s*\(/],['sets a Formatter and a level in your new code',c=>/Formatter\s*\(/.test(c)&&/setLevel\s*\(/.test(c),'n'],['avoids duplicate handlers (clear handlers or check them)',/handlers\.clear|\.handlers\b|hasHandlers/,'n']],
test:r`
import io
def _log(level, fn):
    s = io.StringIO()
    lg = make_logger("t_" + level + fn, s, level)
    getattr(lg, fn)("hi %s", "there")
    return s.getvalue()
def _twice():
    s = io.StringIO()
    make_logger("dup", s)
    lg = make_logger("dup", s)
    lg.info("x")
    return s.getvalue()
t('info line looks like "INFO: hi there"',lambda:_log("INFO","info"),"INFO: hi there\n")
t('messages below the level are dropped',lambda:_log("WARNING","info"),"")
t('warning passes at WARNING level',lambda:_log("WARNING","warning"),"WARNING: hi there\n")
t('calling make_logger twice does not duplicate lines',_twice,"INFO: x\n")`,
hint:'logging.getLogger(name), clear its handlers, add one StreamHandler(stream) with Formatter("%(levelname)s: %(message)s"), setLevel(level), propagate = False, return it.',
build:'Write make_logger. Use it in a small script to log to a file as well as the screen.'});

X({id:'pyx12',lv:'a',t:'Doing things at once: concurrent.futures',file:'threads_pool.py',
x:r`<p>Waiting is slow: a network call or file read can take 100 ms while your CPU does nothing. <code>ThreadPoolExecutor</code> runs many such waits at the same time. <code>pool.map(fn, items)</code> returns results <em>in input order</em>; <code>pool.submit(fn, x)</code> returns a <code>Future</code> whose <code>.result()</code> waits for the answer and re-raises any exception the function raised.</p><p>Threads help with <strong>waiting</strong> (I/O). For heavy <strong>calculation</strong> use <code>ProcessPoolExecutor</code>, because Python's GIL lets only one thread run Python code at a time.</p>`,
tr:r`Add <code>parallel_map(fn, items, workers=4)</code> (results in input order) and <code>count_failures(fn, items)</code> (how many calls raised an exception; never crash).`,
c:r`
from concurrent.futures import ThreadPoolExecutor, as_completed
import time

def slow_square(n):
    time.sleep(0.1)
    return n * n

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=5) as pool:
    results_list = list(pool.map(slow_square, range(5)))
print(results_list, "under 0.4s:", time.perf_counter() - start < 0.4)

with ThreadPoolExecutor() as pool:
    futures = {pool.submit(slow_square, n): n for n in (7, 8)}
    for fut in as_completed(futures):
        print(futures[fut], "->", fut.result())
`,
q:['Which fits a thread pool best?',['Calculating a million prime numbers','Downloading 20 web pages','Sorting a short list'],1,'Downloads spend their time waiting, so threads overlap that waiting.'],
sol:r`
from concurrent.futures import ThreadPoolExecutor, as_completed
import time

def slow_square(n):
    time.sleep(0.1)
    return n * n

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=5) as pool:
    results_list = list(pool.map(slow_square, range(5)))
print(results_list, "under 0.4s:", time.perf_counter() - start < 0.4)

with ThreadPoolExecutor() as pool:
    futures = {pool.submit(slow_square, n): n for n in (7, 8)}
    for fut in as_completed(futures):
        print(futures[fut], "->", fut.result())

def parallel_map(fn, items, workers=4):
    with ThreadPoolExecutor(max_workers=workers) as pool:
        return list(pool.map(fn, items))

def count_failures(fn, items):
    bad = 0
    with ThreadPoolExecutor() as pool:
        for fut in [pool.submit(fn, x) for x in items]:
            try:
                fut.result()
            except Exception:
                bad += 1
    return bad
`,
ck:[['defines parallel_map and count_failures',c=>/def\s+parallel_map/.test(c)&&/def\s+count_failures/.test(c)],['uses ThreadPoolExecutor in your new code',/ThreadPoolExecutor\s*\(/,'n'],['catches errors from futures with try/except',/except/,'n']],
test:r`
import time
def _slow(x):
    time.sleep(0.1)
    return x * 2
def _timed():
    s = time.perf_counter()
    r = parallel_map(_slow, range(8), workers=8)
    return r, time.perf_counter() - s
def _boom(x):
    if x % 2:
        raise ValueError(x)
    return x
_r, _el = _timed()
t('results keep input order',lambda:_r,[0,2,4,6,8,10,12,14])
t('the calls overlap (8 x 0.1s finish in under 0.5s)',lambda:_el < 0.5,True)
t('count_failures counts raised exceptions',lambda:count_failures(_boom,range(6)),3)
t('count_failures is 0 when nothing fails',lambda:count_failures(str,[1,2]),0)`,
hint:'parallel_map: with ThreadPoolExecutor(max_workers=workers) as pool: return list(pool.map(fn, items)). count_failures: submit every item, then call fut.result() inside try/except Exception and count.',
build:'Write both functions. Time parallel_map against a plain for loop with 10 sleeping calls.'});

X({id:'pyx13',lv:'a',t:'Packages, venv and pip',nocode:true,
x:r`<p>Everything so far came with Python. The wider world lives on <strong>PyPI</strong>, installed with <code>pip</code>. The rule: <strong>one virtual environment per project</strong> so projects do not fight over versions. Steps: <code>python -m venv .venv</code>, activate it, <code>pip install requests</code>, then record versions with <code>pip freeze &gt; requirements.txt</code> so anyone can recreate your setup with <code>pip install -r requirements.txt</code>.</p><p>Activate: Windows PowerShell <code>.venv\Scripts\Activate.ps1</code>; macOS/Linux <code>source .venv/bin/activate</code>. Libraries worth knowing next: <code>requests</code> (HTTP), <code>pytest</code> (tests), <code>pandas</code> (tables), <code>flask</code> or <code>fastapi</code> (web).</p>`,
tr:'',c:'',
q:['Why make a virtual environment for each project?',['Python refuses to install packages otherwise','Each project gets its own package versions, so they cannot break each other','It makes Python faster'],1,'A venv is a private folder of packages for one project.'],
ck:[['shows a virtual environment being created (venv)',/venv/i],['shows pip installing a package',/pip\s+install|Successfully installed/i],['shows the package in use or listed (pip list/freeze or a script printing its version)',/pip\s+(list|freeze)|requests|==\d|\d+\.\d+\.\d+/i],['has at least 6 lines of real terminal text',c=>c.split('\n').filter(s=>s.trim()).length>=6]],
proof:'Paste what your terminal printed (no screenshots). Include the venv, the pip install and a pip freeze or list.',
hint:'In an empty folder: python -m venv .venv, activate it, pip install requests, then pip freeze. Copy everything the terminal printed into the box.',
build:'Create a venv, install requests, run a one-line script that prints requests.__version__, and paste the terminal text.'});

/* ===================== JAVASCRIPT: Node and the platform ===================== */
X({id:'jsx1',lv:'b',t:'Modules and built-in packages',file:'modules_path_util.js',
x:r`<p>Node ships with built-in modules; load them with <code>require("node:path")</code> (the <code>node:</code> prefix says "built in, not from npm"). <code>path</code> builds and takes apart file paths, <code>os</code> reports the machine, <code>util</code> has helpers like <code>format</code>. Use <code>path.posix</code> when you want forward slashes on every system. Your own files work the same way: <code>module.exports = {...}</code> in one file, <code>require("./that-file")</code> in another. Modern code also uses <code>import</code>/<code>export</code> (ES modules).</p>`,
tr:r`Add <code>fileInfo(p)</code> returning <code>{dir, name, ext}</code> for a path (name without the extension), and <code>resolveImport(from, rel)</code> that turns a relative import like <code>../lib/util.js</code> into a path.`,
c:r`
const path = require("node:path");
const os = require("node:os");
const { format } = require("node:util");

console.log(path.posix.join("src", "lib", "..", "app.js"));
console.log(path.posix.basename("/a/b/report.final.pdf", ".pdf"), path.posix.extname("x.tar.gz"));
console.log(format("%s has %d items (%j)", "cart", 3, { ok: true }));
console.log(typeof os.cpus().length, os.EOL === "\n" || os.EOL === "\r\n");
`,
q:['What does the <code>node:</code> prefix in <code>require("node:path")</code> mean?',['It downloads path from npm','It is a built-in Node module','It runs the code in a browser'],1,'It guarantees you get the built-in module, never an npm package with the same name.'],
sol:r`
const path = require("node:path");
const os = require("node:os");
const { format } = require("node:util");

console.log(path.posix.join("src", "lib", "..", "app.js"));
console.log(path.posix.basename("/a/b/report.final.pdf", ".pdf"), path.posix.extname("x.tar.gz"));
console.log(format("%s has %d items (%j)", "cart", 3, { ok: true }));
console.log(typeof os.cpus().length, os.EOL === "\n" || os.EOL === "\r\n");

function fileInfo(p) {
  const ext = path.posix.extname(p);
  return { dir: path.posix.dirname(p), name: path.posix.basename(p, ext), ext };
}
function resolveImport(from, rel) {
  return path.posix.join(path.posix.dirname(from), rel);
}
`,
ck:[['defines fileInfo and resolveImport',c=>/function\s+fileInfo|fileInfo\s*=/.test(c)&&/function\s+resolveImport|resolveImport\s*=/.test(c)],['uses path.dirname, basename or extname in your new code',/\.(dirname|basename|extname|parse)\s*\(/,'n'],['uses path.join or resolve in your new code',/\.(join|resolve|normalize)\s*\(/,'n']],
test:r`
t('fileInfo of a nested file',()=>fileInfo("/a/b/report.final.pdf"),{dir:"/a/b",name:"report.final",ext:".pdf"})
t('fileInfo without a folder or extension',()=>fileInfo("x"),{dir:".",name:"x",ext:""})
t('fileInfo of a dotfile-style name',()=>fileInfo("/tmp/app.js").ext,".js")
t('resolveImport goes up one folder',()=>resolveImport("/src/app/main.js","../lib/util.js"),"/src/lib/util.js")
t('resolveImport in the same folder',()=>resolveImport("/src/app/main.js","./b.js"),"/src/app/b.js")`,
hint:'fileInfo: ext = path.posix.extname(p); then dir = dirname(p), name = basename(p, ext). resolveImport: path.posix.join(path.posix.dirname(from), rel).',
build:'Write fileInfo and resolveImport, then split two real file paths from your computer with them.'});

X({id:'jsx2',lv:'b',t:'Dates, numbers and Intl',file:'dates_intl.js',
x:r`<p><code>Date</code> counts milliseconds since 1970-01-01 UTC. <code>Date.UTC(...)</code> and <code>Date.parse("2026-03-14")</code> (a date-only ISO string is read as UTC) avoid time-zone surprises; remember months in <code>new Date(y, m, d)</code> start at 0. For text shown to people use <code>Intl</code>: <code>Intl.NumberFormat</code> (numbers, currency, percent), <code>Intl.DateTimeFormat</code> (dates), <code>Intl.PluralRules</code>, all locale-aware. Never format money by hand with string concatenation.</p>`,
tr:r`Add <code>daysBetween(a, b)</code> (two "YYYY-MM-DD" strings, whole days, can be negative) and <code>money(n, currency, locale)</code> using <code>Intl.NumberFormat</code>.`,
c:r`
const when = new Date(Date.UTC(2026, 2, 14, 9, 30));
console.log(when.toISOString());
console.log(new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(1234.5));
console.log(new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(when));
console.log(new Intl.NumberFormat("de-DE").format(1234567.891));
console.log(new Intl.PluralRules("en").select(1));
`,
q:['In <code>new Date(2026, 2, 14)</code>, which month is it?',['February','March','April'],1,'Months count from 0 (January is 0), so 2 is March.'],
sol:r`
const when = new Date(Date.UTC(2026, 2, 14, 9, 30));
console.log(when.toISOString());
console.log(new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(1234.5));
console.log(new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(when));
console.log(new Intl.NumberFormat("de-DE").format(1234567.891));
console.log(new Intl.PluralRules("en").select(1));

function daysBetween(a, b) {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
}
function money(n, currency, locale) {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
}
`,
ck:[['defines daysBetween and money',c=>/function\s+daysBetween|daysBetween\s*=/.test(c)&&/function\s+money|money\s*=/.test(c)],['uses Date.parse or new Date in your new code',/Date\.parse|new\s+Date/,'n'],['uses Intl.NumberFormat in your new code',/Intl\.NumberFormat/,'n']],
test:r`
t('daysBetween across a month',()=>daysBetween("2026-01-01","2026-01-31"),30)
t('daysBetween can be negative',()=>daysBetween("2026-03-01","2026-02-01"),-28)
t('daysBetween across a leap day',()=>daysBetween("2028-02-28","2028-03-01"),2)
t('money in US dollars',()=>money(1234.5,"USD","en-US"),"$1,234.50")
t('money in euros, German style',()=>money(1234.5,"EUR","de-DE"),"1.234,50\u00a0€")`,
hint:'daysBetween: (Date.parse(b) - Date.parse(a)) / 86400000, rounded. money: new Intl.NumberFormat(locale, {style: "currency", currency}).format(n).',
build:'Write daysBetween and money. Print the price 1999.9 in three currencies and locales.'});

X({id:'jsx3',lv:'i',t:'Map, Set and generators',file:'map_set_generators.js',
x:r`<p><code>Set</code> stores unique values; <code>Map</code> stores key-value pairs where keys can be <em>anything</em> (objects, numbers), keeps insertion order and has a real <code>.size</code>. Prefer <code>Map</code> to plain objects when keys are dynamic. A <strong>generator</strong> (<code>function*</code> with <code>yield</code>) produces values one at a time, on demand, so it can be infinite. Spread (<code>[...x]</code>) and <code>for...of</code> work on any iterable: arrays, strings, Sets, Maps and generators.</p>`,
tr:r`Add <code>unique(arr)</code> (keep first occurrences), <code>groupCount(words)</code> (object of counts) and a generator <code>take(n, iterable)</code> that yields only the first n values.`,
c:r`
const seen = new Set([1, 2, 2, 3]);
console.log(seen.size, seen.has(2), [...seen]);

const stock = new Map([["apple", 3], ["pear", 0]]);
stock.set("fig", 7);
for (const [name, qty] of stock) console.log(name, qty);
console.log([...stock.keys()], Object.fromEntries(stock));

function* count(from, to) {
  for (let i = from; i <= to; i++) yield i;
}
console.log([...count(1, 5)]);
`,
q:['Why can a generator safely produce <em>infinite</em> values?',['It stores them all in memory','It computes the next value only when asked','It stops after 1000 values'],1,'Nothing runs until the consumer asks for the next value, so you only pay for what you take.'],
sol:r`
const seen = new Set([1, 2, 2, 3]);
console.log(seen.size, seen.has(2), [...seen]);

const stock = new Map([["apple", 3], ["pear", 0]]);
stock.set("fig", 7);
for (const [name, qty] of stock) console.log(name, qty);
console.log([...stock.keys()], Object.fromEntries(stock));

function* count(from, to) {
  for (let i = from; i <= to; i++) yield i;
}
console.log([...count(1, 5)]);

function unique(arr) {
  return [...new Set(arr)];
}
function groupCount(words) {
  const m = new Map();
  for (const w of words) m.set(w, (m.get(w) || 0) + 1);
  return Object.fromEntries(m);
}
function* take(n, iterable) {
  if (n <= 0) return;
  let i = 0;
  for (const v of iterable) {
    yield v;
    if (++i >= n) return;
  }
}
`,
ck:[['defines unique, groupCount and take',c=>/unique/.test(c)&&/groupCount/.test(c)&&/function\s*\*\s*take/.test(c)],['uses Set in your new code',/new\s+Set/,'n'],['uses Map and yield in your new code',c=>/new\s+Map/.test(c)&&/\byield\b/.test(c),'n']],
test:r`
function* _nat(){ let i = 1; for (;;) yield i++; }
t('unique keeps the first occurrences in order',()=>unique([3,1,3,2,1]),[3,1,2])
t('unique of an empty array',()=>unique([]),[])
t('groupCount counts words',()=>groupCount(["a","b","a"]),{a:2,b:1})
t('take works on an infinite generator',()=>[...take(3,_nat())],[1,2,3])
t('take(0) is empty',()=>[...take(0,_nat())],[])
t('take stops early on a short input',()=>[...take(5,[1,2])],[1,2])`,
hint:'unique: [...new Set(arr)]. groupCount: a Map with get(w) || 0, then Object.fromEntries. take: loop for...of, yield each value, and return once you have yielded n of them.',
build:'Write the three helpers, then take the first 5 values of an infinite generator of squares.'});

X({id:'jsx4',lv:'a',t:'Promises and async/await',file:'promises_async.js',
x:r`<p>A <code>Promise</code> is a value that arrives later. <code>await</code> pauses an <code>async</code> function until it settles. <code>Promise.all</code> waits for all (and fails if any fails), <code>Promise.allSettled</code> waits for all and reports each result, <code>Promise.race</code> takes the first to finish. Errors travel as rejections: catch them with <code>try/catch</code> around <code>await</code>.</p><p>Two bugs to avoid: forgetting <code>await</code> (you get a Promise, not the value), and awaiting in a loop when calls could run together.</p>`,
tr:r`Add <code>retry(fn, times)</code> (async: call fn up to <code>times</code> times, return the first success, throw the last error) and <code>withTimeout(promise, ms)</code> (rejects with <code>Error("timeout")</code> if too slow).`,
c:r`
const sleep = (ms, v) => new Promise(res => setTimeout(() => res(v), ms));

async function main() {
  console.log(await sleep(50, "one"));
  const all = await Promise.all([sleep(30, "a"), sleep(10, "b")]);
  console.log(all);
  const mixed = await Promise.allSettled([sleep(5, "ok"), Promise.reject(new Error("no"))]);
  console.log(mixed.map(r => r.status));
  console.log(await Promise.race([sleep(40, "slow"), sleep(5, "fast")]));
}
main();
`,
q:['What do you get if you call an async function <em>without</em> <code>await</code>?',['The value directly','A Promise','undefined'],1,'async functions always return a Promise; <code>await</code> unwraps it.'],
sol:r`
const sleep = (ms, v) => new Promise(res => setTimeout(() => res(v), ms));

async function main() {
  console.log(await sleep(50, "one"));
  const all = await Promise.all([sleep(30, "a"), sleep(10, "b")]);
  console.log(all);
  const mixed = await Promise.allSettled([sleep(5, "ok"), Promise.reject(new Error("no"))]);
  console.log(mixed.map(r => r.status));
  console.log(await Promise.race([sleep(40, "slow"), sleep(5, "fast")]));
}
main();

async function retry(fn, times) {
  let last;
  for (let i = 0; i < times; i++) {
    try {
      return await fn();
    } catch (e) {
      last = e;
    }
  }
  throw last;
}
function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, rej) => {
    timer = setTimeout(() => rej(new Error("timeout")), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}
`,
post:r`
(async () => {
  let n = 0;
  const flaky = async () => { if (++n < 3) throw new Error("fail " + n); return "done"; };
  console.log("RETRY_OK", await retry(flaky, 5), n);
  n = 0;
  try { await retry(async () => { n++; throw new Error("always"); }, 2); console.log("RETRY_NOTHROW"); }
  catch (e) { console.log("RETRY_FAIL", e.message, n); }
  try { await withTimeout(new Promise(() => {}), 30); console.log("TO_NOTHROW"); }
  catch (e) { console.log("TO_ERR", e.message); }
  console.log("TO_OK", await withTimeout(Promise.resolve(7), 100));
})();`,
ck:[['defines retry and withTimeout',c=>/retry/.test(c)&&/withTimeout/.test(c)],['uses async/await or Promise.race in your new code',/\bawait\b|Promise\.race/,'n'],['retry returns the first success after failures',/RETRY_OK done 3/,'o'],['retry throws the last error after the last attempt',/RETRY_FAIL always 2/,'o'],['withTimeout rejects with "timeout" when too slow',/TO_ERR timeout/,'o'],['withTimeout passes the value through when fast enough',/TO_OK 7/,'o']],
hint:'retry: a for loop with try { return await fn(); } catch (e) { last = e; }, then throw last. withTimeout: Promise.race([promise, a promise that rejects with new Error("timeout") after ms]).',
build:'Write retry and withTimeout. Make a function that fails twice then succeeds and watch retry handle it.'});

X({id:'jsx5',lv:'i',t:'JSON, cloning and safe access',file:'json_clone.js',
x:r`<p><code>JSON.stringify(value, replacer, indent)</code> and <code>JSON.parse(text, reviver)</code> convert to and from text. The replacer/reviver can drop secrets or rebuild Dates. <code>JSON.parse</code> <strong>throws</strong> on bad input, so wrap untrusted text in <code>try/catch</code>. <code>structuredClone(obj)</code> makes a true deep copy (Dates, Maps, Sets survive; functions do not). Optional chaining <code>a?.b?.c</code> and <code>??</code> handle missing data without crashes.</p>`,
tr:r`Add <code>safeParse(text, fallback)</code>, <code>redact(obj, keys)</code> (JSON text without those keys at any depth) and <code>deepCopy(obj)</code>.`,
c:r`
const user = { name: "Ada", born: new Date(Date.UTC(1815, 11, 10)), tags: new Set(["math"]), secret: "x" };
const text = JSON.stringify(user, (k, v) => (k === "secret" ? undefined : v instanceof Set ? [...v] : v), 2);
console.log(text);
const back = JSON.parse(text, (k, v) => (k === "born" ? new Date(v) : v));
console.log(back.born instanceof Date, back.born.getUTCFullYear());
const copy = structuredClone({ a: [1, { b: 2 }], when: new Date(0) });
console.log(copy.a[1].b, copy.when instanceof Date);
console.log(user?.address?.city ?? "unknown");
`,
q:['What does <code>JSON.parse("{bad")</code> do?',['Returns null','Returns an empty object','Throws a SyntaxError'],2,'Always guard parsing of text you did not write.'],
sol:r`
const user = { name: "Ada", born: new Date(Date.UTC(1815, 11, 10)), tags: new Set(["math"]), secret: "x" };
const text = JSON.stringify(user, (k, v) => (k === "secret" ? undefined : v instanceof Set ? [...v] : v), 2);
console.log(text);
const back = JSON.parse(text, (k, v) => (k === "born" ? new Date(v) : v));
console.log(back.born instanceof Date, back.born.getUTCFullYear());
const copy = structuredClone({ a: [1, { b: 2 }], when: new Date(0) });
console.log(copy.a[1].b, copy.when instanceof Date);
console.log(user?.address?.city ?? "unknown");

function safeParse(text, fallback) {
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}
function redact(obj, keys) {
  return JSON.stringify(obj, (k, v) => (keys.includes(k) ? undefined : v));
}
function deepCopy(obj) {
  return structuredClone(obj);
}
`,
ck:[['defines safeParse, redact and deepCopy',c=>/safeParse/.test(c)&&/redact/.test(c)&&/deepCopy/.test(c)],['uses try/catch around JSON.parse',/try\s*\{[\s\S]*JSON\.parse[\s\S]*catch/,'n'],['uses structuredClone and a JSON.stringify replacer',c=>/structuredClone/.test(c)&&/JSON\.stringify\s*\([^)]*,\s*[^)]+\)/.test(c),'n']],
test:r`
t('safeParse reads good JSON',()=>safeParse('{"a":1}',null),{a:1})
t('safeParse returns the fallback on bad JSON',()=>safeParse('{bad',[]),[])
t('redact removes keys at any depth',()=>redact({a:1,pw:2,n:{pw:3,b:4}},["pw"]),'{"a":1,"n":{"b":4}}')
t('redact with no matching keys changes nothing',()=>redact({a:1},["x"]),'{"a":1}')
t('deepCopy is independent of the original',()=>{const o={x:[1]};const c=deepCopy(o);c.x.push(2);return o.x.length},1)
t('deepCopy keeps Dates as Dates',()=>deepCopy({d:new Date(0)}).d instanceof Date,true)`,
hint:'safeParse: try { return JSON.parse(text) } catch { return fallback }. redact: JSON.stringify(obj, (k, v) => keys.includes(k) ? undefined : v). deepCopy: structuredClone(obj).',
build:'Write the three helpers. Redact a "password" field from an object before logging it.'});

X({id:'jsx6',lv:'i',t:'Regular expressions',file:'regex_js.js',
x:r`<p>A regex literal is written <code>/pattern/flags</code>. <code>str.match(/x/g)</code> returns all matches, <code>re.test(str)</code> gives true/false, <code>re.exec(str)</code> and <code>str.matchAll(re)</code> give details, <code>str.replace(re, fn)</code> can compute replacements. Capture groups can be named: <code>(?&lt;year&gt;\d{4})</code> becomes <code>m.groups.year</code>. Flags: <code>g</code> global, <code>i</code> ignore case, <code>m</code> multiline. Anchor with <code>^</code> and <code>$</code> when the <em>whole</em> string must match.</p>`,
tr:r`Add <code>parseLog(line)</code> (turn <code>"2026-03-14 ERROR [db] connection lost"</code> into <code>{date, level, tag, msg}</code>, or <code>null</code>) and <code>slugify(title)</code>.`,
c:r`
const text = "Ada paid $12.50 on 2026-03-14; Linus paid $3 on 2026-03-15.";
console.log(text.match(/\$\d+(\.\d+)?/g));
const dateRe = /(?<y>\d{4})-(?<m>\d{2})-(?<d>\d{2})/g;
for (const m of text.matchAll(dateRe)) console.log(m.groups.y, m.groups.m, m.index);
console.log(text.replace(/\$(\d+)/g, (all, n) => "USD " + n));
console.log("a1b22c333".split(/\d+/));
console.log(/^[\w.+-]+@[\w-]+\.[a-z]{2,}$/i.test("ada@example.com"));
`,
q:['Why add <code>^</code> and <code>$</code> to a validation regex?',['They make it faster','They force the whole string to match, not just part of it','They ignore case'],1,'Without anchors, <code>/\\d+/.test("abc123")</code> is true because it matches a part.'],
sol:r`
const text = "Ada paid $12.50 on 2026-03-14; Linus paid $3 on 2026-03-15.";
console.log(text.match(/\$\d+(\.\d+)?/g));
const dateRe = /(?<y>\d{4})-(?<m>\d{2})-(?<d>\d{2})/g;
for (const m of text.matchAll(dateRe)) console.log(m.groups.y, m.groups.m, m.index);
console.log(text.replace(/\$(\d+)/g, (all, n) => "USD " + n));
console.log("a1b22c333".split(/\d+/));
console.log(/^[\w.+-]+@[\w-]+\.[a-z]{2,}$/i.test("ada@example.com"));

function parseLog(line) {
  const m = /^(?<date>\d{4}-\d{2}-\d{2}) (?<level>[A-Z]+) \[(?<tag>[\w-]+)\] (?<msg>.+)$/.exec(line);
  return m ? { date: m.groups.date, level: m.groups.level, tag: m.groups.tag, msg: m.groups.msg } : null;
}
function slugify(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
`,
ck:[['defines parseLog and slugify',c=>/parseLog/.test(c)&&/slugify/.test(c)],['uses a regex with named groups or exec/match in your new code',/\(\?<\w+>|\.exec\s*\(|\.match\s*\(/,'n'],['uses replace with a regex in your new code',/\.replace\s*\(\s*\//,'n']],
test:r`
t('parseLog reads a log line',()=>parseLog("2026-03-14 ERROR [db] connection lost"),{date:"2026-03-14",level:"ERROR",tag:"db",msg:"connection lost"})
t('parseLog returns null for garbage',()=>parseLog("garbage"),null)
t('parseLog keeps the whole message',()=>parseLog("2026-01-02 INFO [web-1] user 5 logged in").msg,"user 5 logged in")
t('slugify cleans punctuation and spaces',()=>slugify("  Hello, World! 2026 "),"hello-world-2026")
t('slugify collapses repeats',()=>slugify("A--B"),"a-b")
t('slugify of symbols only is empty',()=>slugify("!!!"),"")`,
hint:'parseLog: one regex with named groups, /^(?<date>...) (?<level>[A-Z]+) \\[(?<tag>[\\w-]+)\\] (?<msg>.+)$/, return null when exec gives null. slugify: lowercase, replace runs of non-alphanumerics with "-", trim "-" at the ends.',
build:'Write parseLog and slugify and try them on five lines or titles of your own.'});

X({id:'jsx7',lv:'a',t:'Files with node:fs',file:'node_fs.js',
x:r`<p>Node can read and write files. <code>fs.readFileSync(path, "utf8")</code> and <code>fs.writeFileSync</code> are simple and block until done (fine for scripts); <code>fs.promises.readFile</code> and <code>await</code> are the non-blocking version for servers. Also: <code>appendFileSync</code>, <code>readdirSync</code>, <code>existsSync</code>, <code>statSync</code>, <code>mkdirSync(dir, { recursive: true })</code>, <code>renameSync</code>. To save a file safely, write a temporary file first and then rename it, so a crash never leaves a half-written file.</p>`,
tr:r`Add <code>countLines(file)</code>, <code>listFiles(dir, ext)</code> (sorted names ending in ext, such as ".txt") and <code>writeJsonSafe(file, obj)</code> (temp file, then rename).`,
c:r`
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "demo-"));
const file = path.join(dir, "notes.txt");
fs.writeFileSync(file, "one\ntwo\n");
fs.appendFileSync(file, "three\n");
console.log(fs.readFileSync(file, "utf8").split("\n").filter(Boolean));
console.log(fs.existsSync(file), fs.statSync(file).size, fs.readdirSync(dir));

fs.promises.readFile(file, "utf8").then(text => console.log("async read", text.length));
`,
q:['Why write a temp file and then rename it?',['Rename is faster than writing','A crash never leaves a half-written target file','It saves disk space'],1,'The rename swaps in the finished file in one step.'],
sol:r`
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "demo-"));
const file = path.join(dir, "notes.txt");
fs.writeFileSync(file, "one\ntwo\n");
fs.appendFileSync(file, "three\n");
console.log(fs.readFileSync(file, "utf8").split("\n").filter(Boolean));
console.log(fs.existsSync(file), fs.statSync(file).size, fs.readdirSync(dir));

fs.promises.readFile(file, "utf8").then(text => console.log("async read", text.length));

function countLines(file) {
  const text = fs.readFileSync(file, "utf8");
  return text === "" ? 0 : text.replace(/\n$/, "").split("\n").length;
}
function listFiles(dir, ext) {
  return fs.readdirSync(dir).filter(f => path.extname(f) === ext).sort();
}
function writeJsonSafe(file, obj) {
  const tmp = file + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2));
  fs.renameSync(tmp, file);
}
`,
ck:[['defines countLines, listFiles and writeJsonSafe',c=>/countLines/.test(c)&&/listFiles/.test(c)&&/writeJsonSafe/.test(c)],['reads with readFileSync or readdirSync in your new code',/readFileSync|readdirSync/,'n'],['renames a temp file in your new code',/renameSync|rename\s*\(/,'n']],
test:r`
const _fs = require("node:fs"), _os = require("node:os"), _p = require("node:path");
const _d = _fs.mkdtempSync(_p.join(_os.tmpdir(), "z2d-"));
_fs.writeFileSync(_p.join(_d, "a.txt"), "x\ny\nz");
_fs.writeFileSync(_p.join(_d, "b.md"), "");
_fs.writeFileSync(_p.join(_d, "c.txt"), "");
t('countLines counts 3 lines without a final newline',()=>countLines(_p.join(_d,"a.txt")),3)
t('countLines of an empty file is 0',()=>countLines(_p.join(_d,"c.txt")),0)
t('listFiles returns sorted names with that extension',()=>listFiles(_d,".txt"),["a.txt","c.txt"])
t('writeJsonSafe writes readable JSON',()=>{writeJsonSafe(_p.join(_d,"o.json"),{a:1});return JSON.parse(_fs.readFileSync(_p.join(_d,"o.json"),"utf8"))},{a:1})
t('writeJsonSafe leaves no temp file behind',()=>_fs.readdirSync(_d).filter(f=>f.includes("tmp")).length,0)`,
hint:'countLines: read the text, return 0 if empty, else drop one trailing newline and split("\\n"). listFiles: readdirSync(dir).filter(f => path.extname(f) === ext).sort(). writeJsonSafe: writeFileSync(file + ".tmp", ...), then renameSync.',
build:'Write the three functions and run listFiles on a real folder of yours.'});

X({id:'jsx8',lv:'i',t:'process, arguments and environment',file:'cli_config.js',
x:r`<p>Programs get settings from three places, strongest first: <strong>command-line arguments</strong> (<code>process.argv</code>), <strong>environment variables</strong> (<code>process.env.PORT</code>, always strings), then <strong>defaults</strong>. Node has a built-in parser: <code>util.parseArgs</code> turns <code>--port 8080 --debug</code> into an object. Secrets (API keys) belong in environment variables, never in the code. <code>process.exit(1)</code> signals failure to the shell.</p>`,
tr:r`Add <code>readConfig(argv, env)</code> returning <code>{port, host, debug}</code>: flags beat env vars beat defaults (port 3000, host "localhost", debug false). Port must be a number.`,
c:r`
const { parseArgs } = require("node:util");

console.log(process.argv.length >= 2, typeof process.env.PATH);
console.log(process.platform.length > 0, process.version.startsWith("v"));

const { values, positionals } = parseArgs({
  args: ["build", "--out", "dist", "-w"],
  options: { out: { type: "string" }, watch: { type: "boolean", short: "w" } },
  allowPositionals: true,
});
console.log(values, positionals);
`,
q:['Which wins if <code>--port 9000</code> is passed and <code>PORT=8000</code> is set?',['The environment variable','The command-line flag','Whichever was set first'],1,'The convention: explicit flags override the environment, which overrides defaults.'],
sol:r`
const { parseArgs } = require("node:util");

console.log(process.argv.length >= 2, typeof process.env.PATH);
console.log(process.platform.length > 0, process.version.startsWith("v"));

const { values, positionals } = parseArgs({
  args: ["build", "--out", "dist", "-w"],
  options: { out: { type: "string" }, watch: { type: "boolean", short: "w" } },
  allowPositionals: true,
});
console.log(values, positionals);

function readConfig(argv, env) {
  const flags = parseArgs({
    args: argv,
    options: { port: { type: "string" }, host: { type: "string" }, debug: { type: "boolean" } },
  }).values;
  return {
    port: Number(flags.port ?? env.PORT ?? 3000),
    host: flags.host ?? env.HOST ?? "localhost",
    debug: flags.debug ?? false,
  };
}
`,
ck:[['defines readConfig',/readConfig/],['uses parseArgs in your new code',/parseArgs\s*\(/,'n'],['falls back with ?? or || in your new code',/\?\?|\|\|/,'n']],
test:r`
t('defaults',()=>readConfig([],{}),{port:3000,host:"localhost",debug:false})
t('a flag beats the environment',()=>readConfig(["--port","8080"],{PORT:"9"}).port,8080)
t('the environment beats the default, as a number',()=>readConfig([],{PORT:"9"}).port,9)
t('--debug turns debug on and HOST is read',()=>readConfig(["--debug"],{HOST:"h"}),{port:3000,host:"h",debug:true})
t('--host beats HOST',()=>readConfig(["--host","a"],{HOST:"b"}).host,"a")`,
hint:'const flags = parseArgs({args: argv, options: {...}}).values. Then port: Number(flags.port ?? env.PORT ?? 3000), and the same pattern for host and debug.',
build:'Write readConfig. Then run a script that prints it with node script.js --port 8080 in a terminal.'});

X({id:'jsx9',lv:'a',t:'Events with EventEmitter',file:'event_emitter.js',
x:r`<p>Much of Node is built on <strong>events</strong>: objects announce that something happened, and other code listens. <code>emitter.on("name", fn)</code> subscribes, <code>once</code> subscribes for one call, <code>emit("name", ...args)</code> announces, <code>off</code> unsubscribes. Extend <code>EventEmitter</code> in your own class to make it observable. Always handle the special <code>"error"</code> event: an unhandled one crashes the program.</p>`,
tr:r`Add <code>class Cart extends EventEmitter</code> with a <code>total</code>, <code>add(item, price)</code> emitting <code>"add"</code> (item, price) and a <code>"free-shipping"</code> event once, the first time the total goes over 100.`,
c:r`
const { EventEmitter } = require("node:events");

const bus = new EventEmitter();
bus.on("order", (id, total) => console.log("order", id, total));
bus.once("order", id => console.log("first only", id));
bus.emit("order", 1, 9.5);
bus.emit("order", 2, 20);
console.log(bus.listenerCount("order"));

class Clock extends EventEmitter {
  start() { setTimeout(() => this.emit("done", "finished"), 20); }
}
const clock = new Clock();
clock.on("done", msg => console.log(msg));
clock.start();
`,
q:['What does <code>once</code> do differently from <code>on</code>?',['Runs the listener one time, then removes it','Runs it before other listeners','Blocks other events'],0,'After the first emit the listener is removed automatically.'],
sol:r`
const { EventEmitter } = require("node:events");

const bus = new EventEmitter();
bus.on("order", (id, total) => console.log("order", id, total));
bus.once("order", id => console.log("first only", id));
bus.emit("order", 1, 9.5);
bus.emit("order", 2, 20);
console.log(bus.listenerCount("order"));

class Clock extends EventEmitter {
  start() { setTimeout(() => this.emit("done", "finished"), 20); }
}
const clock = new Clock();
clock.on("done", msg => console.log(msg));
clock.start();

class Cart extends EventEmitter {
  total = 0;
  add(item, price) {
    const before = this.total;
    this.total += price;
    this.emit("add", item, price);
    if (before <= 100 && this.total > 100) this.emit("free-shipping");
  }
}
`,
ck:[['defines class Cart extending EventEmitter',/class\s+Cart\s+extends\s+EventEmitter/],['emits "add" and "free-shipping" in your new code',c=>/emit\s*\(\s*["']add["']/.test(c)&&/emit\s*\(\s*["']free-shipping["']/.test(c),'n'],['tracks the total',/total/,'n']],
test:r`
const _ev = [];
const _c = new Cart();
_c.on("add", (i, p) => _ev.push(["add", i, p]));
_c.on("free-shipping", () => _ev.push(["free"]));
_c.add("a", 60); _c.add("b", 50); _c.add("c", 10);
t('emits "add" with item and price',()=>_ev[0],["add","a",60])
t('total sums the prices',()=>_c.total,120)
t('free-shipping fires when the total passes 100',()=>_ev.some(e=>e[0]==="free"),true)
t('free-shipping fires only once',()=>_ev.filter(e=>e[0]==="free").length,1)
t('free-shipping comes right after the add that crossed 100',()=>_ev[2],["free"])
t('Cart is an EventEmitter',()=>_c instanceof EventEmitter,true)`,
hint:'Remember the total before adding. After adding and emitting "add", emit "free-shipping" only if before <= 100 and the new total > 100.',
build:'Write Cart and listen to it from two different places to see why events are useful.'});

X({id:'jsx10',lv:'a',t:'Testing with node:test and assert',file:'node_test.js',
x:r`<p>Node has a test runner built in: <code>test("name", () => { ... })</code> from <code>node:test</code> plus <code>assert</code> from <code>node:assert/strict</code> (<code>assert.equal</code>, <code>assert.deepEqual</code>, <code>assert.throws</code>). A test passes if it does not throw. Run a test file with <code>node file.js</code> (or <code>node --test</code>). The professional loop: write a test that fails, make it pass, keep it forever.</p><p>The function below has a bug. Write tests that expose it, watch one fail, then fix the function until everything is green.</p>`,
tr:r`Write at least 3 <code>test(...)</code> cases for <code>chunk</code> (an even split, a remainder, an empty array), find the bug, and fix <code>chunk</code> so all pass.`,
c:r`
const assert = require("node:assert/strict");
const { test } = require("node:test");

function add(a, b) {
  return a + b;
}
test("add works", () => {
  assert.equal(add(2, 3), 5);
  assert.deepEqual({ a: [1] }, { a: [1] });
  assert.throws(() => JSON.parse("{"), SyntaxError);
});

// chunk([1,2,3,4,5], 2) should give [[1,2],[3,4],[5]]
function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length - 1; i += size) out.push(arr.slice(i, i + size));
  return out;
}
`,
q:['When does a <code>node:test</code> test fail?',['When it prints nothing','When it throws an error, for example a failed assert','When it takes longer than a second'],1,'No exception means pass. <code>assert</code> functions throw on a mismatch.'],
sol:r`
const assert = require("node:assert/strict");
const { test } = require("node:test");

function add(a, b) {
  return a + b;
}
test("add works", () => {
  assert.equal(add(2, 3), 5);
  assert.deepEqual({ a: [1] }, { a: [1] });
  assert.throws(() => JSON.parse("{"), SyntaxError);
});

// chunk([1,2,3,4,5], 2) should give [[1,2],[3,4],[5]]
function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

test("chunk splits evenly", () => assert.deepEqual(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]));
test("chunk keeps the remainder", () => assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]));
test("chunk of empty is empty", () => assert.deepEqual(chunk([], 3), []));
test("size bigger than the array", () => assert.equal(chunk([1], 9).length, 1));
`,
min:4,
ck:[['has at least 3 of your own test(...) cases',c=>(c.match(/\btest\s*\(/g)||[]).length>=3,'n'],['uses assert in at least 3 places',c=>(c.match(/\bassert\.\w+\s*\(/g)||[]).length>=3,'n'],['no test failed (no failing lines in the output)',(c,o)=>!/✖|not ok|# fail [1-9]|failing/.test(o)&&/✔|ok \d|# pass [1-9]/.test(o),'f']],
test:r`
t('chunk splits evenly',()=>chunk([1,2,3,4],2),[[1,2],[3,4]])
t('chunk keeps the remainder',()=>chunk([1,2,3,4,5],2),[[1,2],[3,4],[5]])
t('chunk of an empty array',()=>chunk([],3),[])
t('chunk with size 1',()=>chunk([1,2,3],1),[[1],[2],[3]])
t('chunk with a size bigger than the array',()=>chunk([1,2],5),[[1,2]])`,
hint:'The loop condition i < arr.length - 1 skips a final single element. Write a test with 5 items and size 2 first; it fails. Then change the condition to i < arr.length.',
build:'Write 3 tests for chunk, watch one fail, fix the loop, and keep the tests.'});

X({id:'jsx11',lv:'a',t:'URL, hashing and Buffer',file:'url_crypto.js',
x:r`<p>Parse addresses with the <code>URL</code> class, never with string slicing: <code>u.hostname</code>, <code>u.pathname</code>, <code>u.searchParams.get("page")</code>, and <code>searchParams.set</code> handles encoding for you. <code>node:crypto</code> has <code>createHash("sha256")</code> for fingerprints and <code>randomUUID()</code> for ids. A <code>Buffer</code> holds raw bytes (<code>Buffer.from("hi").toString("base64")</code>). <strong>Security rule:</strong> when redirecting to a user-supplied address, check the protocol and host against an allow-list, or attackers can send your users anywhere.</p>`,
tr:r`Add <code>withParams(url, params)</code> (set each parameter, return the new address), <code>sha256(text)</code> (hex) and <code>isSafeRedirect(url, host)</code> (true only for an https address on exactly that host).`,
c:r`
const crypto = require("node:crypto");

const u = new URL("https://shop.dev/items?sort=price&page=2#top");
console.log(u.hostname, u.pathname, u.searchParams.get("page"), u.hash);
u.searchParams.set("page", "3");
u.searchParams.append("tag", "a b");
console.log(u.href);

console.log(crypto.createHash("sha256").update("hello").digest("hex").slice(0, 16));
console.log(crypto.randomUUID().length, Buffer.from("héllo").length);
console.log(Buffer.from("hi").toString("base64"));
`,
q:['Why validate a redirect address before sending users there?',['Browsers require it','An attacker could make your site send users to a malicious page','It is faster'],1,'This is called an open redirect and is a common vulnerability.'],
sol:r`
const crypto = require("node:crypto");

const u = new URL("https://shop.dev/items?sort=price&page=2#top");
console.log(u.hostname, u.pathname, u.searchParams.get("page"), u.hash);
u.searchParams.set("page", "3");
u.searchParams.append("tag", "a b");
console.log(u.href);

console.log(crypto.createHash("sha256").update("hello").digest("hex").slice(0, 16));
console.log(crypto.randomUUID().length, Buffer.from("héllo").length);
console.log(Buffer.from("hi").toString("base64"));

function withParams(url, params) {
  const next = new URL(url);
  for (const [k, v] of Object.entries(params)) next.searchParams.set(k, v);
  return next.href;
}
function sha256(text) {
  return crypto.createHash("sha256").update(text).digest("hex");
}
function isSafeRedirect(url, host) {
  try {
    const next = new URL(url);
    return next.protocol === "https:" && next.hostname === host;
  } catch {
    return false;
  }
}
`,
ck:[['defines withParams, sha256 and isSafeRedirect',c=>/withParams/.test(c)&&/sha256/.test(c)&&/isSafeRedirect/.test(c)],['uses URL and searchParams in your new code',c=>/new\s+URL/.test(c)&&/searchParams/.test(c),'n'],['uses createHash and try/catch in your new code',c=>/createHash/.test(c)&&/catch/.test(c),'n']],
test:r`
t('withParams replaces and adds parameters',()=>withParams("https://a.dev/x?p=1",{p:2,q:"a b"}),"https://a.dev/x?p=2&q=a+b")
t('sha256 of hello',()=>sha256("hello").slice(0,16),"2cf24dba5fb0a30e")
t('sha256 of the empty string',()=>sha256(""),"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855")
t('same https host is safe',()=>isSafeRedirect("https://a.dev/next","a.dev"),true)
t('another host is not safe',()=>isSafeRedirect("https://evil.com/","a.dev"),false)
t('a lookalike host is not safe',()=>isSafeRedirect("https://a.dev.evil.com/","a.dev"),false)
t('javascript: addresses are not safe',()=>isSafeRedirect("javascript:alert(1)","a.dev"),false)
t('plain http is not safe',()=>isSafeRedirect("http://a.dev/","a.dev"),false)
t('text that is not a URL is not safe',()=>isSafeRedirect("not a url","a.dev"),false)`,
hint:'withParams: const next = new URL(url); next.searchParams.set(k, v) for each entry; return next.href. isSafeRedirect: try { const u = new URL(url); return u.protocol === "https:" && u.hostname === host } catch { return false }.',
build:'Write the three functions. Hash a password-like string and explain why real passwords need a slower, salted hash.'});

X({id:'jsx12',lv:'a',t:'npm and package.json',nocode:true,
x:r`<p>Everything so far was built in. The rest of the ecosystem lives on <strong>npm</strong>. <code>npm init -y</code> creates <code>package.json</code>, which lists your project and its dependencies. <code>npm install dayjs</code> downloads a package into <code>node_modules</code> and records it; commit <code>package.json</code> and <code>package-lock.json</code> but <strong>never</strong> <code>node_modules</code> (add it to <code>.gitignore</code>). Anyone can rebuild your setup with <code>npm install</code>. <code>"scripts": { "start": "node app.js" }</code> gives you <code>npm start</code>.</p><p>Packages worth knowing next: <code>express</code> (web servers), <code>vitest</code> or <code>jest</code> (tests), <code>zod</code> (validation), <code>eslint</code> and <code>prettier</code> (code quality).</p>`,
tr:'',c:'',
q:['Which folder should you never commit to Git?',['src','node_modules','tests'],1,'It can be rebuilt from <code>package.json</code> with <code>npm install</code>, and it is huge.'],
ck:[['shows npm init or a package.json',/npm\s+init|package\.json/i],['shows npm installing a package',/npm\s+(install|i)\b|added \d+ packages?/i],['shows a script using the package and its output (node something.js)',/node\s+\S+\.js/i],['has at least 6 lines of real terminal text',c=>c.split('\n').filter(s=>s.trim()).length>=6]],
proof:'Paste what your terminal printed (no screenshots). Include npm init, npm install dayjs and running your script with node.',
hint:'In an empty folder: npm init -y, npm install dayjs, create app.js with const dayjs = require("dayjs"); console.log(dayjs().format("YYYY-MM-DD")), then run node app.js. Copy the terminal text into the box.',
build:'Create a project with npm init, install dayjs, print today\'s date with it, and paste the terminal text.'});

