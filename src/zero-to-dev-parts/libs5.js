/* ===================== batch 5: C++ and Assembly optional lessons (read, predict, then write; checks look at code structure) ===================== */

/* ---------- C++ ---------- */
X({id:'cpx1',lv:'b',t:'std::string, string_view, stringstream and std::format',file:'strings.cpp',
x:r`<p><code>std::string</code> owns its characters and grows as needed: <code>+=</code>, <code>append</code>, <code>substr(pos, len)</code>, <code>find</code> (returns <code>std::string::npos</code> when not found), <code>size</code>. Convert with <code>std::to_string</code> and <code>std::stoi</code>/<code>stod</code> (they throw <code>std::invalid_argument</code> on bad text and stop silently at trailing garbage: <code>stoi("123abc")</code> is 123). <code>std::ostringstream</code> builds text like <code>cout</code> does, <code>std::istringstream</code> reads values out of text. <code>std::format</code> (C++20) gives Python-like formatting: <code>{:&gt;6}</code>, <code>{:.2f}</code>. A <code>std::string_view</code> is a cheap read-only window onto text someone else owns: perfect for function parameters, but never keep one after the owner is gone.</p>`,
tr:r`Add <code>std::string trim(const std::string&amp; s)</code> (spaces at both ends), <code>std::vector&lt;std::string&gt; split(const std::string&amp; s, char sep)</code> and <code>std::string join(const std::vector&lt;std::string&gt;&amp; parts, const std::string&amp; sep)</code>. Print <code>join(split("a,b,c", ','), "-")</code> and a trimmed string in brackets.`,
c:r`
#include <iostream>
#include <sstream>
#include <string>
#include <string_view>
#include <format>

int main() {
    std::string s = "Hello";
    s += ", C++";
    s.append("!");
    std::cout << s << " " << s.size() << "\n";
    std::cout << s.substr(7, 3) << " " << s.find("C++") << " " << (s.find("zzz") == std::string::npos) << "\n";

    std::string n = std::to_string(42) + "/" + std::to_string(3.5);
    std::cout << n << " " << std::stoi("123abc") << "\n";
    try {
        std::stoi("abc");
    } catch (const std::invalid_argument&) {
        std::cout << "bad number\n";
    }

    std::ostringstream out;
    out << "x=" << 5 << " y=" << 2.5;
    std::cout << out.str() << "\n";
    std::cout << std::format("{:>6}|{:<6}|{:.2f}|{:05}", "ab", "cd", 3.14159, 42) << "\n";

    std::istringstream in("10 20 thirty");
    int a, b;
    std::string w;
    in >> a >> b >> w;
    std::cout << a + b << " " << w << "\n";

    std::string_view v = s;
    std::cout << v.substr(0, 5) << "\n";
}
`,
o:r`
Hello, C++! 11
C++ 7 1
42/3.500000 123
bad number
x=5 y=2.5
    ab|cd    |3.14|00042
30 thirty
Hello
`,
q:['When is a <code>std::string_view</code> dangerous?',['When the string it points to has been destroyed or changed','When it is passed to a function','When it is printed'],0,'A view does not own the text. Keeping it longer than the owning string is a dangling-pointer bug.'],
sol:r`
#include <iostream>
#include <sstream>
#include <string>
#include <string_view>
#include <vector>
#include <format>

std::string trim(const std::string& s) {
    const auto first = s.find_first_not_of(' ');
    if (first == std::string::npos) return "";
    const auto last = s.find_last_not_of(' ');
    return s.substr(first, last - first + 1);
}

std::vector<std::string> split(const std::string& s, char sep) {
    std::vector<std::string> parts;
    std::istringstream in(s);
    std::string piece;
    while (std::getline(in, piece, sep)) parts.push_back(piece);
    return parts;
}

std::string join(const std::vector<std::string>& parts, const std::string& sep) {
    std::string out;
    for (std::size_t i = 0; i < parts.size(); i++) {
        if (i > 0) out += sep;
        out += parts[i];
    }
    return out;
}

int main() {
    std::string s = "Hello";
    s += ", C++";
    s.append("!");
    std::cout << s << " " << s.size() << "\n";
    std::cout << s.substr(7, 3) << " " << s.find("C++") << " " << (s.find("zzz") == std::string::npos) << "\n";

    std::string n = std::to_string(42) + "/" + std::to_string(3.5);
    std::cout << n << " " << std::stoi("123abc") << "\n";
    try {
        std::stoi("abc");
    } catch (const std::invalid_argument&) {
        std::cout << "bad number\n";
    }

    std::ostringstream out;
    out << "x=" << 5 << " y=" << 2.5;
    std::cout << out.str() << "\n";
    std::cout << std::format("{:>6}|{:<6}|{:.2f}|{:05}", "ab", "cd", 3.14159, 42) << "\n";

    std::istringstream in("10 20 thirty");
    int a, b;
    std::string w;
    in >> a >> b >> w;
    std::cout << a + b << " " << w << "\n";

    std::string_view v = s;
    std::cout << v.substr(0, 5) << "\n";

    std::cout << join(split("a,b,c", ','), "-") << " [" << trim("   padded  ") << "]\n";
}
`,
ck:[['defines trim, split and join with the right signatures',c=>/std::string\s+trim\s*\(\s*const\s+std::string\s*&\s*\w+\s*\)/.test(c)&&/std::vector\s*<\s*std::string\s*>\s+split\s*\(\s*const\s+std::string\s*&\s*\w+\s*,\s*char\s+\w+\s*\)/.test(c)&&/std::string\s+join\s*\(\s*const\s+std::vector\s*<\s*std::string\s*>\s*&\s*\w+\s*,\s*const\s+std::string\s*&\s*\w+\s*\)/.test(c)],['trim uses find_first_not_of or similar',/find_first_not_of|find_last_not_of|isspace/,'n'],['split reads pieces with getline or find',/getline\s*\(|\.find\s*\(/,'n'],['prints the joined and trimmed results',c=>/std::cout[^;]*join\s*\(/.test(c)&&/std::cout[^;]*trim\s*\(/.test(c)]],
hint:'trim: find_first_not_of(\' \') and find_last_not_of(\' \'), then substr(first, last - first + 1) (return "" if none). split: put the text into an std::istringstream and loop std::getline(in, piece, sep). join: append sep between parts.',
build:'Write the three functions. Test with empty text, only spaces and a trailing separator.'});

X({id:'cpx2',lv:'i',t:'Containers: map, unordered_map, set, array and deque',file:'containers.cpp',
x:r`<p>Pick the container for the job. <code>std::map&lt;K,V&gt;</code> keeps keys <strong>sorted</strong> (a tree, lookups in log n); <code>std::unordered_map</code> is a hash table (fast, no order). <code>std::set</code> and <code>std::unordered_set</code> hold unique values. <code>std::array&lt;T,N&gt;</code> is a fixed-size array that knows its size; <code>std::deque</code> adds and removes at both ends. Careful: <code>map[key]</code> <em>creates</em> the entry if it does not exist, so use <code>find</code> or <code>count</code>/<code>contains</code> to only look. <strong>Structured bindings</strong> unpack pairs: <code>for (const auto&amp; [name, qty] : stock)</code>, and <code>insert</code> returns a pair (iterator, was-inserted).</p>`,
tr:r`Add <code>std::map&lt;char, std::vector&lt;std::string&gt;&gt; group_by_first(const std::vector&lt;std::string&gt;&amp; words)</code> and <code>std::vector&lt;std::string&gt; unique_sorted(const std::vector&lt;std::string&gt;&amp; words)</code> (use a <code>std::set</code>). Print the groups for fig, apple, avocado, fig, banana.`,
c:r`
#include <array>
#include <deque>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <unordered_map>
#include <vector>

int main() {
    std::map<std::string, int> stock{{"pear", 4}, {"apple", 3}};
    stock["fig"] = 7;
    stock["apple"] += 2;
    bool first = true;
    for (const auto& [name, qty] : stock) {
        std::cout << (first ? "" : " ") << name << "=" << qty;
        first = false;
    }
    std::cout << "\n";
    if (auto it = stock.find("kiwi"); it == stock.end()) std::cout << "no kiwi\n";
    std::cout << stock.count("fig") << " " << stock.size() << "\n";

    std::unordered_map<char, int> freq;
    for (char c : std::string("banana")) ++freq[c];
    std::cout << freq['a'] << freq['n'] << freq['b'] << "\n";

    std::set<int> s{5, 1, 3, 1};
    s.insert(2);
    std::cout << s.size() << " " << *s.begin() << " " << s.contains(3) << "\n";

    std::array<int, 3> arr{1, 2, 3};
    std::deque<int> dq{2, 3};
    dq.push_front(1);
    dq.push_back(4);
    std::cout << arr.size() << " " << dq.front() << dq.back() << "\n";

    auto [pos, inserted] = s.insert(3);
    std::cout << inserted << " " << *pos << "\n";
}
`,
o:r`
apple=5 fig=7 pear=4
no kiwi
1 3
321
4 1 1
3 14
0 3
`,
q:['What does <code>m["x"]</code> do when "x" is not in the map <code>m</code>?',['Throws an exception','Creates an entry "x" with a default value and returns it','Returns nothing and leaves the map unchanged'],1,'Use <code>m.find("x")</code> or <code>m.contains("x")</code> when you only want to look.'],
sol:r`
#include <array>
#include <deque>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <unordered_map>
#include <vector>

std::map<char, std::vector<std::string>> group_by_first(const std::vector<std::string>& words) {
    std::map<char, std::vector<std::string>> groups;
    for (const auto& w : words) {
        if (!w.empty()) groups[w[0]].push_back(w);
    }
    return groups;
}

std::vector<std::string> unique_sorted(const std::vector<std::string>& words) {
    std::set<std::string> uniq(words.begin(), words.end());
    return std::vector<std::string>(uniq.begin(), uniq.end());
}

int main() {
    std::map<std::string, int> stock{{"pear", 4}, {"apple", 3}};
    stock["fig"] = 7;
    stock["apple"] += 2;
    bool first = true;
    for (const auto& [name, qty] : stock) {
        std::cout << (first ? "" : " ") << name << "=" << qty;
        first = false;
    }
    std::cout << "\n";
    if (auto it = stock.find("kiwi"); it == stock.end()) std::cout << "no kiwi\n";
    std::cout << stock.count("fig") << " " << stock.size() << "\n";

    std::unordered_map<char, int> freq;
    for (char c : std::string("banana")) ++freq[c];
    std::cout << freq['a'] << freq['n'] << freq['b'] << "\n";

    std::set<int> s{5, 1, 3, 1};
    s.insert(2);
    std::cout << s.size() << " " << *s.begin() << " " << s.contains(3) << "\n";

    std::array<int, 3> arr{1, 2, 3};
    std::deque<int> dq{2, 3};
    dq.push_front(1);
    dq.push_back(4);
    std::cout << arr.size() << " " << dq.front() << dq.back() << "\n";

    auto [pos, inserted] = s.insert(3);
    std::cout << inserted << " " << *pos << "\n";

    const std::vector<std::string> words{"fig", "apple", "avocado", "fig", "banana"};
    for (const auto& [letter, group] : group_by_first(words)) {
        std::cout << letter << ":" << group.size() << " ";
    }
    std::cout << "\n";
    for (const auto& w : unique_sorted(words)) std::cout << w << " ";
    std::cout << "\n";
}
`,
ck:[['defines group_by_first and unique_sorted',c=>/std::map\s*<\s*char\s*,\s*std::vector\s*<\s*std::string\s*>\s*>\s+group_by_first\s*\(\s*const\s+std::vector\s*<\s*std::string\s*>\s*&\s*\w+\s*\)/.test(c)&&/std::vector\s*<\s*std::string\s*>\s+unique_sorted\s*\(\s*const\s+std::vector\s*<\s*std::string\s*>\s*&\s*\w+\s*\)/.test(c)],['groups with map[...].push_back',/\[\s*\w+\s*\[\s*0\s*\]\s*\]\s*\.\s*push_back|\.front\s*\(\s*\)\s*\]/,'n'],['uses a std::set in unique_sorted',/std::set\s*<\s*std::string\s*>/,'n'],['prints the groups with a structured binding or iterator loop',c=>/for\s*\(\s*(const\s+)?auto\s*&?\s*\[/.test(c)||/->\s*first/.test(c),'n']],
hint:'group_by_first: groups[w[0]].push_back(w) for each non-empty word. unique_sorted: build a std::set<std::string> from the words and copy it back into a vector.',
build:'Write both functions and print the groups. Try replacing std::map with std::unordered_map and see the order change.'});

X({id:'cpx3',lv:'i',t:'Operators, constructors and the rule of zero',file:'operators.cpp',
x:r`<p>Your own types can behave like built-in ones. <strong>Operator overloading</strong>: <code>Vec2 operator+(const Vec2&amp; o) const</code> makes <code>a + b</code> work; <code>bool operator==(const Vec2&amp;) const = default;</code> generates equality; <code>std::ostream&amp; operator&lt;&lt;(std::ostream&amp;, const Vec2&amp;)</code> makes <code>std::cout &lt;&lt; v</code> work. Mark methods that do not change the object <code>const</code>. Copying a class copies each member; a <strong>copy constructor</strong> and a <strong>move constructor</strong> run when you copy or <code>std::move</code> an object. The <strong>rule of zero</strong>: if your members already manage themselves (<code>std::string</code>, <code>std::vector</code>, smart pointers), write no destructor, copy or move code at all; the compiler's versions are right. Only classes that own a raw resource need to define all five.</p>`,
tr:r`Add <code>struct Fraction</code> with <code>int num, den</code>, a constructor that reduces the fraction with <code>std::gcd</code>, <code>operator+</code>, <code>operator==</code> (defaulted) and <code>operator&lt;&lt;</code> printing <code>num/den</code>. Print <code>Fraction(1,2) + Fraction(1,3)</code> and <code>Fraction(2,4) == Fraction(1,2)</code>.`,
c:r`
#include <iostream>
#include <string>
#include <utility>

struct Vec2 {
    double x = 0, y = 0;
    Vec2() = default;
    Vec2(double x, double y) : x(x), y(y) {}
    Vec2 operator+(const Vec2& o) const { return {x + o.x, y + o.y}; }
    Vec2 operator*(double k) const { return {x * k, y * k}; }
    bool operator==(const Vec2&) const = default;
    double length2() const { return x * x + y * y; }
};

std::ostream& operator<<(std::ostream& os, const Vec2& v) {
    return os << "(" << v.x << ", " << v.y << ")";
}

struct Tracker {
    std::string n;
    explicit Tracker(std::string name) : n(std::move(name)) { std::cout << "make " << n << "\n"; }
    Tracker(const Tracker& o) : n(o.n + "'") { std::cout << "copy " << n << "\n"; }
    Tracker(Tracker&& o) noexcept : n(std::move(o.n)) { std::cout << "move\n"; }
    ~Tracker() { std::cout << "drop [" << n << "]\n"; }
};

int main() {
    Vec2 a{1, 2}, b{3, 4};
    std::cout << a + b << " " << a * 2 << " " << (a == b) << " " << (a + b).length2() << "\n";
    {
        Tracker t("A");
        Tracker c = t;
        Tracker m = std::move(c);
    }
    std::cout << "end\n";
}
`,
o:r`
(4, 6) (2, 4) 0 52
make A
copy A'
move
drop [A']
drop []
drop [A]
end
`,
q:['What is the "rule of zero"?',['Never use constructors','If your members manage themselves, write no destructor, copy or move code','Always initialise members to zero'],1,'Let <code>std::string</code>, <code>std::vector</code> and smart pointers do the work, and the compiler-generated special functions are correct.'],
sol:r`
#include <iostream>
#include <numeric>
#include <string>
#include <utility>

struct Vec2 {
    double x = 0, y = 0;
    Vec2() = default;
    Vec2(double x, double y) : x(x), y(y) {}
    Vec2 operator+(const Vec2& o) const { return {x + o.x, y + o.y}; }
    Vec2 operator*(double k) const { return {x * k, y * k}; }
    bool operator==(const Vec2&) const = default;
    double length2() const { return x * x + y * y; }
};

std::ostream& operator<<(std::ostream& os, const Vec2& v) {
    return os << "(" << v.x << ", " << v.y << ")";
}

struct Tracker {
    std::string n;
    explicit Tracker(std::string name) : n(std::move(name)) { std::cout << "make " << n << "\n"; }
    Tracker(const Tracker& o) : n(o.n + "'") { std::cout << "copy " << n << "\n"; }
    Tracker(Tracker&& o) noexcept : n(std::move(o.n)) { std::cout << "move\n"; }
    ~Tracker() { std::cout << "drop [" << n << "]\n"; }
};

struct Fraction {
    int num, den;
    Fraction(int n, int d) {
        int g = std::gcd(n, d);
        if (g == 0) g = 1;
        num = n / g;
        den = d / g;
    }
    Fraction operator+(const Fraction& o) const { return Fraction(num * o.den + o.num * den, den * o.den); }
    bool operator==(const Fraction&) const = default;
};

std::ostream& operator<<(std::ostream& os, const Fraction& f) {
    return os << f.num << "/" << f.den;
}

int main() {
    Vec2 a{1, 2}, b{3, 4};
    std::cout << a + b << " " << a * 2 << " " << (a == b) << " " << (a + b).length2() << "\n";
    {
        Tracker t("A");
        Tracker c = t;
        Tracker m = std::move(c);
    }
    std::cout << "end\n";
    std::cout << Fraction(1, 2) + Fraction(1, 3) << " " << (Fraction(2, 4) == Fraction(1, 2)) << "\n";
}
`,
ck:[['defines struct Fraction',/struct\s+Fraction|class\s+Fraction/],['reduces with std::gcd',/std::gcd\s*\(/,'n'],['overloads operator+ and operator<< for Fraction',c=>/Fraction\s+operator\+\s*\(/.test(c)&&/operator<<\s*\([^)]*Fraction/.test(c),'n'],['defaults operator==',/operator==\s*\([^)]*\)\s*const\s*=\s*default/,'n'],['prints the sum and the comparison',c=>/std::cout[^;]*Fraction\s*\(\s*1\s*,\s*2\s*\)\s*\+/.test(c)]],
hint:'In the constructor: int g = std::gcd(n, d); num = n / g; den = d / g;. operator+: a/b + c/d = (a*d + c*b) / (b*d), returned as Fraction(...) so it is reduced. operator<< writes num << "/" << den.',
build:'Write Fraction. Then add operator- and operator* the same way.'});

X({id:'cpx4',lv:'i',t:'Exceptions, std::optional and std::variant',file:'errors.cpp',
x:r`<p>C++ has three ways to say "this may not work". <strong>Exceptions</strong> (<code>throw</code>, <code>try</code>/<code>catch</code>): for errors the caller cannot easily avoid; derive your own from <code>std::runtime_error</code>, catch by <code>const&amp;</code>, most specific first. They are safe with RAII, because destructors run while the stack unwinds. <strong><code>std::optional&lt;T&gt;</code></strong>: "a T or nothing", for a lookup or parse that may simply fail (<code>value_or</code>, <code>has_value</code>, <code>*opt</code>). <strong><code>std::variant&lt;A, B&gt;</code></strong>: exactly one of several types; handle it with <code>std::visit</code> or <code>std::holds_alternative</code>/<code>std::get</code>. Never use <code>*opt</code> without checking, and never let an exception escape a destructor.</p>`,
tr:r`Add <code>std::optional&lt;double&gt; safe_div(double a, double b)</code> (nothing when <code>b == 0</code>), <code>double parse_positive(const std::string&amp; s)</code> (throws <code>std::invalid_argument("not positive")</code> when the number is 0 or less; uses <code>std::stod</code>) and <code>std::string describe(const std::variant&lt;int, double, std::string&gt;&amp; v)</code> returning "int", "double" or "text". Print results.`,
c:r`
#include <iostream>
#include <optional>
#include <stdexcept>
#include <string>
#include <variant>

std::optional<int> parse(const std::string& s) {
    try {
        std::size_t used = 0;
        int v = std::stoi(s, &used);
        if (used != s.size()) return std::nullopt;
        return v;
    } catch (...) {
        return std::nullopt;
    }
}

struct Bad : std::runtime_error {
    using std::runtime_error::runtime_error;
};

void risky(int n) {
    if (n < 0) throw Bad("negative: " + std::to_string(n));
    if (n == 0) throw std::invalid_argument("zero");
}

int main() {
    std::cout << parse("42").value_or(-1) << " " << parse("4x").value_or(-1) << "\n";
    for (int n : {1, -2, 0}) {
        try {
            risky(n);
            std::cout << "ok " << n << "\n";
        } catch (const Bad& e) {
            std::cout << "Bad: " << e.what() << "\n";
        } catch (const std::exception& e) {
            std::cout << "other: " << e.what() << "\n";
        }
    }
    std::variant<int, std::string> v = 5;
    v = std::string("text");
    std::visit([](const auto& x) { std::cout << x << "\n"; }, v);
    std::cout << std::holds_alternative<int>(v) << " " << std::get<std::string>(v).size() << "\n";
    if (auto o = parse("7")) std::cout << *o + 1 << "\n";
}
`,
o:r`
42 -1
ok 1
Bad: negative: -2
other: zero
text
0 4
8
`,
q:['When is <code>std::optional</code> a better fit than an exception?',['When "no result" is a normal, expected outcome','When memory runs out','When a file is corrupted'],0,'A failed parse or a missing key is routine; an exception is for the unexpected.'],
sol:r`
#include <iostream>
#include <optional>
#include <stdexcept>
#include <string>
#include <variant>

std::optional<int> parse(const std::string& s) {
    try {
        std::size_t used = 0;
        int v = std::stoi(s, &used);
        if (used != s.size()) return std::nullopt;
        return v;
    } catch (...) {
        return std::nullopt;
    }
}

struct Bad : std::runtime_error {
    using std::runtime_error::runtime_error;
};

void risky(int n) {
    if (n < 0) throw Bad("negative: " + std::to_string(n));
    if (n == 0) throw std::invalid_argument("zero");
}

std::optional<double> safe_div(double a, double b) {
    if (b == 0) return std::nullopt;
    return a / b;
}

double parse_positive(const std::string& s) {
    double v = std::stod(s);
    if (v <= 0) throw std::invalid_argument("not positive");
    return v;
}

std::string describe(const std::variant<int, double, std::string>& v) {
    if (std::holds_alternative<int>(v)) return "int";
    if (std::holds_alternative<double>(v)) return "double";
    return "text";
}

int main() {
    std::cout << parse("42").value_or(-1) << " " << parse("4x").value_or(-1) << "\n";
    for (int n : {1, -2, 0}) {
        try {
            risky(n);
            std::cout << "ok " << n << "\n";
        } catch (const Bad& e) {
            std::cout << "Bad: " << e.what() << "\n";
        } catch (const std::exception& e) {
            std::cout << "other: " << e.what() << "\n";
        }
    }
    std::variant<int, std::string> v = 5;
    v = std::string("text");
    std::visit([](const auto& x) { std::cout << x << "\n"; }, v);
    std::cout << std::holds_alternative<int>(v) << " " << std::get<std::string>(v).size() << "\n";
    if (auto o = parse("7")) std::cout << *o + 1 << "\n";

    std::cout << safe_div(7, 2).value_or(0) << " " << safe_div(1, 0).has_value() << "\n";
    try {
        parse_positive("-3");
    } catch (const std::invalid_argument& e) {
        std::cout << e.what() << "\n";
    }
    std::cout << describe(3) << " " << describe(2.5) << " " << describe(std::string("x")) << "\n";
}
`,
ck:[['defines safe_div, parse_positive and describe',c=>/std::optional\s*<\s*double\s*>\s+safe_div\s*\(\s*double\s+\w+\s*,\s*double\s+\w+\s*\)/.test(c)&&/double\s+parse_positive\s*\(\s*const\s+std::string\s*&\s*\w+\s*\)/.test(c)&&/std::string\s+describe\s*\(\s*const\s+std::variant\s*<\s*int\s*,\s*double\s*,\s*std::string\s*>\s*&\s*\w+\s*\)/.test(c)],['safe_div returns std::nullopt',/std::nullopt|return\s*\{\s*\}/,'n'],['parse_positive throws std::invalid_argument',/throw\s+std::invalid_argument/,'n'],['describe uses holds_alternative, index or visit',/holds_alternative|\.index\s*\(\s*\)|std::visit/,'n'],['prints results with try/catch around parse_positive',c=>/try\s*\{[^}]*parse_positive[\s\S]*catch/.test(c)]],
hint:'safe_div: if (b == 0) return std::nullopt; return a / b;. parse_positive: double v = std::stod(s); if (v <= 0) throw std::invalid_argument("not positive");. describe: check std::holds_alternative<int>(v), then <double>, else text.',
build:'Write the three functions and call them from main with good and bad input.'});

X({id:'cpx5',lv:'a',t:'STL algorithms in depth: transform, erase-remove, find_if and ranges',file:'algorithms.cpp',
x:r`<p>The STL algorithms work on <strong>iterator ranges</strong> (<code>v.begin()</code>, <code>v.end()</code>) so the same code works on any container. Learn these: <code>std::iota</code> (fill 1, 2, 3...), <code>std::transform</code> (apply a function to each), <code>std::accumulate</code> (fold), <code>std::count_if</code>, <code>std::any_of</code>/<code>all_of</code>, <code>std::find_if</code> (returns an iterator or <code>end()</code>), <code>std::sort</code> with a comparator lambda, <code>std::lower_bound</code> (binary search on <em>sorted</em> data). Removing is a two-step: <code>remove_if</code> only moves the keepers to the front and returns the new end; <code>erase</code> then really shrinks the vector (the <strong>erase-remove idiom</strong>; in C++20 just <code>std::erase_if(v, pred)</code>). C++20 <strong>ranges</strong> chain lazily: <code>v | std::views::filter(f) | std::views::transform(g)</code>.</p>`,
tr:r`Add <code>template &lt;typename T&gt; std::vector&lt;T&gt; unique_sorted(std::vector&lt;T&gt; v)</code> (sort, <code>std::unique</code>, erase the tail) and <code>std::vector&lt;int&gt; top_n(std::vector&lt;int&gt; v, std::size_t n)</code> (the n largest, biggest first). Print <code>top_n({5,1,9,3,9,7}, 3)</code> and <code>unique_sorted({3,1,3,2,1})</code>.`,
c:r`
#include <algorithm>
#include <iostream>
#include <numeric>
#include <ranges>
#include <string>
#include <vector>

template <typename R>
void print(R&& r) {
    bool first = true;
    for (const auto& x : r) {
        if (!first) std::cout << ' ';
        std::cout << x;
        first = false;
    }
    std::cout << "\n";
}

int main() {
    std::vector<int> v(6);
    std::iota(v.begin(), v.end(), 1);
    std::vector<int> sq;
    std::transform(v.begin(), v.end(), std::back_inserter(sq), [](int x) { return x * x; });
    print(sq);

    v.erase(std::remove_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; }), v.end());
    print(v);

    auto it = std::find_if(sq.begin(), sq.end(), [](int x) { return x > 10; });
    std::cout << *it << " " << (it - sq.begin()) << "\n";
    std::cout << std::accumulate(sq.begin(), sq.end(), 0) << " "
              << std::any_of(v.begin(), v.end(), [](int x) { return x > 4; }) << " "
              << std::count_if(sq.begin(), sq.end(), [](int x) { return x % 2; }) << "\n";

    std::vector<std::string> w{"pear", "fig", "apple", "kiwi"};
    std::sort(w.begin(), w.end(), [](const auto& a, const auto& b) {
        return a.size() != b.size() ? a.size() < b.size() : a < b;
    });
    print(w);

    std::cout << *std::lower_bound(sq.begin(), sq.end(), 10) << "\n";
    auto big = sq | std::views::filter([](int x) { return x > 5; }) | std::views::transform([](int x) { return x / 2; });
    print(big);
}
`,
o:r`
1 4 9 16 25 36
1 3 5
16 3
91 1 3
fig kiwi pear apple
16
4 8 12 18
`,
q:['After <code>std::remove_if(...)</code> alone, what is true?',['The vector is already shorter','Keepers are moved to the front and you still must call erase to shrink it','The removed items are destroyed immediately'],1,'<code>remove_if</code> returns the new logical end; <code>erase(newEnd, end)</code> shrinks the container.'],
sol:r`
#include <algorithm>
#include <iostream>
#include <numeric>
#include <ranges>
#include <string>
#include <vector>

template <typename R>
void print(R&& r) {
    bool first = true;
    for (const auto& x : r) {
        if (!first) std::cout << ' ';
        std::cout << x;
        first = false;
    }
    std::cout << "\n";
}

template <typename T>
std::vector<T> unique_sorted(std::vector<T> v) {
    std::sort(v.begin(), v.end());
    v.erase(std::unique(v.begin(), v.end()), v.end());
    return v;
}

std::vector<int> top_n(std::vector<int> v, std::size_t n) {
    std::sort(v.begin(), v.end(), std::greater<int>());
    if (v.size() > n) v.resize(n);
    return v;
}

int main() {
    std::vector<int> v(6);
    std::iota(v.begin(), v.end(), 1);
    std::vector<int> sq;
    std::transform(v.begin(), v.end(), std::back_inserter(sq), [](int x) { return x * x; });
    print(sq);

    v.erase(std::remove_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; }), v.end());
    print(v);

    auto it = std::find_if(sq.begin(), sq.end(), [](int x) { return x > 10; });
    std::cout << *it << " " << (it - sq.begin()) << "\n";
    std::cout << std::accumulate(sq.begin(), sq.end(), 0) << " "
              << std::any_of(v.begin(), v.end(), [](int x) { return x > 4; }) << " "
              << std::count_if(sq.begin(), sq.end(), [](int x) { return x % 2; }) << "\n";

    std::vector<std::string> w{"pear", "fig", "apple", "kiwi"};
    std::sort(w.begin(), w.end(), [](const auto& a, const auto& b) {
        return a.size() != b.size() ? a.size() < b.size() : a < b;
    });
    print(w);

    std::cout << *std::lower_bound(sq.begin(), sq.end(), 10) << "\n";
    auto big = sq | std::views::filter([](int x) { return x > 5; }) | std::views::transform([](int x) { return x / 2; });
    print(big);

    print(top_n({5, 1, 9, 3, 9, 7}, 3));
    print(unique_sorted(std::vector<int>{3, 1, 3, 2, 1}));
}
`,
ck:[['defines a template unique_sorted and top_n',c=>/template\s*<\s*typename\s+T\s*>\s*std::vector\s*<\s*T\s*>\s+unique_sorted\s*\(\s*std::vector\s*<\s*T\s*>\s+\w+\s*\)/.test(c)&&/std::vector\s*<\s*int\s*>\s+top_n\s*\(\s*std::vector\s*<\s*int\s*>\s+\w+\s*,\s*std::size_t\s+\w+\s*\)/.test(c)],['uses sort and unique with erase',c=>/std::sort\s*\(/.test(c)&&/std::unique\s*\(/.test(c)&&/\.erase\s*\(/.test(c),'n'],['sorts descending (std::greater or a comparator) in top_n',/std::greater|rbegin|partial_sort|>\s*b\b/,'n'],['prints both results',c=>/print\s*\(\s*top_n/.test(c)&&/print\s*\(\s*unique_sorted/.test(c)]],
hint:'unique_sorted: std::sort, then v.erase(std::unique(v.begin(), v.end()), v.end()). top_n: std::sort(v.begin(), v.end(), std::greater<int>()); then resize to n if the vector is longer.',
build:'Write both functions. Then rewrite one of them with std::ranges::sort.'});

X({id:'cpx6',lv:'a',t:'Templates in depth: class templates, concepts and variadics',file:'templates.cpp',
x:r`<p>A <strong>class template</strong> is a class with a type hole: <code>template &lt;typename T&gt; class Stack</code> becomes <code>Stack&lt;int&gt;</code> or <code>Stack&lt;std::string&gt;</code> when used, and the compiler writes each version. Template errors used to be pages long. C++20 <strong>concepts</strong> fix that: <code>template &lt;Number T&gt;</code> says "T must satisfy Number", and a wrong type is rejected with a short, clear message. A <strong>variadic template</strong> (<code>typename... Args</code>) takes any number of arguments, and a <strong>fold expression</strong> <code>(args + ...)</code> combines them. Template code lives in header files, since the compiler needs the whole definition where it is used.</p>`,
tr:r`Add <code>template &lt;Number T&gt; double average(const std::vector&lt;T&gt;&amp; v)</code> (0 for an empty vector) and a variadic <code>template &lt;typename T, typename... Rest&gt; T max_of(T first, Rest... rest)</code> using <code>std::max</code>. Print <code>average(std::vector&lt;int&gt;{1,2,3,4})</code> and <code>max_of(3, 9, 4)</code>.`,
c:r`
#include <algorithm>
#include <concepts>
#include <iostream>
#include <string>
#include <type_traits>
#include <vector>

template <typename T>
class Stack {
    std::vector<T> items;

public:
    void push(T v) { items.push_back(std::move(v)); }
    T pop() {
        T v = std::move(items.back());
        items.pop_back();
        return v;
    }
    bool empty() const { return items.empty(); }
    std::size_t size() const { return items.size(); }
};

template <typename T>
concept Number = std::is_arithmetic_v<T>;

template <Number T>
T sum(const std::vector<T>& v) {
    T s{};
    for (T x : v) s += x;
    return s;
}

template <typename... Args>
auto sum_all(Args... args) {
    return (args + ...);
}

template <typename T>
T clamp_to(T v, T lo, T hi) {
    return v < lo ? lo : (v > hi ? hi : v);
}

int main() {
    Stack<int> s;
    s.push(1);
    s.push(2);
    s.push(3);
    std::cout << s.pop() << " " << s.size() << "\n";
    Stack<std::string> t;
    t.push("x");
    t.push("y");
    std::cout << t.pop() << t.pop() << " " << t.empty() << "\n";
    std::cout << sum(std::vector<double>{1.5, 2.5}) << " " << sum_all(1, 2, 3, 4) << " " << clamp_to(15, 0, 10) << "\n";
}
`,
o:r`
3 2
yx 1
4 10 10
`,
q:['What does a C++20 concept like <code>Number</code> give you?',['Faster code','A named requirement on a template type, with a clear error when it is not met','A way to avoid templates'],1,'<code>sum(std::vector&lt;std::string&gt;{})</code> fails with "constraints not satisfied" instead of pages of errors.'],
sol:r`
#include <algorithm>
#include <concepts>
#include <iostream>
#include <string>
#include <type_traits>
#include <vector>

template <typename T>
class Stack {
    std::vector<T> items;

public:
    void push(T v) { items.push_back(std::move(v)); }
    T pop() {
        T v = std::move(items.back());
        items.pop_back();
        return v;
    }
    bool empty() const { return items.empty(); }
    std::size_t size() const { return items.size(); }
};

template <typename T>
concept Number = std::is_arithmetic_v<T>;

template <Number T>
T sum(const std::vector<T>& v) {
    T s{};
    for (T x : v) s += x;
    return s;
}

template <typename... Args>
auto sum_all(Args... args) {
    return (args + ...);
}

template <typename T>
T clamp_to(T v, T lo, T hi) {
    return v < lo ? lo : (v > hi ? hi : v);
}

template <Number T>
double average(const std::vector<T>& v) {
    if (v.empty()) return 0;
    return static_cast<double>(sum(v)) / v.size();
}

template <typename T, typename... Rest>
T max_of(T first, Rest... rest) {
    T best = first;
    ((best = std::max<T>(best, rest)), ...);
    return best;
}

int main() {
    Stack<int> s;
    s.push(1);
    s.push(2);
    s.push(3);
    std::cout << s.pop() << " " << s.size() << "\n";
    Stack<std::string> t;
    t.push("x");
    t.push("y");
    std::cout << t.pop() << t.pop() << " " << t.empty() << "\n";
    std::cout << sum(std::vector<double>{1.5, 2.5}) << " " << sum_all(1, 2, 3, 4) << " " << clamp_to(15, 0, 10) << "\n";
    std::cout << average(std::vector<int>{1, 2, 3, 4}) << " " << max_of(3, 9, 4) << "\n";
}
`,
ck:[['defines a Number-constrained average and a variadic max_of',c=>/template\s*<\s*Number\s+T\s*>\s*double\s+average\s*\(\s*const\s+std::vector\s*<\s*T\s*>\s*&\s*\w+\s*\)/.test(c)&&/template\s*<\s*typename\s+T\s*,\s*typename\s*\.\.\.\s*\w+\s*>\s*T\s+max_of\s*\(\s*T\s+\w+\s*,\s*\w+\s*\.\.\.\s*\w+\s*\)/.test(c)],['uses std::max in max_of',/std::max/,'n'],['handles an empty vector in average',/empty\s*\(\s*\)|size\s*\(\s*\)\s*==\s*0/,'n'],['prints both results',c=>/std::cout[^;]*average\s*\(/.test(c)&&/std::cout[^;]*max_of\s*\(/.test(c)]],
hint:'average: if (v.empty()) return 0; return static_cast<double>(sum(v)) / v.size();. max_of: T best = first; then a fold over rest: ((best = std::max<T>(best, rest)), ...);',
build:'Write both templates. Then try average(std::vector<std::string>{}) and read the concept error.'});

X({id:'cpx7',lv:'a',t:'Threads: std::thread, mutex, atomic and std::async',file:'threads.cpp',
x:r`<p>C++ threads come with the standard library (link with <code>-pthread</code> on Linux). <code>std::thread t(fn, args...)</code> starts running at once; you <strong>must</strong> <code>join()</code> it (or <code>detach()</code>) before the object is destroyed. When threads share data, at least one writing, you get a <strong>data race</strong> and the program has undefined behaviour. Two fixes: protect the data with a <code>std::mutex</code> and lock it with <code>std::lock_guard</code> (released automatically at the end of the block), or use <code>std::atomic&lt;int&gt;</code> for simple counters. <code>std::async(std::launch::async, fn)</code> returns a <code>std::future</code>: call <code>.get()</code> to wait for the result (and to receive an exception the task threw). Prefer futures to raw threads when you only need a result.</p>`,
tr:r`Add <code>long parallel_sum(const std::vector&lt;int&gt;&amp; v, int parts)</code> (split into <code>parts</code> pieces, sum each with <code>std::async</code>, add the results) and <code>class SafeCounter</code> with <code>void increment()</code> and <code>int value() const</code> protected by a mutex (<code>mutable std::mutex</code>). Print <code>parallel_sum</code> of 1..1000 in 4 parts and the counter after 4 threads add 500 each.`,
c:r`
#include <algorithm>
#include <atomic>
#include <future>
#include <iostream>
#include <mutex>
#include <numeric>
#include <thread>
#include <vector>

int main() {
    int counter = 0;
    std::mutex m;
    std::atomic<int> atomic_counter{0};
    std::vector<std::thread> threads;
    for (int i = 0; i < 4; i++) {
        threads.emplace_back([&] {
            for (int j = 0; j < 1000; j++) {
                {
                    std::lock_guard<std::mutex> lock(m);
                    ++counter;
                }
                ++atomic_counter;
            }
        });
    }
    for (auto& t : threads) t.join();
    std::cout << counter << " " << atomic_counter << "\n";

    auto f = std::async(std::launch::async, [] { return 6 * 7; });
    std::cout << f.get() << "\n";

    std::vector<int> data(100);
    std::iota(data.begin(), data.end(), 1);
    auto part = [&](int lo, int hi) { return std::accumulate(data.begin() + lo, data.begin() + hi, 0); };
    auto a = std::async(std::launch::async, part, 0, 50);
    auto b = std::async(std::launch::async, part, 50, 100);
    std::cout << a.get() + b.get() << "\n";
}
`,
o:r`
4000 4000
42
5050
`,
q:['What happens if a <code>std::thread</code> object is destroyed without <code>join()</code> or <code>detach()</code>?',['It joins automatically','The program is terminated','Nothing'],1,'<code>std::terminate</code> is called. Always join (or use <code>std::jthread</code> in C++20, which joins for you).'],
sol:r`
#include <algorithm>
#include <atomic>
#include <future>
#include <iostream>
#include <mutex>
#include <numeric>
#include <thread>
#include <vector>

long parallel_sum(const std::vector<int>& v, int parts) {
    std::vector<std::future<long>> futures;
    std::size_t size = (v.size() + parts - 1) / parts;
    for (std::size_t lo = 0; lo < v.size(); lo += size) {
        std::size_t hi = std::min(lo + size, v.size());
        futures.push_back(std::async(std::launch::async, [&v, lo, hi] {
            return std::accumulate(v.begin() + lo, v.begin() + hi, 0L);
        }));
    }
    long total = 0;
    for (auto& f : futures) total += f.get();
    return total;
}

class SafeCounter {
    mutable std::mutex m;
    int count = 0;

public:
    void increment() {
        std::lock_guard<std::mutex> lock(m);
        ++count;
    }
    int value() const {
        std::lock_guard<std::mutex> lock(m);
        return count;
    }
};

int main() {
    int counter = 0;
    std::mutex m;
    std::atomic<int> atomic_counter{0};
    std::vector<std::thread> threads;
    for (int i = 0; i < 4; i++) {
        threads.emplace_back([&] {
            for (int j = 0; j < 1000; j++) {
                {
                    std::lock_guard<std::mutex> lock(m);
                    ++counter;
                }
                ++atomic_counter;
            }
        });
    }
    for (auto& t : threads) t.join();
    std::cout << counter << " " << atomic_counter << "\n";

    auto f = std::async(std::launch::async, [] { return 6 * 7; });
    std::cout << f.get() << "\n";

    std::vector<int> data(100);
    std::iota(data.begin(), data.end(), 1);
    auto part = [&](int lo, int hi) { return std::accumulate(data.begin() + lo, data.begin() + hi, 0); };
    auto a = std::async(std::launch::async, part, 0, 50);
    auto b = std::async(std::launch::async, part, 50, 100);
    std::cout << a.get() + b.get() << "\n";

    std::vector<int> big(1000);
    std::iota(big.begin(), big.end(), 1);
    std::cout << parallel_sum(big, 4) << "\n";
    SafeCounter sc;
    std::vector<std::thread> ts;
    for (int i = 0; i < 4; i++) {
        ts.emplace_back([&sc] {
            for (int j = 0; j < 500; j++) sc.increment();
        });
    }
    for (auto& t : ts) t.join();
    std::cout << sc.value() << "\n";
}
`,
ck:[['defines parallel_sum and class SafeCounter',c=>/long\s+parallel_sum\s*\(\s*const\s+std::vector\s*<\s*int\s*>\s*&\s*\w+\s*,\s*int\s+\w+\s*\)/.test(c)&&/class\s+SafeCounter/.test(c)],['uses std::async and future get',c=>/std::async\s*\(/.test(c)&&/\.get\s*\(\s*\)/.test(c),'n'],['protects the counter with a mutex and lock_guard',c=>/std::mutex/.test(c)&&/lock_guard|scoped_lock|unique_lock/.test(c),'n'],['joins its threads',/\.join\s*\(\s*\)/,'n'],['prints both results',c=>/std::cout[^;]*parallel_sum\s*\(/.test(c)&&/std::cout[^;]*\.value\s*\(\s*\)/.test(c)]],
hint:'parallel_sum: chunk size = (n + parts - 1) / parts; for each chunk push std::async(std::launch::async, [&v, lo, hi]{ return std::accumulate(...); }) into a vector of futures, then add up get(). SafeCounter: a mutable std::mutex, and a std::lock_guard in both methods.',
build:'Write parallel_sum and SafeCounter. Remove the lock and watch the count go wrong.'});

X({id:'cpx8',lv:'a',t:'Files, streams and std::filesystem',file:'files.cpp',
x:r`<p>File streams work exactly like <code>cin</code> and <code>cout</code>: <code>std::ofstream</code> writes, <code>std::ifstream</code> reads, and <code>std::getline(in, line)</code> reads one line. The stream <strong>closes itself</strong> when it goes out of scope (RAII), so put it in a block to be sure the data is flushed before you read the file again. Always test that it opened: <code>if (!in) ...</code>. <code>std::filesystem</code> (C++17) handles paths and directories: <code>fs::path</code> with <code>/</code> to join, <code>exists</code>, <code>file_size</code>, <code>create_directories</code>, <code>directory_iterator</code>, <code>remove_all</code>, and path parts like <code>.filename()</code> and <code>.extension()</code>. Convert a path to text with <code>.string()</code> before printing.</p>`,
tr:r`Add <code>int count_lines(const fs::path&amp; p)</code> (-1 if it cannot be opened), <code>std::vector&lt;std::string&gt; read_lines(const fs::path&amp; p)</code> and <code>bool write_lines(const fs::path&amp; p, const std::vector&lt;std::string&gt;&amp; lines)</code>. Round-trip three lines and print the count and the second line.`,
c:r`
#include <filesystem>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

namespace fs = std::filesystem;

int main() {
    fs::path dir = fs::temp_directory_path() / "z2d_cpp";
    fs::create_directories(dir);
    fs::path file = dir / "notes.txt";
    {
        std::ofstream out(file);
        out << "one\ntwo\nthree\n";
    }
    std::ifstream in(file);
    std::string line;
    int n = 0;
    while (std::getline(in, line)) std::cout << ++n << ":" << line << "\n";
    in.close();

    std::cout << fs::exists(file) << " " << fs::file_size(file) << " " << file.extension().string() << " " << file.filename().string() << "\n";
    for (const auto& entry : fs::directory_iterator(dir)) std::cout << entry.path().filename().string() << "\n";

    fs::remove_all(dir);
    std::cout << fs::exists(dir) << "\n";
    std::ifstream missing(dir / "nope.txt");
    std::cout << (!missing ? "cannot open" : "open") << "\n";
}
`,
o:r`
1:one
2:two
3:three
1 14 .txt notes.txt
notes.txt
0
cannot open
`,
q:['Why put an <code>std::ofstream</code> in its own <code>{ }</code> block before reading the file back?',['The stream flushes and closes when it goes out of scope','Blocks make the file larger','ofstream cannot be used twice'],0,'RAII: the destructor closes the file, so all the text is on disk when you open it again.'],
sol:r`
#include <filesystem>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

namespace fs = std::filesystem;

int count_lines(const fs::path& p) {
    std::ifstream in(p);
    if (!in) return -1;
    std::string line;
    int n = 0;
    while (std::getline(in, line)) n++;
    return n;
}

std::vector<std::string> read_lines(const fs::path& p) {
    std::vector<std::string> lines;
    std::ifstream in(p);
    std::string line;
    while (std::getline(in, line)) lines.push_back(line);
    return lines;
}

bool write_lines(const fs::path& p, const std::vector<std::string>& lines) {
    std::ofstream out(p);
    if (!out) return false;
    for (const auto& l : lines) out << l << "\n";
    return static_cast<bool>(out);
}

int main() {
    fs::path dir = fs::temp_directory_path() / "z2d_cpp";
    fs::create_directories(dir);
    fs::path file = dir / "notes.txt";
    {
        std::ofstream out(file);
        out << "one\ntwo\nthree\n";
    }
    std::ifstream in(file);
    std::string line;
    int n = 0;
    while (std::getline(in, line)) std::cout << ++n << ":" << line << "\n";
    in.close();

    std::cout << fs::exists(file) << " " << fs::file_size(file) << " " << file.extension().string() << " " << file.filename().string() << "\n";
    for (const auto& entry : fs::directory_iterator(dir)) std::cout << entry.path().filename().string() << "\n";

    fs::path data = dir / "data.txt";
    write_lines(data, {"alpha", "beta", "gamma"});
    std::cout << count_lines(data) << " " << read_lines(data)[1] << " " << count_lines(dir / "nope.txt") << "\n";

    fs::remove_all(dir);
    std::cout << fs::exists(dir) << "\n";
    std::ifstream missing(dir / "nope.txt");
    std::cout << (!missing ? "cannot open" : "open") << "\n";
}
`,
ck:[['defines count_lines, read_lines and write_lines',c=>/int\s+count_lines\s*\(\s*const\s+fs::path\s*&\s*\w+\s*\)/.test(c)&&/std::vector\s*<\s*std::string\s*>\s+read_lines\s*\(\s*const\s+fs::path\s*&\s*\w+\s*\)/.test(c)&&/bool\s+write_lines\s*\(\s*const\s+fs::path\s*&\s*\w+\s*,\s*const\s+std::vector\s*<\s*std::string\s*>\s*&\s*\w+\s*\)/.test(c)],['checks that the stream opened',/if\s*\(\s*!\s*\w+\s*\)|\.is_open\s*\(\s*\)/,'n'],['reads with getline and writes with ofstream',c=>/std::getline\s*\(/.test(c)&&/std::ofstream/.test(c),'n'],['prints the count and the second line',c=>/std::cout[^;]*count_lines\s*\(/.test(c)&&/read_lines\s*\([^)]*\)\s*\[\s*1\s*\]/.test(c)]],
hint:'count_lines: open an ifstream, return -1 if it failed, count std::getline calls. write_lines: open an ofstream, return false if it failed, write each line plus "\\n".',
build:'Write the three functions, then use them to copy one text file to another.'});

X({id:'cpx9',lv:'a',t:'Building properly: warnings, sanitizers and CMake',nocode:true,
x:r`<p>Compile with every warning on: <code>g++ -std=c++20 -Wall -Wextra -Wpedantic -g main.cpp -o main</code>. During development add <code>-fsanitize=address,undefined</code>: AddressSanitizer reports out-of-bounds access, use after free and leaks, UndefinedBehaviorSanitizer reports signed overflow and bad casts; for threads use <code>-fsanitize=thread</code> (not together with address). Release builds use <code>-O2</code>. Once a project has several files, describe it in a <code>CMakeLists.txt</code> (<code>add_executable</code>, <code>target_compile_features(app PRIVATE cxx_std_20)</code>, <code>target_compile_options(app PRIVATE -Wall -Wextra)</code>) and build with <code>cmake -S . -B build</code> then <code>cmake --build build</code>. <code>clang-tidy</code> and <code>clang-format</code> check and format your code automatically.</p><p>Try it: write a program that reads one element past the end of a <code>std::vector</code> (<code>v[v.size()]</code>), build it with the sanitizer, run it, read the report.</p>`,
tr:'',c:'',
q:['Which flags catch an out-of-bounds <code>vector</code> access at run time?',['-O2','-fsanitize=address','-std=c++20'],1,'AddressSanitizer inserts checks and prints where the bad access happened. <code>-O2</code> only optimises.'],
ck:[['shows g++ or clang++ with warnings (-Wall)',c=>/\b(g\+\+|clang\+\+)\b/i.test(c)&&/-Wall/.test(c)],['shows a sanitizer being used',/-fsanitize|AddressSanitizer|UndefinedBehaviorSanitizer/i],['shows a report or warning (ERROR, runtime error, heap-buffer-overflow or warning)',/ERROR|runtime error|heap-buffer|stack-buffer|warning/i],['has at least 6 lines of real terminal text',c=>c.split('\n').filter(s=>s.trim()).length>=6]],
proof:'Paste what your terminal printed (no screenshots). Include the g++ command with -Wall and -fsanitize and the sanitizer report.',
hint:'g++ -std=c++20 -Wall -Wextra -g -fsanitize=address,undefined bug.cpp -o bug, then ./bug. Copy the command and its output into the box.',
build:'Cause one memory bug on purpose, catch it with -fsanitize=address, and paste the terminal text.'});

/* ---------- Assembly (x86-64 Linux, NASM) ---------- */
X({id:'asx1',lv:'b',t:'Bits: and, or, xor, shifts and test',file:'prog.asm',
x:r`<p>Registers are just rows of bits, and the bitwise instructions change them one bit at a time. <code>and a, b</code> keeps bits set in <em>both</em> (use it to clear bits or to mask); <code>or a, b</code> sets bits; <code>xor a, b</code> flips bits (and <code>xor rax, rax</code> is the shortest way to write 0); <code>shl a, n</code> and <code>shr a, n</code> shift left or right (multiply or divide by 2<sup>n</sup>). <code>test a, b</code> does an <code>and</code> but only sets the flags, so <code>test rax, 8</code> then <code>jz</code> asks "is bit 3 clear?". Write bit patterns in binary with a <code>0b</code> prefix. The three idioms: set a bit with <code>or</code>, clear it with <code>and</code> of the inverted mask, toggle it with <code>xor</code>.</p>`,
tr:r`Start with <code>rdi = 21</code> (<code>0b00010101</code>). In this order: set bit 5, clear bit 0, toggle bit 2. Exit with the result (48).`,
c:r`
section .text
global _start

_start:
    mov rax, 0b11110000      ; 240
    and rax, 0b00111100      ; keep bits set in both: 0b00110000 = 48
    or  rax, 1               ; set bit 0: 49
    mov rbx, rax
    shl rbx, 1               ; times 2: 98
    shr rbx, 2               ; divide by 4: 24
    xor rax, rax             ; any value xor itself is 0
    xor rax, rbx             ; 0 xor 24 = 24
    test rax, 0b1000         ; is bit 3 set? 24 = 0b11000, yes
    jz .skip
    add rax, 100             ; bit 3 was set: 124
.skip:
    mov rdi, rax
    mov rax, 60              ; exit(rdi)
    syscall
`,
o:r`
Exit code: 124
`,
q:['Which instruction clears bit 0 of <code>rax</code> and leaves the others alone?',['or rax, 1','and rax, 0xFFFFFFFFFFFFFFFE','xor rax, rax'],1,'<code>and</code> with a mask that has a 0 in the bit you want to clear and 1s everywhere else.'],
sol:r`
section .text
global _start

_start:
    mov rdi, 0b00010101      ; 21
    or  rdi, 0b00100000      ; set bit 5: 53
    and rdi, 0xFE            ; clear bit 0: 52
    xor rdi, 0b100           ; toggle bit 2: 48
    mov rax, 60
    syscall
`,
ck:[['starts from 21 in rdi',/mov\s+(rdi|edi)\s*,\s*(21|0b0*10101|0x15|15h)\b/i],['sets bit 5 with or (32, 0x20 or 0b100000)',/\bor\s+(rdi|edi)\s*,\s*(32|0x20|0b0*100000|20h)\b/i],['clears bit 0 with and',/\band\s+(rdi|edi)\s*,/i],['toggles bit 2 with xor 4',/\bxor\s+(rdi|edi)\s*,\s*(4|0x4|0b0*100)\b/i],['exits with a syscall',/syscall|int\s+0x80/i]],
hint:'mov rdi, 21 / or rdi, 32 / and rdi, 0xFE / xor rdi, 4 / mov rax, 60 / syscall.',
build:'Write it, then assemble and run it: nasm -felf64 prog.asm && ld prog.o -o prog && ./prog; echo $?'});

X({id:'asx2',lv:'b',t:'Printing a number as text',file:'prog.asm',
x:r`<p>The <code>write</code> system call prints <em>characters</em>, not numbers: the number 42 must first become the two characters "4" and "2" (ASCII 52 and 50). The classic recipe: divide by 10 again and again. <code>div rcx</code> divides <code>rdx:rax</code> by <code>rcx</code>, leaving the quotient in <code>rax</code> and the remainder (the last digit) in <code>rdx</code>; add 48 (<code>'0'</code>) to turn the digit into a character. Digits come out last-to-first, so fill a buffer <strong>from the end backwards</strong>. Reserve the buffer in <code>section .bss</code> with <code>resb</code>. Remember to set <code>rdx</code> to 0 before <code>div</code> (it is part of the dividend).</p>`,
tr:r`Turn the conversion into a function <code>print_num</code> (number in <code>rax</code>, prints it and a newline) and call it twice: once for 42 and once for 2026.`,
c:r`
section .bss
buf resb 20

section .text
global _start

_start:
    mov rax, 1234
    mov rdi, buf + 19        ; fill the buffer from the end
    mov byte [rdi], 10       ; newline
    mov rcx, 10
.next:
    xor rdx, rdx             ; rdx:rax is the dividend
    div rcx                  ; rax = rax / 10, rdx = rax mod 10
    add dl, '0'              ; digit to ASCII
    dec rdi
    mov [rdi], dl
    test rax, rax
    jnz .next

    mov rsi, rdi             ; start of the text
    mov rdx, buf + 20
    sub rdx, rsi             ; length
    mov rax, 1               ; write
    mov rdi, 1               ; stdout
    syscall

    mov rax, 60
    xor rdi, rdi
    syscall
`,
o:r`
1234
Exit code: 0
`,
q:['Why are the digits written into the buffer from the end?',['The CPU requires it','Division produces the last digit first','It is faster'],1,'Dividing by 10 gives the lowest digit first, so each new digit goes one place to the left.'],
sol:r`
section .bss
buf resb 20

section .text
global _start

_start:
    mov rax, 42
    call print_num
    mov rax, 2026
    call print_num
    mov rax, 60
    xor rdi, rdi
    syscall

print_num:
    mov rdi, buf + 19
    mov byte [rdi], 10
    mov rcx, 10
.next:
    xor rdx, rdx
    div rcx
    add dl, '0'
    dec rdi
    mov [rdi], dl
    test rax, rax
    jnz .next
    mov rsi, rdi
    mov rdx, buf + 20
    sub rdx, rsi
    mov rax, 1
    mov rdi, 1
    syscall
    ret
`,
ck:[['defines a label print_num and returns with ret',c=>/\bprint_num\s*:/.test(c)&&/\bret\b/i.test(c)],['calls print_num at least twice',c=>(c.match(/\bcall\s+print_num\b/gi)||[]).length>=2],['divides by 10 with div',/\bdiv\s+\w+/i],['converts a digit with + 48 or \'0\'',/add\s+\w+\s*,\s*('0'|48|0x30)/i],['writes with the write syscall (rax = 1)',/mov\s+(rax|eax)\s*,\s*1\b/i]],
hint:'Put the whole conversion and write under a label print_num: and end it with ret. In _start: mov rax, 42 / call print_num / mov rax, 2026 / call print_num / exit.',
build:'Write print_num and assemble and run. Then print a number with 7 digits.'});

X({id:'asx3',lv:'i',t:'Conditions: signed and unsigned jumps, cmov and neg',file:'prog.asm',
x:r`<p><code>cmp a, b</code> subtracts b from a, throws the result away and keeps the flags. Then pick the jump that matches how you <em>read</em> the numbers. <strong>Signed</strong> numbers (can be negative): <code>jl</code> (less), <code>jg</code> (greater), <code>jle</code>, <code>jge</code>. <strong>Unsigned</strong> numbers: <code>jb</code> (below), <code>ja</code> (above), <code>jbe</code>, <code>jae</code>. <code>je</code> and <code>jne</code> work for both. The same bits give different answers: -5 as 64 bits is a huge unsigned number, so <code>jl</code> is taken but <code>jb</code> is not. <strong><code>cmov</code></strong> (<code>cmovg</code>, <code>cmovl</code>, ...) copies a value only if the condition holds, so you get <code>max</code> and <code>min</code> without a jump. <code>neg</code> flips the sign.</p>`,
tr:r`Compute <code>max(17, 42)</code> with <code>cmp</code> and <code>cmovl</code>, then <code>abs(-9)</code> with <code>neg</code> and a conditional (<code>cmovs</code>, or a jump). Exit with their sum (51).`,
c:r`
section .text
global _start

_start:
    mov rax, -5
    mov rbx, 3
    cmp rax, rbx
    jl .signed_less          ; signed: -5 < 3, taken
    mov rdi, 0
    jmp .second
.signed_less:
    mov rdi, 1
.second:
    cmp rax, rbx
    jb .unsigned_below       ; unsigned: -5 is a huge number, not below 3
    add rdi, 10              ; 11
    jmp .done
.unsigned_below:
    add rdi, 20
.done:
    mov rcx, 50
    mov rdx, 7
    cmp rcx, rdx
    cmovg rcx, rdx           ; rcx = min(rcx, rdx) = 7
    add rdi, rcx             ; 18
    mov rax, 60
    syscall
`,
o:r`
Exit code: 18
`,
q:['Why is <code>jl</code> taken but <code>jb</code> not for -5 compared with 3?',['The flags are different registers','As unsigned, -5 is a huge number, so it is not below 3','jb is invalid after cmp'],1,'<code>jl</code> reads the numbers as signed, <code>jb</code> as unsigned. Choose the one that matches your data.'],
sol:r`
section .text
global _start

_start:
    mov rax, 17
    mov rbx, 42
    cmp rax, rbx
    cmovl rax, rbx           ; rax = max(17, 42) = 42

    mov rcx, -9
    mov rdx, rcx
    neg rdx                  ; 9
    test rcx, rcx            ; sign flag set if rcx is negative
    cmovs rcx, rdx           ; rcx = abs(-9) = 9

    add rax, rcx             ; 51
    mov rdi, rax
    mov rax, 60
    syscall
`,
ck:[['compares with cmp and picks with cmovl/cmovg or a jump',c=>/\bcmp\b/i.test(c)&&/\bcmov(l|g|le|ge|s|ns|b|a)\b|\bj(l|g|le|ge|s|ns)\b/i.test(c)],['uses neg for the absolute value',/\bneg\b/i],['uses the number 17 and 42 and -9',c=>/\b17\b/.test(c)&&/\b42\b/.test(c)&&/-\s*9\b/.test(c)],['exits with a syscall',/syscall|int\s+0x80/i]],
hint:'mov rax, 17 / mov rbx, 42 / cmp rax, rbx / cmovl rax, rbx (rax becomes the larger). For abs: copy -9, neg the copy, test the original and cmovs the copy in. Add and exit.',
build:'Write it, run it and check echo $? prints 51.'});

X({id:'asx4',lv:'i',t:'Strings: walking memory byte by byte',file:'prog.asm',
x:r`<p>A string in assembly is bytes in memory ending in a zero byte (just like in C). You walk it with an index: <code>[rsi + rcx]</code> is the byte at address <code>rsi</code> plus <code>rcx</code>. Use the 8-bit part of a register (<code>al</code>, <code>bl</code>, <code>dl</code>) to hold one character, and <code>cmp byte [rsi + rcx], 0</code> to test for the end. Upper-case a lowercase letter by subtracting 32 (<code>'a'</code> is 97, <code>'A'</code> is 65), but only between <code>'a'</code> and <code>'z'</code>. x86 also has special string instructions: <code>lodsb</code> loads <code>[rsi]</code> into <code>al</code> and increments <code>rsi</code>, <code>stosb</code> stores <code>al</code> to <code>[rdi]</code> and increments <code>rdi</code>, and <code>rep</code> repeats an instruction <code>rcx</code> times. They make loops short.</p>`,
tr:r`Copy "assembly" into a buffer in upper case and print it with a newline using the write syscall (output <code>ASSEMBLY</code>). Exit with the length (8).`,
c:r`
section .data
msg db "assembly", 0

section .text
global _start

_start:
    mov rsi, msg
    xor rcx, rcx
.len:
    cmp byte [rsi + rcx], 0  ; end of string?
    je .counted
    inc rcx
    jmp .len
.counted:
    mov rdi, rcx             ; length = 8

    xor rbx, rbx             ; count the letter 's'
    xor rcx, rcx
.scan:
    mov al, [rsi + rcx]
    test al, al
    jz .end
    cmp al, 's'
    jne .next
    inc rbx
.next:
    inc rcx
    jmp .scan
.end:
    add rdi, rbx             ; 8 + 2 = 10
    mov rax, 60
    syscall
`,
o:r`
Exit code: 10
`,
q:['How do you turn a lowercase ASCII letter into upper case?',['Add 32','Subtract 32','Multiply by 2'],1,'<code>\'a\'</code> is 97 and <code>\'A\'</code> is 65, a difference of 32 (a single bit: <code>and al, 0xDF</code> also works).'],
sol:r`
section .data
msg db "assembly", 0
nl  db 10

section .bss
obuf resb 16

section .text
global _start

_start:
    mov rsi, msg
    mov rdi, obuf
    xor rcx, rcx
.loop:
    mov al, [rsi + rcx]
    test al, al
    jz .done
    cmp al, 'a'
    jb .store
    cmp al, 'z'
    ja .store
    sub al, 32               ; to upper case
.store:
    mov [rdi + rcx], al
    inc rcx
    jmp .loop
.done:
    mov rbx, rcx             ; keep the length
    mov rax, 1
    mov rdi, 1
    mov rsi, obuf
    mov rdx, rbx
    syscall
    mov rax, 1
    mov rdi, 1
    mov rsi, nl
    mov rdx, 1
    syscall
    mov rdi, rbx
    mov rax, 60
    syscall
`,
ck:[['loads each byte (mov al, [..] or lodsb)',/mov\s+(al|bl|cl|dl)\s*,\s*\[|\blodsb\b/i],['upper-cases with sub 32 or and 0xDF',/sub\s+\w+\s*,\s*32\b|and\s+\w+\s*,\s*(0xdf|0xDF|11011111b|223)/i],['stops at the zero byte (test or cmp with 0)',/test\s+(al|bl|cl|dl)\s*,\s*(al|bl|cl|dl)|cmp\s+(byte\s*\[[^\]]*\]|al|bl|cl|dl)\s*,\s*0\b/i],['writes with the write syscall (rax = 1)',/mov\s+(rax|eax)\s*,\s*1\b/i],['exits with a syscall',/mov\s+(rax|eax)\s*,\s*60|syscall/i]],
hint:'Loop with rcx: mov al, [rsi + rcx] / test al, al / jz done / if al is between \'a\' and \'z\' then sub al, 32 / mov [rdi + rcx], al / inc rcx. Then write the buffer (rax = 1, rdi = 1, rsi = buffer, rdx = length) and a newline.',
build:'Write the upper-casing loop, run it and check that it prints ASSEMBLY.'});

X({id:'asx5',lv:'a',t:'Recursion, stack frames and preserved registers',file:'prog.asm',
x:r`<p>A function may use <code>rax</code>, <code>rcx</code>, <code>rdx</code>, <code>rsi</code>, <code>rdi</code> and <code>r8</code>-<code>r11</code> freely (the caller must save them if it needs them). <code>rbx</code>, <code>rbp</code>, <code>rsp</code> and <code>r12</code>-<code>r15</code> are <strong>callee-saved</strong>: if you use them, <code>push</code> them first and <code>pop</code> them (in reverse order) before <code>ret</code>. <strong>Recursion</strong> works because every <code>call</code> pushes its own return address, and you keep what you need across the inner call on the stack: <code>push rdi</code> before the call, <code>pop rdi</code> after. The stack grows <em>down</em>: <code>push</code> subtracts 8 from <code>rsp</code>. Always leave the stack exactly as you found it, or <code>ret</code> will jump to garbage.</p>`,
tr:r`Add a recursive <code>fib</code> function (<code>rdi = n</code>, result in <code>rax</code>; <code>fib(0) = 0</code>, <code>fib(1) = 1</code>) that keeps <code>rbx</code> intact for its caller. Compute <code>fib(10)</code> and exit with it (55).`,
c:r`
section .text
global _start

_start:
    mov rdi, 5
    call fact
    mov rdi, rax             ; 120
    mov rax, 60
    syscall

fact:                        ; rdi = n, returns n! in rax
    cmp rdi, 1
    jg .recurse
    mov rax, 1
    ret
.recurse:
    push rdi                 ; keep n across the call
    dec rdi
    call fact                ; rax = (n-1)!
    pop rdi
    imul rax, rdi            ; n * (n-1)!
    ret
`,
o:r`
Exit code: 120
`,
q:['Why does <code>fact</code> push <code>rdi</code> before the recursive call?',['The call would overwrite rdi, and the function still needs n afterwards','push is required before every call','To make the stack smaller'],0,'The inner call changes <code>rdi</code> (it is not preserved), so the outer call must save its own n.'],
sol:r`
section .text
global _start

_start:
    mov rdi, 10
    call fib
    mov rdi, rax             ; 55
    mov rax, 60
    syscall

fib:                         ; rdi = n, returns fib(n) in rax
    cmp rdi, 2
    jae .recurse
    mov rax, rdi             ; fib(0) = 0, fib(1) = 1
    ret
.recurse:
    push rbx                 ; rbx is callee-saved
    push rdi
    dec rdi
    call fib                 ; fib(n-1)
    mov rbx, rax
    pop rdi
    sub rdi, 2
    call fib                 ; fib(n-2)
    add rax, rbx
    pop rbx
    ret
`,
ck:[['defines a fib label and calls it recursively',c=>/\bfib\s*:/.test(c)&&(c.match(/\bcall\s+fib\b/gi)||[]).length>=2],['saves and restores rbx with push and pop',c=>/\bpush\s+rbx\b/i.test(c)&&/\bpop\s+rbx\b/i.test(c)],['saves rdi across a call',c=>/\bpush\s+rdi\b/i.test(c)&&/\bpop\s+rdi\b/i.test(c)],['adds the two results',/\badd\s+rax\s*,\s*rbx/i],['passes 10 in rdi and exits with the result',c=>/mov\s+(rdi|edi)\s*,\s*10\b/i.test(c)&&/syscall/i.test(c)]],
hint:'fib: if n < 2 return n. Else push rbx, push rdi; compute fib(n-1) and keep it in rbx; pop rdi; compute fib(n-2); add rax, rbx; pop rbx; ret.',
build:'Write fib, run it, and check echo $? prints 55.'});

X({id:'asx6',lv:'a',t:'Addressing modes, structs and lea',file:'prog.asm',
x:r`<p>A memory operand has the shape <code>[base + index*scale + offset]</code>, with scale 1, 2, 4 or 8. That one form covers everything: an array of 4-byte numbers is <code>[rsi + rcx*4]</code>; a field inside a record is a fixed offset (<code>[rsi + 4]</code>); an array of 8-byte records with a field at offset 4 is <code>[rsi + rcx*8 + 4]</code>. The size is taken from the register (<code>eax</code> = 4 bytes, <code>al</code> = 1) or given with <code>dword</code> or <code>byte</code>. <code>lea</code> ("load effective address") computes the address <em>without reading memory</em>, so it doubles as a free arithmetic instruction: <code>lea rdx, [rcx*2 + rcx]</code> is <code>rcx * 3</code>. In <code>section .data</code>, <code>dd</code> reserves 4-byte values, <code>dq</code> 8-byte ones.</p>`,
tr:r`The data holds three 8-byte records, each with an id (4 bytes) and a score (4 bytes): <code>dd 1, 50, 2, 30, 3, 20</code>. Sum the three scores with the address <code>[rsi + rcx*8 + 4]</code> in a loop and exit with the sum (100).`,
c:r`
section .data
nums dd 10, 20, 30, 40

section .text
global _start

_start:
    mov rsi, nums
    mov eax, [rsi]           ; 10
    add eax, [rsi + 4]       ; + 20 = 30
    mov ecx, 3
    add eax, [rsi + rcx*4]   ; + nums[3] = 40 -> 70
    lea rdx, [rcx*2 + rcx]   ; 3 * 3 = 9 (arithmetic, no memory read)
    add rax, rdx             ; 79
    mov rdi, rax
    mov rax, 60
    syscall
`,
o:r`
Exit code: 79
`,
q:['What does <code>lea rdx, [rcx*2 + rcx]</code> do?',['Reads memory at address rcx*3','Puts rcx * 3 in rdx without touching memory','Loads two values'],1,'<code>lea</code> only calculates the address; it never reads memory, so it is a handy multiply/add.'],
sol:r`
section .data
records dd 1, 50, 2, 30, 3, 20

section .text
global _start

_start:
    mov rsi, records
    xor rax, rax             ; sum
    xor rcx, rcx             ; index
.loop:
    mov edx, [rsi + rcx*8 + 4]   ; score of record rcx
    add eax, edx
    inc rcx
    cmp rcx, 3
    jb .loop
    mov rdi, rax
    mov rax, 60
    syscall
`,
ck:[['has three records with dd (id, score pairs)',/\bdd\s+1\s*,\s*50\s*,\s*2\s*,\s*30\s*,\s*3\s*,\s*20/i],['reads the score with an index*8 + 4 address',/\[\s*\w+\s*\+\s*\w+\s*\*\s*8\s*\+\s*4\s*\]/i],['loops over the three records',/\bj(b|l|ne|nz|ae|a|le)\b|\bloop\b/i],['exits with the sum',/mov\s+(rdi|edi)\s*,\s*(rax|eax)|mov\s+(rdi|edi)\s*,\s*(rbx|ebx|rdx|edx)/i]],
hint:'mov edx, [rsi + rcx*8 + 4] reads the score of record rcx. Add it to eax, inc rcx, cmp rcx, 3 and jb back to the loop. Then mov rdi, rax and exit.',
build:'Write it and check echo $? prints 100. Then change a score and rerun.'});

X({id:'asx7',lv:'a',t:'Program arguments: argc and argv on the stack',file:'prog.asm',
x:r`<p>When Linux starts your program, the stack holds the arguments: at <code>[rsp]</code> is <code>argc</code> (a count, 1 when you give no arguments), then at <code>[rsp+8]</code> the pointer <code>argv[0]</code> (the program's name), <code>[rsp+16]</code> is <code>argv[1]</code>, and so on, each a pointer to a zero-terminated string. So <code>mov rcx, [rsp]</code> reads the count and <code>mov rsi, [rsp + 8]</code> a string pointer. There is no <code>main</code> and nothing to return to: you must end with the <code>exit</code> syscall. A shell returns the exit code in <code>$?</code>, and only the low 8 bits (0 to 255) survive.</p>`,
tr:r`Find the length of <code>argv[0]</code>, write that string to stdout (<code>write</code> syscall) followed by a newline, and exit with <code>argc</code>.`,
c:r`
section .text
global _start

_start:
    mov rdi, [rsp]           ; argc
    mov rsi, [rsp + 8]       ; pointer to argv[0], the program name
    xor rcx, rcx
.len:
    cmp byte [rsi + rcx], 0
    je .done
    inc rcx
    jmp .len
.done:
    cmp rcx, 0
    jle .bad                 ; name must not be empty
    add rdi, 10              ; argc + 10
    jmp .exit
.bad:
    mov rdi, 99
.exit:
    mov rax, 60
    syscall
`,
o:r`
Exit code: 11   (when started without arguments)
`,
q:['Where does a Linux x86-64 program find <code>argc</code> at startup?',['In rax','At [rsp]','In rdi'],1,'The kernel leaves it on top of the stack, followed by the argv pointers.'],
sol:r`
section .data
nl db 10

section .text
global _start

_start:
    mov rbx, [rsp]           ; argc
    mov rsi, [rsp + 8]       ; argv[0]
    xor rcx, rcx
.len:
    cmp byte [rsi + rcx], 0
    je .done
    inc rcx
    jmp .len
.done:
    mov rdx, rcx             ; length
    mov rax, 1               ; write(1, argv[0], length)
    mov rdi, 1
    syscall
    mov rax, 1               ; write(1, nl, 1)
    mov rdi, 1
    mov rsi, nl
    mov rdx, 1
    syscall
    mov rdi, rbx             ; exit(argc)
    mov rax, 60
    syscall
`,
ck:[['reads argc and argv[0] from the stack',c=>/\[\s*rsp\s*\]/i.test(c)&&/\[\s*rsp\s*\+\s*8\s*\]/i.test(c)],['finds the length with a loop to the zero byte',/cmp\s+byte\s*\[[^\]]*\]\s*,\s*0|test\s+(al|bl|cl|dl)/i],['writes with the write syscall (rax = 1) twice',c=>(c.match(/mov\s+(rax|eax)\s*,\s*1\b/gi)||[]).length>=2],['exits with argc in rdi',/mov\s+(rdi|edi)\s*,\s*(rbx|ebx|rcx|ecx|r\d+|\[\s*rsp\s*\])/i]],
hint:'Keep argc in rbx first (mov rbx, [rsp]). Count the bytes of argv[0] until the 0. write(1, argv0, len): rax = 1, rdi = 1, rsi = pointer, rdx = len. Then the newline, then mov rdi, rbx and exit.',
build:'Write it, assemble it and run ./prog a b c to see the argc exit code change.'});

X({id:'asx8',lv:'a',t:'Debugging with gdb and objdump',nocode:true,
x:r`<p>When an assembly program does the wrong thing, you do not guess: you watch the CPU. Assemble with debug info: <code>nasm -felf64 -g -F dwarf prog.asm &amp;&amp; ld prog.o -o prog</code>. Then <code>gdb ./prog</code>. Useful commands: <code>break _start</code>, <code>run</code>, <code>stepi</code> (one instruction), <code>info registers</code> (or <code>p $rax</code>), <code>x/8xb $rsp</code> (examine 8 bytes of memory in hex), <code>x/s $rsi</code> (a string), <code>layout asm</code> and <code>layout regs</code> for a live view. <code>objdump -d -M intel prog</code> shows the machine code and the real instructions your assembler produced. <code>strace ./prog</code> lists every system call with its arguments, which is the fastest way to check a <code>write</code> that prints nothing.</p><p>Try it: take one of your earlier programs, break at <code>_start</code>, step through five instructions and watch <code>rax</code> and <code>rdi</code> change.</p>`,
tr:'',c:'',
q:['Which gdb command runs exactly one machine instruction?',['next','stepi','continue'],1,'<code>next</code> and <code>step</code> follow source lines; <code>stepi</code> follows single instructions, which is what you want in assembly.'],
ck:[['shows gdb or objdump or strace being used',/\bgdb\b|objdump|strace|\(gdb\)/i],['shows register values (rax, rdi or rip)',/\brax\b|\brdi\b|\brip\b/i],['shows the program being assembled or linked (nasm, ld or Disassembly)',/\bnasm\b|\bld\b|Disassembly|<_start>/i],['has at least 6 lines of real terminal text',c=>c.split('\n').filter(s=>s.trim()).length>=6]],
proof:'Paste what your terminal printed (no screenshots). Include a gdb session (break, stepi, info registers) or the objdump -d output of your program.',
hint:'nasm -felf64 -g -F dwarf prog.asm && ld prog.o -o prog && gdb ./prog. Inside: break _start, run, stepi, info registers. Copy the terminal text into the box.',
build:'Assemble a program with debug info, step through it in gdb, and paste the terminal text.'});
