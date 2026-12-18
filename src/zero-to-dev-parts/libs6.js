/* ===================== batch 6: Start here, Algorithms, Job toolkit and Build lab optional lessons ===================== */

/* ---------- Start here (JavaScript) ---------- */
X({id:'stx1',lv:'b',t:'Reading error messages',run:'js',file:'errors.js',
x:r`<p>An error message is the computer telling you exactly what went wrong, and most beginners skip it. Read it in this order: the <strong>name</strong> (<code>ReferenceError</code>, <code>TypeError</code>, <code>SyntaxError</code>) tells you the kind of problem, the <strong>message</strong> tells you the detail, and the <strong>line number</strong> tells you where to look. <code>ReferenceError: total is not defined</code> means you used a name that does not exist (a typo, or you forgot to create it). <code>TypeError: n is not a function</code> means you tried to call something that is not a function. <code>Cannot read properties of undefined (reading 'city')</code> means the thing in front of the dot is <code>undefined</code>. A <code>try</code>/<code>catch</code> lets your program handle an error instead of stopping.</p>`,
tr:r`Add <code>describeError(fn)</code> (call <code>fn</code>; return <code>"Name: message"</code> if it throws, or <code>"no error"</code>) and <code>safeCity(user)</code> (return <code>user.address.city</code>, or <code>"unknown"</code> when any part is missing, without throwing; <code>?.</code> helps).`,
c:r`
function show(label, fn) {
  try {
    fn();
    console.log(label + ": ok");
  } catch (e) {
    console.log(label + ": " + e.name + " - " + e.message);
  }
}

show("fine", () => 1 + 1);
show("missing name", () => console.log(total));
show("not a function", () => { const n = 5; n(); });
show("nothing inside", () => { const user = {}; return user.address.city; });
show("constant", () => { const x = 1; x = 2; });
`,
o:r`
fine: ok
missing name: ReferenceError - total is not defined
not a function: TypeError - n is not a function
nothing inside: TypeError - Cannot read properties of undefined (reading 'city')
constant: TypeError - Assignment to constant variable.
`,
q:['What does <code>TypeError: Cannot read properties of undefined (reading \'city\')</code> usually mean?',['The word "city" is misspelled','The value before <code>.city</code> is undefined','The file is missing'],1,'Something earlier in the chain (like <code>user.address</code>) did not exist. Check what is undefined, not the property.'],
sol:r`
function show(label, fn) {
  try {
    fn();
    console.log(label + ": ok");
  } catch (e) {
    console.log(label + ": " + e.name + " - " + e.message);
  }
}

show("fine", () => 1 + 1);
show("missing name", () => console.log(total));
show("not a function", () => { const n = 5; n(); });
show("nothing inside", () => { const user = {}; return user.address.city; });
show("constant", () => { const x = 1; x = 2; });

function describeError(fn) {
  try {
    fn();
    return "no error";
  } catch (e) {
    return e.name + ": " + e.message;
  }
}

function safeCity(user) {
  return user?.address?.city ?? "unknown";
}
`,
ck:[['defines describeError and safeCity',c=>/function\s+describeError\s*\(/.test(c)&&/function\s+safeCity\s*\(/.test(c)],['uses try and catch in your new code',c=>/try\s*\{/.test(c)&&/catch\s*\(/.test(c),'n']],
test:r`
t('describeError names the error',()=>describeError(()=>{throw new RangeError("too big")}),"RangeError: too big")
t('describeError says no error',()=>describeError(()=>5),"no error")
t('describeError catches built-in errors',()=>describeError(()=>null.x).startsWith("TypeError"),true)
t('safeCity reads a city',()=>safeCity({address:{city:"Oslo"}}),"Oslo")
t('safeCity with no address',()=>safeCity({}),"unknown")
t('safeCity with null',()=>safeCity(null),"unknown")`,
hint:'describeError: try { fn(); return "no error"; } catch (e) { return e.name + ": " + e.message; }. safeCity: user?.address?.city ?? "unknown".',
build:'Write both functions. Then break your own code on purpose five different ways and read each message.'});

X({id:'stx2',lv:'b',t:'Lists and objects: storing many things',run:'js',file:'collections.js',
x:r`<p>One variable can hold many values. A <strong>list</strong> (array) is an ordered row: <code>[72, 95, 88]</code>. Counting starts at <strong>0</strong>, so the first item is <code>scores[0]</code> and the last is <code>scores[scores.length - 1]</code>. <code>push</code> adds to the end, <code>map</code> makes a new list by changing every item, <code>filter</code> keeps the items that pass a test. An <strong>object</strong> is a set of named values: <code>{ name: "Ada", age: 36 }</code>, read with <code>person.name</code> or <code>person["name"]</code>. Use a list when order matters and the items are alike; use an object when each value has a name. You can combine them: a list of objects is how most real data looks.</p>`,
tr:r`Add <code>longest(words)</code> (the first longest word, <code>""</code> for an empty list), <code>countLetters(text)</code> (an object with how often each letter appears, lower-cased, letters only) and <code>unique(list)</code> (the same list without repeats, first occurrences kept in order).`,
c:r`
const scores = [72, 95, 88];
scores.push(60);
console.log(scores.length, scores[0], scores[scores.length - 1]);
console.log(scores.map(s => s + 5));
console.log(scores.filter(s => s >= 80));

const person = { name: "Ada", age: 36 };
person.city = "London";
console.log(person.name, person["city"], "age" in person);
for (const key of Object.keys(person)) {
  console.log(key + "=" + person[key]);
}

const inventory = { apples: 3, pears: 0 };
inventory.apples += 2;
console.log(inventory);
`,
o:r`
4 72 60
[77,100,93,65]
[95,88]
Ada London true
name=Ada
age=36
city=London
{"apples":5,"pears":0}
`,
q:['What is <code>list[list.length - 1]</code>?',['The first item','The last item','An error'],1,'A list of 4 items has positions 0 to 3, so <code>length - 1</code> is the last position.'],
sol:r`
const scores = [72, 95, 88];
scores.push(60);
console.log(scores.length, scores[0], scores[scores.length - 1]);
console.log(scores.map(s => s + 5));
console.log(scores.filter(s => s >= 80));

const person = { name: "Ada", age: 36 };
person.city = "London";
console.log(person.name, person["city"], "age" in person);
for (const key of Object.keys(person)) {
  console.log(key + "=" + person[key]);
}

const inventory = { apples: 3, pears: 0 };
inventory.apples += 2;
console.log(inventory);

function longest(words) {
  let best = "";
  for (const w of words) {
    if (w.length > best.length) best = w;
  }
  return best;
}

function countLetters(text) {
  const counts = {};
  for (const ch of text.toLowerCase()) {
    if (ch >= "a" && ch <= "z") {
      counts[ch] = (counts[ch] || 0) + 1;
    }
  }
  return counts;
}

function unique(list) {
  const out = [];
  for (const item of list) {
    if (!out.includes(item)) out.push(item);
  }
  return out;
}
`,
ck:[['defines longest, countLetters and unique',c=>/function\s+longest\s*\(/.test(c)&&/function\s+countLetters\s*\(/.test(c)&&/function\s+unique\s*\(/.test(c)],['loops over the data in your new code',/\bfor\s*\(|\.forEach|\.reduce/,'n']],
test:r`
t('longest picks the longest word',()=>longest(["a","abc","ab"]),"abc")
t('longest keeps the first on a tie',()=>longest(["ab","cd"]),"ab")
t('longest of an empty list',()=>longest([]),"")
t('countLetters counts letters',()=>countLetters("Hello"),{h:1,e:1,l:2,o:1})
t('countLetters ignores spaces and punctuation',()=>countLetters("a, b! A"),{a:2,b:1})
t('countLetters of an empty string',()=>countLetters(""),{})
t('unique removes repeats',()=>unique([3,1,3,2,1]),[3,1,2])
t('unique of an empty list',()=>unique([]),[])`,
hint:'longest: keep the best so far and replace it only when a word is strictly longer. countLetters: an object; for each letter do counts[ch] = (counts[ch] || 0) + 1. unique: push an item only if the new list does not include it yet.',
build:'Write the three functions. Try them on a sentence from a book.'});

X({id:'stx3',lv:'b',t:'Text: working with strings',run:'js',file:'text.js',
x:r`<p>Text is called a <strong>string</strong>. It has a <code>length</code>, you can read one character with <code>text[0]</code> or take a piece with <code>text.slice(1, 3)</code> (from position 1 up to, but not including, 3). Strings never change: <code>trim()</code>, <code>toUpperCase()</code>, <code>replaceAll()</code> give you a <em>new</em> string. <code>split("-")</code> cuts a string into a list and <code>join("+")</code> glues a list into a string. Put values inside text with a <strong>template string</strong>: <code>‵§{name} has §{n * 2} items‵</code> (backticks). Careful: <code>"5" + 1</code> is the text <code>"51"</code>, but <code>"5" - 1</code> is the number 4. Convert on purpose with <code>Number("5")</code>.</p>`,
tr:r`Add <code>reverseString(s)</code>, <code>isPalindrome(s)</code> (ignore upper/lower case, spaces and punctuation), <code>capitalizeWords(s)</code> ("hello wORLD" gives "Hello World") and <code>countVowels(s)</code>.`,
c:r`
const s = "  Hello, World  ";
console.log(s.length, s.trim().length);
console.log(s.trim().toUpperCase(), s.trim().toLowerCase());
console.log("Hello".charAt(1), "Hello"[4], "Hello".slice(1, 3), "Hello".indexOf("l"));
console.log("a-b-c".split("-"), ["x", "y"].join("+"));
console.log("banana".replaceAll("a", "o"), "abc".includes("bc"), "abc".startsWith("a"));

const name = "Ada", n = 3;
console.log(‵§{name} has §{n * 2} items‵);
console.log("5" + 1, "5" - 1, Number("5") + 1);
`,
o:r`
16 12
HELLO, WORLD hello, world
e o el 2
["a","b","c"] x+y
bonono true true
Ada has 6 items
51 4 6
`,
q:['What is <code>"5" + 1</code> in JavaScript?',['6','"51" (text)','An error'],1,'With text on one side, <code>+</code> glues. <code>-</code> only works on numbers, so <code>"5" - 1</code> is 4.'],
sol:r`
const s = "  Hello, World  ";
console.log(s.length, s.trim().length);
console.log(s.trim().toUpperCase(), s.trim().toLowerCase());
console.log("Hello".charAt(1), "Hello"[4], "Hello".slice(1, 3), "Hello".indexOf("l"));
console.log("a-b-c".split("-"), ["x", "y"].join("+"));
console.log("banana".replaceAll("a", "o"), "abc".includes("bc"), "abc".startsWith("a"));

const name = "Ada", n = 3;
console.log(‵§{name} has §{n * 2} items‵);
console.log("5" + 1, "5" - 1, Number("5") + 1);

function reverseString(s) {
  return s.split("").reverse().join("");
}

function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === reverseString(clean);
}

function capitalizeWords(s) {
  return s
    .split(" ")
    .filter(w => w.length > 0)
    .map(w => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

function countVowels(s) {
  let count = 0;
  for (const ch of s.toLowerCase()) {
    if ("aeiou".includes(ch)) count++;
  }
  return count;
}
`,
ck:[['defines the four functions',c=>/function\s+reverseString\s*\(/.test(c)&&/function\s+isPalindrome\s*\(/.test(c)&&/function\s+capitalizeWords\s*\(/.test(c)&&/function\s+countVowels\s*\(/.test(c)]],
test:r`
t('reverseString',()=>reverseString("abc"),"cba")
t('reverseString of empty',()=>reverseString(""),"")
t('isPalindrome ignores case and punctuation',()=>isPalindrome("A man, a plan, a canal: Panama"),true)
t('isPalindrome says no',()=>isPalindrome("hello"),false)
t('isPalindrome of empty',()=>isPalindrome(""),true)
t('capitalizeWords fixes case',()=>capitalizeWords("hello wORLD"),"Hello World")
t('capitalizeWords handles extra spaces',()=>capitalizeWords("  a  b "),"A B")
t('countVowels counts',()=>countVowels("Banana"),3)
t('countVowels of rhythm',()=>countVowels("rhythm"),0)`,
hint:'reverseString: split into letters, reverse, join. isPalindrome: lower-case, remove everything except letters and digits with replace(/[^a-z0-9]/g, ""), compare with its reverse. capitalizeWords: split on spaces, fix each word, join.',
build:'Write the four functions. Check them with your own name and a sentence you like.'});

X({id:'stx4',lv:'b',t:'Debugging: find the bug and fix it',run:'js',file:'debugging.js',min:2,
x:r`<p>Every programmer writes bugs; good ones find them fast. A method that works: (1) <strong>Reproduce</strong> it: find an input that fails. (2) <strong>Read</strong> the code and say out loud what each line does. (3) <strong>Look</strong> at the real values with <code>console.log</code> inside the loop. (4) <strong>Change one thing</strong>, run again. Three bugs you will meet again and again: an <strong>off-by-one</strong> in a loop (<code>&lt;=</code> instead of <code>&lt;</code>), a <strong>wrong starting value</strong> (starting a "largest" search at 0 fails for negative numbers), and a <strong>wrong comparison</strong> (the text <code>"The"</code> is not equal to <code>"the"</code>). Each function below has one of them. Run the code, see what is wrong, fix it.</p>`,
tr:r`Fix <code>average</code>, <code>largest</code> and <code>countWord</code> so they do what their comments say, including for empty lists.`,
c:r`
// Each function has a bug. Read the comment, run the code, find the bug, fix it.

// Returns the average of the numbers (0 for an empty list).
function average(nums) {
  let total = 0;
  for (let i = 0; i <= nums.length; i++) {
    total += nums[i];
  }
  return total / nums.length;
}

// Returns the largest number (undefined for an empty list).
function largest(nums) {
  let best = 0;
  for (const n of nums) {
    if (n > best) best = n;
  }
  return best;
}

// Counts how often the word appears in the text (whole words, ignoring case).
function countWord(text, word) {
  let count = 0;
  for (const w of text.split(" ")) {
    if (w == word) count++;
  }
  return count;
}

console.log(average([2, 4, 6]), largest([-5, -2, -9]), countWord("the cat The hat", "the"));
`,
o:r`
NaN 0 1
`,
q:['Why does a "largest number" function that starts with <code>best = 0</code> fail?',['0 is not a number','If every number is negative, 0 wins even though it is not in the list','It is too slow'],1,'Start from the first item of the list instead, and handle the empty list separately.'],
sol:r`
// Each function has a bug. Read the comment, run the code, find the bug, fix it.

// Returns the average of the numbers (0 for an empty list).
function average(nums) {
  if (nums.length === 0) return 0;
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }
  return total / nums.length;
}

// Returns the largest number (undefined for an empty list).
function largest(nums) {
  if (nums.length === 0) return undefined;
  let best = nums[0];
  for (const n of nums) {
    if (n > best) best = n;
  }
  return best;
}

// Counts how often the word appears in the text (whole words, ignoring case).
function countWord(text, word) {
  let count = 0;
  for (const w of text.split(" ")) {
    if (w.toLowerCase() === word.toLowerCase()) count++;
  }
  return count;
}

console.log(average([2, 4, 6]), largest([-5, -2, -9]), countWord("the cat The hat", "the"));
`,
ck:[['still has average, largest and countWord',c=>/function\s+average/.test(c)&&/function\s+largest/.test(c)&&/function\s+countWord/.test(c)]],
test:r`
t('average of 2, 4, 6',()=>average([2,4,6]),4)
t('average of an empty list',()=>average([]),0)
t('average of one number',()=>average([7]),7)
t('largest of negatives',()=>largest([-5,-2,-9]),-2)
t('largest of an empty list',()=>largest([]),undefined)
t('largest of positives',()=>largest([3,9,4]),9)
t('countWord ignores case',()=>countWord("the cat The hat","the"),2)
t('countWord finds nothing',()=>countWord("a b","c"),0)`,
hint:'average: loop while i < nums.length, and return 0 first when the list is empty. largest: start with nums[0], return undefined first for an empty list. countWord: compare w.toLowerCase() with word.toLowerCase().',
build:'Fix the three functions. Then write a fourth buggy function for a friend to fix.'});

/* ---------- Algorithms (Python) ---------- */
X({id:'alx1',lv:'i',t:'Two pointers and sliding windows',file:'two_pointers.py',
x:r`<p>Many "look at a list" problems look like O(n²) (try every pair) but are O(n) with a trick. <strong>Two pointers</strong>: keep one index at each end of a <em>sorted</em> list and move them towards each other: if the pair is too small move the left one right, if too big move the right one left. <strong>Sliding window</strong>: keep a window of consecutive items and update its total by adding the new item and dropping the old one, instead of re-adding everything. For "longest part without a repeat" the window grows on the right and shrinks on the left whenever the rule breaks. Both visit each item a constant number of times: O(n).</p>`,
tr:r`Add <code>longest_unique(s)</code> (length of the longest substring with no repeated character), <code>min_subarray_len(target, nums)</code> (smallest number of consecutive positive numbers with a sum of at least <code>target</code>, 0 if impossible) and <code>is_palindrome(s)</code> using two pointers (ignore case and non-alphanumeric characters).`,
c:r`
def two_sum_sorted(nums, target):
    """nums is sorted. Return (i, j) with nums[i] + nums[j] == target, or None."""
    i, j = 0, len(nums) - 1
    while i < j:
        s = nums[i] + nums[j]
        if s == target:
            return (i, j)
        if s < target:
            i += 1
        else:
            j -= 1
    return None

def best_window_sum(nums, k):
    """Largest sum of any k consecutive numbers."""
    window = sum(nums[:k])
    best = window
    for end in range(k, len(nums)):
        window += nums[end] - nums[end - k]
        best = max(best, window)
    return best

print(two_sum_sorted([1, 3, 4, 6, 9], 10))
print(best_window_sum([2, 1, 5, 1, 3, 2], 3))
`,
o:r`
(0, 4)
9
`,
q:['Why is the sliding-window sum O(n) and not O(n·k)?',['It sorts the list first','Each step adds one new item and drops one old item instead of re-adding k items','It uses recursion'],1,'Updating the total by two numbers per step is constant work, so the whole pass is linear.'],
sol:r`
def two_sum_sorted(nums, target):
    """nums is sorted. Return (i, j) with nums[i] + nums[j] == target, or None."""
    i, j = 0, len(nums) - 1
    while i < j:
        s = nums[i] + nums[j]
        if s == target:
            return (i, j)
        if s < target:
            i += 1
        else:
            j -= 1
    return None

def best_window_sum(nums, k):
    """Largest sum of any k consecutive numbers."""
    window = sum(nums[:k])
    best = window
    for end in range(k, len(nums)):
        window += nums[end] - nums[end - k]
        best = max(best, window)
    return best

print(two_sum_sorted([1, 3, 4, 6, 9], 10))
print(best_window_sum([2, 1, 5, 1, 3, 2], 3))

def longest_unique(s):
    last = {}
    start = 0
    best = 0
    for i, ch in enumerate(s):
        if ch in last and last[ch] >= start:
            start = last[ch] + 1
        last[ch] = i
        best = max(best, i - start + 1)
    return best

def min_subarray_len(target, nums):
    best = 0
    total = 0
    left = 0
    for right, value in enumerate(nums):
        total += value
        while total >= target:
            length = right - left + 1
            best = length if best == 0 else min(best, length)
            total -= nums[left]
            left += 1
    return best

def is_palindrome(s):
    i, j = 0, len(s) - 1
    while i < j:
        if not s[i].isalnum():
            i += 1
        elif not s[j].isalnum():
            j -= 1
        else:
            if s[i].lower() != s[j].lower():
                return False
            i += 1
            j -= 1
    return True
`,
ck:[['defines longest_unique, min_subarray_len and is_palindrome',c=>/def\s+longest_unique\s*\(/.test(c)&&/def\s+min_subarray_len\s*\(/.test(c)&&/def\s+is_palindrome\s*\(/.test(c)],['uses two index variables (left/right or i/j) in a while or for loop',/\bwhile\b|\bfor\b/,'n']],
test:r`
t('longest_unique abcabcbb',lambda:longest_unique("abcabcbb"),3)
t('longest_unique bbbb',lambda:longest_unique("bbbb"),1)
t('longest_unique empty',lambda:longest_unique(""),0)
t('longest_unique pwwkew',lambda:longest_unique("pwwkew"),3)
t('longest_unique abba',lambda:longest_unique("abba"),2)
t('min_subarray_len 7',lambda:min_subarray_len(7,[2,3,1,2,4,3]),2)
t('min_subarray_len impossible',lambda:min_subarray_len(100,[1,2]),0)
t('min_subarray_len one item',lambda:min_subarray_len(4,[1,4,4]),1)
t('is_palindrome sentence',lambda:is_palindrome("A man, a plan, a canal: Panama"),True)
t('is_palindrome no',lambda:is_palindrome("race a car"),False)
t('is_palindrome empty',lambda:is_palindrome(""),True)`,
hint:'longest_unique: remember the last index of every character; when a character repeats inside the window move start to just after its last position. min_subarray_len: grow right, and while total >= target shrink from the left while recording the length.',
build:'Write the three functions. Try to explain in one sentence why each is O(n).'});

X({id:'alx2',lv:'i',t:'Heaps and priority queues (heapq)',file:'heaps.py',
x:r`<p>A <strong>heap</strong> is a list arranged so the <em>smallest</em> item is always at position 0, and adding or removing an item costs only O(log n). That makes it the tool for "give me the next smallest/most urgent thing" (a <strong>priority queue</strong>). In Python: <code>heapq.heappush(h, x)</code>, <code>heapq.heappop(h)</code> (removes the smallest), <code>h[0]</code> peeks. For the <em>largest</em>, push negated values. Tuples compare element by element, so <code>(priority, name)</code> works. <code>heapq.nsmallest(k, items)</code>, <code>nlargest</code> and <code>heapq.merge</code> are ready-made. <code>collections.Counter(...).most_common(k)</code> finds frequent items. Finding the k smallest of n items with a heap takes O(n log k), better than sorting everything when k is small.</p>`,
tr:r`Add <code>k_smallest(nums, k)</code> (ascending, using a heap), <code>merge_sorted(lists)</code> (merge many sorted lists into one sorted list with a heap of (value, list index, position)) and <code>top_k_frequent(words, k)</code> (most frequent first; ties alphabetical).`,
c:r`
import heapq
from collections import Counter

nums = [5, 1, 8, 3, 2]
heap = []
for n in nums:
    heapq.heappush(heap, n)
print(heapq.heappop(heap), heapq.heappop(heap), heap[0])
print(heapq.nsmallest(2, nums), heapq.nlargest(2, nums))

jobs = [(2, "write"), (1, "plan"), (3, "ship")]
heapq.heapify(jobs)
print(heapq.heappop(jobs)[1])
print(Counter("mississippi").most_common(2))
`,
o:r`
1 2 3
[1, 2] [8, 5]
plan
[('i', 4), ('s', 4)]
`,
q:['What does <code>heap[0]</code> give you in a <code>heapq</code> list?',['The largest item','The smallest item','The first item that was added'],1,'Python\'s heapq is a min-heap. Push negative numbers to get a max-heap.'],
sol:r`
import heapq
from collections import Counter

nums = [5, 1, 8, 3, 2]
heap = []
for n in nums:
    heapq.heappush(heap, n)
print(heapq.heappop(heap), heapq.heappop(heap), heap[0])
print(heapq.nsmallest(2, nums), heapq.nlargest(2, nums))

jobs = [(2, "write"), (1, "plan"), (3, "ship")]
heapq.heapify(jobs)
print(heapq.heappop(jobs)[1])
print(Counter("mississippi").most_common(2))

def k_smallest(nums, k):
    h = list(nums)
    heapq.heapify(h)
    return [heapq.heappop(h) for _ in range(min(k, len(h)))]

def merge_sorted(lists):
    h = []
    for li, items in enumerate(lists):
        if items:
            h.append((items[0], li, 0))
    heapq.heapify(h)
    out = []
    while h:
        value, li, pos = heapq.heappop(h)
        out.append(value)
        if pos + 1 < len(lists[li]):
            heapq.heappush(h, (lists[li][pos + 1], li, pos + 1))
    return out

def top_k_frequent(words, k):
    counts = Counter(words)
    ordered = sorted(counts, key=lambda w: (-counts[w], w))
    return ordered[:k]
`,
ck:[['defines k_smallest, merge_sorted and top_k_frequent',c=>/def\s+k_smallest\s*\(/.test(c)&&/def\s+merge_sorted\s*\(/.test(c)&&/def\s+top_k_frequent\s*\(/.test(c)],['uses heappush, heappop or heapify in your new code',/heappush|heappop|heapify/,'n']],
test:r`
t('k_smallest',lambda:k_smallest([5,1,8,3,2],3),[1,2,3])
t('k_smallest with k larger than the list',lambda:k_smallest([1],5),[1])
t('k_smallest of empty',lambda:k_smallest([],2),[])
t('merge_sorted three lists',lambda:merge_sorted([[1,4,7],[2,5],[3,6,8]]),[1,2,3,4,5,6,7,8])
t('merge_sorted with an empty list',lambda:merge_sorted([[],[1]]),[1])
t('merge_sorted of nothing',lambda:merge_sorted([]),[])
t('merge_sorted keeps duplicates',lambda:merge_sorted([[1,1],[1]]),[1,1,1])
t('top_k_frequent',lambda:top_k_frequent(["a","b","a","c","b","a"],2),["a","b"])
t('top_k_frequent breaks ties alphabetically',lambda:top_k_frequent(["b","a","c","c"],2),["c","a"])`,
hint:'k_smallest: heapify a copy and pop k times. merge_sorted: heap of (value, list index, position); pop the smallest, push the next item from the same list. top_k_frequent: Counter, then sort with key=lambda w: (-counts[w], w).',
build:'Write the three functions. Time k_smallest against sorted(nums)[:k] on a million numbers.'});

X({id:'alx3',lv:'a',t:'Backtracking: subsets, permutations and N-Queens',file:'backtracking.py',
x:r`<p><strong>Backtracking</strong> builds an answer one choice at a time, and <em>undoes</em> the last choice to try the next one. The template: <code>go(partial)</code>: if the partial answer is complete, save a copy; otherwise for each possible next choice: make it, call <code>go</code>, undo it. Prune early: if a choice already breaks a rule (two queens attack each other), do not explore it. It is a depth-first search over a tree of choices; the tree is huge (n! permutations), so pruning is what makes it usable. Always append a <strong>copy</strong> (<code>path[:]</code>) when saving, otherwise every saved answer changes when you undo.</p>`,
tr:r`Add <code>permutations(items)</code> (list of lists, in the order you get by trying unused items left to right), <code>combination_sum(candidates, target)</code> (every list of numbers from <code>candidates</code>, each usable any number of times, that adds up to <code>target</code>; each list in non-decreasing order; return them sorted) and <code>n_queens(n)</code> (how many ways to place n queens on an n by n board with no two attacking).`,
c:r`
def subsets(nums):
    result = []

    def go(start, path):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            go(i + 1, path)
            path.pop()

    go(0, [])
    return result

print(subsets([1, 2, 3]))
print(len(subsets(list(range(5)))))
`,
o:r`
[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
32
`,
q:['Why save <code>path[:]</code> instead of <code>path</code>?',['It is shorter','You save a copy; otherwise later undo steps change the saved answer','It sorts the path'],1,'<code>path</code> is one list that keeps changing. A saved reference would show the final (empty) state for every answer.'],
sol:r`
def subsets(nums):
    result = []

    def go(start, path):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            go(i + 1, path)
            path.pop()

    go(0, [])
    return result

print(subsets([1, 2, 3]))
print(len(subsets(list(range(5)))))

def permutations(items):
    result = []
    used = [False] * len(items)

    def go(path):
        if len(path) == len(items):
            result.append(path[:])
            return
        for i in range(len(items)):
            if used[i]:
                continue
            used[i] = True
            path.append(items[i])
            go(path)
            path.pop()
            used[i] = False

    go([])
    return result

def combination_sum(candidates, target):
    nums = sorted(set(candidates))
    result = []

    def go(start, path, remaining):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(nums)):
            if nums[i] > remaining:
                break
            path.append(nums[i])
            go(i, path, remaining - nums[i])
            path.pop()

    go(0, [], target)
    return sorted(result)

def n_queens(n):
    cols, diag1, diag2 = set(), set(), set()

    def place(row):
        if row == n:
            return 1
        total = 0
        for c in range(n):
            if c in cols or (row - c) in diag1 or (row + c) in diag2:
                continue
            cols.add(c); diag1.add(row - c); diag2.add(row + c)
            total += place(row + 1)
            cols.remove(c); diag1.remove(row - c); diag2.remove(row + c)
        return total

    return place(0)
`,
ck:[['defines permutations, combination_sum and n_queens',c=>/def\s+permutations\s*\(/.test(c)&&/def\s+combination_sum\s*\(/.test(c)&&/def\s+n_queens\s*\(/.test(c)],['undoes a choice (pop, remove or discard) after the recursive call',/\.pop\s*\(|\.remove\s*\(|\.discard\s*\(/,'n'],['saves a copy of the path (path[:], list(path) or tuple)',/\[:\]|list\s*\(\s*\w+\s*\)|\.copy\s*\(/,'n']],
test:r`
t('permutations of 3',lambda:permutations([1,2,3]),[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]])
t('permutations of nothing',lambda:permutations([]),[[]])
t('permutations of 4 has 24',lambda:len(permutations([1,2,3,4])),24)
t('combination_sum 2 3 6 7',lambda:combination_sum([2,3,6,7],7),[[2,2,3],[7]])
t('combination_sum impossible',lambda:combination_sum([2],1),[])
t('combination_sum reuses numbers',lambda:combination_sum([2,3,5],8),[[2,2,2,2],[2,3,3],[3,5]])
t('n_queens 1',lambda:n_queens(1),1)
t('n_queens 4',lambda:n_queens(4),2)
t('n_queens 6',lambda:n_queens(6),4)
t('n_queens 8',lambda:n_queens(8),92)`,
hint:'permutations: a used[] list; for each unused index add it, recurse, remove it. combination_sum: recurse with start index i (not i + 1, numbers can repeat) and the remaining amount; stop when it is 0 or the number is too big. n_queens: place row by row; track used columns and both diagonals (row - col and row + col).',
build:'Write the three functions. Count how many recursive calls n_queens(8) makes with and without pruning.'});

X({id:'alx4',lv:'a',t:'Tries and union-find',file:'trie_unionfind.py',
x:r`<p>A <strong>trie</strong> (prefix tree) stores words letter by letter, so words with the same start share a path. Looking up a word or a prefix costs one step per letter, independent of how many words are stored: the idea behind autocomplete. Here each node is a dict, and a special key marks "a word ends here". <strong>Union-find</strong> (disjoint set) keeps track of which items are in the same group. <code>find(x)</code> returns the group's representative; <code>union(a, b)</code> merges two groups. With <em>path compression</em> (point every visited item directly at the root) both operations are almost O(1). It answers "are these two connected?" and "how many groups?" for networks, friends, and grid islands.</p>`,
tr:r`Add <code>autocomplete(trie, prefix)</code> (all stored words that start with the prefix, sorted), a class <code>UnionFind(n)</code> with <code>find(x)</code>, <code>union(a, b)</code> (returns True if it merged two different groups, False if already together) and the attribute <code>groups</code> (current number of groups), and <code>count_groups(n, pairs)</code> that uses it.`,
c:r`
class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True

    def _find(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node:
                return None
            node = node[ch]
        return node

    def search(self, word):
        node = self._find(word)
        return bool(node and "$" in node)

    def starts_with(self, prefix):
        return self._find(prefix) is not None

trie = Trie()
for w in ["car", "card", "care", "dog"]:
    trie.insert(w)
print(trie.search("car"), trie.search("ca"), trie.starts_with("ca"), trie.starts_with("cat"))
`,
o:r`
True False True False
`,
q:['What is the main advantage of a trie for autocomplete?',['It uses no memory','Finding a prefix costs one step per letter, no matter how many words are stored','It keeps words sorted by length'],1,'Lookup time depends on the length of the prefix, not on the size of the dictionary.'],
sol:r`
class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True

    def _find(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node:
                return None
            node = node[ch]
        return node

    def search(self, word):
        node = self._find(word)
        return bool(node and "$" in node)

    def starts_with(self, prefix):
        return self._find(prefix) is not None

trie = Trie()
for w in ["car", "card", "care", "dog"]:
    trie.insert(w)
print(trie.search("car"), trie.search("ca"), trie.starts_with("ca"), trie.starts_with("cat"))

def autocomplete(trie, prefix):
    node = trie._find(prefix)
    if node is None:
        return []
    found = []

    def walk(node, path):
        if "$" in node:
            found.append(prefix + path)
        for ch in node:
            if ch != "$":
                walk(node[ch], path + ch)

    walk(node, "")
    return sorted(found)

class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.groups = n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        self.parent[ra] = rb
        self.groups -= 1
        return True

def count_groups(n, pairs):
    uf = UnionFind(n)
    for a, b in pairs:
        uf.union(a, b)
    return uf.groups
`,
ck:[['defines autocomplete, UnionFind and count_groups',c=>/def\s+autocomplete\s*\(/.test(c)&&/class\s+UnionFind\b/.test(c)&&/def\s+count_groups\s*\(/.test(c)],['compresses paths in find (assigns parent while walking up)',/parent\s*\[[^\]]+\]\s*=/,'n'],['UnionFind has find and union',c=>/def\s+find\s*\(/.test(c)&&/def\s+union\s*\(/.test(c)]],
test:r`
_tr = Trie()
for _w in ["car", "card", "care", "dog"]:
    _tr.insert(_w)
t('autocomplete ca',lambda:autocomplete(_tr,"ca"),["car","card","care"])
t('autocomplete exact word',lambda:autocomplete(_tr,"dog"),["dog"])
t('autocomplete no match',lambda:autocomplete(_tr,"x"),[])
t('autocomplete empty prefix',lambda:autocomplete(_tr,""),["car","card","care","dog"])
_uf = UnionFind(5)
t('starts with n groups',lambda:_uf.groups,5)
t('union merges',lambda:_uf.union(0,1),True)
t('union again returns False',lambda:_uf.union(1,0),False)
t('find gives the same root',lambda:_uf.find(0)==_uf.find(1),True)
t('different groups differ',lambda:_uf.find(0)==_uf.find(4),False)
t('groups decreased',lambda:_uf.groups,4)
t('count_groups',lambda:count_groups(5,[(0,1),(1,2),(3,4)]),2)
t('count_groups with no pairs',lambda:count_groups(3,[]),3)`,
hint:'autocomplete: _find the prefix node, then walk all its children depth-first, collecting a word whenever the "$" marker is present. UnionFind: parent list; find follows parents to the root (compress while walking); union links the roots and decreases groups.',
build:'Write autocomplete and UnionFind. Use UnionFind to count islands in a small grid.'});

X({id:'alx5',lv:'a',t:'Greedy algorithms and intervals',file:'greedy.py',
x:r`<p>A <strong>greedy</strong> algorithm always takes the choice that looks best right now and never looks back. It is fast and simple, but only correct when the problem has the right structure, so you must be able to explain <em>why</em> it works. Counter-example: with coins 4, 3 and 1, greedy makes 6 as 4+1+1 (three coins) but 3+3 is better (two). Where greedy does work: <strong>activity selection</strong> (to fit the most meetings, always pick the one that <em>ends</em> first), <strong>merging intervals</strong> (sort by start, extend the last interval while the next one overlaps), and <strong>jump game</strong> (track the farthest index you can reach). Most greedy solutions start with a <strong>sort</strong> and then a single pass, so O(n log n).</p>`,
tr:r`Add <code>max_non_overlapping(intervals)</code> (largest number of intervals you can keep without overlap; touching at an endpoint is fine), <code>can_attend_all(meetings)</code> (True if no two meetings overlap) and <code>jump_game(nums)</code> (starting at index 0, each number is the maximum jump length; can you reach the last index?).`,
c:r`
def merge_intervals(intervals):
    out = []
    for start, end in sorted(intervals):
        if out and start <= out[-1][1]:
            out[-1][1] = max(out[-1][1], end)
        else:
            out.append([start, end])
    return out

def min_coins_greedy(amount, coins):
    count = 0
    for c in sorted(coins, reverse=True):
        count += amount // c
        amount %= c
    return count if amount == 0 else -1

print(merge_intervals([[1, 3], [8, 10], [2, 6], [15, 18]]))
print(min_coins_greedy(63, [1, 5, 10, 25]), min_coins_greedy(6, [4, 3, 1]))
`,
o:r`
[[1, 6], [8, 10], [15, 18]]
6 3
`,
q:['For the most non-overlapping meetings, which one should greedy pick first?',['The shortest','The one that ends earliest','The one that starts first'],1,'Finishing early leaves the most room for the rest. This can be proven, which is why greedy is correct here.'],
sol:r`
def merge_intervals(intervals):
    out = []
    for start, end in sorted(intervals):
        if out and start <= out[-1][1]:
            out[-1][1] = max(out[-1][1], end)
        else:
            out.append([start, end])
    return out

def min_coins_greedy(amount, coins):
    count = 0
    for c in sorted(coins, reverse=True):
        count += amount // c
        amount %= c
    return count if amount == 0 else -1

print(merge_intervals([[1, 3], [8, 10], [2, 6], [15, 18]]))
print(min_coins_greedy(63, [1, 5, 10, 25]), min_coins_greedy(6, [4, 3, 1]))

def max_non_overlapping(intervals):
    count = 0
    last_end = None
    for start, end in sorted(intervals, key=lambda iv: iv[1]):
        if last_end is None or start >= last_end:
            count += 1
            last_end = end
    return count

def can_attend_all(meetings):
    ordered = sorted(meetings)
    for i in range(1, len(ordered)):
        if ordered[i][0] < ordered[i - 1][1]:
            return False
    return True

def jump_game(nums):
    farthest = 0
    for i, jump in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + jump)
    return True
`,
ck:[['defines max_non_overlapping, can_attend_all and jump_game',c=>/def\s+max_non_overlapping\s*\(/.test(c)&&/def\s+can_attend_all\s*\(/.test(c)&&/def\s+jump_game\s*\(/.test(c)],['sorts the intervals (sorted or .sort)',/sorted\s*\(|\.sort\s*\(/,'n']],
test:r`
t('max_non_overlapping',lambda:max_non_overlapping([[1,3],[2,4],[3,5],[0,6],[5,7]]),3)
t('max_non_overlapping of nothing',lambda:max_non_overlapping([]),0)
t('max_non_overlapping all overlap',lambda:max_non_overlapping([[1,5],[2,6],[3,7]]),1)
t('can_attend_all no',lambda:can_attend_all([[0,30],[5,10],[15,20]]),False)
t('can_attend_all yes, unsorted',lambda:can_attend_all([[7,10],[2,4]]),True)
t('can_attend_all touching is fine',lambda:can_attend_all([[1,2],[2,3]]),True)
t('jump_game reachable',lambda:jump_game([2,3,1,1,4]),True)
t('jump_game stuck',lambda:jump_game([3,2,1,0,4]),False)
t('jump_game single item',lambda:jump_game([0]),True)`,
hint:'max_non_overlapping: sort by END, keep an interval if its start is at or after the last kept end. can_attend_all: sort by start and check that each start is >= the previous end. jump_game: track the farthest reachable index; fail if you reach an index beyond it.',
build:'Write the three functions. Find a coin set where greedy gives a wrong answer and show it.'});

X({id:'alx6',lv:'a',t:'Shortest paths: Dijkstra and grid BFS',file:'shortest_paths.py',
x:r`<p>When every road has the <em>same</em> length, BFS finds the shortest route (fewest steps). When roads have different weights, you need <strong>Dijkstra's algorithm</strong>: keep a min-heap of (distance so far, node); pop the closest node, and for each neighbour check whether going through this node is shorter than the best distance known; if so, record and push it. Skip heap entries that are already out of date. It needs non-negative weights. To get the actual route, remember for each node which node you came from, then walk back from the goal. Complexity: O((V + E) log V). Many real problems are hidden shortest-path problems: maps, game movement, network routing, word ladders.</p>`,
tr:r`Add <code>grid_steps(grid)</code> (fewest moves up, down, left, right from the top-left to the bottom-right corner; <code>0</code> is open, <code>1</code> is a wall; -1 if impossible) and <code>path_to(graph, start, goal)</code> (the list of nodes on the cheapest path, or <code>None</code> if the goal cannot be reached).`,
c:r`
import heapq

def dijkstra(graph, start):
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist.get(node, float("inf")):
            continue
        for neighbour, weight in graph.get(node, []):
            nd = d + weight
            if nd < dist.get(neighbour, float("inf")):
                dist[neighbour] = nd
                heapq.heappush(heap, (nd, neighbour))
    return dist

roads = {"A": [("B", 4), ("C", 1)], "C": [("B", 2), ("D", 7)], "B": [("D", 1)]}
print(sorted(dijkstra(roads, "A").items()))
`,
o:r`
[('A', 0), ('B', 3), ('C', 1), ('D', 4)]
`,
q:['Why does Dijkstra need non-negative weights?',['Heaps cannot store negative numbers','Once a node is popped its distance is final; a negative edge could later make it shorter','Negative numbers are slower'],1,'The "closest first" order only guarantees a final answer if distances never decrease along a path.'],
sol:r`
import heapq
from collections import deque

def dijkstra(graph, start):
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist.get(node, float("inf")):
            continue
        for neighbour, weight in graph.get(node, []):
            nd = d + weight
            if nd < dist.get(neighbour, float("inf")):
                dist[neighbour] = nd
                heapq.heappush(heap, (nd, neighbour))
    return dist

roads = {"A": [("B", 4), ("C", 1)], "C": [("B", 2), ("D", 7)], "B": [("D", 1)]}
print(sorted(dijkstra(roads, "A").items()))

def grid_steps(grid):
    rows, cols = len(grid), len(grid[0])
    if grid[0][0] == 1 or grid[rows - 1][cols - 1] == 1:
        return -1
    queue = deque([(0, 0, 0)])
    seen = {(0, 0)}
    while queue:
        r, c, steps = queue.popleft()
        if (r, c) == (rows - 1, cols - 1):
            return steps
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0 and (nr, nc) not in seen:
                seen.add((nr, nc))
                queue.append((nr, nc, steps + 1))
    return -1

def path_to(graph, start, goal):
    dist = {start: 0}
    came = {}
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if node == goal:
            path = [goal]
            while path[-1] != start:
                path.append(came[path[-1]])
            return path[::-1]
        if d > dist.get(node, float("inf")):
            continue
        for neighbour, weight in graph.get(node, []):
            nd = d + weight
            if nd < dist.get(neighbour, float("inf")):
                dist[neighbour] = nd
                came[neighbour] = node
                heapq.heappush(heap, (nd, neighbour))
    return None
`,
ck:[['defines grid_steps and path_to',c=>/def\s+grid_steps\s*\(/.test(c)&&/def\s+path_to\s*\(/.test(c)],['grid_steps uses a queue (deque, list pop(0) or a list of cells)',/deque|popleft|pop\s*\(\s*0\s*\)/,'n'],['path_to remembers where each node came from',/came|prev|parent|via/i,'n']],
test:r`
t('grid_steps open grid',lambda:grid_steps([[0,0,0],[1,1,0],[0,0,0]]),4)
t('grid_steps blocked',lambda:grid_steps([[0,1],[1,0]]),-1)
t('grid_steps single cell',lambda:grid_steps([[0]]),0)
t('grid_steps wall at the start',lambda:grid_steps([[1,0],[0,0]]),-1)
t('path_to cheapest route',lambda:path_to(roads,"A","D"),["A","C","B","D"])
t('path_to unreachable',lambda:path_to(roads,"D","A"),None)
t('path_to itself',lambda:path_to(roads,"A","A"),["A"])`,
hint:'grid_steps: BFS from (0, 0) with a queue of (row, col, steps) and a seen set; return steps at the goal. path_to: Dijkstra, but also store came[neighbour] = node when you improve a distance; at the goal walk back through came and reverse.',
build:'Write both functions. Then make grid_steps allow diagonal moves.'});

/* ---------- Job toolkit ---------- */
X({id:'jtx1',lv:'b',t:'Shell scripting: pipes, grep and loops',nocode:true,
x:r`<p>The terminal's real power is <strong>combining small programs</strong> with a pipe <code>|</code>, which feeds the output of one into the next: <code>cat app.log | grep ERROR | wc -l</code> counts error lines. Tools worth knowing: <code>grep</code> (find lines), <code>sort</code> and <code>uniq -c</code> (count repeats), <code>head</code>/<code>tail</code>, <code>wc -l</code>, <code>cut -d, -f1</code> (pick a column), <code>find . -name "*.py"</code>, and <code>&gt;</code> / <code>&gt;&gt;</code> to write or append output to a file. A <strong>script</strong> is just those commands in a file starting with <code>#!/usr/bin/env bash</code>; make it runnable with <code>chmod +x</code>. Variables: <code>name="Ada"</code> and <code>"$name"</code> (always quote them). Loop: <code>for f in *.txt; do echo "$f"; done</code>. Each command reports success with exit code 0, shown in <code>$?</code>. On Windows use Git Bash or WSL for these commands.</p><p>Try it: make a small log file, then find the three most common words in it with one pipeline.</p>`,
tr:'',c:'',
q:['What does <code>sort | uniq -c</code> do?',['Sorts and removes all duplicates silently','Sorts, then prints each line once with a count of how often it appeared','Counts the lines in a file'],1,'<code>uniq</code> only joins <em>adjacent</em> duplicates, so you sort first.'],
ck:[['shows a pipe between commands (|)',/\|/],['uses grep, sort, uniq, wc, cut or find',/\b(grep|sort|uniq|wc|cut|find|awk)\b/],['shows the result of a pipeline (a count or a list)',/\b\d+\b/],['has at least 4 lines of real terminal text',c=>c.split('\n').filter(s=>s.trim()).length>=4]],
proof:'Paste what your terminal printed (no screenshots). Include a pipeline with at least two pipes and its output.',
hint:'Example: tr " " "\\n" < words.txt | sort | uniq -c | sort -rn | head -3. Copy the command and its output into the box.',
build:'Run a pipeline with at least two pipes on a real file and paste the terminal text.'});

X({id:'jtx2',lv:'i',t:'SQL: window functions and subqueries',run:'sql',
x:r`<p>A normal <code>GROUP BY</code> collapses rows into one per group. A <strong>window function</strong> keeps every row and adds a calculation over a "window" of related rows: <code>SUM(amount) OVER (PARTITION BY region)</code> gives each row its region's total; adding <code>ORDER BY</code> inside <code>OVER</code> makes it a <em>running</em> total. <code>RANK()</code>, <code>ROW_NUMBER()</code> and <code>LAG()</code> number or compare rows. A <strong>subquery</strong> is a query inside a query (<code>WHERE amount &gt; (SELECT AVG(amount) FROM sales)</code>). A <strong>CTE</strong> (<code>WITH name AS (...)</code>) gives a subquery a name so the main query reads top to bottom. "Top one per group" is the classic: number the rows per group with <code>ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)</code> and keep number 1.</p>`,
tr:r`Add three queries on <code>sales</code>: (1) a <strong>running total</strong> per region ordered by <code>id</code>, (2) the <strong>top earner of each region</strong> (use <code>ROW_NUMBER()</code> in a CTE or subquery; ties broken by rep name), (3) each rep's <strong>percentage of the region total</strong> rounded to one decimal.`,
c:r`
CREATE TABLE sales (id INTEGER PRIMARY KEY, rep TEXT, region TEXT, amount INTEGER);
INSERT INTO sales (rep, region, amount) VALUES
  ('Ada', 'North', 300), ('Linus', 'North', 500), ('Grace', 'South', 200),
  ('Alan', 'South', 400), ('Edsger', 'South', 400), ('Barbara', 'North', 100);

SELECT rep, amount, RANK() OVER (ORDER BY amount DESC) AS rnk FROM sales ORDER BY rnk, rep;
SELECT region, rep, amount, SUM(amount) OVER (PARTITION BY region) AS region_total FROM sales ORDER BY region, rep;
SELECT rep, amount - (SELECT AVG(amount) FROM sales) AS above_avg
FROM sales WHERE amount > (SELECT AVG(amount) FROM sales) ORDER BY rep;
`,
q:['What is the difference between <code>GROUP BY region</code> and <code>OVER (PARTITION BY region)</code>?',['GROUP BY returns one row per group; the window version keeps every row and adds the group value','They are identical','The window version is only for text'],0,'Windows let you show a row next to a group total, rank or running total without collapsing the rows.'],
sol:r`
CREATE TABLE sales (id INTEGER PRIMARY KEY, rep TEXT, region TEXT, amount INTEGER);
INSERT INTO sales (rep, region, amount) VALUES
  ('Ada', 'North', 300), ('Linus', 'North', 500), ('Grace', 'South', 200),
  ('Alan', 'South', 400), ('Edsger', 'South', 400), ('Barbara', 'North', 100);

SELECT rep, amount, RANK() OVER (ORDER BY amount DESC) AS rnk FROM sales ORDER BY rnk, rep;
SELECT region, rep, amount, SUM(amount) OVER (PARTITION BY region) AS region_total FROM sales ORDER BY region, rep;
SELECT rep, amount - (SELECT AVG(amount) FROM sales) AS above_avg
FROM sales WHERE amount > (SELECT AVG(amount) FROM sales) ORDER BY rep;

SELECT id, region, rep, amount,
       SUM(amount) OVER (PARTITION BY region ORDER BY id) AS running
FROM sales ORDER BY region, id;

WITH ranked AS (
  SELECT region, rep, amount,
         ROW_NUMBER() OVER (PARTITION BY region ORDER BY amount DESC, rep) AS rn
  FROM sales
)
SELECT region, rep, amount FROM ranked WHERE rn = 1 ORDER BY region;

SELECT rep, region,
       ROUND(100.0 * amount / SUM(amount) OVER (PARTITION BY region), 1) AS pct
FROM sales ORDER BY region, rep;
`,
ck:[['has a running total (SUM ... OVER with PARTITION BY and ORDER BY)',/sum\s*\([^)]*\)\s*over\s*\(\s*partition\s+by[^)]*order\s+by/i,'n'],['finds the top earner per region with ROW_NUMBER',/row_number\s*\(\s*\)\s*over\s*\(\s*partition\s+by/i,'n'],['calculates a percentage with ROUND and a window total',c=>/round\s*\(/i.test(c)&&/100(\.0)?\s*\*/.test(c),'n'],['the top earners shown are Linus (North) and Alan (South)',(c,o)=>/Linus/.test(o)&&/Alan/.test(o),'o']],
hint:'Running total: SUM(amount) OVER (PARTITION BY region ORDER BY id). Top per region: WITH ranked AS (SELECT ..., ROW_NUMBER() OVER (PARTITION BY region ORDER BY amount DESC, rep) AS rn FROM sales) SELECT ... FROM ranked WHERE rn = 1. Percent: ROUND(100.0 * amount / SUM(amount) OVER (PARTITION BY region), 1).',
build:'Write the three queries and read each result. Then add LAG(amount) to compare each sale with the previous one.'});

X({id:'jtx3',lv:'i',t:'SQL: constraints, indexes and transactions',run:'sql',
x:r`<p>A good database refuses bad data by itself. <strong>Constraints</strong> do that: <code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK (balance &gt;= 0)</code>, <code>DEFAULT</code> values, and <code>FOREIGN KEY</code>/<code>REFERENCES</code> (a row can only point at a row that exists). Constraints are safer than checks in your app, because every program using the database is covered. An <strong>index</strong> (<code>CREATE INDEX idx_name ON table(column)</code>) is a sorted lookup structure: queries that filter or join on that column get much faster, at the price of slower writes and more space. Index columns you search and join on, not everything. A <strong>transaction</strong> groups statements so they all happen or none do: <code>BEGIN</code>, then <code>COMMIT</code> to keep or <code>ROLLBACK</code> to undo. Moving money needs both updates in one transaction.</p>`,
tr:r`Add an <code>orders</code> table with an auto id, a <code>account_id</code> that <code>REFERENCES accounts(id)</code>, an <code>amount</code> with <code>CHECK (amount &gt; 0)</code> and a <code>status</code> that <code>DEFAULT</code>s to <code>'new'</code>. Add an index on <code>orders(account_id)</code>. Then show a <code>BEGIN</code> ... <code>ROLLBACK</code> that deletes all orders, followed by a count that proves they are still there (2).`,
c:r`
CREATE TABLE accounts (
  id INTEGER PRIMARY KEY,
  owner TEXT NOT NULL UNIQUE,
  balance INTEGER NOT NULL CHECK (balance >= 0)
);
INSERT INTO accounts (owner, balance) VALUES ('Ada', 100), ('Linus', 50);

BEGIN;
UPDATE accounts SET balance = balance - 30 WHERE owner = 'Ada';
UPDATE accounts SET balance = balance + 30 WHERE owner = 'Linus';
COMMIT;

SELECT owner, balance FROM accounts ORDER BY owner;
`,
q:['Why wrap two <code>UPDATE</code> statements of a money transfer in one transaction?',['It makes them faster','If something fails halfway, you can ROLLBACK so money is not lost or created','Updates need BEGIN to work'],1,'A transaction is all-or-nothing, so the two updates cannot be half applied.'],
sol:r`
CREATE TABLE accounts (
  id INTEGER PRIMARY KEY,
  owner TEXT NOT NULL UNIQUE,
  balance INTEGER NOT NULL CHECK (balance >= 0)
);
INSERT INTO accounts (owner, balance) VALUES ('Ada', 100), ('Linus', 50);

BEGIN;
UPDATE accounts SET balance = balance - 30 WHERE owner = 'Ada';
UPDATE accounts SET balance = balance + 30 WHERE owner = 'Linus';
COMMIT;

SELECT owner, balance FROM accounts ORDER BY owner;

CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id INTEGER NOT NULL REFERENCES accounts(id),
  amount INTEGER NOT NULL CHECK (amount > 0),
  status TEXT NOT NULL DEFAULT 'new'
);
CREATE INDEX idx_orders_account ON orders(account_id);
INSERT INTO orders (account_id, amount) VALUES (1, 20), (2, 35);

BEGIN;
DELETE FROM orders;
ROLLBACK;

SELECT COUNT(*) AS orders_left FROM orders;
`,
ck:[['has an orders table with REFERENCES and CHECK',c=>/create\s+table\s+orders/i.test(c)&&/references\s+accounts/i.test(c)&&/check\s*\(\s*amount\s*>\s*0/i.test(c),'n'],['uses DEFAULT for the status',/default\s+'new'/i,'n'],['creates an index on account_id',/create\s+index\s+\w+\s+on\s+orders\s*\(\s*account_id\s*\)/i,'n'],['uses BEGIN and ROLLBACK',c=>/\bbegin\b/i.test(c)&&/\brollback\b/i.test(c),'n'],['the final count shows 2 orders left',(c,o)=>/orders_left\s*\n-+\s*\n\s*2\b/.test(o),'o']],
hint:'CREATE TABLE orders (id INTEGER PRIMARY KEY AUTOINCREMENT, account_id INTEGER NOT NULL REFERENCES accounts(id), amount INTEGER NOT NULL CHECK (amount > 0), status TEXT NOT NULL DEFAULT \'new\'); then CREATE INDEX, two INSERTs, BEGIN; DELETE FROM orders; ROLLBACK; SELECT COUNT(*) AS orders_left FROM orders;',
build:'Write it. Then try inserting an order with amount 0 and read the error.'});

X({id:'jtx4',lv:'i',t:'Regular expressions',run:'py',file:'regex.py',
x:r`<p>A <strong>regular expression</strong> (regex) describes a pattern of text. Python's <code>re</code> module: <code>re.search(p, text)</code> finds the first match (or <code>None</code>), <code>re.findall</code> returns every match, <code>re.sub</code> replaces, <code>re.match</code> only matches at the start, <code>re.fullmatch</code> must match the whole string. Building blocks: <code>\d</code> digit, <code>\w</code> word character, <code>\s</code> whitespace, <code>.</code> anything, <code>+</code> one or more, <code>*</code> zero or more, <code>?</code> optional, <code>{3}</code> exactly three, <code>[a-z]</code> a set, <code>^</code>/<code>$</code> start/end, <code>(...)</code> a <strong>group</strong> you can read with <code>m.group(1)</code> or name with <code>(?P&lt;year&gt;\d{4})</code>. Write patterns as raw strings (<code>r"\d+"</code>) so Python does not eat the backslashes. Do not try to parse HTML or validate real email addresses with a regex.</p>`,
tr:r`Add <code>extract_emails(text)</code> (list of simple emails like name@site.com, in order), <code>normalize_phone(s)</code> (turns "(555) 123-4567", "555.123.4567" or "5551234567" into "555-123-4567"; <code>None</code> if it is not 10 digits) and <code>parse_log(line)</code> (turns "2026-03-14 ERROR disk full" into a dict with <code>date</code>, <code>level</code> and <code>msg</code>; <code>None</code> if it does not match).`,
c:r`
import re

text = "Call 555-1234 or 555-9876 before 2026-03-14."
print(re.search(r"\d{3}-\d{4}", text).group())
print(re.findall(r"\d{3}-\d{4}", text))
print(re.sub(r"\d", "#", "a1b22"))

m = re.search(r"(\d{4})-(\d{2})-(\d{2})", text)
print(m.group(1), m.group(2), m.groups())
m = re.search(r"(?P<user>\w+)@(?P<site>\w+\.com)", "mail ada@example.com now")
print(m.group("user"), m.group("site"))
print(bool(re.fullmatch(r"[A-Z]{2}\d+", "AB123")), bool(re.fullmatch(r"[A-Z]{2}\d+", "AB123x")))
print(re.split(r"[,;]\s*", "a, b;c"))
`,
o:r`
555-1234
['555-1234', '555-9876']
a#b##
2026 03 ('2026', '03', '14')
ada example.com
True False
['a', 'b', 'c']
`,
q:['Why write regex patterns as raw strings like <code>r"\\d+"</code>?',['Raw strings are faster','So Python does not treat the backslash as an escape character first','Regex requires the letter r'],1,'In a normal string, <code>"\\d"</code> already has meaning for Python. A raw string passes the backslash through unchanged.'],
sol:r`
import re

text = "Call 555-1234 or 555-9876 before 2026-03-14."
print(re.search(r"\d{3}-\d{4}", text).group())
print(re.findall(r"\d{3}-\d{4}", text))
print(re.sub(r"\d", "#", "a1b22"))

m = re.search(r"(\d{4})-(\d{2})-(\d{2})", text)
print(m.group(1), m.group(2), m.groups())
m = re.search(r"(?P<user>\w+)@(?P<site>\w+\.com)", "mail ada@example.com now")
print(m.group("user"), m.group("site"))
print(bool(re.fullmatch(r"[A-Z]{2}\d+", "AB123")), bool(re.fullmatch(r"[A-Z]{2}\d+", "AB123x")))
print(re.split(r"[,;]\s*", "a, b;c"))

def extract_emails(text):
    return re.findall(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", text)

def normalize_phone(s):
    digits = re.sub(r"\D", "", s)
    if len(digits) != 10:
        return None
    return digits[:3] + "-" + digits[3:6] + "-" + digits[6:]

def parse_log(line):
    m = re.fullmatch(r"(?P<date>\d{4}-\d{2}-\d{2}) (?P<level>[A-Z]+) (?P<msg>.+)", line)
    return m.groupdict() if m else None
`,
ck:[['defines extract_emails, normalize_phone and parse_log',c=>/def\s+extract_emails\s*\(/.test(c)&&/def\s+normalize_phone\s*\(/.test(c)&&/def\s+parse_log\s*\(/.test(c)],['uses raw-string patterns with re in your new code',/\br["'][^"']*["']/,'n']],
test:r`
t('extract_emails finds two',lambda:extract_emails("write ada@example.com or bob.smith+x@mail.co.uk today"),["ada@example.com","bob.smith+x@mail.co.uk"])
t('extract_emails finds none',lambda:extract_emails("no mail here @ all"),[])
t('normalize_phone with brackets',lambda:normalize_phone("(555) 123-4567"),"555-123-4567")
t('normalize_phone with dots',lambda:normalize_phone("555.123.4567"),"555-123-4567")
t('normalize_phone plain digits',lambda:normalize_phone("5551234567"),"555-123-4567")
t('normalize_phone too short',lambda:normalize_phone("12345"),None)
t('parse_log reads a line',lambda:parse_log("2026-03-14 ERROR disk full"),{"date":"2026-03-14","level":"ERROR","msg":"disk full"})
t('parse_log keeps spaces in the message',lambda:parse_log("2026-01-01 INFO a b c")["msg"],"a b c")
t('parse_log rejects other lines',lambda:parse_log("garbage"),None)`,
hint:'extract_emails: re.findall(r"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+", text). normalize_phone: remove every non-digit with re.sub(r"\\D", "", s) and check that 10 remain. parse_log: re.fullmatch with named groups (?P<date>...) and return m.groupdict().',
build:'Write the three functions. Then write a pattern that finds every hashtag in a tweet.'});

X({id:'jtx5',lv:'i',t:'Docker basics: images and containers',nocode:true,
x:r`<p>"It works on my machine" is the oldest problem in software. <strong>Docker</strong> solves it by packaging your program and everything it needs (the language, libraries, settings) into an <strong>image</strong>; a running copy of an image is a <strong>container</strong>. A <code>Dockerfile</code> is the recipe: <code>FROM python:3.12-slim</code> (start from a base), <code>WORKDIR /app</code>, <code>COPY . .</code>, <code>RUN pip install -r requirements.txt</code>, <code>CMD ["python", "app.py"]</code>. Commands: <code>docker build -t myapp .</code> builds an image, <code>docker run --rm myapp</code> runs it, <code>docker run -p 8000:8000 myapp</code> maps a port, <code>docker ps</code> lists running containers, <code>docker logs</code> shows output. Containers are throwaway: data written inside disappears unless you mount a <strong>volume</strong> (<code>-v</code>). Never put secrets into an image; pass them at run time with <code>-e</code> or an env file. <code>docker compose up</code> starts several containers (app plus database) from one <code>compose.yaml</code>.</p><p>Try it: install Docker Desktop, write a 5-line program and a Dockerfile for it, build it and run it.</p>`,
tr:'',c:'',
q:['What is the difference between an image and a container?',['They are the same thing','An image is the packaged recipe; a container is a running instance of it','A container is a file, an image is a process'],1,'You can start many containers from one image, like many processes from one program.'],
ck:[['shows a Dockerfile (FROM ...)',/\bFROM\s+\S+/i],['shows docker build or docker run being used',/docker\s+(build|run|compose)/i],['shows the program running (output after docker run, or "Successfully built", "naming to")',/Successfully built|naming to|writing image|Hello|exporting to image|\bDONE\b/i],['has at least 6 lines of real terminal text',c=>c.split('\n').filter(s=>s.trim()).length>=6]],
proof:'Paste what your terminal printed (no screenshots). Include your Dockerfile, the docker build and the docker run output.',
hint:'Dockerfile: FROM python:3.12-slim / COPY app.py / CMD ["python", "app.py"]. Then docker build -t demo . and docker run --rm demo. Copy the file and the terminal text into the box.',
build:'Containerise a small program, build it and run it, and paste the terminal text.'});

X({id:'jtx6',lv:'i',t:'Configuration, environment variables and secrets',run:'py',file:'config.py',
x:r`<p>Code should not contain anything that changes between your laptop and a server: port numbers, database addresses, passwords, API keys. Keep those in <strong>configuration</strong>. The standard way is <strong>environment variables</strong>: <code>os.environ.get("APP_PORT", "8000")</code>. They are always text, so convert them (<code>int(...)</code>); "false" is a non-empty string, which is <em>true</em> in Python, so parse booleans explicitly. Good layering: <strong>defaults</strong> in code, then a config file (JSON), then environment variables override both. <strong>Secrets</strong> (passwords, tokens) never go in Git: use a <code>.env</code> file listed in <code>.gitignore</code> or the platform's secret store, never log them in full (print only the last 4 characters), and rotate any secret that has ever been committed.</p>`,
tr:r`Add <code>load_config(json_text, env)</code> (defaults <code>{"port": 8000, "debug": False, "name": "app"}</code>, then values from the JSON text, then <code>APP_PORT</code> (int), <code>APP_DEBUG</code> ("1", "true" or "yes" in any case means True, anything else False) and <code>APP_NAME</code> from the <code>env</code> dict) and <code>mask(secret)</code> (<code>"****"</code> plus the last 4 characters; just <code>"****"</code> when it is 4 characters or shorter).`,
c:r`
import json
import os

DEFAULTS = {"port": 8000, "debug": False}

port = int(os.environ.get("APP_PORT", DEFAULTS["port"]))
print(port, type(port).__name__)

settings = {**DEFAULTS, **json.loads('{"port": 9000, "name": "demo"}')}
print(settings)

for raw in ["true", "false", "0", ""]:
    print(repr(raw), bool(raw))
`,
o:r`
8000 int
{'port': 9000, 'debug': False, 'name': 'demo'}
'true' True
'false' True
'0' True
'' False
`,
q:['Why is <code>bool(os.environ.get("DEBUG"))</code> a bad way to read a flag?',['The text "false" is a non-empty string, so it counts as True','os.environ cannot be read','bool is not allowed'],0,'Compare the text on purpose: <code>value.lower() in ("1", "true", "yes")</code>.'],
sol:r`
import json
import os

DEFAULTS = {"port": 8000, "debug": False}

port = int(os.environ.get("APP_PORT", DEFAULTS["port"]))
print(port, type(port).__name__)

settings = {**DEFAULTS, **json.loads('{"port": 9000, "name": "demo"}')}
print(settings)

for raw in ["true", "false", "0", ""]:
    print(repr(raw), bool(raw))

def load_config(json_text, env):
    config = {"port": 8000, "debug": False, "name": "app"}
    config.update(json.loads(json_text) if json_text else {})
    if "APP_PORT" in env:
        config["port"] = int(env["APP_PORT"])
    if "APP_DEBUG" in env:
        config["debug"] = env["APP_DEBUG"].strip().lower() in ("1", "true", "yes")
    if "APP_NAME" in env:
        config["name"] = env["APP_NAME"]
    return config

def mask(secret):
    if len(secret) <= 4:
        return "****"
    return "****" + secret[-4:]
`,
ck:[['defines load_config and mask',c=>/def\s+load_config\s*\(/.test(c)&&/def\s+mask\s*\(/.test(c)],['converts the port with int()',/int\s*\(/,'n'],['parses the debug flag from text (lower and in a tuple/list)',/lower\s*\(\s*\)/,'n']],
test:r`
t('defaults only',lambda:load_config("{}",{}),{"port":8000,"debug":False,"name":"app"})
t('json overrides defaults',lambda:load_config('{"port": 9000, "name": "shop"}',{}),{"port":9000,"debug":False,"name":"shop"})
t('env overrides json',lambda:load_config('{"port": 9000}',{"APP_PORT":"7000"})["port"],7000)
t('port becomes an int',lambda:type(load_config("{}",{"APP_PORT":"1"})["port"]).__name__,"int")
t('debug true',lambda:load_config("{}",{"APP_DEBUG":"TRUE"})["debug"],True)
t('debug yes',lambda:load_config("{}",{"APP_DEBUG":"yes"})["debug"],True)
t('debug false text is False',lambda:load_config("{}",{"APP_DEBUG":"false"})["debug"],False)
t('name from env',lambda:load_config("{}",{"APP_NAME":"x"})["name"],"x")
t('empty json text',lambda:load_config("",{}),{"port":8000,"debug":False,"name":"app"})
t('mask a long secret',lambda:mask("sk-abcdef123456"),"****3456")
t('mask a short secret',lambda:mask("abcd"),"****")`,
hint:'load_config: start from the defaults dict, update it with json.loads(json_text) (if not empty), then check each APP_ key in env: int() for the port, .lower() in ("1", "true", "yes") for debug. mask: "****" + secret[-4:] when len > 4.',
build:'Write both functions. Then load a real .env file by hand and use it.'});

X({id:'jtx7',lv:'a',t:'Continuous integration with GitHub Actions',nocode:true,
x:r`<p><strong>Continuous integration (CI)</strong> means a server runs your tests automatically on every push, so a broken change is caught in minutes instead of in production. With GitHub, you describe the job in a file <code>.github/workflows/ci.yml</code>:</p><pre>name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt
      - run: python -m pytest</pre><p>A job is a list of <strong>steps</strong>; <code>uses</code> runs a ready-made action, <code>run</code> runs a command. A failing command turns the commit red. Typical extra steps: a linter, a type checker, a build. Store secrets under the repository's Settings, Secrets, never in the file. Protect the main branch so that nothing merges until CI is green. Keep CI fast (cache dependencies, run the slow tests less often) or people stop waiting for it.</p><p>Try it: add a workflow with a test step to one of your repositories, push, and look at the Actions tab.</p>`,
tr:'',c:'',
q:['What does a failing step in a GitHub Actions job do?',['Nothing, the job continues silently','Marks the job and the commit as failed','Deletes the commit'],1,'A step that exits with a non-zero code stops the job and shows a red cross on the commit or pull request.'],
ck:[['shows a workflow file (on:, jobs: and steps)',c=>/\bjobs\s*:/.test(c)&&/\bsteps\s*:|\bruns-on\s*:/.test(c)],['uses checkout and runs a command (actions/checkout and run:)',c=>/actions\/checkout/.test(c)&&/\brun\s*:/.test(c)],['shows the workflow running or its result (success, passed, green or "Run")',/success|passed|✓|✔|completed|Run\s+\w+/i],['has at least 8 lines of real text',c=>c.split('\n').filter(s=>s.trim()).length>=8]],
proof:'Paste your workflow file and what GitHub showed (the job result or log lines). No screenshots, paste the text.',
hint:'Create .github/workflows/ci.yml with on: [push], one job with runs-on: ubuntu-latest and steps: actions/checkout@v4 and a run: step with your test command. Push it, open the Actions tab, copy the result.',
build:'Add a CI workflow to a repository, push it, and paste the workflow file and the result.'});

X({id:'jtx8',lv:'a',t:'Security basics: passwords, injection and untrusted input',run:'py',file:'security.py',
x:r`<p>Most breaches come from a few old mistakes. (1) <strong>Never store passwords</strong>, store a salted slow hash: <code>hashlib.pbkdf2_hmac("sha256", password, salt, 200_000)</code> (or bcrypt/argon2 in real apps). The random <strong>salt</strong> (<code>os.urandom(16)</code>) makes equal passwords hash differently. Compare hashes with <code>hmac.compare_digest</code>, which takes the same time however many characters match. (2) <strong>SQL injection</strong>: never build a query with text pasting (<code>f"... WHERE name = '{name}'"</code>); a name like <code>x' OR '1'='1</code> then returns every row. Use <strong>parameters</strong>: <code>conn.execute("... WHERE name = ?", (name,))</code>. (3) <strong>Treat all input as hostile</strong>: validate by what you <em>allow</em> (a short list of characters), not by what you block; file names from users must never contain <code>/</code> or <code>..</code> (path traversal). (4) Secrets go in the environment, and you use HTTPS everywhere.</p>`,
tr:r`Add <code>hash_password(password, salt)</code> (PBKDF2-HMAC-SHA256, 100,000 rounds, returns hex text), <code>verify_password(password, salt, expected_hex)</code> (constant-time compare), <code>find_user(conn, name)</code> (row or <code>None</code>, safe against injection) and <code>is_safe_filename(name)</code> (only letters, digits, dot, dash and underscore; not empty; not starting with a dot; at most 100 characters).`,
c:r`
import hashlib
import hmac
import sqlite3

salt = b"fixed-salt-for-demo"
h = hashlib.pbkdf2_hmac("sha256", b"secret", salt, 100_000)
print(len(h), h.hex()[:8])
print(hmac.compare_digest(h, hashlib.pbkdf2_hmac("sha256", b"secret", salt, 100_000)))

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE users (name TEXT, role TEXT)")
conn.executemany("INSERT INTO users VALUES (?, ?)", [("ada", "admin"), ("bob", "user")])

evil = "x' OR '1'='1"
unsafe = conn.execute("SELECT name FROM users WHERE name = '" + evil + "'").fetchall()
safe = conn.execute("SELECT name FROM users WHERE name = ?", (evil,)).fetchall()
print(len(unsafe), len(safe))
`,
o:r`
32 5aa42a2d
True
2 0
`,
q:['Why is <code>"... WHERE name = \'" + name + "\'"</code> dangerous?',['It is slow','The user can type SQL that changes the meaning of the query','It does not work with strings'],1,'The database cannot tell your SQL from the user\'s text. Parameters (<code>?</code>) keep data and code apart.'],
sol:r`
import hashlib
import hmac
import re
import sqlite3

salt = b"fixed-salt-for-demo"
h = hashlib.pbkdf2_hmac("sha256", b"secret", salt, 100_000)
print(len(h), h.hex()[:8])
print(hmac.compare_digest(h, hashlib.pbkdf2_hmac("sha256", b"secret", salt, 100_000)))

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE users (name TEXT, role TEXT)")
conn.executemany("INSERT INTO users VALUES (?, ?)", [("ada", "admin"), ("bob", "user")])

evil = "x' OR '1'='1"
unsafe = conn.execute("SELECT name FROM users WHERE name = '" + evil + "'").fetchall()
safe = conn.execute("SELECT name FROM users WHERE name = ?", (evil,)).fetchall()
print(len(unsafe), len(safe))

def hash_password(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 100_000).hex()

def verify_password(password, salt, expected_hex):
    return hmac.compare_digest(hash_password(password, salt), expected_hex)

def find_user(conn, name):
    return conn.execute("SELECT name, role FROM users WHERE name = ?", (name,)).fetchone()

def is_safe_filename(name):
    if not name or len(name) > 100 or name.startswith("."):
        return False
    return re.fullmatch(r"[A-Za-z0-9._-]+", name) is not None
`,
ck:[['defines hash_password, verify_password, find_user and is_safe_filename',c=>/def\s+hash_password\s*\(/.test(c)&&/def\s+verify_password\s*\(/.test(c)&&/def\s+find_user\s*\(/.test(c)&&/def\s+is_safe_filename\s*\(/.test(c)],['uses pbkdf2_hmac and compare_digest in your new code',c=>/pbkdf2_hmac/.test(c)&&/compare_digest/.test(c),'n'],['uses a ? parameter in the query (no string pasting)',/execute\s*\(\s*["'][^"']*\?[^"']*["']\s*,/,'n']],
test:r`
_db = sqlite3.connect(":memory:")
_db.execute("CREATE TABLE users (name TEXT, role TEXT)")
_db.executemany("INSERT INTO users VALUES (?, ?)", [("ada", "admin"), ("bob", "user")])
_salt = b"s1"
_h = hash_password("secret", _salt)
t('hash is 64 hex characters',lambda:len(_h),64)
t('hash is deterministic',lambda:hash_password("secret",_salt)==_h,True)
t('a different salt gives a different hash',lambda:hash_password("secret",b"s2")==_h,False)
t('verify accepts the right password',lambda:verify_password("secret",_salt,_h),True)
t('verify rejects a wrong password',lambda:verify_password("Secret",_salt,_h),False)
t('find_user finds ada',lambda:find_user(_db,"ada")[1],"admin")
t('find_user for nobody',lambda:find_user(_db,"zed"),None)
t('find_user resists injection',lambda:find_user(_db,"x' OR '1'='1"),None)
t('safe filename',lambda:is_safe_filename("report-2026_v2.txt"),True)
t('path traversal',lambda:is_safe_filename("../etc/passwd"),False)
t('slash in the name',lambda:is_safe_filename("a/b.txt"),False)
t('hidden file',lambda:is_safe_filename(".env"),False)
t('empty name',lambda:is_safe_filename(""),False)
t('too long',lambda:is_safe_filename("a"*101),False)`,
hint:'hash_password: hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 100_000).hex(). verify_password: hmac.compare_digest of the new hash and the expected one. find_user: conn.execute("SELECT name, role FROM users WHERE name = ?", (name,)).fetchone(). is_safe_filename: re.fullmatch(r"[A-Za-z0-9._-]+", name) plus the other rules.',
build:'Write the four functions. Then try the injection string against an f-string version to see the difference.'});

/* ---------- Build lab ---------- */
X({id:'pjx1',lv:'i',t:'Project: gradebook (Python classes)',run:'py',file:'gradebook.py',
x:r`<p>Build a small <strong>Gradebook</strong> class that other code could use. This project practises what real programs do all day: storing data in a class, validating input, raising the right error, and producing a report. Work from the tests: each failing test tells you exactly what is missing. Make the tests pass one at a time. Rules: scores are numbers from 0 to 100; asking for an unknown student is an error; the average is rounded to one decimal; grades are A (90 and up), B (80), C (70), D (60) and F below.</p>`,
tr:r`Implement <code>add_grade(name, score)</code>, <code>average(name)</code>, <code>ranking()</code> and <code>report()</code>. <code>add_grade</code> raises <code>ValueError</code> for a score outside 0 to 100 and <code>KeyError</code> for an unknown student. <code>average</code> gives 0.0 when there are no grades. <code>ranking()</code> is a list of <code>(name, average)</code> tuples, best first, ties in alphabetical order. <code>report()</code> returns one line per student sorted by name, like <code>Ada: 90.0 (A)</code> (or <code>Bob: n/a</code> without grades), joined with newlines.`,
c:r`
class Gradebook:
    def __init__(self):
        self.grades = {}

    def add_student(self, name):
        self.grades.setdefault(name, [])

    # TODO: add_grade(name, score), average(name), ranking(), report()


gb = Gradebook()
gb.add_student("Ada")
print(gb.grades)
`,
o:r`
{'Ada': []}
`,
q:['Which error should <code>add_grade("Zed", 50)</code> raise for an unknown student?',['ValueError','KeyError','TypeError'],1,'A missing key in a lookup is a <code>KeyError</code>. <code>ValueError</code> is for a value that is the right type but not acceptable, like a score of 150.'],
sol:r`
class Gradebook:
    def __init__(self):
        self.grades = {}

    def add_student(self, name):
        self.grades.setdefault(name, [])

    def add_grade(self, name, score):
        if name not in self.grades:
            raise KeyError(name)
        if not 0 <= score <= 100:
            raise ValueError("score must be between 0 and 100")
        self.grades[name].append(score)

    def average(self, name):
        scores = self.grades[name]
        if not scores:
            return 0.0
        return round(sum(scores) / len(scores), 1)

    def ranking(self):
        rows = [(name, self.average(name)) for name in self.grades]
        return sorted(rows, key=lambda row: (-row[1], row[0]))

    def report(self):
        lines = []
        for name in sorted(self.grades):
            if not self.grades[name]:
                lines.append(name + ": n/a")
                continue
            avg = self.average(name)
            letter = "A" if avg >= 90 else "B" if avg >= 80 else "C" if avg >= 70 else "D" if avg >= 60 else "F"
            lines.append(f"{name}: {avg} ({letter})")
        return "\n".join(lines)


gb = Gradebook()
gb.add_student("Ada")
print(gb.grades)
`,
ck:[['has add_grade, average, ranking and report methods',c=>['add_grade','average','ranking','report'].every(m=>new RegExp('def\\s+'+m+'\\s*\\(').test(c))],['raises ValueError and KeyError somewhere',c=>/ValueError/.test(c)&&/KeyError/.test(c),'n']],
test:r`
def _make():
    g = Gradebook()
    for n in ["Ada", "Bob", "Cy"]:
        g.add_student(n)
    g.add_grade("Ada", 95); g.add_grade("Ada", 85)
    g.add_grade("Bob", 70)
    return g
def _raises(fn):
    try:
        fn()
    except Exception as e:
        return type(e).__name__
    return "no error"
_g = _make()
t('average rounds to one decimal',lambda:_g.average("Ada"),90.0)
t('average of a single grade',lambda:_g.average("Bob"),70.0)
t('average without grades',lambda:_g.average("Cy"),0.0)
t('rounding',lambda:(lambda g:(g.add_grade("Cy",1),g.add_grade("Cy",2),g.add_grade("Cy",2),g.average("Cy"))[-1])(_make()),1.7)
t('score too high',lambda:_raises(lambda:_g.add_grade("Ada",101)),"ValueError")
t('negative score',lambda:_raises(lambda:_g.add_grade("Ada",-1)),"ValueError")
t('unknown student',lambda:_raises(lambda:_g.add_grade("Zed",50)),"KeyError")
t('boundary scores are fine',lambda:_raises(lambda:(_g.add_grade("Cy",0),_g.add_grade("Cy",100))),"no error")
_g2 = _make()
t('ranking best first',lambda:_g2.ranking(),[("Ada",90.0),("Bob",70.0),("Cy",0.0)])
_g3 = Gradebook()
for _n in ["Zoe","Amy"]:
    _g3.add_student(_n); _g3.add_grade(_n, 80)
t('ranking ties are alphabetical',lambda:_g3.ranking(),[("Amy",80.0),("Zoe",80.0)])
t('report',lambda:_make().report(),"Ada: 90.0 (A)\nBob: 70.0 (C)\nCy: n/a")
t('report grade F',lambda:(lambda g:(g.add_student("X"),g.add_grade("X",59),g.report())[-1])(Gradebook()),"X: 59.0 (F)")`,
hint:'add_grade: check the name first (KeyError), then the range (ValueError), then append. average: round(sum / len, 1), 0.0 when the list is empty. ranking: sorted with key=lambda row: (-row[1], row[0]). report: sort names, build "Name: avg (letter)" lines and join with "\\n".',
build:'Make every test pass. Then add a method best_student() and a test for it.'});

X({id:'pjx2',lv:'i',t:'Project: shopping cart (JavaScript)',run:'js',file:'cart.js',
x:r`<p>Build the logic of an online shop's <strong>cart</strong>: a class that stores items, changes quantities and calculates a total with a discount code. Money bug alert: computers store decimals inexactly (<code>0.1 + 0.2</code> is <code>0.30000000000000004</code>). A professional approach is to keep prices in <strong>cents</strong> (whole numbers) and only format them at the end. The tests below use cents everywhere. Rules: adding the same item again raises its quantity; removing more than exists removes the item; codes <code>SAVE10</code> (10% off the subtotal, rounded down to whole cents) and <code>FIVEOFF</code> (500 cents off, only when the subtotal is at least 2000) are valid; an unknown code is rejected; only one code can be active at a time (the newest replaces the old one); the total never goes below 0.</p>`,
tr:r`Implement <code>add(name, priceCents, qty = 1)</code>, <code>remove(name, qty = 1)</code>, <code>count()</code> (total number of units), <code>subtotal()</code>, <code>applyCode(code)</code> (returns true if valid, false otherwise) and <code>total()</code>.`,
c:r`
class Cart {
  constructor() {
    this.items = {};
  }

  // TODO: add, remove, count, subtotal, applyCode, total
}

const cart = new Cart();
console.log(Object.keys(cart.items).length);
`,
o:r`
0
`,
q:['Why keep prices in cents (whole numbers)?',['It is shorter to type','Decimal fractions are stored inexactly, so sums can be off by tiny amounts','Cents are required by law'],1,'<code>0.1 + 0.2</code> is not exactly 0.3 in binary floating point. Whole cents add up exactly.'],
sol:r`
class Cart {
  constructor() {
    this.items = {};
    this.code = null;
  }

  add(name, priceCents, qty = 1) {
    if (this.items[name]) {
      this.items[name].qty += qty;
    } else {
      this.items[name] = { price: priceCents, qty };
    }
  }

  remove(name, qty = 1) {
    const item = this.items[name];
    if (!item) return;
    item.qty -= qty;
    if (item.qty <= 0) delete this.items[name];
  }

  count() {
    return Object.values(this.items).reduce((n, i) => n + i.qty, 0);
  }

  subtotal() {
    return Object.values(this.items).reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  applyCode(code) {
    if (code === "SAVE10" || code === "FIVEOFF") {
      this.code = code;
      return true;
    }
    return false;
  }

  total() {
    const sub = this.subtotal();
    let discount = 0;
    if (this.code === "SAVE10") discount = Math.floor(sub * 0.1);
    if (this.code === "FIVEOFF" && sub >= 2000) discount = 500;
    return Math.max(0, sub - discount);
  }
}

const cart = new Cart();
console.log(Object.keys(cart.items).length);
`,
ck:[['has add, remove, count, subtotal, applyCode and total methods',c=>['add','remove','count','subtotal','applyCode','total'].every(m=>new RegExp('\\b'+m+'\\s*\\(').test(c))]],
test:r`
const _c = () => { const k = new Cart(); k.add("pen", 150, 2); k.add("book", 1200); return k; };
t('count counts units',()=>_c().count(),3)
t('subtotal',()=>_c().subtotal(),1500)
t('adding the same item again raises the quantity',()=>{const k=_c();k.add("pen",150,3);return k.count()},6)
t('remove some',()=>{const k=_c();k.remove("pen");return k.count()},2)
t('remove everything of an item',()=>{const k=_c();k.remove("pen",5);return [k.count(),k.subtotal()]},[1,1200])
t('remove an unknown item does nothing',()=>{const k=_c();k.remove("nope");return k.count()},3)
t('total without a code',()=>_c().total(),1500)
t('SAVE10 is accepted',()=>_c().applyCode("SAVE10"),true)
t('a bad code is rejected',()=>_c().applyCode("FREE"),false)
t('SAVE10 takes 10 percent',()=>{const k=_c();k.applyCode("SAVE10");return k.total()},1350)
t('SAVE10 rounds the discount down',()=>{const k=new Cart();k.add("x",199);k.applyCode("SAVE10");return k.total()},180)
t('FIVEOFF needs a subtotal of 2000',()=>{const k=_c();k.applyCode("FIVEOFF");return k.total()},1500)
t('FIVEOFF takes 500 off',()=>{const k=_c();k.add("lamp",1000);k.applyCode("FIVEOFF");return k.total()},2000)
t('the newest code replaces the old one',()=>{const k=_c();k.add("lamp",1000);k.applyCode("SAVE10");k.applyCode("FIVEOFF");return k.total()},2000)
t('a rejected code keeps the old one',()=>{const k=_c();k.applyCode("SAVE10");k.applyCode("BAD");return k.total()},1350)
t('the total never goes below zero',()=>{const k=new Cart();k.add("x",100);k.add("y",1900);k.remove("y");k.applyCode("FIVEOFF");return k.total()},100)`,
hint:'Store items as { price, qty } by name. add: raise qty or create. remove: lower qty and delete the item at 0 or less. subtotal: sum price * qty. total: subtotal minus the discount (Math.floor(sub * 0.1) or 500 when sub >= 2000), at least 0.',
build:'Make every test pass. Then add a method that prints a receipt line for each item.'});

X({id:'pjx3',lv:'a',t:'Project: LRU cache and memoize decorator (Python)',run:'py',file:'cache.py',
x:r`<p>A <strong>cache</strong> remembers answers to avoid repeating slow work. Memory is limited, so a cache must throw something away when it is full. The popular rule is <strong>LRU</strong> (least recently used): evict the entry that has not been touched for the longest time. Both <code>get</code> and <code>put</code> must be fast (O(1)). In Python, <code>collections.OrderedDict</code> remembers order and has <code>move_to_end(key)</code> and <code>popitem(last=False)</code> (removes the oldest), which is everything you need. A <strong>decorator</strong> wraps a function: <code>@memoize</code> above <code>def fib(n)</code> replaces <code>fib</code> by a version that checks a cache first. In this project the two parts meet: <code>memoize</code> uses an <code>LRUCache</code>.</p>`,
tr:r`Implement <code>LRUCache(capacity)</code> with <code>get(key)</code> (the value, or <code>None</code>; marks the key as recently used), <code>put(key, value)</code> (updates or adds, evicts the least recently used when over capacity) and <code>__len__</code>. Then implement <code>memoize(fn, capacity=128)</code> as a decorator: results are cached by the arguments, and the wrapper has a <code>cache_info()</code> method returning <code>(hits, misses)</code>.`,
c:r`
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.data = OrderedDict()

    # TODO: get, put, __len__


def memoize(fn, capacity=128):
    # TODO: return a wrapper that caches fn's results and has cache_info()
    return fn


cache = LRUCache(2)
print(len(cache.data))
`,
o:r`
0
`,
q:['In an LRU cache of size 2 holding A then B, what is evicted when you add C after reading A?',['A','B','C'],1,'Reading A made it the most recently used, so B is the least recently used.'],
sol:r`
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.data = OrderedDict()

    def get(self, key):
        if key not in self.data:
            return None
        self.data.move_to_end(key)
        return self.data[key]

    def put(self, key, value):
        if key in self.data:
            self.data.move_to_end(key)
        self.data[key] = value
        if len(self.data) > self.capacity:
            self.data.popitem(last=False)

    def __len__(self):
        return len(self.data)


def memoize(fn, capacity=128):
    cache = LRUCache(capacity)
    stats = {"hits": 0, "misses": 0}
    missing = object()

    def wrapper(*args):
        value = cache.get(args)
        if value is not None:
            stats["hits"] += 1
            return value[0]
        stats["misses"] += 1
        result = fn(*args)
        cache.put(args, (result,))
        return result

    wrapper.cache_info = lambda: (stats["hits"], stats["misses"])
    return wrapper


cache = LRUCache(2)
print(len(cache.data))
`,
ck:[['LRUCache has get, put and __len__',c=>/def\s+get\s*\(/.test(c)&&/def\s+put\s*\(/.test(c)&&/def\s+__len__\s*\(/.test(c)],['uses move_to_end and popitem(last=False)',c=>/move_to_end/.test(c)&&/popitem/.test(c),'n'],['memoize defines a wrapper with cache_info',c=>/def\s+wrapper|lambda/.test(c)&&/cache_info/.test(c),'n']],
test:r`
_c = LRUCache(2)
_c.put("a", 1); _c.put("b", 2)
t('get a stored value',lambda:_c.get("a"),1)
_c.put("c", 3)
t('b was evicted (a was used more recently)',lambda:_c.get("b"),None)
t('a is still there',lambda:_c.get("a"),1)
t('c is there',lambda:_c.get("c"),3)
t('length respects capacity',lambda:len(_c),2)
_d = LRUCache(2)
_d.put("x", 1); _d.put("y", 2); _d.put("x", 10)
_d.put("z", 3)
t('updating a key refreshes it',lambda:(_d.get("x"),_d.get("y")),(10,None))
t('missing key',lambda:LRUCache(1).get("nope"),None)
_calls = []
@memoize
def _slow(n):
    _calls.append(n)
    return n * n
t('memoize returns the right value',lambda:_slow(4),16)
t('memoize does not call again for the same argument',lambda:(_slow(4),len(_calls))[1],1)
t('cache_info counts hits and misses',lambda:(_slow(5),_slow(5),_slow.cache_info())[-1],(2,2))
_k = []
@memoize
def _add(a, b):
    _k.append(1)
    return a + b
t('different arguments are different entries',lambda:(_add(1,2),_add(2,1),len(_k))[-1],2)
_z = []
def _zero(n):
    _z.append(n)
    return 0
_mz = memoize(_zero)
t('a result of 0 is cached too',lambda:(_mz(1),_mz(1),len(_z))[-1],1)`,
hint:'get: return None if missing, else move_to_end(key) and return the value. put: store it (move_to_end if it existed) and when len > capacity call popitem(last=False). memoize: cache = LRUCache(capacity); key = args; store results wrapped in a tuple so that 0 or None results still count as cached.',
build:'Make every test pass. Then time a memoized fib(35) against the plain version.'});

X({id:'pjx4',lv:'a',t:'Project: event bus (JavaScript)',run:'js',file:'eventbus.js',
x:r`<p>Many programs are built from parts that must <em>talk without knowing each other</em>: a button click, a finished download, a chat message. The pattern is an <strong>event bus</strong> (also called publish/subscribe): parts <code>on("event", fn)</code> to listen and <code>emit("event", data)</code> to announce, and the bus calls every listener. This is the idea behind the DOM's <code>addEventListener</code>, Node's <code>EventEmitter</code>, and messaging systems. Details that make it production quality: <code>on</code> returns a function that unsubscribes; <code>once</code> listeners run only one time; one broken listener must not stop the others (catch its error and store it); and removing a listener while an event is being emitted must not skip the next one (loop over a <em>copy</em> of the list).</p>`,
tr:r`Implement <code>on(event, fn)</code> (returns an unsubscribe function), <code>once(event, fn)</code>, <code>off(event, fn)</code> and <code>emit(event, ...args)</code> (calls the listeners in the order they were added with the args, returns how many ran; a listener that throws is skipped and its error is pushed to <code>this.errors</code>).`,
c:r`
class EventBus {
  constructor() {
    this.listeners = {};
    this.errors = [];
  }

  // TODO: on, once, off, emit
}

const bus = new EventBus();
console.log(Object.keys(bus.listeners).length, bus.errors.length);
`,
o:r`
0 0
`,
q:['Why should <code>emit</code> loop over a copy of the listener list?',['A copy is faster','A listener may unsubscribe itself while running, which would otherwise make the loop skip the next listener','Copies are required by JavaScript'],1,'Changing an array while you loop over it moves the items under the loop. Looping over a copy avoids that.'],
sol:r`
class EventBus {
  constructor() {
    this.listeners = {};
    this.errors = [];
  }

  on(event, fn) {
    (this.listeners[event] ||= []).push(fn);
    return () => this.off(event, fn);
  }

  once(event, fn) {
    const wrapper = (...args) => {
      this.off(event, wrapper);
      return fn(...args);
    };
    return this.on(event, wrapper);
  }

  off(event, fn) {
    const list = this.listeners[event];
    if (!list) return;
    const i = list.indexOf(fn);
    if (i >= 0) list.splice(i, 1);
  }

  emit(event, ...args) {
    const list = (this.listeners[event] || []).slice();
    let ran = 0;
    for (const fn of list) {
      try {
        fn(...args);
        ran++;
      } catch (e) {
        this.errors.push(e);
      }
    }
    return ran;
  }
}

const bus = new EventBus();
console.log(Object.keys(bus.listeners).length, bus.errors.length);
`,
ck:[['has on, once, off and emit methods',c=>['on','once','off','emit'].every(m=>new RegExp('\\b'+m+'\\s*\\(').test(c))],['uses try and catch in emit',c=>/try\s*\{/.test(c)&&/catch/.test(c),'n']],
test:r`
t('emit calls a listener with the arguments',()=>{const b=new EventBus();let got;b.on("x",(a,c)=>{got=[a,c]});b.emit("x",1,2);return got},[1,2])
t('emit returns the number of listeners that ran',()=>{const b=new EventBus();b.on("x",()=>{});b.on("x",()=>{});return b.emit("x")},2)
t('emit with no listeners returns 0',()=>new EventBus().emit("nothing"),0)
t('listeners run in order',()=>{const b=new EventBus();const log=[];b.on("x",()=>log.push("a"));b.on("x",()=>log.push("b"));b.emit("x");return log},["a","b"])
t('on returns an unsubscribe function',()=>{const b=new EventBus();let n=0;const off=b.on("x",()=>n++);b.emit("x");off();b.emit("x");return n},1)
t('off removes a listener',()=>{const b=new EventBus();let n=0;const f=()=>n++;b.on("x",f);b.off("x",f);b.emit("x");return n},0)
t('off for an unknown event does nothing',()=>{const b=new EventBus();b.off("x",()=>{});return true},true)
t('once runs only one time',()=>{const b=new EventBus();let n=0;b.once("x",()=>n++);b.emit("x");b.emit("x");return n},1)
t('once passes the arguments',()=>{const b=new EventBus();let got;b.once("x",v=>{got=v});b.emit("x",42);return got},42)
t('a throwing listener does not stop the others',()=>{const b=new EventBus();let n=0;b.on("x",()=>{throw new Error("boom")});b.on("x",()=>n++);return [b.emit("x"),n]},[1,1])
t('the error is stored',()=>{const b=new EventBus();b.on("x",()=>{throw new Error("boom")});b.emit("x");return b.errors.map(e=>e.message)},["boom"])
t('unsubscribing inside a listener does not skip the next one',()=>{const b=new EventBus();const log=[];const off=b.on("x",()=>{log.push("a");off()});b.on("x",()=>log.push("b"));b.emit("x");return log},["a","b"])
t('events are separate',()=>{const b=new EventBus();let n=0;b.on("a",()=>n++);b.emit("b");return n},0)`,
hint:'Keep a list of functions per event name. on: push and return () => this.off(event, fn). once: wrap fn in a function that calls off for itself first. emit: loop over listeners.slice(), try { fn(...args); ran++ } catch (e) { this.errors.push(e) }.',
build:'Make every test pass. Then add a listenerCount(event) method.'});
