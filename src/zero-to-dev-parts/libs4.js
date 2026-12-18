/* ===================== batch 4: C and C# optional lessons (read, predict, then write; checks look at code structure) ===================== */

/* ---------- C ---------- */
X({id:'cx1',lv:'b',t:'Reading input safely: fgets, sscanf and strtol',file:'input.c',
x:r`<p><code>scanf</code> is easy to misuse. The safe habit: read a whole line with <code>fgets(buf, sizeof buf, stdin)</code> (it never writes past the buffer; gcc may even warn that the <code>snprintf</code> below truncates, which is the point), then pick the line apart with <code>sscanf</code> (like <code>scanf</code>, but from a string) or <code>strtol</code> (a number plus a pointer to the first character it could not use). Always check the return value: <code>sscanf</code> returns how many fields it filled, <code>fgets</code> returns <code>NULL</code> at end of input. In a <code>%s</code> format always give a width (<code>%15s</code> for a 16-byte array) or the input can overflow your buffer.</p>`,
tr:r`Add <code>int parse_int(const char *s, int *out)</code> (returns 1 and stores the value only when the <em>whole</em> string is a valid int, otherwise 0; use <code>strtol</code> and check <code>errno</code> and the end pointer) and <code>void trim_newline(char *s)</code> (cut a trailing <code>'\n'</code>). Print results from <code>main</code>.`,
c:r`
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    const char *line = "42 apples 3.5\n";
    int n;
    char word[16];
    double d;
    int got = sscanf(line, "%d %15s %lf", &n, word, &d);
    printf("%d fields: %d %s %.1f\n", got, n, word, d);

    char *end;
    long v = strtol("123abc", &end, 10);
    printf("%ld rest=%s\n", v, end);

    char buf[8];
    snprintf(buf, sizeof buf, "%s", "truncated!");
    printf("%s %zu\n", buf, strlen(buf));
    return 0;
}
`,
o:r`
3 fields: 42 apples 3.5
123 rest=abc
truncat 7
`,
q:['Why give <code>%s</code> a width in <code>sscanf</code> (like <code>%15s</code>)?',['It makes the text uppercase','It stops the input from writing past the end of your array','It skips spaces'],1,'Without a width, a long word overflows the buffer. Use width = array size minus 1 (room for the <code>\'\\0\'</code>).'],
sol:r`
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <errno.h>
#include <limits.h>

int parse_int(const char *s, int *out) {
    char *end;
    errno = 0;
    long v = strtol(s, &end, 10);
    if (end == s || *end != '\0') return 0;
    if (errno == ERANGE || v < INT_MIN || v > INT_MAX) return 0;
    *out = (int)v;
    return 1;
}

void trim_newline(char *s) {
    s[strcspn(s, "\n")] = '\0';
}

int main(void) {
    const char *line = "42 apples 3.5\n";
    int n;
    char word[16];
    double d;
    int got = sscanf(line, "%d %15s %lf", &n, word, &d);
    printf("%d fields: %d %s %.1f\n", got, n, word, d);

    char *end;
    long v = strtol("123abc", &end, 10);
    printf("%ld rest=%s\n", v, end);

    char buf[8];
    snprintf(buf, sizeof buf, "%s", "truncated!");
    printf("%s %zu\n", buf, strlen(buf));

    int x = 0;
    printf("%d %d %d\n", parse_int("77", &x), parse_int("7x", &x), parse_int("", &x));
    char text[] = "hello\n";
    trim_newline(text);
    printf("[%s]\n", text);
    return 0;
}
`,
ck:[['defines parse_int and trim_newline',c=>/int\s+parse_int\s*\(\s*const\s+char\s*\*\s*\w+\s*,\s*int\s*\*\s*\w+\s*\)/.test(c)&&/void\s+trim_newline\s*\(\s*char\s*\*\s*\w+\s*\)/.test(c)],['uses strtol and checks the end pointer',c=>/strtol\s*\(/.test(c)&&/\*\s*end\w*\s*!=\s*'\\0'|\*\s*end\w*\s*\)|end\w*\s*==\s*\w+/.test(c),'n'],['checks errno or the range of the value',/errno|ERANGE|INT_MAX/,'n'],['cuts the newline (strcspn, strlen or strchr)',/strcspn|strlen|strchr/,'n'],['prints a result from main',/printf\s*\([^;]*parse_int/]],
hint:'parse_int: errno = 0; long v = strtol(s, &end, 10); fail if end == s or *end != 0 or errno == ERANGE or v is outside int. trim_newline: s[strcspn(s, "\\n")] = 0.',
build:'Write both functions and test them with "12", "12abc", "" and "99999999999". Compile with gcc -Wall -Wextra.'});

X({id:'cx2',lv:'b',t:'Functions, scope, static and const',file:'functions.c',
x:r`<p>C passes arguments <strong>by value</strong>: a function gets a copy, so changing it does not touch the caller's variable. To let a function change the caller's variable, pass its address (a pointer). A variable declared inside a block <code>{ }</code> exists only there and can <em>shadow</em> an outer one. <code>static</code> has two jobs: on a local variable it keeps its value between calls; on a global or a function it makes the name private to this file. <code>const</code> says "this must not change": the compiler rejects code that tries. Declare a function before you call it (a <strong>prototype</strong>), usually in a header file.</p>`,
tr:r`Add <code>static int clamp(int v, int lo, int hi)</code>, <code>void swap_ints(int *a, int *b)</code> and <code>int next_id(void)</code> (a <code>static</code> local starting at 100; the first call returns 101). Print them from <code>main</code>.`,
c:r`
#include <stdio.h>

static int calls = 0;

static int square(int x) {
    calls++;
    return x * x;
}

int counter(void) {
    static int n = 0;
    return ++n;
}

void bump(int x) { x++; }
void bump_ptr(int *x) { (*x)++; }

int main(void) {
    const int limit = 3;
    printf("%d %d\n", square(4), square(5));
    int c1 = counter(), c2 = counter(), c3 = counter();
    printf("%d %d %d\n", c1, c2, c3);
    int a = 1;
    bump(a);
    printf("a=%d\n", a);
    bump_ptr(&a);
    printf("a=%d calls=%d limit=%d\n", a, calls, limit);
    {
        int a = 99;
        printf("inner a=%d\n", a);
    }
    printf("outer a=%d\n", a);
    return 0;
}
`,
o:r`
16 25
1 2 3
a=1
a=2 calls=2 limit=3
inner a=99
outer a=2
`,
q:['What does <code>static int n = 0;</code> inside a function do?',['Makes n a constant','n keeps its value between calls and is set to 0 only once','n is shared with other files'],1,'A static local lives for the whole program but is visible only inside its function.'],
sol:r`
#include <stdio.h>

static int calls = 0;

static int square(int x) {
    calls++;
    return x * x;
}

int counter(void) {
    static int n = 0;
    return ++n;
}

void bump(int x) { x++; }
void bump_ptr(int *x) { (*x)++; }

static int clamp(int v, int lo, int hi) {
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
}

void swap_ints(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int next_id(void) {
    static int id = 100;
    return ++id;
}

int main(void) {
    const int limit = 3;
    printf("%d %d\n", square(4), square(5));
    int c1 = counter(), c2 = counter(), c3 = counter();
    printf("%d %d %d\n", c1, c2, c3);
    int a = 1;
    bump(a);
    printf("a=%d\n", a);
    bump_ptr(&a);
    printf("a=%d calls=%d limit=%d\n", a, calls, limit);
    {
        int a = 99;
        printf("inner a=%d\n", a);
    }
    printf("outer a=%d\n", a);

    int x = 1, y = 2;
    swap_ints(&x, &y);
    printf("%d %d %d\n", x, y, clamp(15, 0, 10));
    int first = next_id();
    int second = next_id();
    printf("%d %d\n", first, second);
    return 0;
}
`,
ck:[['defines clamp, swap_ints and next_id',c=>/int\s+clamp\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*,\s*int\s+\w+\s*\)/.test(c)&&/void\s+swap_ints\s*\(\s*int\s*\*\s*\w+\s*,\s*int\s*\*\s*\w+\s*\)/.test(c)&&/int\s+next_id\s*\(\s*void\s*\)/.test(c)],['next_id keeps a static local',/static\s+int\s+\w+\s*=\s*100/,'n'],['swaps through the pointers (*a, *b)',/\*\s*\w+\s*=\s*\*\s*\w+/,'n'],['calls the new functions from main',c=>/swap_ints\s*\(\s*&/.test(c)&&/next_id\s*\(\s*\)/.test(c)&&/clamp\s*\(\s*[-\w]+\s*,/.test(c),'n']],
hint:'clamp: return lo when v < lo, hi when v > hi, else v. swap_ints: int t = *a; *a = *b; *b = t;. next_id: static int id = 100; return ++id;',
build:'Write the three functions. Predict the output, then compile with gcc -Wall -Wextra and compare.'});

X({id:'cx3',lv:'i',t:'The string library: strcpy, strcat, strcmp, strstr, snprintf',file:'strings.c',
x:r`<p><code>&lt;string.h&gt;</code> works on zero-terminated <code>char</code> arrays. <code>strlen</code> counts, <code>strcmp</code> returns 0 when equal (negative or positive otherwise; never compare strings with <code>==</code>, that compares addresses), <code>strchr</code> and <code>strstr</code> find a character or a text and return a pointer into the string (or <code>NULL</code>). <code>strcpy</code> and <code>strcat</code> do <em>not</em> check the destination size: a too-small buffer is a classic security hole. Prefer <code>snprintf(dest, sizeof dest, ...)</code>, which always stops in time (gcc may warn about truncation when it can see it will happen: that is the safe behaviour, not a bug). <code>&lt;ctype.h&gt;</code> has <code>toupper</code>, <code>isdigit</code>, <code>isspace</code>; cast the char to <code>unsigned char</code> first.</p>`,
tr:r`Add <code>void trim(char *s)</code> (remove spaces at both ends, in place), <code>int count_char(const char *s, char c)</code> and <code>int starts_with(const char *s, const char *prefix)</code> (1 or 0, use <code>strncmp</code>). Print the results.`,
c:r`
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char name[16] = "Ada";
    char buf[32];
    strcpy(buf, name);
    strcat(buf, " Lovelace");
    printf("%s (%zu)\n", buf, strlen(buf));
    printf("%d %d %d\n", strcmp("a", "b") < 0, strcmp("b", "b") == 0, strcmp("c", "b") > 0);

    char *p = strchr(buf, ' ');
    printf("[%s] %ld\n", p + 1, (long)(p - buf));
    char *q = strstr(buf, "Love");
    printf("%s\n", q ? q : "none");

    for (char *c = buf; *c; c++) *c = (char)toupper((unsigned char)*c);
    printf("%s\n", buf);

    char small[6];
    snprintf(small, sizeof small, "%s", buf);
    printf("%s\n", small);
    return 0;
}
`,
o:r`
Ada Lovelace (12)
1 1 1
[Lovelace] 3
Lovelace
ADA LOVELACE
ADA L
`,
q:['Why is <code>if (a == b)</code> wrong for comparing two C strings?',['It compares the addresses of the arrays, not the text','It is slower','It only works for numbers'],0,'Use <code>strcmp(a, b) == 0</code> to compare the characters.'],
sol:r`
#include <stdio.h>
#include <string.h>
#include <ctype.h>

void trim(char *s) {
    char *start = s;
    while (*start && isspace((unsigned char)*start)) start++;
    size_t len = strlen(start);
    while (len > 0 && isspace((unsigned char)start[len - 1])) len--;
    memmove(s, start, len);
    s[len] = '\0';
}

int count_char(const char *s, char c) {
    int n = 0;
    for (; *s; s++) if (*s == c) n++;
    return n;
}

int starts_with(const char *s, const char *prefix) {
    return strncmp(s, prefix, strlen(prefix)) == 0;
}

int main(void) {
    char name[16] = "Ada";
    char buf[32];
    strcpy(buf, name);
    strcat(buf, " Lovelace");
    printf("%s (%zu)\n", buf, strlen(buf));
    printf("%d %d %d\n", strcmp("a", "b") < 0, strcmp("b", "b") == 0, strcmp("c", "b") > 0);

    char *p = strchr(buf, ' ');
    printf("[%s] %ld\n", p + 1, (long)(p - buf));
    char *q = strstr(buf, "Love");
    printf("%s\n", q ? q : "none");

    for (char *c = buf; *c; c++) *c = (char)toupper((unsigned char)*c);
    printf("%s\n", buf);

    char small[6];
    snprintf(small, sizeof small, "%s", buf);
    printf("%s\n", small);

    char padded[] = "  hi there  ";
    trim(padded);
    printf("[%s] %d %d %d\n", padded, count_char("banana", 'a'), starts_with("hello", "he"), starts_with("hello", "lo"));
    return 0;
}
`,
ck:[['defines trim, count_char and starts_with',c=>/void\s+trim\s*\(\s*char\s*\*\s*\w+\s*\)/.test(c)&&/int\s+count_char\s*\(\s*const\s+char\s*\*\s*\w+\s*,\s*char\s+\w+\s*\)/.test(c)&&/int\s+starts_with\s*\(\s*const\s+char\s*\*\s*\w+\s*,\s*const\s+char\s*\*\s*\w+\s*\)/.test(c)],['uses isspace or compares with \' \' in trim',/isspace|' '/,'n'],['uses strncmp in starts_with',/strncmp\s*\(/,'n'],['trim ends the string with \'\\0\'',/\[\s*\w+\s*\]\s*=\s*'\\0'|\*\s*\w+\s*=\s*'\\0'/,'n'],['prints results from main',c=>/printf\s*\([^;]*(count_char|starts_with)/.test(c)]],
hint:'trim: move a pointer past leading spaces, find the length without trailing spaces, memmove the text to the start of s and put a 0 after it. starts_with: strncmp(s, prefix, strlen(prefix)) == 0.',
build:'Write the three functions, then test them with empty strings and strings that are only spaces.'});

X({id:'cx4',lv:'i',t:'Arrays of strings, 2D arrays and argv',file:'argv_demo.c',
x:r`<p>An array of strings is an array of <code>char *</code>: <code>const char *days[] = {"Mon", "Tue"}</code>. The number of items is <code>sizeof days / sizeof days[0]</code> (works only where the array itself is visible, not after it decayed to a pointer in a function). A <strong>2D array</strong> <code>int grid[2][3]</code> is rows of columns stored one after another; a function parameter must name every dimension except the first (<code>int g[][3]</code>). The program receives its command-line arguments as <code>int argc, char *argv[]</code>: <code>argv[0]</code> is the program name, so the real arguments are <code>argv[1]</code> to <code>argv[argc - 1]</code>.</p>`,
tr:r`Add <code>int longest_index(int n, const char *items[])</code> (index of the longest string, first one on a tie) and <code>int col_sum(int rows, int grid[][3], int col)</code>. Print both. Also print every command-line argument with <code>argv</code>.`,
c:r`
#include <stdio.h>
#include <string.h>

void print_all(int n, char *items[]) {
    for (int i = 0; i < n; i++) printf("%d:%s\n", i, items[i]);
}

int main(int argc, char *argv[]) {
    printf("args: %d\n", argc - 1);

    const char *days[] = {"Mon", "Tue", "Wed"};
    size_t n = sizeof days / sizeof days[0];
    for (size_t i = 0; i < n; i++) printf("%s ", days[i]);
    printf("(%zu)\n", n);

    int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int sum = 0;
    for (int r = 0; r < 2; r++)
        for (int c = 0; c < 3; c++) sum += grid[r][c];
    printf("sum=%d last=%d\n", sum, grid[1][2]);

    char *words[] = {"alpha", "beta"};
    print_all(2, words);
    (void)argv;
    return 0;
}
`,
o:r`
args: 0
Mon Tue Wed (3)
sum=21 last=6
0:alpha
1:beta
`,
q:['What is <code>argv[0]</code>?',['The first argument you typed','The name the program was started with','Always NULL'],1,'The real arguments start at <code>argv[1]</code>, and <code>argc</code> counts the name too.'],
sol:r`
#include <stdio.h>
#include <string.h>

void print_all(int n, char *items[]) {
    for (int i = 0; i < n; i++) printf("%d:%s\n", i, items[i]);
}

int longest_index(int n, const char *items[]) {
    int best = 0;
    for (int i = 1; i < n; i++)
        if (strlen(items[i]) > strlen(items[best])) best = i;
    return best;
}

int col_sum(int rows, int grid[][3], int col) {
    int s = 0;
    for (int r = 0; r < rows; r++) s += grid[r][col];
    return s;
}

int main(int argc, char *argv[]) {
    printf("args: %d\n", argc - 1);

    const char *days[] = {"Mon", "Tue", "Wed"};
    size_t n = sizeof days / sizeof days[0];
    for (size_t i = 0; i < n; i++) printf("%s ", days[i]);
    printf("(%zu)\n", n);

    int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int sum = 0;
    for (int r = 0; r < 2; r++)
        for (int c = 0; c < 3; c++) sum += grid[r][c];
    printf("sum=%d last=%d\n", sum, grid[1][2]);

    char *words[] = {"alpha", "beta"};
    print_all(2, words);

    const char *fruit[] = {"fig", "banana", "kiwi"};
    printf("%d %d\n", longest_index(3, fruit), col_sum(2, grid, 1));
    for (int i = 1; i < argc; i++) printf("arg %d = %s\n", i, argv[i]);
    return 0;
}
`,
ck:[['defines longest_index and col_sum',c=>/int\s+longest_index\s*\(\s*int\s+\w+\s*,\s*const\s+char\s*\*\s*\w+\s*\[\s*\]\s*\)/.test(c)&&/int\s+col_sum\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*\[\s*\]\s*\[\s*3\s*\]\s*,\s*int\s+\w+\s*\)/.test(c)],['uses strlen to compare lengths',/strlen\s*\(/,'n'],['loops over argv from 1 to argc',/for\s*\([^;]*=\s*1\s*;[^;]*<\s*argc/,'n'],['prints both results from main',c=>/printf\s*\([^;]*longest_index/.test(c)&&/printf\s*\([^;]*col_sum/.test(c)]],
hint:'longest_index: remember the best index, compare strlen(items[i]) with strlen(items[best]) and only replace when strictly longer. col_sum: add grid[r][col] for every row. Arguments: for (int i = 1; i < argc; i++).',
build:'Write both functions, compile, and run the program with a few arguments: ./a.out one two three.'});

X({id:'cx5',lv:'a',t:'A linked list with malloc',file:'linked_list.c',
x:r`<p>A <strong>linked list</strong> is nodes connected by pointers: each node holds a value and a pointer to the next node; the last one points to <code>NULL</code>. You create each node with <code>malloc</code>, so you must <code>free</code> each one too. Pattern to remember: loop with a <code>next</code> pointer saved <em>before</em> you free the current node. <code>-&gt;</code> is shorthand for "follow the pointer, then take the field" (<code>n-&gt;value</code> means <code>(*n).value</code>). Check <code>malloc</code> for <code>NULL</code>. To find leaks and bad accesses, compile with <code>-fsanitize=address</code>.</p>`,
tr:r`Add <code>int list_length(const struct Node *h)</code> and <code>struct Node *reverse(struct Node *h)</code> (reverse in place by re-pointing the <code>next</code> fields, no new nodes). Print the length, then the reversed list, then free everything.`,
c:r`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

struct Node *push(struct Node *head, int v) {
    struct Node *n = malloc(sizeof *n);
    if (!n) exit(1);
    n->value = v;
    n->next = head;
    return n;
}

void print_list(const struct Node *h) {
    for (; h; h = h->next) printf("%d%s", h->value, h->next ? " -> " : "\n");
}

void free_list(struct Node *h) {
    while (h) {
        struct Node *next = h->next;
        free(h);
        h = next;
    }
}

int main(void) {
    struct Node *head = NULL;
    for (int i = 1; i <= 3; i++) head = push(head, i * 10);
    print_list(head);
    free_list(head);
    return 0;
}
`,
o:r`
30 -> 20 -> 10
`,
q:['Why save <code>h-&gt;next</code> before calling <code>free(h)</code>?',['free needs it','After free the node must not be read, so you would lose the rest of the list','It makes free faster'],1,'Reading memory after <code>free</code> is undefined behaviour. Copy what you need first.'],
sol:r`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

struct Node *push(struct Node *head, int v) {
    struct Node *n = malloc(sizeof *n);
    if (!n) exit(1);
    n->value = v;
    n->next = head;
    return n;
}

void print_list(const struct Node *h) {
    for (; h; h = h->next) printf("%d%s", h->value, h->next ? " -> " : "\n");
}

void free_list(struct Node *h) {
    while (h) {
        struct Node *next = h->next;
        free(h);
        h = next;
    }
}

int list_length(const struct Node *h) {
    int n = 0;
    for (; h; h = h->next) n++;
    return n;
}

struct Node *reverse(struct Node *h) {
    struct Node *prev = NULL;
    while (h) {
        struct Node *next = h->next;
        h->next = prev;
        prev = h;
        h = next;
    }
    return prev;
}

int main(void) {
    struct Node *head = NULL;
    for (int i = 1; i <= 3; i++) head = push(head, i * 10);
    print_list(head);
    printf("length %d\n", list_length(head));
    head = reverse(head);
    print_list(head);
    free_list(head);
    return 0;
}
`,
ck:[['defines list_length and reverse',c=>/int\s+list_length\s*\(\s*const\s+struct\s+Node\s*\*\s*\w+\s*\)/.test(c)&&/struct\s+Node\s*\*\s*reverse\s*\(\s*struct\s+Node\s*\*\s*\w+\s*\)/.test(c)],['reverse re-points next with a saved pointer',c=>/->\s*next\s*=\s*\w+/.test(c)&&/struct\s+Node\s*\*\s*\w+\s*=\s*\w+\s*->\s*next/.test(c),'n'],['prints the length and the reversed list',c=>/printf\s*\([^;]*list_length/.test(c)&&/reverse\s*\(\s*\w+\s*\)/.test(c)]],
hint:'reverse: prev = NULL; while (h) { next = h->next; h->next = prev; prev = h; h = next; } return prev;. list_length: walk the list and count.',
build:'Write both functions. Compile with gcc -Wall -Wextra -fsanitize=address -g and confirm there are no leaks.'});

X({id:'cx6',lv:'a',t:'Files: fopen, fprintf, fgets and fclose',file:'files.c',
x:r`<p>A <code>FILE *</code> is a handle to an open file. <code>fopen(path, mode)</code> returns <code>NULL</code> when it fails (missing file, no permission): <strong>always check</strong>, and <code>perror("fopen")</code> prints the reason. Modes: <code>"r"</code> read, <code>"w"</code> write (erases the file!), <code>"a"</code> append; add <code>"b"</code> for binary data. <code>fprintf</code> and <code>fputs</code> write text, <code>fgets</code> reads a line (including the <code>'\n'</code>), <code>fread</code> and <code>fwrite</code> move raw bytes. Every successful <code>fopen</code> needs an <code>fclose</code>, which also flushes the buffered data to disk. <code>remove(path)</code> deletes a file.</p>`,
tr:r`Add <code>int count_lines(const char *path)</code> (returns -1 when the file cannot be opened) and <code>int append_line(const char *path, const char *text)</code> (appends the text plus a newline, returns 0 on success and -1 on failure). Use them on the demo file before it is removed.`,
c:r`
#include <stdio.h>
#include <string.h>

int main(void) {
    const char *path = "z2d_notes.txt";
    FILE *f = fopen(path, "w");
    if (!f) { perror("fopen"); return 1; }
    fprintf(f, "one\ntwo\nthree\n");
    fclose(f);

    f = fopen(path, "r");
    if (!f) { perror("fopen"); return 1; }
    char line[64];
    int n = 0;
    while (fgets(line, sizeof line, f)) {
        line[strcspn(line, "\n")] = '\0';
        printf("%d: %s\n", ++n, line);
    }
    fclose(f);

    f = fopen("does_not_exist.txt", "r");
    printf("missing: %s\n", f ? "opened" : "NULL");
    remove(path);
    return 0;
}
`,
o:r`
1: one
2: two
3: three
missing: NULL
`,
q:['What does opening a file with mode <code>"w"</code> do to existing content?',['Keeps it and adds to the end','Erases it','Opens read-only'],1,'Use <code>"a"</code> to append and <code>"r"</code> to read.'],
sol:r`
#include <stdio.h>
#include <string.h>

int count_lines(const char *path) {
    FILE *f = fopen(path, "r");
    if (!f) return -1;
    char line[256];
    int n = 0;
    while (fgets(line, sizeof line, f)) n++;
    fclose(f);
    return n;
}

int append_line(const char *path, const char *text) {
    FILE *f = fopen(path, "a");
    if (!f) return -1;
    fprintf(f, "%s\n", text);
    fclose(f);
    return 0;
}

int main(void) {
    const char *path = "z2d_notes.txt";
    FILE *f = fopen(path, "w");
    if (!f) { perror("fopen"); return 1; }
    fprintf(f, "one\ntwo\nthree\n");
    fclose(f);

    f = fopen(path, "r");
    if (!f) { perror("fopen"); return 1; }
    char line[64];
    int n = 0;
    while (fgets(line, sizeof line, f)) {
        line[strcspn(line, "\n")] = '\0';
        printf("%d: %s\n", ++n, line);
    }
    fclose(f);

    f = fopen("does_not_exist.txt", "r");
    printf("missing: %s\n", f ? "opened" : "NULL");

    printf("%d\n", append_line(path, "four"));
    printf("%d %d\n", count_lines(path), count_lines("does_not_exist.txt"));
    remove(path);
    return 0;
}
`,
ck:[['defines count_lines and append_line',c=>/int\s+count_lines\s*\(\s*const\s+char\s*\*\s*\w+\s*\)/.test(c)&&/int\s+append_line\s*\(\s*const\s+char\s*\*\s*\w+\s*,\s*const\s+char\s*\*\s*\w+\s*\)/.test(c)],['checks that fopen worked',/if\s*\(\s*!\s*\w+\s*\)|\w+\s*==\s*NULL/,'n'],['opens for append with "a"',/fopen\s*\([^)]*"a"/,'n'],['closes every file it opens (fclose)',c=>(c.match(/fclose\s*\(/g)||[]).length>=2,'n'],['uses fgets and fprintf',c=>/fgets\s*\(/.test(c)&&/fprintf\s*\(/.test(c),'n']],
hint:'count_lines: FILE *f = fopen(path, "r"); if (!f) return -1; count fgets calls; fclose. append_line: fopen(path, "a"), fprintf(f, "%s\\n", text), fclose.',
build:'Write both functions and call them from main. Check for the file in your folder while the program runs.'});

X({id:'cx7',lv:'a',t:'Function pointers and qsort',file:'fnptr.c',
x:r`<p>A <strong>function pointer</strong> holds the address of a function, so you can pass behaviour as an argument. Syntax: <code>int (*op)(int, int)</code> is a pointer to a function taking two ints and returning an int. The standard library's <code>qsort(array, count, size_of_one_item, compare)</code> sorts anything: you supply a <code>compare</code> function taking two <code>const void *</code> pointers and returning negative, zero or positive. Inside it, cast the pointers back to the real type. For an array of strings each element is a <code>const char *</code>, so the pointers you get point at those. Write comparisons as <code>(x &gt; y) - (x &lt; y)</code>: subtracting can overflow.</p>`,
tr:r`Add <code>int cmp_len(const void *a, const void *b)</code> (shorter strings first, for an array of <code>const char *</code>) and <code>void map(int *xs, int n, int (*f)(int))</code> (replace every item by <code>f</code> of it). Sort the names by length, map an array with a <code>negate</code> function and print them.`,
c:r`
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int cmp_str(const void *a, const void *b) {
    return strcmp(*(const char *const *)a, *(const char *const *)b);
}

int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }
int apply(int (*op)(int, int), int a, int b) { return op(a, b); }

int main(void) {
    int nums[] = {5, 2, 9, 1};
    qsort(nums, 4, sizeof nums[0], cmp_int);
    for (int i = 0; i < 4; i++) printf("%d%c", nums[i], i < 3 ? ' ' : '\n');

    const char *names[] = {"pear", "apple", "fig"};
    qsort(names, 3, sizeof names[0], cmp_str);
    printf("%s %s %s\n", names[0], names[1], names[2]);

    int (*ops[])(int, int) = {add, mul};
    printf("%d %d\n", apply(add, 3, 4), ops[1](3, 4));
    return 0;
}
`,
o:r`
1 2 5 9
apple fig pear
7 12
`,
q:['What does <code>qsort</code> need from you?',['A compare function that returns negative, zero or positive','The array already sorted','A separate sort function for each type'],0,'That one compare function is how the same <code>qsort</code> can sort ints, strings or structs.'],
sol:r`
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int cmp_str(const void *a, const void *b) {
    return strcmp(*(const char *const *)a, *(const char *const *)b);
}

int cmp_len(const void *a, const void *b) {
    size_t x = strlen(*(const char *const *)a), y = strlen(*(const char *const *)b);
    return (x > y) - (x < y);
}

void map(int *xs, int n, int (*f)(int)) {
    for (int i = 0; i < n; i++) xs[i] = f(xs[i]);
}

int negate(int x) { return -x; }
int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }
int apply(int (*op)(int, int), int a, int b) { return op(a, b); }

int main(void) {
    int nums[] = {5, 2, 9, 1};
    qsort(nums, 4, sizeof nums[0], cmp_int);
    for (int i = 0; i < 4; i++) printf("%d%c", nums[i], i < 3 ? ' ' : '\n');

    const char *names[] = {"pear", "apple", "fig"};
    qsort(names, 3, sizeof names[0], cmp_str);
    printf("%s %s %s\n", names[0], names[1], names[2]);

    int (*ops[])(int, int) = {add, mul};
    printf("%d %d\n", apply(add, 3, 4), ops[1](3, 4));

    qsort(names, 3, sizeof names[0], cmp_len);
    printf("%s %s %s\n", names[0], names[1], names[2]);
    map(nums, 4, negate);
    printf("%d %d %d %d\n", nums[0], nums[1], nums[2], nums[3]);
    return 0;
}
`,
ck:[['defines cmp_len and map',c=>/int\s+cmp_len\s*\(\s*const\s+void\s*\*\s*\w+\s*,\s*const\s+void\s*\*\s*\w+\s*\)/.test(c)&&/void\s+map\s*\(\s*int\s*\*\s*\w+\s*,\s*int\s+\w+\s*,\s*int\s*\(\s*\*\s*\w+\s*\)\s*\(\s*int\s*\)\s*\)/.test(c)],['cmp_len measures with strlen',/strlen\s*\(/,'n'],['calls qsort with cmp_len',/qsort\s*\([^;]*cmp_len/],['calls map with a function (negate)',/map\s*\(\s*\w+\s*,\s*\w+\s*,\s*\w+\s*\)/,'n']],
hint:'cmp_len: cast each pointer to const char *const *, take strlen of the string it points at, and return (x > y) - (x < y). map: for each i, xs[i] = f(xs[i]).',
build:'Write cmp_len and map. Then sort an array of structs by one field with qsort.'});

X({id:'cx8',lv:'a',t:'Integer types, overflow and bit operations',file:'bits.c',
x:r`<p>The size of <code>int</code> and <code>long</code> depends on the machine. When size matters (file formats, network protocols, hardware), use the exact-width types from <code>&lt;stdint.h&gt;</code>: <code>uint8_t</code>, <code>int32_t</code>, <code>uint64_t</code>. <strong>Unsigned</strong> arithmetic wraps around (<code>200 + 100</code> in a <code>uint8_t</code> is 44); <strong>signed</strong> overflow is undefined behaviour: the compiler may do anything. Bit operators: <code>&amp;</code> and, <code>|</code> or, <code>^</code> xor, <code>~</code> not, <code>&lt;&lt;</code> and <code>&gt;&gt;</code> shift. The three idioms: set a bit <code>x |= 1u &lt;&lt; n</code>, clear it <code>x &amp;= ~(1u &lt;&lt; n)</code>, test it <code>(x &gt;&gt; n) &amp; 1</code>. Use <code>1u</code> (unsigned) so a shift never touches the sign bit.</p>`,
tr:r`Add <code>int count_bits(unsigned x)</code> (how many bits are 1), <code>int is_power_of_two(unsigned x)</code> (1 or 0; 0 is not a power) and <code>unsigned toggle_bit(unsigned x, int n)</code>. Print them.`,
c:r`
#include <stdio.h>
#include <stdint.h>
#include <limits.h>

int main(void) {
    uint8_t a = 200;
    a += 100;
    printf("%u\n", a);
    printf("%d %zu %zu\n", INT_MAX, sizeof(int64_t), sizeof(uint16_t));

    unsigned flags = 0;
    flags |= 1u << 3;
    flags |= 1u << 0;
    printf("%u %u %u\n", flags, (flags >> 3) & 1, (flags >> 1) & 1);
    flags &= ~(1u << 0);
    printf("0x%x\n", flags);
    printf("%d\n", 0xF0 ^ 0xFF);
    return 0;
}
`,
o:r`
44
2147483647 8 2
9 1 0
0x8
15
`,
q:['What is the safe way to set bit 3 of <code>flags</code>?',['flags += 3;','flags |= 1u << 3;','flags &= 1u << 3;'],1,'OR with a mask that has only that bit set. AND with the inverted mask clears it.'],
sol:r`
#include <stdio.h>
#include <stdint.h>
#include <limits.h>

int count_bits(unsigned x) {
    int n = 0;
    while (x) {
        n += x & 1u;
        x >>= 1;
    }
    return n;
}

int is_power_of_two(unsigned x) {
    return x != 0 && (x & (x - 1)) == 0;
}

unsigned toggle_bit(unsigned x, int n) {
    return x ^ (1u << n);
}

int main(void) {
    uint8_t a = 200;
    a += 100;
    printf("%u\n", a);
    printf("%d %zu %zu\n", INT_MAX, sizeof(int64_t), sizeof(uint16_t));

    unsigned flags = 0;
    flags |= 1u << 3;
    flags |= 1u << 0;
    printf("%u %u %u\n", flags, (flags >> 3) & 1, (flags >> 1) & 1);
    flags &= ~(1u << 0);
    printf("0x%x\n", flags);
    printf("%d\n", 0xF0 ^ 0xFF);

    printf("%d %d %d\n", count_bits(255), is_power_of_two(64), is_power_of_two(0));
    printf("%u\n", toggle_bit(5, 1));
    return 0;
}
`,
ck:[['defines count_bits, is_power_of_two and toggle_bit',c=>/int\s+count_bits\s*\(\s*unsigned\s+\w+\s*\)/.test(c)&&/int\s+is_power_of_two\s*\(\s*unsigned\s+\w+\s*\)/.test(c)&&/unsigned\s+toggle_bit\s*\(\s*unsigned\s+\w+\s*,\s*int\s+\w+\s*\)/.test(c)],['uses bit operators (&, ^, >>, <<) in your new code',c=>/&\s*\(|\^|>>=|>>|<</.test(c),'n'],['toggles with xor and a shifted 1u',/\^\s*\(?\s*1u?\s*<</,'n'],['prints results from main',c=>/printf\s*\([^;]*(count_bits|is_power_of_two|toggle_bit)/.test(c)]],
hint:'count_bits: loop while x, add x & 1, shift right. is_power_of_two: x != 0 && (x & (x - 1)) == 0. toggle_bit: x ^ (1u << n).',
build:'Write the three functions. Then store 8 flags in one uint8_t and print which are set.'});

X({id:'cx9',lv:'a',t:'Compiling properly: warnings, sanitizers and make',nocode:true,
x:r`<p>Most C bugs can be found by the compiler and its tools, if you switch them on. Always compile with <code>gcc -Wall -Wextra -g main.c -o main</code>: <code>-Wall -Wextra</code> turn on warnings (treat every one as a bug), <code>-g</code> adds debug information. Add <code>-fsanitize=address,undefined</code> while developing: the program then stops with a clear report on out-of-bounds access, use after <code>free</code>, leaks and signed overflow. On Linux <code>valgrind ./main</code> does a similar job. <code>-O2</code> makes the code fast for release (and some bugs only show up with it). For more than one file, a <code>Makefile</code> with <code>make</code> only rebuilds what changed, and <code>gdb ./main</code> lets you step through the code.</p><p>Try it: write a program with an off-by-one bug (<code>int a[3]; a[3] = 1;</code>), compile it with the sanitizer, run it, read the report, fix it.</p>`,
tr:'',c:'',
q:['What do <code>-Wall -Wextra</code> do?',['Make the program faster','Turn on compiler warnings for suspicious code','Add debug symbols'],1,'<code>-g</code> adds debug symbols, <code>-O2</code> optimises. Warnings are your cheapest bug finder.'],
ck:[['shows gcc or clang with warnings (-Wall)',c=>/\b(gcc|clang)\b/i.test(c)&&/-Wall/.test(c)],['shows a sanitizer or valgrind being used',/-fsanitize|AddressSanitizer|valgrind|UndefinedBehaviorSanitizer/i],['shows a report or a warning (ERROR, warning, runtime error or Invalid)',/ERROR|warning|runtime error|Invalid (read|write)|heap-buffer|stack-buffer/i],['has at least 6 lines of real terminal text',c=>c.split('\n').filter(s=>s.trim()).length>=6]],
proof:'Paste what your terminal printed (no screenshots). Include the gcc command with -Wall and -fsanitize, and the sanitizer report.',
hint:'gcc -Wall -Wextra -g -fsanitize=address,undefined bug.c -o bug, then ./bug. Copy the command and the output into the box.',
build:'Cause one memory bug on purpose, catch it with -fsanitize=address, and paste the terminal text.'});

/* ---------- C# ---------- */
X({id:'csx1',lv:'b',t:'Methods: optional and named arguments, ref, out, params and tuples',file:'Program.cs',
x:r`<p>A method can give a parameter a <strong>default value</strong> (<code>int Add(int a, int b = 10)</code>), and callers can pass arguments <strong>by name</strong> in any order (<code>Greet(greeting: "Hi", name: "Ada")</code>). <code>params</code> accepts any number of values as an array. Normally arguments are copied; <code>ref</code> passes the variable itself so the method can change it, and <code>out</code> is for extra results: the "Try" pattern (<code>int.TryParse(text, out var n)</code>) returns a bool and puts the value in an <code>out</code> parameter. To return several values at once, return a <strong>tuple</strong> <code>(int Min, int Max)</code> and take it apart with <code>var (lo, hi) = ...</code>. Short methods can use the arrow form <code>=&gt;</code>.</p>`,
tr:r`Add <code>int Clamp(int v, int lo = 0, int hi = 100)</code>, <code>bool TryParsePercent(string s, out int value)</code> (accepts <code>"45%"</code> or <code>"45"</code>, only 0 to 100) and <code>double Average(params double[] xs)</code> (0 when empty). Print results.`,
c:r`
using System;
using System.Linq;

int Add(int a, int b = 10) => a + b;
string Greet(string name, string greeting = "Hello") => $"{greeting}, {name}!";
void Increment(ref int x) { x++; }
bool TryHalf(int n, out int half) { half = n / 2; return n % 2 == 0; }
int Sum(params int[] xs) { int s = 0; foreach (var x in xs) s += x; return s; }
(int Min, int Max) Range(int[] xs) => (xs.Min(), xs.Max());

Console.WriteLine(Add(1) + " " + Add(1, 2));
Console.WriteLine(Greet("Ada") + " " + Greet(greeting: "Hi", name: "Linus"));
int n = 5;
Increment(ref n);
Console.WriteLine(n);
Console.WriteLine(TryHalf(8, out var h) + " " + h);
Console.WriteLine(Sum() + " " + Sum(1, 2, 3));
var (lo, hi) = Range(new[] { 4, 9, 2 });
Console.WriteLine($"{lo}..{hi}");
`,
o:r`
11 3
Hello, Ada! Hi, Linus!
6
True 4
0 6
2..9
`,
q:['What is <code>out</code> for?',['Printing to the console','Returning an extra value through a parameter, like in int.TryParse','Making a parameter optional'],1,'A method with an <code>out</code> parameter must assign it before it returns.'],
sol:r`
using System;
using System.Linq;

int Add(int a, int b = 10) => a + b;
string Greet(string name, string greeting = "Hello") => $"{greeting}, {name}!";
void Increment(ref int x) { x++; }
bool TryHalf(int n, out int half) { half = n / 2; return n % 2 == 0; }
int Sum(params int[] xs) { int s = 0; foreach (var x in xs) s += x; return s; }
(int Min, int Max) Range(int[] xs) => (xs.Min(), xs.Max());

int Clamp(int v, int lo = 0, int hi = 100) => Math.Min(Math.Max(v, lo), hi);

bool TryParsePercent(string s, out int value)
{
    value = 0;
    var text = s.Trim().TrimEnd('%');
    if (!int.TryParse(text, out var n)) return false;
    if (n < 0 || n > 100) return false;
    value = n;
    return true;
}

double Average(params double[] xs) => xs.Length == 0 ? 0 : xs.Sum() / xs.Length;

Console.WriteLine(Add(1) + " " + Add(1, 2));
Console.WriteLine(Greet("Ada") + " " + Greet(greeting: "Hi", name: "Linus"));
int n = 5;
Increment(ref n);
Console.WriteLine(n);
Console.WriteLine(TryHalf(8, out var h) + " " + h);
Console.WriteLine(Sum() + " " + Sum(1, 2, 3));
var (lo, hi) = Range(new[] { 4, 9, 2 });
Console.WriteLine($"{lo}..{hi}");
Console.WriteLine($"{Clamp(150)} {Clamp(-5)} {Clamp(7, hi: 5)}");
Console.WriteLine($"{TryParsePercent("45%", out var p)} {p} {TryParsePercent("abc", out _)} {TryParsePercent("101", out _)}");
Console.WriteLine($"{Average()} {Average(1, 2, 6)}");
`,
ck:[['defines Clamp, TryParsePercent and Average',c=>/int\s+Clamp\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*=\s*0\s*,\s*int\s+\w+\s*=\s*100\s*\)/.test(c)&&/bool\s+TryParsePercent\s*\(\s*string\s+\w+\s*,\s*out\s+int\s+\w+\s*\)/.test(c)&&/double\s+Average\s*\(\s*params\s+double\s*\[\s*\]\s+\w+\s*\)/.test(c)],['TryParsePercent uses int.TryParse and assigns the out value',c=>/int\.TryParse\s*\(/.test(c)&&/value\s*=/.test(c),'n'],['trims the % sign (Trim, TrimEnd or Replace)',/TrimEnd|Trim\s*\(|Replace\s*\(/,'n'],['prints results with a named or default argument call',c=>/Clamp\s*\(\s*[-\w]+\s*(,\s*\w+\s*:)?/.test(c)&&/Console\.WriteLine/.test(c),'n']],
hint:'Clamp: Math.Min(Math.Max(v, lo), hi). TryParsePercent: set value = 0 first, strip a trailing %, int.TryParse, check 0..100, assign value, return true. Average: xs.Length == 0 ? 0 : xs.Sum() / xs.Length.',
build:'Write the three methods. Call Clamp with a named argument, like Clamp(5, hi: 3).'});

X({id:'csx2',lv:'b',t:'Strings, StringBuilder, parsing and culture',file:'Program.cs',
x:r`<p>A <code>string</code> is immutable: <code>Trim()</code>, <code>ToUpper()</code>, <code>Replace()</code> return a <em>new</em> string. Useful members: <code>Split</code> (with <code>StringSplitOptions.RemoveEmptyEntries</code>), <code>string.Join</code>, <code>Contains</code>, <code>IndexOf</code>, <code>Substring</code>, <code>PadLeft</code>, <code>StartsWith</code>. Compare with <code>string.Equals(a, b, StringComparison.OrdinalIgnoreCase)</code> when case must not matter. Many appends in a loop: use <code>StringBuilder</code>. Parse with <code>int.TryParse</code> (no exception on bad input). <strong>Culture</strong> decides how numbers print and parse (comma or dot): for data and files pass <code>CultureInfo.InvariantCulture</code>, for text shown to the user leave the default.</p>`,
tr:r`Add <code>bool IsPalindrome(string s)</code> (ignore case, keep only letters and digits), <code>int WordCount(string s)</code> (any amount of spaces between words) and <code>string Title(string s)</code> ("hello wORLD" gives "Hello World"). Print results.`,
c:r`
using System;
using System.Globalization;
using System.Text;

string s = "  Hello, C#  ";
Console.WriteLine($"[{s.Trim()}] {s.Length} {s.Trim().ToUpper()}");
Console.WriteLine(string.Join("-", "a,b,,c".Split(',')) + " " + "a,b,,c".Split(',', StringSplitOptions.RemoveEmptyEntries).Length);
Console.WriteLine("abc".Contains("bc") + " " + "abc".IndexOf('c') + " " + "abc".Substring(1) + " " + "x".PadLeft(3, '.'));
Console.WriteLine(string.Equals("a", "A", StringComparison.OrdinalIgnoreCase));

var sb = new StringBuilder();
for (int i = 1; i <= 3; i++) sb.Append(i).Append(i < 3 ? "," : "");
Console.WriteLine(sb);

Console.WriteLine(int.TryParse("42x", out var bad) + " " + bad);
Console.WriteLine(double.Parse("3.5", CultureInfo.InvariantCulture) + 1);
Console.WriteLine(1234.5.ToString("N1", CultureInfo.InvariantCulture));
`,
o:r`
[Hello, C#] 13 HELLO, C#
a-b--c 3
True 2 bc ..x
True
1,2,3
False 0
4.5
1,234.5
`,
q:['Why pass <code>CultureInfo.InvariantCulture</code> when parsing <code>"3.5"</code> from a file?',['The text could be read wrongly on a computer set to a language that uses a decimal comma','It makes parsing faster','It is required for all strings'],0,'On a German machine <code>double.Parse("3.5")</code> without invariant culture does not read 3.5 as you expect.'],
sol:r`
using System;
using System.Globalization;
using System.Linq;
using System.Text;

bool IsPalindrome(string s)
{
    var clean = new string(s.Where(char.IsLetterOrDigit).Select(char.ToLowerInvariant).ToArray());
    return clean.SequenceEqual(clean.Reverse());
}

int WordCount(string s) => s.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;

string Title(string s)
{
    var words = s.Split(' ', StringSplitOptions.RemoveEmptyEntries)
        .Select(w => char.ToUpperInvariant(w[0]) + w.Substring(1).ToLowerInvariant());
    return string.Join(" ", words);
}

string s = "  Hello, C#  ";
Console.WriteLine($"[{s.Trim()}] {s.Length} {s.Trim().ToUpper()}");
Console.WriteLine(string.Join("-", "a,b,,c".Split(',')) + " " + "a,b,,c".Split(',', StringSplitOptions.RemoveEmptyEntries).Length);
Console.WriteLine("abc".Contains("bc") + " " + "abc".IndexOf('c') + " " + "abc".Substring(1) + " " + "x".PadLeft(3, '.'));
Console.WriteLine(string.Equals("a", "A", StringComparison.OrdinalIgnoreCase));

var sb = new StringBuilder();
for (int i = 1; i <= 3; i++) sb.Append(i).Append(i < 3 ? "," : "");
Console.WriteLine(sb);

Console.WriteLine(int.TryParse("42x", out var bad) + " " + bad);
Console.WriteLine(double.Parse("3.5", CultureInfo.InvariantCulture) + 1);
Console.WriteLine(1234.5.ToString("N1", CultureInfo.InvariantCulture));

Console.WriteLine($"{IsPalindrome("A man, a plan, a canal: Panama")} {IsPalindrome("hello")} {WordCount("  one   two three ")} {Title("hello wORLD")}");
`,
ck:[['defines IsPalindrome, WordCount and Title',c=>/bool\s+IsPalindrome\s*\(\s*string\s+\w+\s*\)/.test(c)&&/int\s+WordCount\s*\(\s*string\s+\w+\s*\)/.test(c)&&/string\s+Title\s*\(\s*string\s+\w+\s*\)/.test(c)],['uses Split with RemoveEmptyEntries',/Split\s*\([^)]*RemoveEmptyEntries/,'n'],['filters to letters and digits (IsLetterOrDigit)',/IsLetterOrDigit|IsLetter/,'n'],['changes case (ToUpper, ToLower or their Invariant forms)',/To(Upper|Lower)(Invariant)?\s*\(/,'n'],['prints the results',c=>/Console\.WriteLine\s*\([^;]*(IsPalindrome|WordCount|Title)/.test(c)]],
hint:'IsPalindrome: keep chars where char.IsLetterOrDigit, lower-case them, compare with the reversed text. WordCount: Split(\' \', StringSplitOptions.RemoveEmptyEntries).Length. Title: upper-case the first char of each word and lower-case the rest, then string.Join(" ", ...).',
build:'Write the three methods. Try them with empty strings and strings with only spaces.'});

X({id:'csx6',lv:'i',t:'LINQ in depth: Join, GroupBy, Aggregate, OrderBy',file:'Program.cs',
x:r`<p>LINQ builds queries from small steps that each take a sequence and return a new one: <code>Where</code> (filter), <code>Select</code> (transform), <code>OrderBy</code>/<code>ThenBy</code>/<code>OrderByDescending</code>, <code>GroupBy</code> (each group has a <code>Key</code> and its items), <code>Join</code> (match two lists by a key, like a SQL join), <code>Skip</code>/<code>Take</code>, and the yes-or-no and total operators <code>Any</code>, <code>All</code>, <code>Count</code>, <code>Sum</code>, <code>Average</code>, <code>Max</code>, <code>Aggregate</code>. Queries are <strong>lazy</strong>: nothing runs until you loop over the result or call <code>ToList()</code>, <code>ToArray()</code> or a total like <code>Sum</code>. That also means a query runs again each time you loop over it.</p>`,
tr:r`Using the same data, print (1) each person's total spend with <code>GroupBy</code> on <code>orders</code>, highest first, as "Ada 50", and (2) the oldest person of each country as "UK: Alan", ordered by country.`,
c:r`
using System;
using System.Linq;

var people = new[]
{
    new Person("Ada", "UK", 36), new Person("Linus", "FI", 55),
    new Person("Grace", "US", 85), new Person("Alan", "UK", 41),
};
var orders = new[] { new Order("Ada", 30m), new Order("Ada", 20m), new Order("Alan", 5m) };

foreach (var g in people.GroupBy(p => p.Country).OrderBy(g => g.Key))
    Console.WriteLine($"{g.Key}: {string.Join(",", g.Select(p => p.Name))} avg {g.Average(p => p.Age):F1}");

var joined = people.Join(orders, p => p.Name, o => o.Person, (p, o) => $"{p.Name}:{o.Total}");
Console.WriteLine(string.Join(" ", joined));
Console.WriteLine(people.OrderByDescending(p => p.Age).ThenBy(p => p.Name).First().Name);
Console.WriteLine(people.Any(p => p.Age > 80) + " " + people.All(p => p.Age > 40) + " " + people.Sum(p => p.Age));
Console.WriteLine(string.Join(",", people.Select(p => p.Age).Where(a => a > 40).Skip(1).Take(5)));
Console.WriteLine(people.Aggregate("", (acc, p) => acc + p.Name[0]));

record Person(string Name, string Country, int Age);
record Order(string Person, decimal Total);
`,
o:r`
FI: Linus avg 55.0
UK: Ada,Alan avg 38.5
US: Grace avg 85.0
Ada:30 Ada:20 Alan:5
Grace
True False 217
85,41
ALGA
`,
q:['When does a LINQ query like <code>people.Where(p =&gt; p.Age &gt; 40)</code> actually run?',['Immediately when the line executes','When you loop over the result or call ToList, Sum and similar','Never, it only describes the query'],1,'Queries are lazy: they run when results are needed, and again each time you enumerate them.'],
sol:r`
using System;
using System.Linq;

var people = new[]
{
    new Person("Ada", "UK", 36), new Person("Linus", "FI", 55),
    new Person("Grace", "US", 85), new Person("Alan", "UK", 41),
};
var orders = new[] { new Order("Ada", 30m), new Order("Ada", 20m), new Order("Alan", 5m) };

foreach (var g in people.GroupBy(p => p.Country).OrderBy(g => g.Key))
    Console.WriteLine($"{g.Key}: {string.Join(",", g.Select(p => p.Name))} avg {g.Average(p => p.Age):F1}");

var joined = people.Join(orders, p => p.Name, o => o.Person, (p, o) => $"{p.Name}:{o.Total}");
Console.WriteLine(string.Join(" ", joined));
Console.WriteLine(people.OrderByDescending(p => p.Age).ThenBy(p => p.Name).First().Name);
Console.WriteLine(people.Any(p => p.Age > 80) + " " + people.All(p => p.Age > 40) + " " + people.Sum(p => p.Age));
Console.WriteLine(string.Join(",", people.Select(p => p.Age).Where(a => a > 40).Skip(1).Take(5)));
Console.WriteLine(people.Aggregate("", (acc, p) => acc + p.Name[0]));

var spend = orders
    .GroupBy(o => o.Person)
    .Select(g => new { Name = g.Key, Sum = g.Sum(o => o.Total) })
    .OrderByDescending(x => x.Sum);
foreach (var x in spend) Console.WriteLine($"{x.Name} {x.Sum}");

var oldest = people
    .GroupBy(p => p.Country)
    .Select(g => g.OrderByDescending(p => p.Age).First())
    .OrderBy(p => p.Country);
foreach (var p in oldest) Console.WriteLine($"{p.Country}: {p.Name}");

record Person(string Name, string Country, int Age);
record Order(string Person, decimal Total);
`,
ck:[['groups the orders and sums each group',c=>/orders[\s\S]{0,60}\.GroupBy\s*\(/.test(c)&&/\.Sum\s*\(/.test(c),'n'],['sorts the spend highest first (OrderByDescending)',/OrderByDescending\s*\(/,'n'],['groups people by country and picks the oldest (First or MaxBy)',c=>/people[\s\S]{0,60}\.GroupBy\s*\(/.test(c)&&/\.First\s*\(|MaxBy\s*\(/.test(c),'n'],['prints both results with foreach',c=>(c.match(/foreach\s*\(/g)||[]).length>=2,'n']],
hint:'Spend: orders.GroupBy(o => o.Person).Select(g => new { Name = g.Key, Sum = g.Sum(o => o.Total) }).OrderByDescending(x => x.Sum). Oldest: people.GroupBy(p => p.Country).Select(g => g.OrderByDescending(p => p.Age).First()).OrderBy(p => p.Country).',
build:'Write both queries and print them. Then add one more: the average age of people who have at least one order.'});

X({id:'csx3',lv:'i',t:'Exceptions, finally and using',file:'Program.cs',
x:r`<p>Throw an exception when a method cannot do its job; catch it only where you can do something useful. <code>catch</code> blocks are checked in order, so put the most specific first; an exception <strong>filter</strong> (<code>catch (X e) when (e.Field == "age")</code>) narrows further. <code>finally</code> always runs. Create your own exception by deriving from <code>Exception</code> and adding the data the caller needs. Anything that holds a resource (file, connection) implements <code>IDisposable</code>; <code>using</code> calls <code>Dispose()</code> for you, even when an exception happens, and disposes in reverse order. Never write an empty <code>catch</code>, and rethrow with <code>throw;</code> (not <code>throw e;</code>, which loses the stack trace).</p>`,
tr:r`Add <code>class AgeException : Exception</code> and <code>string SafeParse(string s)</code>: returns <code>"ok:36"</code> for a valid age (0 to 150), <code>"error:not a number"</code> or <code>"error:out of range"</code> otherwise, by throwing and catching <code>AgeException</code> inside. Print three examples.`,
c:r`
using System;

try { Console.WriteLine(Divide(10, 0)); }
catch (DivideByZeroException e) { Console.WriteLine("caught: " + e.Message); }
finally { Console.WriteLine("finally 1"); }

try { Validate(-5); }
catch (ValidationException e) when (e.Field == "age") { Console.WriteLine($"{e.Field}: {e.Message}"); }

using (var a = new Res("A"))
{
    using var b = new Res("B");
    Console.WriteLine("working");
}

int Divide(int a, int b) => a / b;
void Validate(int age) { if (age < 0) throw new ValidationException("age", "must be >= 0"); }

class ValidationException : Exception
{
    public string Field { get; }
    public ValidationException(string field, string message) : base(message) { Field = field; }
}

class Res : IDisposable
{
    private readonly string name;
    public Res(string name) { this.name = name; Console.WriteLine("open " + name); }
    public void Dispose() => Console.WriteLine("close " + name);
}
`,
o:r`
caught: Attempted to divide by zero.
finally 1
age: must be >= 0
open A
open B
working
close B
close A
`,
q:['Which is correct for passing an exception up unchanged?',['throw e;','throw;','return e;'],1,'<code>throw;</code> keeps the original stack trace; <code>throw e;</code> resets it.'],
sol:r`
using System;

try { Console.WriteLine(Divide(10, 0)); }
catch (DivideByZeroException e) { Console.WriteLine("caught: " + e.Message); }
finally { Console.WriteLine("finally 1"); }

try { Validate(-5); }
catch (ValidationException e) when (e.Field == "age") { Console.WriteLine($"{e.Field}: {e.Message}"); }

using (var a = new Res("A"))
{
    using var b = new Res("B");
    Console.WriteLine("working");
}

string SafeParse(string s)
{
    try
    {
        if (!int.TryParse(s, out var age)) throw new AgeException("not a number");
        if (age < 0 || age > 150) throw new AgeException("out of range");
        return "ok:" + age;
    }
    catch (AgeException e)
    {
        return "error:" + e.Message;
    }
}

Console.WriteLine(SafeParse("36") + " " + SafeParse("abc") + " " + SafeParse("200"));

int Divide(int a, int b) => a / b;
void Validate(int age) { if (age < 0) throw new ValidationException("age", "must be >= 0"); }

class AgeException : Exception
{
    public AgeException(string message) : base(message) { }
}

class ValidationException : Exception
{
    public string Field { get; }
    public ValidationException(string field, string message) : base(message) { Field = field; }
}

class Res : IDisposable
{
    private readonly string name;
    public Res(string name) { this.name = name; Console.WriteLine("open " + name); }
    public void Dispose() => Console.WriteLine("close " + name);
}
`,
ck:[['defines class AgeException deriving from Exception',/class\s+AgeException\s*:\s*Exception/],['defines SafeParse returning a string',/string\s+SafeParse\s*\(\s*string\s+\w+\s*\)/],['throws and catches AgeException',c=>/throw\s+new\s+AgeException/.test(c)&&/catch\s*\(\s*AgeException/.test(c),'n'],['prints the examples',/Console\.WriteLine\s*\([^;]*SafeParse/]],
hint:'In SafeParse: try { if (!int.TryParse(s, out var age)) throw new AgeException("not a number"); if (age < 0 || age > 150) throw new AgeException("out of range"); return "ok:" + age; } catch (AgeException e) { return "error:" + e.Message; }',
build:'Write AgeException and SafeParse. Then add a finally block that prints "done".'});

X({id:'csx4',lv:'i',t:'Interfaces, abstract classes and polymorphism',file:'Program.cs',
x:r`<p>An <strong>interface</strong> is a contract: it lists members a class must have, without code. A class can implement many interfaces, so code that needs "something with an <code>Area()</code>" asks for the interface (<code>IShape</code>) and works with any implementation. An <strong>abstract class</strong> can share real code <em>and</em> leave some members <code>abstract</code> for subclasses to fill in; it cannot be created with <code>new</code>. <code>virtual</code> members can be replaced with <code>override</code>. Calling a method through the base type runs the real object's version: that is <strong>polymorphism</strong>. Use <code>is</code> to test a type and <code>as</code> or a pattern (<code>is Sq s</code>) to convert it safely. Prefer interfaces for the parts you want to swap or fake in tests.</p>`,
tr:r`Add <code>class Rect : Base</code> (width and height) and two helpers: <code>double Total(IEnumerable&lt;IShape&gt; shapes)</code> and <code>IShape Largest(IEnumerable&lt;IShape&gt; shapes)</code>. Print the total area (one decimal) and the name of the largest shape.`,
c:r`
using System;
using System.Collections.Generic;

var shapes = new List<IShape> { new Sq(2), new Circ(1) };
foreach (var s in shapes) Console.WriteLine(s);
Console.WriteLine(shapes[0] is Sq);
if (shapes[1] is Circ c) Console.WriteLine("circle area " + c.Area().ToString("F2"));

interface IShape
{
    double Area();
}

abstract class Base : IShape
{
    public string Name => GetType().Name;
    public abstract double Area();
    public override string ToString() => $"{Name} {Area():F1}";
}

class Sq : Base
{
    private readonly double s;
    public Sq(double s) { this.s = s; }
    public override double Area() => s * s;
}

class Circ : Base
{
    private readonly double r;
    public Circ(double r) { this.r = r; }
    public override double Area() => Math.PI * r * r;
}
`,
o:r`
Sq 4.0
Circ 3.1
True
circle area 3.14
`,
q:['What is the difference between an interface and an abstract class?',['An interface only lists members; an abstract class can also contain shared code and fields','Abstract classes cannot be inherited','Interfaces can be created with new'],0,'A class can implement many interfaces but inherit from only one base class.'],
sol:r`
using System;
using System.Collections.Generic;
using System.Linq;

var shapes = new List<IShape> { new Sq(2), new Circ(1) };
foreach (var s in shapes) Console.WriteLine(s);
Console.WriteLine(shapes[0] is Sq);
if (shapes[1] is Circ c) Console.WriteLine("circle area " + c.Area().ToString("F2"));

shapes.Add(new Rect(3, 4));
Console.WriteLine(Total(shapes).ToString("F1"));
Console.WriteLine(((Base)Largest(shapes)).Name);

double Total(IEnumerable<IShape> items) => items.Sum(s => s.Area());
IShape Largest(IEnumerable<IShape> items) => items.OrderByDescending(s => s.Area()).First();

interface IShape
{
    double Area();
}

abstract class Base : IShape
{
    public string Name => GetType().Name;
    public abstract double Area();
    public override string ToString() => $"{Name} {Area():F1}";
}

class Sq : Base
{
    private readonly double s;
    public Sq(double s) { this.s = s; }
    public override double Area() => s * s;
}

class Circ : Base
{
    private readonly double r;
    public Circ(double r) { this.r = r; }
    public override double Area() => Math.PI * r * r;
}

class Rect : Base
{
    private readonly double w, h;
    public Rect(double w, double h) { this.w = w; this.h = h; }
    public override double Area() => w * h;
}
`,
ck:[['defines class Rect deriving from Base',/class\s+Rect\s*:\s*Base/],['Rect overrides Area',/override\s+double\s+Area\s*\(\s*\)\s*(=>|\{)[^;}]*\bw\w*\s*\*\s*\bh|override\s+double\s+Area\s*\(\s*\)[\s\S]{0,60}\*/,'n'],['defines Total and Largest taking IEnumerable<IShape>',c=>/double\s+Total\s*\(\s*IEnumerable\s*<\s*IShape\s*>/.test(c)&&/IShape\s+Largest\s*\(\s*IEnumerable\s*<\s*IShape\s*>/.test(c)],['uses LINQ (Sum, OrderByDescending or MaxBy)',/\.Sum\s*\(|OrderByDescending|MaxBy|\.Max\s*\(/,'n'],['prints the total and the largest name',c=>/Console\.WriteLine\s*\([^;]*Total\s*\(/.test(c)&&/Console\.WriteLine\s*\([^;]*Largest\s*\(/.test(c)]],
hint:'Rect: store w and h, override Area() => w * h. Total: items.Sum(s => s.Area()). Largest: items.OrderByDescending(s => s.Area()).First(). Cast the result to Base to read Name.',
build:'Write Rect, Total and Largest. Then add an interface IDescribable and implement it on one class.'});

X({id:'csx5',lv:'i',t:'Delegates, lambdas and events',file:'Program.cs',
x:r`<p>A <strong>delegate</strong> is a type for "a method with this shape". In practice you use the built-in ones: <code>Func&lt;int,int&gt;</code> (takes an int, returns an int; the last type is the result), <code>Action&lt;string&gt;</code> (returns nothing) and <code>Predicate&lt;T&gt;</code> (returns bool). A <strong>lambda</strong> <code>x =&gt; x * 2</code> creates one in place, and can use (<em>capture</em>) variables around it. An <strong>event</strong> is a delegate other code can only subscribe to (<code>+=</code>) and unsubscribe from (<code>-=</code>); only the owner raises it, with <code>Changed?.Invoke(...)</code>. This is how buttons, timers and many libraries tell you something happened.</p>`,
tr:r`Add a generic <code>Func&lt;T,T&gt; Compose&lt;T&gt;(Func&lt;T,T&gt; f, Func&lt;T,T&gt; g)</code> (apply f, then g), <code>Func&lt;int,int&gt; Repeat(Func&lt;int,int&gt; f, int n)</code>, and a <code>class Counter</code> with <code>event Action&lt;int&gt;? Changed</code> and <code>Increment()</code> that raises it. Subscribe a lambda that prints the value and increment twice.`,
c:r`
using System;

Func<int, int> twice = x => x * 2;
Action<string> log = m => Console.WriteLine("log: " + m);
Predicate<int> even = x => x % 2 == 0;
Console.WriteLine(twice(4) + " " + even(3));
log("hi");

Func<int, Func<int, int>> adder = a => b => a + b;
Console.WriteLine(adder(2)(3));

var btn = new Button();
btn.Clicked += (s, e) => Console.WriteLine("clicked " + e);
btn.Clicked += (s, e) => Console.WriteLine("second");
btn.Click();
btn.Click();

class Button
{
    public event EventHandler<int>? Clicked;
    private int n;
    public void Click() { Clicked?.Invoke(this, ++n); }
}
`,
o:r`
8 False
log: hi
5
clicked 1
second
clicked 2
second
`,
q:['What does <code>Func&lt;int, string&gt;</code> describe?',['A method taking an int and returning a string','A method taking a string and returning an int','A method with no parameters'],0,'The last type argument of <code>Func</code> is always the return type.'],
sol:r`
using System;

Func<int, int> twice = x => x * 2;
Action<string> log = m => Console.WriteLine("log: " + m);
Predicate<int> even = x => x % 2 == 0;
Console.WriteLine(twice(4) + " " + even(3));
log("hi");

Func<int, Func<int, int>> adder = a => b => a + b;
Console.WriteLine(adder(2)(3));

var btn = new Button();
btn.Clicked += (s, e) => Console.WriteLine("clicked " + e);
btn.Clicked += (s, e) => Console.WriteLine("second");
btn.Click();
btn.Click();

Func<T, T> Compose<T>(Func<T, T> f, Func<T, T> g) => x => g(f(x));

Func<int, int> Repeat(Func<int, int> f, int n)
{
    return x =>
    {
        for (int i = 0; i < n; i++) x = f(x);
        return x;
    };
}

Console.WriteLine(Compose<int>(x => x + 1, x => x * 10)(4) + " " + Repeat(x => x * 2, 3)(1));
var counter = new Counter();
counter.Changed += v => Console.WriteLine("counter is " + v);
counter.Increment();
counter.Increment();

class Button
{
    public event EventHandler<int>? Clicked;
    private int n;
    public void Click() { Clicked?.Invoke(this, ++n); }
}

class Counter
{
    public event Action<int>? Changed;
    private int value;
    public void Increment()
    {
        value++;
        Changed?.Invoke(value);
    }
}
`,
ck:[['defines Compose and Repeat with Func parameters',c=>/Func\s*<\s*T\s*,\s*T\s*>\s+Compose\s*<\s*T\s*>\s*\(\s*Func\s*<\s*T\s*,\s*T\s*>\s+\w+\s*,\s*Func\s*<\s*T\s*,\s*T\s*>\s+\w+\s*\)/.test(c)&&/Func\s*<\s*int\s*,\s*int\s*>\s+Repeat\s*\(\s*Func\s*<\s*int\s*,\s*int\s*>\s+\w+\s*,\s*int\s+\w+\s*\)/.test(c)],['defines class Counter with an event',c=>/class\s+Counter/.test(c)&&/event\s+Action\s*<\s*int\s*>/.test(c)],['raises the event with ?.Invoke',/\?\.\s*Invoke\s*\(/,'n'],['subscribes with += and a lambda',/Changed\s*\+=\s*\w*\s*(\(|=>)/,'n']],
hint:'Compose: x => g(f(x)). Repeat: return a lambda that loops n times applying f. Counter: public event Action<int>? Changed; in Increment: value++; Changed?.Invoke(value);. Subscribe with counter.Changed += v => Console.WriteLine(v);',
build:'Write Compose, Repeat and Counter. Unsubscribe the lambda with -= and watch the output stop.'});

X({id:'csx7',lv:'a',t:'Files, paths and JSON with System.IO and System.Text.Json',file:'Program.cs',
x:r`<p><code>System.IO</code> has everything for files: <code>Path.Combine</code> builds paths for any operating system (never glue strings with "/" or "\"), <code>File.ReadAllText</code>, <code>ReadAllLines</code>, <code>WriteAllText</code>, <code>AppendAllText</code>, <code>File.Exists</code>, <code>Directory.CreateDirectory</code>, <code>File.Delete</code>. For big files stream with <code>File.ReadLines</code> (lazy) or <code>StreamReader</code> inside a <code>using</code>. IO failures throw <code>IOException</code> subclasses such as <code>FileNotFoundException</code>. <code>System.Text.Json</code> is built in: <code>JsonSerializer.Serialize(obj)</code> gives text and <code>JsonSerializer.Deserialize&lt;T&gt;(text)</code> turns it back into objects. Records and classes with public properties work out of the box; <code>new JsonSerializerOptions { WriteIndented = true }</code> makes it readable.</p>`,
tr:r`Add two generic local functions <code>void SaveJson&lt;T&gt;(string path, T value)</code> and <code>T LoadJson&lt;T&gt;(string path)</code>. Round-trip a <code>List&lt;Item&gt;</code> through a file and print how many items came back and the first name.`,
c:r`
using System;
using System.IO;
using System.Text.Json;

var dir = Path.Combine(Path.GetTempPath(), "z2d_cs");
Directory.CreateDirectory(dir);
var file = Path.Combine(dir, "notes.txt");
File.WriteAllText(file, "one\ntwo\n");
File.AppendAllText(file, "three\n");
var lines = File.ReadAllLines(file);
Console.WriteLine($"{lines.Length} {string.Join("|", lines)} {File.Exists(file)} {Path.GetExtension(file)}");

var item = new Item("pen", 1.5m, new[] { "a", "b" });
string json = JsonSerializer.Serialize(item);
Console.WriteLine(json);
var back = JsonSerializer.Deserialize<Item>(json)!;
Console.WriteLine(back.Name + " " + back.Tags.Length);

File.Delete(file);
Directory.Delete(dir);
try { File.ReadAllText(Path.Combine(dir, "missing.txt")); }
catch (IOException e) { Console.WriteLine(e.GetType().Name); }

record Item(string Name, decimal Price, string[] Tags);
`,
o:r`
3 one|two|three True .txt
{"Name":"pen","Price":1.5,"Tags":["a","b"]}
pen 2
DirectoryNotFoundException
`,
q:['Why use <code>Path.Combine</code> instead of joining strings with "/"?',['It is shorter','It uses the right separator for the operating system and avoids doubled separators','It checks that the file exists'],1,'Windows uses a backslash, Linux and macOS a slash; <code>Path.Combine</code> handles both.'],
sol:r`
using System;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;

var dir = Path.Combine(Path.GetTempPath(), "z2d_cs");
Directory.CreateDirectory(dir);
var file = Path.Combine(dir, "notes.txt");
File.WriteAllText(file, "one\ntwo\n");
File.AppendAllText(file, "three\n");
var lines = File.ReadAllLines(file);
Console.WriteLine($"{lines.Length} {string.Join("|", lines)} {File.Exists(file)} {Path.GetExtension(file)}");

var item = new Item("pen", 1.5m, new[] { "a", "b" });
string json = JsonSerializer.Serialize(item);
Console.WriteLine(json);
var back = JsonSerializer.Deserialize<Item>(json)!;
Console.WriteLine(back.Name + " " + back.Tags.Length);

void SaveJson<T>(string path, T value) =>
    File.WriteAllText(path, JsonSerializer.Serialize(value, new JsonSerializerOptions { WriteIndented = true }));

T LoadJson<T>(string path) =>
    JsonSerializer.Deserialize<T>(File.ReadAllText(path))!;

var items = new List<Item> { new("pen", 1.5m, new[] { "a" }), new("ink", 4m, new string[0]) };
var jsonFile = Path.Combine(dir, "items.json");
SaveJson(jsonFile, items);
var loaded = LoadJson<List<Item>>(jsonFile);
Console.WriteLine($"{loaded.Count} {loaded[0].Name}");

File.Delete(file);
File.Delete(jsonFile);
Directory.Delete(dir);
try { File.ReadAllText(Path.Combine(dir, "missing.txt")); }
catch (IOException e) { Console.WriteLine(e.GetType().Name); }

record Item(string Name, decimal Price, string[] Tags);
`,
ck:[['defines generic SaveJson<T> and LoadJson<T>',c=>/void\s+SaveJson\s*<\s*T\s*>\s*\(\s*string\s+\w+\s*,\s*T\s+\w+\s*\)/.test(c)&&/T\s+LoadJson\s*<\s*T\s*>\s*\(\s*string\s+\w+\s*\)/.test(c)],['uses JsonSerializer.Serialize and Deserialize in your new code',c=>/JsonSerializer\.Serialize/.test(c)&&/JsonSerializer\.Deserialize\s*<\s*T\s*>/.test(c),'n'],['reads and writes the file (File.WriteAllText, File.ReadAllText)',c=>/File\.WriteAllText/.test(c)&&/File\.ReadAllText/.test(c),'n'],['round-trips a List<Item> and prints the count',c=>/LoadJson\s*<\s*List\s*<\s*Item\s*>\s*>/.test(c)&&/Console\.WriteLine\s*\([^;]*Count/.test(c),'n']],
hint:'SaveJson: File.WriteAllText(path, JsonSerializer.Serialize(value)). LoadJson: JsonSerializer.Deserialize<T>(File.ReadAllText(path))!. Then var back = LoadJson<List<Item>>(file); and print back.Count.',
build:'Write SaveJson and LoadJson, then store a small to-do list in a JSON file and read it back on the next run.'});

X({id:'csx8',lv:'a',t:'NuGet packages and unit tests with xUnit',nocode:true,
x:r`<p>Real .NET projects are built with the <code>dotnet</code> command. <code>dotnet new console</code> makes a program, <code>dotnet add package Newtonsoft.Json</code> installs a library from <strong>NuGet</strong> (the package list sits in the <code>.csproj</code> file), <code>dotnet build</code> compiles and <code>dotnet run</code> runs. For tests, create a test project with <code>dotnet new xunit</code>, reference your program with <code>dotnet add reference</code>, and write methods marked <code>[Fact]</code> that use <code>Assert.Equal(expected, actual)</code> and <code>Assert.Throws&lt;T&gt;</code>. <code>dotnet test</code> runs them all and prints how many passed. Packages you will meet: <strong>ASP.NET Core</strong> (web), <strong>Entity Framework Core</strong> (databases), <strong>Serilog</strong> (logging), <strong>Moq</strong> (test fakes).</p><p>Try it: create a solution with a class library and an xUnit test project, write one passing test, and run <code>dotnet test</code>.</p>`,
tr:'',c:'',
q:['Which attribute marks a normal xUnit test method?',['[Test]','[Fact]','[Run]'],1,'<code>[Fact]</code> is a test with no inputs; <code>[Theory]</code> runs the same test with several sets of inputs.'],
ck:[['shows the dotnet CLI being used (dotnet new, add or test)',/dotnet\s+(new|add|test|build|run)/i],['shows the tests running (Passed! or Total tests)',/Passed!|Total tests|Passed:\s*\d+|Test Run Successful/i],['shows how many tests passed',/Passed:\s*[1-9]|Total tests:\s*[1-9]|Passed!\s*-?\s*Failed:\s*0/i],['has at least 6 lines of real terminal text',c=>c.split('\n').filter(s=>s.trim()).length>=6]],
proof:'Paste what your terminal printed (no screenshots). Include dotnet new xunit and the dotnet test result with the passed count.',
hint:'dotnet new sln, dotnet new classlib -o Lib, dotnet new xunit -o Lib.Tests, dotnet add Lib.Tests reference Lib, write a [Fact], then dotnet test. Copy the terminal text into the box.',
build:'Create a class library and an xUnit test project, run dotnet test, and paste the terminal text.'});
