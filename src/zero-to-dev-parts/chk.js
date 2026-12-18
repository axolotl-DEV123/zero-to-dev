/* ---------------- build checker data ----------------
   Rule = [message, test, flag]. test = RegExp (run on YOUR NEW CODE, comments removed) or function(code, output).
   flag 'o' = RegExp runs on program output. '!' = RegExp must NOT match. Tests (HT) run hidden code after yours. */
const cn=(re,n)=>c=>(c.match(re)||[]).length>=n;
const ol=n=>(c,o)=>o.split('\n').filter(s=>s.trim()).length>=n;
const URL_GH=/github\.com\/[\w.-]+\/[\w.-]+/i;
const CHK={
st1:{r:[['prints at least 3 lines with console.log',cn(/console\.log\s*\(/g,3)],['the output has 3 or more lines',ol(3),'f'],['has your own console.log lines',/console\.log\s*\(/,'n']]},
st2:{r:[['declares variables name, age, city and hobby',c=>['name','age','city','hobby'].every(v=>new RegExp('\\b(let|const|var)\\s+'+v+'\\b').test(c))],['builds one sentence from the variables (template string or +)',/\$\{|\+\s*\w+|\w+\s*\+/],['prints it',/console\.log\s*\(/]]},
st3:{r:[['has an hour variable or parameter',/\bhour\b/i],['picks between three greetings with if / else if / else',c=>/\bif\b/.test(c)&&/else\s+if/.test(c)&&/\belse\b/.test(c)],['mentions morning, afternoon and evening',c=>/morning/i.test(c)&&/afternoon/i.test(c)&&/evening/i.test(c)],['tested with three different hours (3+ output lines)',ol(3),'f']]},
st4:{r:[['uses a loop',/\b(for|while)\b/],['the output shows 7 x 7 = 49 and 7 x 10 = 70',(c,o)=>/\b49\b/.test(o)&&/\b70\b/.test(o)],['is not hard-wired to 7: uses a variable or a function parameter',/\bfunction\s+\w+\s*\(\s*\w+|=>|(let|const|var)\s+\w+\s*=\s*7\b/]]},
st5:{r:[['defines celsiusToF and isEven',c=>/celsiusToF/.test(c)&&/isEven/.test(c)]],t:true},
st6:{r:[['has an array of 8 numbers',/\[\s*(-?\d+(\.\d+)?\s*,\s*){7}-?\d+(\.\d+)?\s*,?\s*\]/],['finds the lowest and highest (Math.min / Math.max or a loop)',/Math\.(min|max)|<\s*\w+\s*\)|>\s*\w+\s*\)/],['computes the average by dividing the sum by the count',/\/\s*(\w+\.length|8)\b/],['prints at least 3 results',ol(3),'f']]},

py1:{min:5,r:[['prints at least 5 lines with print()',cn(/\bprint\s*\(/g,5)],['the output has 5 or more lines',ol(5),'f']]},
py2:{r:[['stores bill and tip percent in variables',c=>/\bbill\w*\s*=/i.test(c)&&/\btip\w*\s*=/i.test(c)],['formats the total to 2 decimals (round or :.2f)',/round\s*\(|\.2f/],['the output shows a number with 2 decimals',/\d+\.\d{2}\b/,'o']]},
py3:{r:[['has a secret value',/\bsecret\w*\s*=/i],['loops over the guesses (for or while)',/\b(while|for)\b/],['compares the guess with if / elif / else',c=>/\bif\b/.test(c)&&/\b(elif|else)\b/.test(c)],['prints "higher" and "lower" hints',(c,o)=>/higher/i.test(c)&&/lower/i.test(c)]]},
py4:{r:[['stores contacts in a dict',/\{[^}]*:[^}]*\}|\{\s*\}|\bdict\s*\(/],['defines at least 3 functions',cn(/\bdef\s+\w+/g,3)],['has add, find and list functions',c=>/def\s+\w*add\w*/i.test(c)&&/def\s+\w*(find|get|lookup|search)\w*/i.test(c)&&/def\s+\w*(list|show|all|print)\w*/i.test(c)],['calls them and prints something',ol(1),'f']]},
py5:{r:[['defines is_prime, reverse_words and count_vowels',c=>/def\s+is_prime/.test(c)&&/def\s+reverse_words/.test(c)&&/def\s+count_vowels/.test(c)]],t:true},
py6:{r:[['defines word_frequency(text)',/def\s+word_frequency\s*\(/],['counts words (dict, Counter or .count)',/Counter|\{\s*\}|dict\s*\(|\.count\s*\(|\.get\s*\(/],['returns the top 3 (slice, most_common(3) or sorted)',/most_common\s*\(\s*3|\[\s*:\s*3\s*\]|sorted\s*\(/]],t:true},
py7:{r:[['defines class Library',/class\s+Library\b/],['has check_out and return_book methods',c=>/def\s+check_out\s*\(/.test(c)&&/def\s+return_book\s*\(/.test(c)],['keeps a collection of books',/\[\s*\]|\{\s*\}|set\s*\(|list\s*\(|dict\s*\(/],['refuses to lend the same book twice (raise, return False or a message)',/raise\b|return\s+False|already|not\s+available|unavailable/i],['uses the class (creates a Library and calls a method)',/Library\s*\([^)]*\)[\s\S]*\.check_out\s*\(|\.check_out\s*\(/]]},
py8:{r:[['uses try / except',c=>/\btry\s*:/.test(c)&&/\bexcept\b/.test(c)],['converts text to a number with int() or float()',/\b(int|float)\s*\(/],['writes a context manager (@contextmanager or __enter__/__exit__)',/contextmanager|__enter__/],['uses it with a with-block and measures time',c=>/\bwith\s+\w+/.test(c)&&/perf_counter|time\.time|monotonic|process_time/.test(c)]]},
py9:{r:[['defines a retry decorator',/def\s+retry\s*\(/],['uses it as @retry(3)',/@retry\s*\(\s*3\s*\)/],['has a generator with yield',/\byield\b/],['the generator runs forever (while True) and tests for primes',c=>/while\s+True/.test(c)&&/prime/i.test(c)]],t:true},
py10:{r:[['imports asyncio',/import\s+asyncio|from\s+asyncio/],['defines an async def function that awaits asyncio.sleep',c=>/async\s+def/.test(c)&&/await\s+asyncio\.sleep/.test(c)],['runs 5 tasks at once with asyncio.gather',/asyncio\.gather\s*\(/],['measures and prints the total time',c=>/perf_counter|time\.time|monotonic/.test(c)]]},

js1:{r:[['prints at least 10 expressions',cn(/console\.log\s*\(/g,10)],['mixes strings and numbers',/["'`]\s*[+\-*\/]\s*\d|\d\s*[+\-*\/]\s*["'`]/],['uses == or === on mixed types',/==/],['uses booleans',/\b(true|false)\b/]]},
js2:{r:[['models songs as an array of objects',/\[\s*\{[\s\S]*?\}\s*[,\]]|\.push\s*\(\s*\{/],['adds songs with push',/\.push\s*\(/],['removes a song (splice, filter, pop or shift)',/\.(splice|filter|pop|shift)\s*\(/],['prints a summary line for each song (forEach, for or map)',/\.forEach\s*\(|\bfor\s*\(|\.map\s*\(/],['builds the line with a template string or +',/`[^`]*\$\{|["']\s*\+/]]},
js3:{r:[['defines at least 5 arrow functions',cn(/=>/g,5)],['has clamp, average, capitalize and range',c=>['clamp','average','capitalize','range'].every(n=>new RegExp('\\b'+n+'\\b').test(c))],['has a sum-of-digits function',/digit/i]],t:true},
js4:{r:[['has a list of orders (array of objects)',/\[\s*\{[\s\S]*?\}\s*[,\]]/],['uses reduce at least twice',cn(/\.reduce\s*\(/g,2)],['uses map or filter',/\.(map|filter)\s*\(/],['works out revenue per customer',/customer/i],['finds the top customer (sort, max or reduce)',/\.sort\s*\(|Math\.max|Object\.entries|top/i],['prints at least 3 results',ol(3),'f']]},
js5:{r:[['defines makeCounter and once',c=>/makeCounter/.test(c)&&/\bonce\b/.test(c)],['uses a closure (a function returning a function)',/return\s+(\(|function|\w+\s*=>)|return\s*\(\s*\)\s*=>/]],t:true},
js6:{r:[['defines class BankAccount',/class\s+BankAccount\b/],['has a private field (#balance)',/#\w+/],['has deposit and withdraw methods',c=>/\bdeposit\s*\(/.test(c)&&/\bwithdraw\s*\(/.test(c)],['defines SavingsAccount extends BankAccount and calls super',c=>/class\s+SavingsAccount\s+extends\s+BankAccount/.test(c)&&/super\s*[.(]/.test(c)],['refuses to overdraw (throw or return false)',/throw\b|return\s+false|insufficient/i],['uses the classes',/new\s+(BankAccount|SavingsAccount)\s*\(/]]},
js7:{r:[['defines fakeFetch',/fakeFetch/],['uses setTimeout for the delay',/setTimeout\s*\(/],['loads items in parallel with Promise.all or allSettled',/Promise\.(all|allSettled)\s*\(/],['makes one item fail (reject or throw)',/reject\s*\(|throw\b/],['handles the failure (catch, try or allSettled)',/\.catch\s*\(|\btry\s*\{|allSettled/],['loads 5 items',/\b5\b|\[\s*1\s*,\s*2\s*,\s*3\s*,\s*4\s*,\s*5\s*\]/]]},
js8:{r:[['uses setTimeout',/setTimeout\s*\(/],['uses a Promise (then or await)',c=>/Promise|async/.test(c)&&/\.then\s*\(|await\b/.test(c)],['uses a microtask (Promise.resolve or queueMicrotask)',/Promise\.resolve|queueMicrotask|\.then\s*\(/],['prints at least 4 lines',ol(4),'f'],['writes your own new lines (setTimeout, Promise or await)',/setTimeout|Promise|\.then|await/,'n']]},
js9:{r:[['defines a generator (function*)',/function\s*\*|\*\s*\w+\s*\(/],['yields Fibonacci numbers in a loop',c=>/\byield\b/.test(c)&&/fib/i.test(c)],['creates a Proxy with a get trap that logs',c=>/new\s+Proxy\s*\(/.test(c)&&/\bget\b/.test(c)&&/console\.log/.test(c)],['the output shows Fibonacci numbers',(c,o)=>/\b8\b/.test(o)&&/\b13\b/.test(o),'f']]},

ts1:{r:[['adds at least 3 type annotations',cn(/:\s*(string|number|boolean|void|any\[\]|\w+\[\]|Array<[^>]+>|Record<[^>]+>)/g,3)],['annotates the return type',/\)\s*:\s*[\w<>\[\]| ]+\s*(\{|=>)/],['runs without errors',(c,o)=>!/error/i.test(o),'f'],['adds type annotations of your own (new lines)',/:\s*(string|number|boolean|void)\b/,'n']]},
ts2:{r:[['defines interface User',/interface\s+User\b/],['has a function that takes User[]',/\(\s*\w+\s*:\s*(User\[\]|Array<User>|readonly\s+User\[\])/],['loops or maps over the users',/\.map\s*\(|\bfor\s*\(|\.forEach\s*\(/],['pads or joins into table lines (padEnd, join or a template)',/padEnd|padStart|\.join\s*\(|`[^`]*\$\{/],['prints the lines',ol(1),'f']]},
ts3:{r:[['declares string | number | string[] as the parameter type',/string\s*\|\s*number\s*\|\s*string\s*\[\]|string\s*\|\s*string\s*\[\]\s*\|\s*number|number\s*\|\s*string\s*\|\s*string\s*\[\]/],['narrows with typeof (and Array.isArray)',c=>/typeof\s+\w+\s*===?\s*["']string["']/.test(c)&&(/typeof\s+\w+\s*===?\s*["']number["']/.test(c)||/Array\.isArray/.test(c))],['calls it with all three kinds',ol(3),'f']]},
ts4:{r:[['defines class Queue<T>',/class\s+Queue\s*<\s*T\s*>/],['has enqueue, dequeue and peek',c=>/enqueue\s*\(/.test(c)&&/dequeue\s*\(/.test(c)&&/peek\s*\(/.test(c)]],t:true},
ts5:{r:[['defines type DeepReadonly<T>',/type\s+DeepReadonly\s*<\s*T\s*>/],['uses a mapped type with readonly',c=>/\[\s*\w+\s+in\s+keyof\s+T\s*\]/.test(c)&&/readonly/.test(c)],['defines Todo',/(interface|type)\s+Todo\b/],['accepts a Partial<Todo> patch',/Partial\s*<\s*Todo\s*>/],['returns a new Todo with the patch applied (spread or Object.assign)',/\.\.\.\s*\w+|Object\.assign/]]},
ts6:{r:[['defines type Payment as a union',/type\s+Payment\s*=/],['uses a "kind" tag for card, cash and transfer',c=>/["']card["']/.test(c)&&/["']cash["']/.test(c)&&/["']transfer["']/.test(c)],['writes describe(payment)',/function\s+describe\s*\(|const\s+describe\b/],['switches on the tag',/switch\s*\(|\bcase\s+["']/],['makes it exhaustive with never',/\bnever\b/]]},

ht1:{html:1,r:[['has an <h1> heading',/<h1[\s>]/i],['has at least 2 paragraphs',cn(/<p[\s>]/gi,2)],['has a list with at least 5 items',c=>(c.match(/<li[\s>]/gi)||[]).length>=5&&/<(ul|ol)[\s>]/i.test(c)]]},
ht2:{html:1,r:[['has a title heading',/<h1[\s>]|<h2[\s>]/i],['has an ingredient list (<ul>)',/<ul[\s>]/i],['has numbered steps (<ol>)',/<ol[\s>]/i],['has at least 5 list items in total',cn(/<li[\s>]/gi,5)],['links to a source with a real https:// address',/<a\s[^>]*href\s*=\s*["']https?:\/\/[^"']+["']/i]]},
ht3:{html:1,r:[['has a <form>',/<form[\s>]/i],['has a name field and an email field (type="email")',c=>/<input[^>]*name|<input[^>]*type\s*=\s*["']text/i.test(c)&&/type\s*=\s*["']email["']/i.test(c)],['has a <select> with at least 2 options',c=>/<select[\s>]/i.test(c)&&(c.match(/<option[\s>]/gi)||[]).length>=2],['has a <textarea> for the message',/<textarea[\s>]/i],['marks at least 2 fields as required',cn(/\brequired\b/gi,2)],['has labels',/<label[\s>]/i],['has a submit button',/<button[\s>]|type\s*=\s*["']submit["']/i]]},
ht4:{html:1,r:[['has a <style> block',/<style[\s>]/i],['has at least 3 card elements that use class="..."',cn(/class\s*=\s*["'][^"']*["']/gi,3)],['styles with class selectors (.something { })',cn(/\.[\w-]+\s*\{/g,2)],['one card is highlighted by a second class or its own class',c=>/class\s*=\s*["'][^"']*\s[^"']*["']|highlight|featured|active/i.test(c)],['sets spacing (padding, margin or gap)',/padding|margin|gap/]]},
ht5:{html:1,r:[['has <header>, <nav>, <main> and <footer>',c=>['header','nav','main','footer'].every(t=>new RegExp('<'+t+'[\\s>]','i').test(c))],['has at least 3 cards in a grid or flex layout',c=>/display\s*:\s*(grid|flex)/i.test(c)&&(c.match(/class\s*=\s*["'][^"']*card/gi)||[]).length>=3],['adapts to small screens (@media, minmax or flex-wrap)',/@media|minmax\s*\(|auto-(fit|fill)|flex-wrap/i],['has the viewport meta tag',/<meta[^>]*viewport/i]]},
ht6:{html:1,r:[['has a toggle button',/<button[\s>]/i],['has a <script> that listens for the click',c=>/<script[\s>]/i.test(c)&&/addEventListener|onclick/i.test(c)],['switches a dark class or attribute',/classList\.(toggle|add)|setAttribute|dataset|\.className/],['remembers the choice with localStorage',c=>/localStorage\.setItem/.test(c)&&/localStorage\.getItem/.test(c)],['has dark-mode styling',/dark/i]]},

jv1:{min:1,r:[['prints a message with System.out.println',/System\.out\.print(ln)?\s*\(/],['prints your own message (a changed println line)',/System\.out\.print/,'n']]},
jv2:{r:[['uses printf',/printf\s*\(/],['prints two decimals (%.2f)',/%\.2f/],['converts with a formula (9/5, 1.8 or 32)',/\b(9|1\.8|32)\b/],['uses double or float values',/\b(double|float)\b/]]},
jv3:{r:[['has an int array',/int\s*\[\s*\]|int\s+\w+\s*\[\s*\]/],['loops over it',/\bfor\s*\(/],['finds the min and max (Math.min/max or comparisons)',/Math\.(min|max)|<\s*\w*min|>\s*\w*max|min\s*=|max\s*=/i],['calculates the average',/average|avg|mean|\/\s*\w+\.length/i],['lists values above average with an if',/if\s*\([^)]*>\s*\w*(avg|average|mean)\w*/i]]},
jv4:{r:[['defines Shape',/(abstract\s+class|interface|class)\s+Shape\b/],['Circle and Rectangle extend or implement Shape',c=>/class\s+Circle\s+(extends|implements)\s+Shape/.test(c)&&/class\s+Rectangle\s+(extends|implements)\s+Shape/.test(c)],['each has an area() method',cn(/double\s+area\s*\(\s*\)/g,2)],['stores mixed shapes in an array or list',/Shape\s*\[\s*\]|List\s*<\s*Shape\s*>|new\s+Shape\s*\[/],['prints each shape',/System\.out\.print/]]},
jv5:{r:[['defines record Person',/record\s+Person\b/],['uses streams',/\.stream\s*\(\s*\)/],['groups with groupingBy',/groupingBy\s*\(/],['counts each group',/counting\s*\(\s*\)/],['has an age band (like age / 10 or a range)',/age\w*\s*(\(\s*\))?\s*(\/|<|>=|>)/]]},
jv6:{r:[['defines generic Pair<A, B>',/(class|record)\s+Pair\s*<\s*A\s*,\s*B\s*>/],['uses a thread pool (ExecutorService / Executors)',/ExecutorService|Executors\./],['submits tasks and gets Futures',c=>/Future\s*</.test(c)&&/\.submit\s*\(/.test(c)],['collects the results with get()',/\.get\s*\(\s*\)/],['shuts the pool down',/\.shutdown\s*\(/]]},

c1:{min:1,r:[['has a second printf that prints a number (%d)',/printf\s*\([^;]*%[dilu]/]]},
c2:{r:[['uses sizeof at least 5 times',cn(/sizeof\s*\(/g,5)],['loops from 1 to 5 for the squares',/for\s*\([^)]*\)/],['prints with printf and %zu or %d',/printf\s*\([^;]*%(zu|lu|d)/]]},
c3:{r:[['prints Fizz and Buzz',c=>/Fizz/.test(c)&&/Buzz/.test(c)],['tests multiples with %',/%\s*15|%\s*3[\s\S]*%\s*5/],['counts up to 30',/<=?\s*3[01]\b/],['draws a triangle of stars with nested loops',c=>/for[\s\S]*for/.test(c)&&/["']\*["']|\*\\n|putchar\s*\(\s*'\*'/.test(c)]]},
c4:{r:[['reverses a string in place (a function taking char *)',/void\s+\w*rev\w*\s*\(\s*char\s*\*/i],['uses strlen or finds the end of the string',/strlen\s*\(|\\0/],['swaps characters with a temporary variable',/\bchar\s+\w+\s*=\s*\w+\s*\[|tmp|temp/i],['has a function that counts words',/int\s+\w*(count|words)\w*\s*\(\s*(const\s+)?char\s*\*/i],['skips spaces (isspace or \' \')',/isspace|' '/]]},
c5:{r:[['defines swap with pointer parameters',/void\s+swap\s*\(\s*int\s*\*/],['assigns through a pointer (*a = ...)',/\*\s*\w+\s*=\s*[^=]/],['has a function that fills an array through a pointer',/void\s+\w+\s*\(\s*int\s*\*\s*\w+\s*,\s*int/],['prints the array before and after',cn(/printf\s*\(/g,2)],['writes your own pointer function (a new line with int *)',/\bint\s*\*/,'n']]},
c6:{r:[['allocates with malloc',/malloc\s*\(/],['grows with realloc',/realloc\s*\(/],['frees the memory',/\bfree\s*\(/],['uses sizeof when allocating',/sizeof/],['checks for NULL',/NULL|!\s*\w+\s*\)/]]},

cp1:{min:1,r:[['reads two numbers with std::cin',/cin\s*>>\s*\w+\s*(>>\s*\w+|;[\s\S]*cin\s*>>)/],['prints their sum with std::cout',/cout\s*<<[^;]*\+|cout\s*<<\s*\w*sum\w*/i]]},
cp2:{r:[['uses a vector of numbers',/vector\s*<\s*(int|double|float|long)\s*>/],['sorts it',/sort\s*\(/],['finds the median (size() / 2)',/size\s*\(\s*\)\s*\/\s*2|\/\s*2/],['works out the average',/accumulate|sum\s*\/|\/\s*\w+\.size\s*\(\s*\)|\/\s*5/],['prints with cout',/cout\s*<</]]},
cp3:{r:[['Shape has a virtual area()',/virtual\s+double\s+area\s*\(\s*\)/],['Circle and Rect inherit from Shape',c=>/class\s+Circle\s*:\s*public\s+Shape/.test(c)&&/class\s+Rect\w*\s*:\s*public\s+Shape/.test(c)],['both override area()',cn(/double\s+area\s*\(\s*\)\s*(const\s*)?(override)?/g,3)],['stores shapes through pointers (vector<Shape*> or smart pointers)',/(vector|array)\s*<\s*(Shape\s*\*|std::unique_ptr|unique_ptr|std::shared_ptr|shared_ptr)/],['adds up the areas in a loop',/for\s*\(/]]},
cp4:{r:[['opens a file in the constructor (fstream, ifstream or fopen)',/ifstream|ofstream|fstream|fopen/],['has a destructor (~ClassName)',/~\s*\w+\s*\(\s*\)/],['closes the file in the destructor',/~\s*\w+\s*\(\s*\)[\s\S]*?(close\s*\(|fclose)/],['prints something in the destructor to prove it ran',/~\s*\w+\s*\(\s*\)[\s\S]*?(cout|printf)/]]},
cp5:{r:[['defines a function template',/template\s*<\s*(typename|class)\s+T\s*>/],['takes a vector<T>',/vector\s*<\s*T\s*>/],['uses min/max (minmax_element, min_element or max_element)',/minmax_element|min_element|max_element/],['uses count, sort and accumulate',cn(/\b(count_if|count|sort|accumulate)\s*\(/g,3)]]},
cp6:{r:[['takes a vector<string> by value',/vector\s*<\s*(std::)?string\s*>\s+\w+\s*[,)]/],['moves it with std::move',/std::move\s*\(|\bmove\s*\(/],['stores it in a struct',/struct\s+\w+/],['times it (chrono)',/chrono/]]},

cs1:{min:1,r:[['prints with Console.WriteLine',/Console\.Write(Line)?\s*\(/],['prints your own text (a changed WriteLine line)',/Console\.Write/,'n']]},
cs2:{r:[['uses interpolated strings ($"...")',/\$"/],['converts km to miles (about 0.62 or 1.61)',/0\.62\d*|1\.6\d*|0\.6\d+/],['converts kg to pounds (about 2.2)',/2\.20\d*|2\.2\b|0\.45\d*/],['has a method for each conversion',cn(/(static\s+)?(double|decimal|float)\s+\w+\s*\(/g,2)]]},
cs3:{r:[['groups with GroupBy',/\.GroupBy\s*\(/],['groups by the first letter ([0] or First())',/\[\s*0\s*\]|\.First\s*\(\s*\)/],['counts each group',/\.Count\s*\(\s*\)|\.Count\b/],['prints the result with foreach',/foreach\s*\(/]]},
cs4:{r:[['defines record Invoice',/record\s+Invoice\b/],['has line items (a list or array)',/List\s*<|\[\s*\]|IReadOnlyList|IEnumerable/],['computes Total (property with => or get)',/Total\s*(=>|\{\s*get)/],['sums line items',/\.Sum\s*\(/],['makes a discounted copy with "with"',/\bwith\s*\{/]]},
cs5:{r:[['defines an async Task<T> method',/async\s+Task\s*<\s*\w+\s*>/],['waits 1 second with Task.Delay(1000)',/Task\.Delay\s*\(\s*1000/],['calls 3 at once with Task.WhenAll',/Task\.WhenAll\s*\(/],['uses await',/\bawait\b/],['times it (Stopwatch or DateTime)',/Stopwatch|DateTime/]]},
cs6:{r:[['defines records Circle and Rect',c=>/record\s+Circle/.test(c)&&/record\s+Rect/.test(c)],['writes Describe',/Describe\s*\(/],['uses a switch expression or statement',/\bswitch\b/],['uses property patterns ({ Name: ... })',/\{\s*\w+\s*:\s*[^}]+\}/]]},

as1:{min:1,r:[['adds 10 and 5 (or uses 15)',/\badd\s+\w+\s*,\s*5\b|\b15\b|\b0xf\b|\blea\b/i],['exits with a syscall',/syscall|int\s+0x80/i]]},
as2:{r:[['stores your name with db',/\bdb\b/i],['writes it with a write syscall (rax = 1)',/mov\s+(rax|eax)\s*,\s*1\b/i],['ends the string with a newline (10)',/,\s*(10|0xa)\b/i],['computes the length with $ - label (or equ)',/\$\s*-\s*\w+/],['exits cleanly',/mov\s+(rax|eax)\s*,\s*60\b|syscall/i],['uses your own text (a changed db line)',/\bdb\b/,'n']]},
as3:{r:[['divides with div or idiv',/\bi?div\b/i],['uses the remainder in rdx or edx',/\b(rdx|edx)\b/i],['exits with the remainder (mov rdi, rdx)',/mov\s+(rdi|edi)\s*,\s*(rdx|edx)/i],['tries multiplication with imul',/\bimul\b/i]]},
as4:{r:[['has a loop (loop, or cmp with a jump)',/\bloop\b|\bj(nz|ne|l|le|g|ge|mp)\b/i],['adds the counter to a total',/add\s+\w+\s*,\s*\w+/i],['counts with inc, dec or add',/\b(inc|dec)\b|add\s+\w+\s*,\s*1\b/i],['exits with the result',/syscall|int\s+0x80/i],['has your own loop lines (add, inc or dec)',/\badd\b|\binc\b|\bdec\b|\bloop\b/,'n']]},
as5:{r:[['defines a function label named square',/\bsquare\s*:/],['calls it',/\bcall\s+square/i],['multiplies (imul or mul)',/\bi?mul\b/i],['passes 9 in rdi',/mov\s+(rdi|edi)\s*,\s*9\b/i],['returns with ret',/\bret\b/i]]},
as6:{r:[['stores 5 numbers in memory (dd, dq or db)',/\b(dd|dq|db)\s+[^\n]*,[^\n]*,[^\n]*,[^\n]*,/i],['compares values with cmp',/\bcmp\b/i],['picks the larger with a jump or cmov',/\bcmov\w+|\bj(g|ge|l|le|a|b|ae|be)\b/i],['loops over the array',/\bloop\b|\b(inc|dec)\b|\bj(nz|ne|l|le|g|ge|mp)\b/i]]},

rs1:{min:2,r:[['prints at least 3 lines with println!',cn(/println!\s*\(/g,3)],['uses inline formatting like {name}',/\{\s*[a-z_]\w*\s*(:[^}]*)?\}/],['has your own println! lines',/println!/,'n']]},
rs2:{r:[['shadows a variable (let x ... let x ...)',/let\s+(?:mut\s+)?(\w+)\b[\s\S]*let\s+(?:mut\s+)?\1\b/],['uses checked arithmetic (checked_add, checked_mul ...)',/checked_(add|mul|sub)/],['uses a u8',/\bu8\b/],['handles the Option result (match, if let, unwrap_or)',/match\s|if\s+let|unwrap_or|\.expect\s*\(/],['prints the results',/println!\s*\(/]]},
rs3:{r:[['writes a function taking &str and returning &str',/fn\s+\w*first\w*\s*\(\s*\w+\s*:\s*&str\s*\)\s*->\s*&str|fn\s+\w+\s*\(\s*\w+\s*:\s*&str\s*\)\s*->\s*&str/],['finds the first word (split_whitespace, find or bytes)',/split_whitespace|\.find\s*\(|as_bytes|\.split\s*\(/],['calls it from main and prints',/println!\s*\(/]]},
rs4:{r:[['defines an enum for the traffic light',/enum\s+\w+/],['has a next() method with match',c=>/fn\s+next\s*\(/.test(c)&&/match\s+(self|\*self)/.test(c)],['defines struct Rectangle',/struct\s+Rectangle/],['has an area method (&self)',/fn\s+area\s*\(\s*&self/],['prints both',cn(/println!\s*\(/g,2)]]},
rs5:{r:[['defines parse_age(&str) -> Result<u8, String>',/fn\s+parse_age\s*\(\s*\w+\s*:\s*&str\s*\)\s*->\s*Result\s*<\s*u8\s*,\s*String\s*>/],['matches on the result',/match\s+parse_age|match\s+\w+/],['returns both Ok and Err',c=>/\bOk\s*\(/.test(c)&&/\bErr\s*\(/.test(c)],['tries 3 inputs',cn(/parse_age\s*\(/g,3)]]},
rs6:{r:[['defines trait Area',/trait\s+Area\b/],['implements it for Circle and Rect',c=>/impl\s+Area\s+for\s+Circle/.test(c)&&/impl\s+Area\s+for\s+Rect/.test(c)],['stores them in Vec<Box<dyn Area>>',/Vec\s*<\s*Box\s*<\s*dyn\s+Area\s*>\s*>/],['adds up the areas (sum or a loop)',/\.sum\s*(::<[^>]*>)?\s*\(|for\s+\w+\s+in/]]},
rs7:{r:[['uses an iterator (iter or into_iter)',/\.(iter|into_iter)\s*\(\s*\)/],['filters the even numbers',/\.filter\s*\([^)]*%\s*2/],['squares with map',/\.map\s*\(/],['sums in one chain',/\.sum\s*(::<[^>]*>)?\s*\(\s*\)/],['has your own iterator chain',/\.filter\s*\(|\.map\s*\(/,'n']]},
rs8:{r:[['spawns threads',/thread::spawn/],['shares data with Arc and Mutex',c=>/Arc\s*::\s*(new|clone)/.test(c)&&/Mutex\s*::\s*new/.test(c)],['locks and adds 100',c=>/\.lock\s*\(\s*\)/.test(c)&&/\b100\b/.test(c)],['joins every thread',/\.join\s*\(\s*\)/],['uses 8 threads',/\b8\b|0\s*\.\.\s*8/]]},

al1:{r:[['writes at least 2 new functions',cn(/\bdef\s+\w+/g,2)],['uses a set, dict or Counter',/\bset\s*\(|Counter|\{\s*\}|\bdict\s*\(|\bseen\b/],['compares against a slow version (nested loops or sorting)',c=>/for[\s\S]*for/.test(c)],['times or prints the comparison',/perf_counter|time\.time|print\s*\(/],['writes your own new functions (def lines)',/\bdef\s+\w+/,'n']]},
al2:{r:[['defines a Stack class and a Queue class',c=>/class\s+Stack\b/.test(c)&&/class\s+Queue\b/.test(c)],['Stack has push and pop',c=>/def\s+push\s*\(/.test(c)&&/def\s+pop\s*\(/.test(c)],['Queue has enqueue/dequeue (or append/popleft)',/def\s+(enqueue|dequeue|put|get|append|popleft)\s*\(/],['evaluates the postfix expression "3 4 + 2 *"',c=>/3\s+4\s*\+\s*2\s*\*|["']3 4 \+ 2 \*["']/.test(c)],['the output shows 14',/\b14\b/,'o']]},
al3:{r:[['defines power(x, n) recursively',c=>/def\s+power\s*\(/.test(c)&&(c.match(/\bpower\s*\(/g)||[]).length>=2],['counts nodes in the tree with a function',/def\s+\w*(count|size|nodes)\w*\s*\(/i],['the node counter calls itself',c=>{const m=c.match(/def\s+(\w*(?:count|size|nodes)\w*)\s*\(/i);return !!m&&(c.match(new RegExp('\\b'+m[1]+'\\s*\\(','g'))||[]).length>=3;}]],t:true},
al4:{r:[['implements quicksort',/def\s+quick_?sort\w*\s*\(/i],['picks a pivot and partitions',/pivot|partition/i],['times both sorts on 100,000 numbers',c=>/perf_counter|time\.time/.test(c)&&/100000|100_000|10\s*\*\*\s*5/.test(c)],['uses random numbers',/random/]],t:true},
al5:{r:[['has a grid of "1" and "0" characters',c=>/["']1["']/.test(c)&&/["']0["']/.test(c)],['defines a function that counts islands',/def\s+\w*island\w*\s*\(|def\s+count\w*\s*\(/i],['visits neighbours (4 directions)',cn(/[+-]\s*1/g,4)],['marks visited cells',/visited|seen|=\s*["']0["']|=\s*0\b/],['uses recursion, a stack or a deque (DFS or BFS)',/deque|stack|\.append\s*\(|\.pop\s*\(|def\s+\w+[\s\S]*\b\w+\s*\([^)]*\)[\s\S]*\bdef\b|dfs|bfs/i],['prints the island count',/print\s*\(/]]},
al6:{r:[['defines a function for the longest common subsequence',/def\s+\w*(lcs|common|subseq)\w*\s*\(/i],['builds a 2D table',/\[\s*\[|\*\s*\(?\s*(len|m|n)|for[\s\S]*for/],['compares characters and takes the max',c=>/==/.test(c)&&/max\s*\(/.test(c)],['prints a result',/print\s*\(/]],t:true},

jt1:{proof:1,min:20,hint:'Paste what your terminal printed (copy the text, no screenshots).',r:[['shows at least 4 lines of terminal text',(c)=>c.split('\n').filter(s=>s.trim()).length>=4],['shows a README file',/readme/i],['shows a script file (.py, .js or .sh)',/\.(py|js|sh)\b/i],['shows the output of running the script',(c)=>c.split('\n').filter(s=>s.trim()).length>=6]]},
jt2:{proof:1,min:20,hint:'Paste the link to your pull request and the output of git log --oneline.',r:[['contains a real GitHub pull request link (github.com/you/repo/pull/1)',/github\.com\/[\w.-]+\/[\w.-]+\/pull\/\d+/i],['shows at least 2 commits from git log --oneline (short hash + message)',c=>(c.match(/^\s*[0-9a-f]{7,}\s+\S+/gm)||[]).length>=2]]},
jt3:{sql:1,r:[['creates a table named movies',/create\s+table\s+(if\s+not\s+exists\s+)?movies\b/i],['inserts at least 8 rows (checked by running a count)',(c,o)=>{const m=[...o.matchAll(/\nn *\n-+\n(\d+) *\n\(1 row\)/g)];return m.length>0&&+m[m.length-1][1]>=8;},'p'],['queries the top rated (ORDER BY ... DESC and LIMIT)',c=>/order\s+by[^;]*(rating|score)[^;]*desc/i.test(c)&&/limit/i.test(c)],['counts per year (GROUP BY year with COUNT)',c=>/group\s+by\s+\w*year/i.test(c)&&/count\s*\(/i.test(c)],['averages the rating per genre (AVG ... GROUP BY genre)',c=>/avg\s*\(/i.test(c)&&/group\s+by\s+\w*genre/i.test(c)]],post:'SELECT COUNT(*) AS n FROM movies;'},
jt4:{sql:1,r:[['has a movies table and a reviews table',c=>/create\s+table\s+(if\s+not\s+exists\s+)?movies\b/i.test(c)&&/create\s+table\s+(if\s+not\s+exists\s+)?reviews\b/i.test(c)],['links reviews to movies (REFERENCES or movie_id)',/references\s+movies|movie_id/i],['has at least 3 review rows (checked by running a count)',(c,o)=>{const m=[...o.matchAll(/\nn *\n-+\n(\d+) *\n\(1 row\)/g)];return m.length>0&&+m[m.length-1][1]>=3;},'p'],['joins the tables',/\bjoin\b/i],['shows the average rating per movie (AVG + GROUP BY)',c=>/avg\s*\(/i.test(c)&&/group\s+by/i.test(c)]],post:'SELECT COUNT(*) AS n FROM reviews;'},
jt5:{r:[['adds a DELETE route',/["']DELETE["']/],['reads the id from the path (/users/:id)',/split\s*\(|startsWith\s*\(\s*["']\/users\/|match\s*\(|parseInt|Number\s*\(|slice\s*\(/],['makes at least 6 handle() calls',cn(/\bhandle\s*\(/g,6)],['answers 404 for an unknown id',/404/]],t:true},
jt6:{r:[['defines count_vowels',/def\s+count_vowels\s*\(/],['has at least 5 test methods (def test_...)',cn(/def\s+test_\w+/g,5)],['tests empty text',/count_vowels\s*\(\s*(""|'')\s*\)/],['tests capital letters',/count_vowels\s*\(\s*["'][^"']*[A-Z][^"']*["']\s*\)/],['all your tests pass (OK in the output)',(c,o)=>/\bOK\b/.test(o)&&!/FAILED|ERROR/.test(o),'f']]},
jt7:{proof:1,min:400,hint:'Paste your résumé text, your README text, and a line with the feedback you got from a real person.',r:[['is at least 400 characters long',c=>c.length>=400],['has an experience or projects section',/experience|projects?/i],['has a skills section',/skills?/i],['has a contact or link (email or github.com)',/@\w+\.\w+|github\.com|linkedin\.com/i],['contains a README (mentions how to run or install)',/readme|install|run |usage|how to/i],['records feedback you got from a real person',/feedback|told me|said|unclear|suggest|asked me/i]]},

pj1:{tests:1,r:[]},pj2:{tests:1,r:[]},pj4:{tests:1,r:[]},pj5:{tests:1,r:[]},
pj3:{html:1,r:[['has your name as an <h1>',/<h1[\s>][^<]*[A-Za-z]/i],['lists at least 3 projects',c=>(c.match(/<li[\s>]/gi)||[]).length>=3||(c.match(/class\s*=\s*["'][^"']*(project|card)/gi)||[]).length>=3],['has a working dark/light toggle button with a script',c=>/<button[\s>]/i.test(c)&&/<script[\s>]/i.test(c)&&/addEventListener|onclick/i.test(c)],['uses your own colors (at least 2 color values)',cn(/#[0-9a-f]{3,8}\b|rgb\s*\(|hsl\s*\(/gi,2)],['works at 400 px wide (viewport meta or @media or max-width)',/viewport|@media|max-width/i]]},
pj6:{sql:1,r:[['has at least 3 new queries',cn(/\bselect\b/gi,3)],['joins tables',/\bjoin\b/i],['groups and sums (GROUP BY + SUM)',c=>/group\s+by/i.test(c)&&/sum\s*\(/i.test(c)],['limits to the top 3',/limit\s+3/i],['has a fourth query: revenue per product (price * qty by product)',c=>/price\s*\*\s*\w*\.?qty|qty\s*\*\s*\w*\.?price/i.test(c)&&/group\s+by[^;]*(product|p\.id|p\.name)/i.test(c)],['no error when run',(c,o)=>!/^Error:/m.test(o),'f']]},
pj7:{proof:1,min:200,hint:'Paste your README text and the link to your GitHub repository.',r:[['has a GitHub repository link',URL_GH],['has a README with a title and a description',c=>/^#\s+\S+/m.test(c)||/readme/i.test(c)],['says what it does and how to run it',c=>/how to|run|install|usage|start/i.test(c)&&/what|build|app|tool|project/i.test(c)],['names the stack you will use',/python|javascript|typescript|react|node|java|rust|c#|html|sql|go\b/i],['sets a deadline or milestone',/week|deadline|milestone|by\s+\w+\s+\d|ship|deploy/i]]}
};
const HT={
st5:{js:r`
t('celsiusToF(0) is 32',()=>celsiusToF(0),32);
t('celsiusToF(100) is 212',()=>celsiusToF(100),212);
t('celsiusToF(-40) is -40',()=>celsiusToF(-40),-40);
t('isEven(4) is true',()=>isEven(4),true);
t('isEven(7) is false',()=>isEven(7),false);
t('isEven(0) is true',()=>isEven(0),true);`},
py5:{py:r`
t('is_prime(2) is True',lambda:is_prime(2),True)
t('is_prime(1) is False',lambda:is_prime(1),False)
t('is_prime(97) is True',lambda:is_prime(97),True)
t('is_prime(91) is False',lambda:is_prime(91),False)
t('reverse_words reverses a sentence',lambda:reverse_words("hello big world") in ("world big hello","olleh gib dlrow"),True)
t('count_vowels("banana") is 3',lambda:count_vowels("banana"),3)
t('count_vowels("") is 0',lambda:count_vowels(""),0)
t('count_vowels("rhythm") is 0',lambda:count_vowels("rhythm"),0)`},
py6:{py:r`
t('word_frequency returns exactly 3 entries',lambda:len(word_frequency("a b b c c c d")),3)
t('the most common word comes first',lambda:str(word_frequency("a b b c c c d")).find("c")<str(word_frequency("a b b c c c d")).find("b"),True)
t('it counts the words in the text',lambda:"the" in str(word_frequency("the the the a b c")),True)`},
py9:{py:r`
_n=[0]
@retry(3)
def _flaky():
    _n[0]+=1
    if _n[0]<3:
        raise ValueError("x")
    return "ok"
t('retry reruns a failing function until it works',lambda:_flaky(),"ok")
t('it took exactly 3 attempts',lambda:_n[0],3)
@retry(3)
def _fine():
    return 5
t('a working function still returns its value',lambda:_fine(),5)`},
js3:{js:r`
t('clamp(5, 0, 3) is 3',()=>clamp(5,0,3),3);
t('clamp(-1, 0, 3) is 0',()=>clamp(-1,0,3),0);
t('clamp(2, 0, 3) is 2',()=>clamp(2,0,3),2);
t('average([1,2,3,4]) is 2.5',()=>average([1,2,3,4]),2.5);
t('capitalize("hello") is Hello',()=>capitalize("hello"),"Hello");`},
js5:{js:r`
t('makeCounter returns a function',()=>typeof makeCounter(),'function');
t('each call counts up by one',()=>{const c=makeCounter();const a=c();const b=c();return b-a;},1);
t('two counters are independent',()=>{const c=makeCounter(),d=makeCounter();c();c();return d()<=1;},true);
t('once runs the function only one time',()=>{let n=0;const f=once(()=>{n++;return 'x';});f();f();f();return n;},1);
t('once returns the first result again',()=>{const f=once(()=>42);f();return f();},42);`},
ts4:{ts:r`
t('peek shows the first item and keeps it',()=>{const q=new Queue<number>();q.enqueue(1);q.enqueue(2);return [q.peek(),q.peek()];},[1,1]);
t('dequeue is first in, first out',()=>{const q=new Queue<string>();q.enqueue('a');q.enqueue('b');return [q.dequeue(),q.dequeue()];},['a','b']);
t('dequeue removes the item',()=>{const q=new Queue<number>();q.enqueue(1);q.enqueue(2);q.dequeue();return q.peek();},2);`},
al3:{py:r`
t('power(2, 10) is 1024',lambda:power(2,10),1024)
t('power(5, 0) is 1',lambda:power(5,0),1)
t('power(3, 3) is 27',lambda:power(3,3),27)`},
al4:{py:r`
_qs=next((v for k,v in list(globals().items()) if callable(v) and k.lower().replace("_","")=="quicksort"),None)
def _call(f,a):
    a=list(a)
    r=f(a)
    return a if r is None else r
t('quicksort sorts a list with duplicates',lambda:_call(_qs,[3,1,2,5,4,1]),[1,1,2,3,4,5])
t('quicksort handles an empty list',lambda:_call(_qs,[]),[])
t('quicksort handles one item',lambda:_call(_qs,[7]),[7])
t('quicksort handles reversed input',lambda:_call(_qs,[9,8,7,6,5]),[5,6,7,8,9])`},
al6:{py:r`
_lcs=next((v for k,v in list(globals().items()) if callable(v) and any(w in k.lower() for w in ("lcs","common","subseq"))),None)
t('lcs of abcde and ace has length 3 (or is "ace")',lambda:_lcs("abcde","ace") in (3,"ace"),True)
t('no common letters gives 0 (or empty)',lambda:_lcs("abc","xyz") in (0,""),True)
t('identical words give their full length (or the word)',lambda:_lcs("abc","abc") in (3,"abc"),True)`},
jt5:{js:r`
for(let i=1;i<=40;i++)handle({method:'DELETE',path:'/users/'+i});
const _a=handle({method:'POST',path:'/users',body:'{"name":"Zed"}'});
let _id;try{_id=JSON.parse(_a.body).id;}catch(e){}
const _d=handle({method:'DELETE',path:'/users/'+_id});
t('DELETE of an existing user answers 200 or 204',()=>[200,204].includes(_d.status),true);
t('the deleted user is gone from GET /users',()=>!JSON.parse(handle({method:'GET',path:'/users'}).body).some(u=>u.name==='Zed'),true);
t('DELETE of an unknown id answers 404',()=>handle({method:'DELETE',path:'/users/99999'}).status,404);`}
};
const HINT={
st1:'Each console.log call prints one line. Write three, then close the page and try again from memory.',
st2:'Declare four variables first. Then build one string: name + " is " + age ..., or a template string with backticks and ${name}.',
st3:'Store the hour in a variable. Use if (hour < 12) ... else if (hour < 18) ... else ... and put one greeting in each branch.',
st4:'A for loop from 1 to 10. Inside, print 7 + " x " + i + " = " + 7 * i. Then replace 7 with a variable or a function parameter.',
st5:'function celsiusToF(c) { return c * 9 / 5 + 32; } is the shape. For isEven, use the remainder: n % 2 === 0.',
st6:'Start with min = the first number and max = the first number, then loop and update them. Average = sum / count.',
py1:'Five print() lines make a banner. Try lines of "=" characters around your name. "=" * 20 repeats a character.',
py2:'bill = 50; tip = 15. The total is bill + bill * tip / 100. Format with round(total, 2) or f"{total:.2f}".',
py3:'secret = 7. Loop with for guess in [3, 9, 7]: and inside use if guess == secret / elif guess < secret / else. Print "higher" or "lower".',
py4:'contacts = {}. add(name, phone) does contacts[name] = phone. find(name) uses contacts.get(name). list prints each item.',
py5:'is_prime: numbers under 2 are not prime; test divisors from 2 up to n ** 0.5. count_vowels: loop over the letters and check "aeiou".',
py6:'Split the text into words, count them with a dict or collections.Counter, then take the 3 biggest. Counter(words).most_common(3) does the last two steps.',
py7:'class Library: __init__ makes a set of available books. check_out removes one (or raises if it is missing); return_book adds it back.',
py8:'try: n = int(text) except ValueError: ... handles bad input. For the timer use @contextmanager, take a start time, yield, then print the elapsed time.',
py9:'retry(3) returns a decorator, which returns a wrapper. In the wrapper, loop 3 times: try the call, return on success, catch the exception and go on. A generator uses yield inside while True.',
py10:'async def fetch(i): await asyncio.sleep(...). In main, await asyncio.gather(*[fetch(i) for i in range(5)]). Run with asyncio.run(main()). Time it around the gather.',
js1:'Predict each result before running it. Try 1 + "2", "3" * "4", true + 1, "5" == 5, "5" === 5, [] + [].',
js2:'songs = [{title: "A", artist: "B"}]. push adds, splice(index, 1) or filter removes. songs.forEach(s => console.log(...)) prints a line each.',
js3:'const clamp = (n, lo, hi) => Math.min(Math.max(n, lo), hi). Do the others the same way: one arrow function each.',
js4:'orders.reduce((sum, o) => sum + o.total, 0) gives the revenue. For per customer, reduce into an object: acc[o.customer] = (acc[o.customer] || 0) + o.total.',
js5:'A closure remembers variables of the outer function. makeCounter: let n = 0; return () => ++n. once: keep a "called" flag and the first result.',
js6:'Use #balance for the private field. withdraw should throw an Error if amount > this.#balance. SavingsAccount calls super(...) in its constructor.',
js7:'fakeFetch returns new Promise((resolve, reject) => setTimeout(...)). Reject for one id. Promise.allSettled shows both outcomes; Promise.all rejects on the first failure, so wrap it in try/catch.',
js8:'Order: synchronous code first, then microtasks (promise .then), then timers (setTimeout). Write your prediction down before you run.',
js9:'function* fib() { let a = 0, b = 1; while (true) { yield a; [a, b] = [b, a + b]; } }. new Proxy(obj, { get(target, key) { console.log(key); return target[key]; } }).',
ts1:'Add types to parameters and the return value: function f(a: number, b: string): boolean. Check the result is still the same when you run it.',
ts2:'interface User { id: number; name: string; email: string }. A function (users: User[]): string[] can map each user to name.padEnd(12) + email.',
ts3:'Narrow before use: if (typeof v === "string") ... else if (typeof v === "number") ... else (it must be string[]). Array.isArray(v) also works.',
ts4:'class Queue<T> { private items: T[] = []; enqueue(x: T) {...} dequeue(): T | undefined { return this.items.shift(); } peek(): T | undefined { return this.items[0]; } }',
ts5:'type DeepReadonly<T> = { readonly [K in keyof T]: DeepReadonly<T[K]> }. The patch function returns { ...todo, ...patch }.',
ts6:'type Payment = { kind: "card"; last4: string } | { kind: "cash" } | .... In a switch on payment.kind, add a default that assigns payment to a variable of type never.',
ht1:'Start with <h1>, then two <p>, then <ul> with five <li>. Every opening tag needs its closing tag.',
ht2:'<ul> for ingredients, <ol> for steps, and <a href="https://..."> for the source link. Each item is an <li>.',
ht3:'Every input needs a <label>. Add required inside the tag: <input type="email" required>. A <select> contains <option> tags.',
ht4:'Put class="card" on all three cards and class="card highlight" on one. In <style>, write .card { ... } and .highlight { ... }.',
ht5:'<header><nav>...</nav></header><main> a div with display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)) </main><footer>. Add <meta name="viewport" content="width=device-width, initial-scale=1">.',
ht6:'The button calls document.body.classList.toggle("dark"). Then localStorage.setItem("dark", ...) saves it, and localStorage.getItem on load restores it. Style body.dark.',
jv1:'Change the string inside System.out.println("..."). Recompile with javac, run with java.',
jv2:'double f = c * 9 / 5 + 32; then System.out.printf("%.2f%n", f);',
jv3:'Loop over the array keeping min and max, and a sum. average = (double) sum / arr.length. A second loop prints values > average.',
jv4:'abstract class Shape { abstract double area(); }. class Circle extends Shape { double r; ... double area() { return Math.PI * r * r; } }. Shape[] shapes = { new Circle(1), new Rectangle(2, 3) };',
jv5:'record Person(String name, int age) {}. people.stream().collect(Collectors.groupingBy(p -> p.age() / 10 * 10, Collectors.counting())).',
jv6:'class Pair<A, B> { A first; B second; }. ExecutorService pool = Executors.newFixedThreadPool(4); Future<Integer> f = pool.submit(() -> ...); f.get(); pool.shutdown().',
c1:'Copy the printf line and change it to printf("%d\\n", 42);. %d is the placeholder for an int.',
c2:'sizeof(int), sizeof(char), sizeof(double) ... printed with %zu. A for loop from 1 to 5 prints i * i.',
c3:'for (i = 1; i <= 30; i++): if (i % 15 == 0) "FizzBuzz", else if (i % 3 == 0) "Fizz", else if (i % 5 == 0) "Buzz", else the number. The triangle uses a loop inside a loop.',
c4:'Swap s[i] and s[len - 1 - i] for i up to len / 2. For words: count a word each time you see a non-space after a space (or the start).',
c5:'void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }. fill(int *arr, int n) sets arr[i] = ... and changes the caller\'s array.',
c6:'int *a = malloc(cap * sizeof(int)); when len == cap, cap *= 2; a = realloc(a, cap * sizeof(int)); at the end free(a). Always check for NULL.',
cp1:'int a, b; std::cin >> a >> b; std::cout << a + b << "\\n";',
cp2:'std::vector<int> v(5); read each value, std::sort(v.begin(), v.end()); median = v[v.size() / 2]; average = sum / (double) v.size().',
cp3:'struct Shape { virtual double area() const = 0; virtual ~Shape() = default; }. Store std::vector<std::unique_ptr<Shape>> and add the areas in a loop.',
cp4:'class File { std::ofstream f; public: File(...) { f.open(...); } ~File() { f.close(); std::cout << "closed\\n"; } }. Create it in an inner { } block to see the destructor run.',
cp5:'template <typename T> std::pair<T, T> minmax(const std::vector<T>& v) { auto [lo, hi] = std::minmax_element(v.begin(), v.end()); return {*lo, *hi}; }',
cp6:'void take(std::vector<std::string> v) { holder.data = std::move(v); }. Time both versions with std::chrono::steady_clock.',
cs1:'Console.WriteLine("Your name"); is one line. dotnet run builds and runs it.',
cs2:'double miles = km * 0.621371; Console.WriteLine($"{km} km = {miles:F2} miles");',
cs3:'words.GroupBy(w => w[0]).Select(g => new { Letter = g.Key, Count = g.Count() }). Print with foreach.',
cs4:'record LineItem(string Name, decimal Price, int Qty); record Invoice(List<LineItem> Items) { public decimal Total => Items.Sum(i => i.Price * i.Qty); }. var cheaper = inv with { ... };',
cs5:'async Task<int> GetValueAsync() { await Task.Delay(1000); return 42; }. var results = await Task.WhenAll(a, b, c); time it with Stopwatch.',
cs6:'string Describe(Shape s) => s switch { Circle { Radius: > 10 } => "big circle", Circle => "circle", Rect { W: var w, H: var h } when w == h => "square", _ => "rect" };',
as1:'mov rdi, 10 / add rdi, 5 / mov rax, 60 / syscall. After running, echo $? prints the exit code.',
as2:'msg db "Ada", 10; len equ $ - msg. write is syscall 1: rax = 1, rdi = 1 (stdout), rsi = msg, rdx = len.',
as3:'div divides rdx:rax by the operand. mov rax, 17 / mov rdx, 0 / mov rbx, 5 / div rbx leaves the quotient in rax and the remainder in rdx.',
as4:'mov rcx, 10 / mov rax, 0, then in a loop: add rax, rcx / dec rcx / jnz loop. Exit with rdi = rax.',
as5:'square: mov rax, rdi / imul rax, rdi / ret. Caller: mov rdi, 9 / call square / mov rdi, rax / exit syscall.',
as6:'numbers dd 4, 9, 2, 7, 5. Keep the biggest so far in eax. Loop with an index, cmp, and cmovg or a jump.',
rs1:'println!("Hello, {name}!"); after let name = "Ada";. Three println! lines make three lines of output.',
rs2:'let x = 5; let x = x * 2; is shadowing. 250u8.checked_add(10) returns None instead of overflowing; handle it with match or unwrap_or.',
rs3:'fn first_word(s: &str) -> &str { s.split_whitespace().next().unwrap_or("") }. To break a rule, try using the string after moving or mutating it.',
rs4:'enum Light { Red, Green, Yellow } with impl Light { fn next(&self) -> Light { match self { Light::Red => Light::Green, ... } } }.',
rs5:'fn parse_age(s: &str) -> Result<u8, String> { s.trim().parse::<u8>().map_err(|e| e.to_string()) }. Call it with "42", "abc" and "300" and match each result.',
rs6:'trait Area { fn area(&self) -> f64; } then impl Area for Circle { ... }. let shapes: Vec<Box<dyn Area>> = vec![Box::new(Circle {..}), ...];',
rs7:'v.iter().filter(|x| **x % 2 == 0).map(|x| x * x).sum::<i32>() is the whole answer shape.',
rs8:'let counter = Arc::new(Mutex::new(0)); in the loop, clone the Arc, thread::spawn(move || { *c.lock().unwrap() += 100; }), keep the handles, and join them all.',
al1:'A dict or set remembers what you have seen in O(1). For first non-repeating, count letters with Counter, then scan the string once more. Time the slow version on the same data.',
al2:'Stack: a list with append/pop. Queue: deque with append/popleft. For postfix, push numbers; on an operator, pop two, apply it, push the result.',
al3:'power(x, n): if n == 0 return 1, else x * power(x, n - 1). For the tree: count(t) = 0 if not t else 1 + count(left) + count(right).',
al4:'quicksort: pick a pivot, make three lists (smaller, equal, larger), return quicksort(smaller) + equal + quicksort(larger). Time both with time.perf_counter() on random.sample(range(10**6), 100000).',
al5:'Loop over every cell; when you find "1", count one island and flood-fill all connected "1" cells (up, down, left, right) so they are not counted again.',
al6:'Make a table of size (len(a)+1) x (len(b)+1). If a[i-1] == b[j-1], cell = diagonal + 1; else cell = max(cell above, cell left). The answer is the bottom-right cell.',
jt1:'Run the commands: mkdir, cd, create README.md and a script (echo "print(1)" > hello.py), ls, then run it. Copy everything the terminal printed into the box.',
jt2:'git push -u origin your-branch, then open the repository on GitHub and press "Compare & pull request". Paste the pull request URL.',
jt3:'CREATE TABLE movies (id INTEGER PRIMARY KEY, title TEXT, year INTEGER, genre TEXT, rating REAL); then 8 INSERT rows. ORDER BY rating DESC LIMIT 3; GROUP BY year; AVG(rating) GROUP BY genre.',
jt4:'CREATE TABLE reviews (id INTEGER PRIMARY KEY, movie_id INTEGER REFERENCES movies(id), stars INTEGER); then SELECT m.title, AVG(r.stars) FROM movies m JOIN reviews r ON r.movie_id = m.id GROUP BY m.id. Recreate movies in the same editor.',
jt5:'Check req.method === "DELETE" and req.path.startsWith("/users/"). Take the id with Number(req.path.split("/")[2]). Remove it from users (filter or splice). Return 404 if it does not exist.',
jt6:'class method names must start with test_. Empty text: assertEqual(count_vowels(""), 0). Capitals: assertEqual(count_vowels("AEIOU"), 5). Make sure count_vowels is defined in the same file.',
jt7:'Résumé: contact, skills, projects with one line of result each. README: what it is, how to run it. Then paste both here with a line about what your reader said was unclear.',
pj1:'Run the tests, read the first FAIL line, fix only that function, and run again. One failure at a time.',
pj2:'Run the tests, read the first FAIL line, fix only that function, and run again. One failure at a time.',
pj3:'Replace the placeholder name, list real projects, add a button with a script that toggles a class on <body>, and set your own colors in <style>.',
pj4:'Run the tests, read the first FAIL line, fix only that function, and run again. One failure at a time.',
pj5:'Run the tests, read the first FAIL line, fix only that route, and run again. One failure at a time.',
pj6:'Revenue per customer: JOIN orders and products, SUM(price * qty), GROUP BY customer. The fourth query groups by product instead.',
pj7:'Write the README first: what it does, who it is for, how to run it, and your 3-week plan. Push it to a new GitHub repository and paste the link here.'
};
