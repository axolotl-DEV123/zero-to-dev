/* ===================== batch 3: HTML/CSS and Java optional lessons ===================== */
/* HTML lessons use dom: [[message, async function body returning true]] run in a hidden sandboxed page (see libs-reg.js). */
const SVG="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='80'%3E%3Crect width='120' height='80' fill='%232f5bea'/%3E%3C/svg%3E";
const SVG2="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='80'%3E%3Ccircle cx='60' cy='40' r='30' fill='%2317855a'/%3E%3C/svg%3E";

/* ---------- HTML & CSS ---------- */
X({id:'htx1',lv:'b',t:'Images, figures and alt text',file:'images.html',
x:r`<p>An image without a text alternative is invisible to blind users, search engines and anyone whose image fails to load. Every <code>&lt;img&gt;</code> needs an <code>alt</code> attribute: describe what the image <em>shows or means</em> (not "image of"), or use an <strong>empty</strong> <code>alt=""</code> for purely decorative pictures so screen readers skip them. Wrap an image with a caption in <code>&lt;figure&gt;</code> and <code>&lt;figcaption&gt;</code>. Add <code>width</code> and <code>height</code> so the page does not jump while the image loads, and <code>loading="lazy"</code> for images further down the page.</p>`,
tr:r`Add a second <code>&lt;figure&gt;</code> with an image (use the green circle address from the comment), a meaningful alt text, <code>width</code> and <code>height</code>, a caption, and <code>loading="lazy"</code>.`,
c:r`
<main>
  <h1>Field notes</h1>
  <figure>
    <img src="${SVG}" alt="A plain blue rectangle used as a placeholder" width="120" height="80">
    <figcaption>Figure 1: a plain blue rectangle.</figcaption>
  </figure>
  <!-- second image address: ${SVG2} -->
  <img src="${SVG}" alt="" width="60" height="40">
</main>
`,
q:['When should an image have <code>alt=""</code> (empty)?',['Never, alt is always required to have text','When the image is purely decorative and adds no information','When the image is large'],1,'Empty alt tells screen readers to skip it. Missing alt is different: the reader may announce the file name.'],
sol:r`
<main>
  <h1>Field notes</h1>
  <figure>
    <img src="${SVG}" alt="A plain blue rectangle used as a placeholder" width="120" height="80">
    <figcaption>Figure 1: a plain blue rectangle.</figcaption>
  </figure>
  <figure>
    <img src="${SVG2}" alt="A green circle on a white background" width="120" height="80" loading="lazy">
    <figcaption>Figure 2: a green circle.</figcaption>
  </figure>
  <img src="${SVG}" alt="" width="60" height="40">
</main>
`,
ck:[['uses <figure> and <figcaption> in your new code',/<figcaption/i,'n'],['sets loading="lazy" on an image',/loading\s*=\s*["']lazy["']/i,'n']],
dom:[['every image has an alt attribute','const im=[...document.images];return im.length>=2&&im.every(i=>i.hasAttribute("alt"))'],
['there are at least 2 figures with a figcaption','return document.querySelectorAll("figure > figcaption").length>=2'],
['figure images have real alt text (8+ characters, not just "image")','const a=[...document.querySelectorAll("figure img")];return a.length>=2&&a.every(i=>i.alt.trim().length>=8&&!/^(image|photo|picture|img)$/i.test(i.alt.trim()))'],
['figure images set width and height','const a=[...document.querySelectorAll("figure img")];return a.length>=2&&a.every(i=>i.hasAttribute("width")&&i.hasAttribute("height"))'],
['at least one image loads lazily','return [...document.images].some(i=>i.loading==="lazy")'],
['a decorative image has an empty alt','return [...document.images].some(i=>i.getAttribute("alt")==="")'],
['there is exactly one h1','return document.querySelectorAll("h1").length===1']],
hint:'Copy the first <figure>. Change the src to the green circle address from the comment, write a different alt text that says what the picture shows, and add loading="lazy".',
build:'Add the second figure. Then remove the alt from one image and read what your browser or screen reader does with it.'});

X({id:'htx2',lv:'b',t:'Tables done right',file:'table.html',
x:r`<p>Use a <code>&lt;table&gt;</code> only for real tabular data (never for page layout). A good table has a <code>&lt;caption&gt;</code> (its title), a <code>&lt;thead&gt;</code> with <code>&lt;th scope="col"&gt;</code> headers, a <code>&lt;tbody&gt;</code> of rows whose first cell is <code>&lt;th scope="row"&gt;</code>, and optionally a <code>&lt;tfoot&gt;</code> for totals. The <code>scope</code> attribute lets screen readers say "Tuesday, minutes, 45". In CSS, <code>border-collapse: collapse</code> removes the double borders, <code>tr:nth-child(even)</code> makes zebra stripes, and <code>text-align: right</code> lines numbers up.</p>`,
tr:r`Build a "Weekly study log" table: a caption, 3 column headers, 3 rows (each starting with a row header), a total row in a <code>&lt;tfoot&gt;</code>, collapsed borders, zebra stripes and right-aligned numbers.`,
c:r`
<style>
  table { width: 100%; }
  th, td { border: 1px solid #999; padding: 6px 10px; }
</style>
<table>
  <tr><th>Day</th><th>Minutes</th></tr>
  <tr><td>Mon</td><td>45</td></tr>
</table>
`,
q:['What does <code>scope="row"</code> on a <code>&lt;th&gt;</code> tell assistive technology?',['The cell is a header for the cells in its row','The cell is the table caption','The cell spans every row'],0,'It connects each data cell with its row header, so a screen reader can announce both.'],
sol:r`
<style>
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #999; padding: 6px 10px; }
  tbody tr:nth-child(even) { background: #eef2fb; }
  tbody tr:nth-child(odd) { background: #ffffff; }
  td.num { text-align: right; }
</style>
<table>
  <caption>Weekly study log</caption>
  <thead>
    <tr><th scope="col">Day</th><th scope="col">Topic</th><th scope="col">Minutes</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Mon</th><td>HTML</td><td class="num">45</td></tr>
    <tr><th scope="row">Tue</th><td>CSS</td><td class="num">60</td></tr>
    <tr><th scope="row">Wed</th><td>JavaScript</td><td class="num">90</td></tr>
  </tbody>
  <tfoot>
    <tr><th scope="row">Total</th><td></td><td class="num">195</td></tr>
  </tfoot>
</table>
`,
ck:[['uses a caption, thead, tbody and tfoot in your new code',c=>/<caption/i.test(c)&&/<thead/i.test(c)&&/<tbody/i.test(c)&&/<tfoot/i.test(c),'n']],
dom:[['the table has a caption','const c=document.querySelector("table > caption");return !!c&&c.textContent.trim().length>2'],
['the header row has 3 or more th scope="col" cells','return document.querySelectorAll(\'thead th[scope="col"]\').length>=3'],
['the body has at least 3 rows','return document.querySelectorAll("tbody tr").length>=3'],
['every body row starts with a th scope="row"','const r=[...document.querySelectorAll("tbody tr")];return r.length>=3&&r.every(x=>x.firstElementChild&&x.firstElementChild.matches(\'th[scope="row"]\'))'],
['there is a tfoot with a total row','return !!document.querySelector("tfoot tr")'],
['borders are collapsed','return getComputedStyle(document.querySelector("table")).borderCollapse==="collapse"'],
['even and odd rows have different backgrounds (zebra)','const r=document.querySelectorAll("tbody tr");return r.length>=2&&getComputedStyle(r[0]).backgroundColor!==getComputedStyle(r[1]).backgroundColor'],
['numbers are right-aligned','return [...document.querySelectorAll("td")].some(td=>getComputedStyle(td).textAlign==="right")']],
hint:'Structure first: <caption>, <thead> with three <th scope="col">, a <tbody> with <tr><th scope="row">..</th><td>..</td><td>..</td></tr> three times, and a <tfoot>. Then CSS: border-collapse: collapse; tbody tr:nth-child(even) { background: ... }; td.num { text-align: right; }.',
build:'Build the table with your own real study or expense data.'});

X({id:'htx3',lv:'i',t:'CSS variables, colour and readable typography',file:'theme.html',
x:r`<p>A <strong>custom property</strong> is a variable in CSS: define it once on <code>:root</code> (<code>--accent: #2f5bea;</code>) and use it everywhere with <code>var(--accent)</code>. Change the value in one place and the whole site changes, which is how themes and dark mode work. For readable text: pick a font stack with fallbacks (<code>font-family: system-ui, Arial, sans-serif</code>), a <code>line-height</code> around 1.5 to 1.7, and limit the line length to about 60 to 75 characters with <code>max-width: 65ch</code>. Use <code>rem</code> (relative to the root font size) instead of <code>px</code> for sizes so users who enlarge their browser text are respected.</p>`,
tr:r`Rewrite the style so the colours come from <code>--bg</code>, <code>--text</code> and <code>--accent</code> on <code>:root</code>, use a font stack, a paragraph line-height between 1.4 and 1.9, and limit the article width (800px or less).`,
c:r`
<style>
  body { background: #ffffff; color: #1a1a1a; font-family: Georgia; font-size: 18px; }
  a, button { color: #2f5bea; }
  h1 { color: #2f5bea; }
</style>
<article>
  <h1>Why variables?</h1>
  <p>Custom properties let one value drive many rules. <a href="#">Read more</a></p>
  <p>Change <code>--accent</code> once and every button and link follows.</p>
  <button>Subscribe</button>
</article>
`,
q:['Where do you usually define colours you want to use across the whole page?',['In a class on every element','On :root as custom properties like --accent','In the HTML title'],1,'<code>:root</code> is the top of the page, so everything below can read <code>var(--accent)</code>.'],
sol:r`
<style>
  :root { --bg: #ffffff; --text: #1a1a1a; --accent: #2f5bea; }
  body { background: var(--bg); color: var(--text); font-family: Georgia, "Times New Roman", serif; font-size: 1.125rem; }
  p { line-height: 1.6; }
  article { max-width: 65ch; margin: 0 auto; }
  a, button { color: var(--accent); }
  h1 { color: var(--accent); }
</style>
<article>
  <h1>Why variables?</h1>
  <p>Custom properties let one value drive many rules. <a href="#">Read more</a></p>
  <p>Change <code>--accent</code> once and every button and link follows.</p>
  <button>Subscribe</button>
</article>
`,
ck:[['uses var(--...) in your new code',/var\(\s*--[\w-]+\s*\)/,'n'],['uses rem for at least one size',/\d(\.\d+)?rem/,'n']],
dom:[['--bg, --text and --accent are defined on :root','const s=getComputedStyle(document.documentElement);return ["--bg","--text","--accent"].every(n=>s.getPropertyValue(n).trim()!=="")'],
['the body background comes from --bg','const p=document.createElement("div");p.style.background="var(--bg)";document.body.appendChild(p);const ok=getComputedStyle(p).backgroundColor===getComputedStyle(document.body).backgroundColor;p.remove();return ok'],
['the body text colour comes from --text','const p=document.createElement("span");p.style.color="var(--text)";document.body.appendChild(p);const ok=getComputedStyle(p).color===getComputedStyle(document.body).color;p.remove();return ok'],
['links or buttons use --accent','const p=document.createElement("span");p.style.color="var(--accent)";document.body.appendChild(p);const c=getComputedStyle(p).color;p.remove();return [...document.querySelectorAll("a,button")].some(e=>getComputedStyle(e).color===c)'],
['the font family is a stack with fallbacks','return getComputedStyle(document.body).fontFamily.includes(",")'],
['paragraph line-height is between 1.4 and 1.9','const p=document.querySelector("p");const s=getComputedStyle(p);const lh=parseFloat(s.lineHeight)/parseFloat(s.fontSize);return lh>=1.4&&lh<=1.9'],
['the article width is limited to 800px or less','const e=document.querySelector("article");const m=getComputedStyle(e).maxWidth;return m!=="none"&&parseFloat(m)<=800']],
hint:'Put :root { --bg: ...; --text: ...; --accent: ...; } first. Then body { background: var(--bg); color: var(--text); }. Add font-family with fallbacks, p { line-height: 1.6 } and article { max-width: 65ch }.',
build:'Rewrite your own page to use three variables. Then change --accent and watch everything update.'});

X({id:'htx4',lv:'i',t:'Hover, focus, pseudo-elements and transitions',file:'states.html',
x:r`<p>Interactive elements need visible states. <code>:hover</code> reacts to the mouse, <code>:focus-visible</code> shows when someone navigates with the keyboard (never remove the outline without replacing it), <code>:active</code> is the pressed state. <code>:nth-child(even)</code>, <code>:first-child</code> and <code>:not(...)</code> select by position. <strong>Pseudo-elements</strong> (<code>::before</code>, <code>::after</code>) create extra content from CSS using <code>content: "..."</code>. A <code>transition</code> (<code>transition: background-color 0.2s</code>) animates the change between two states. Animate <code>transform</code> and <code>opacity</code>, which are smooth and cheap.</p>`,
tr:r`Give the button a transition, a <code>:hover</code> style with a small transform, and a clearly visible <code>:focus-visible</code> outline. Add a <code>::before</code> marker to the list items and zebra-stripe them with <code>:nth-child</code>.`,
c:r`
<style>
  button { background: #2f5bea; color: white; border: 0; padding: 10px 18px; border-radius: 6px; }
  ul { list-style: none; padding: 0; }
  li { padding: 6px 10px; }
</style>
<button>Save</button>
<ul>
  <li>Plan</li>
  <li>Build</li>
  <li>Test</li>
  <li>Ship</li>
</ul>
`,
q:['Why avoid <code>outline: none</code> on focusable elements?',['It breaks the layout','Keyboard users lose track of where they are','It is not valid CSS'],1,'If you remove the default focus ring, replace it with your own visible style.'],
sol:r`
<style>
  button { background: #2f5bea; color: white; border: 0; padding: 10px 18px; border-radius: 6px; transition: background-color 0.2s, transform 0.2s; }
  button:hover { background: #1f45c8; transform: translateY(-1px); }
  button:focus-visible { outline: 3px solid #f0a500; outline-offset: 2px; }
  ul { list-style: none; padding: 0; }
  li { padding: 6px 10px; }
  li::before { content: "→ "; color: #2f5bea; }
  li:nth-child(even) { background: #eef2fb; }
</style>
<button>Save</button>
<ul>
  <li>Plan</li>
  <li>Build</li>
  <li>Test</li>
  <li>Ship</li>
</ul>
`,
ck:[['uses :hover and :focus-visible in your new code',c=>/:hover/.test(c)&&/:focus-visible/.test(c),'n']],
dom:[['the button has a transition (duration above 0)','return parseFloat(getComputedStyle(document.querySelector("button")).transitionDuration)>0'],
['a :hover rule exists','return [...document.styleSheets].some(s=>[...s.cssRules].some(r=>/:hover/.test(r.selectorText||"")))'],
['a :focus-visible rule exists','return [...document.styleSheets].some(s=>[...s.cssRules].some(r=>/:focus-visible/.test(r.selectorText||"")))'],
['the hover rule moves or scales the button (transform)','return [...document.styleSheets].some(s=>[...s.cssRules].some(r=>/:hover/.test(r.selectorText||"")&&/transform/.test(r.cssText)))'],
['::before adds generated content to the list items','const c=getComputedStyle(document.querySelector("li"),"::before").content;return !!c&&c!=="none"&&c!=="normal"'],
['even list items have a different background (:nth-child)','const l=document.querySelectorAll("li");return l.length>=2&&getComputedStyle(l[0]).backgroundColor!==getComputedStyle(l[1]).backgroundColor']],
hint:'button { transition: background-color 0.2s, transform 0.2s } then button:hover { ...; transform: translateY(-1px) } and button:focus-visible { outline: 3px solid orange }. li::before { content: "→ " } and li:nth-child(even) { background: ... }.',
build:'Style the states of every button and link on one of your own pages. Press Tab to see the focus ring.'});

X({id:'htx5',lv:'i',t:'Positioning, z-index and overflow',file:'positioning.html',
x:r`<p>Normal layout flows top to bottom. <code>position</code> changes that. <code>relative</code> keeps the element in the flow but makes it a <strong>reference point</strong>; <code>absolute</code> removes the element from the flow and places it against its nearest positioned ancestor (<code>top</code>, <code>right</code>, ...); <code>sticky</code> scrolls normally until it reaches its offset (a header that stays at the top); <code>fixed</code> sticks to the window. <code>z-index</code> decides which positioned element is on top. <code>overflow: hidden</code> cuts off what does not fit, and together with <code>white-space: nowrap</code> and <code>text-overflow: ellipsis</code> it shortens long text with "...".</p>`,
tr:r`Make the header sticky at the top, make each <code>.card</code> a positioning context with its <code>.badge</code> in the top-right corner, cut long <code>.title</code> text with an ellipsis, and put the <code>.menu</code> above the content with <code>z-index</code>.`,
c:r`
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  header { background: #1b2640; color: white; padding: 12px 16px; }
  .card { width: 220px; padding: 16px; border: 1px solid #ccd; margin: 16px; }
  .badge { background: #c0392b; color: white; font-size: 12px; padding: 2px 8px; border-radius: 10px; }
  .title { width: 180px; font-weight: 600; }
  .menu { background: white; border: 1px solid #ccd; padding: 8px; width: 140px; }
</style>
<header>My shop</header>
<div class="menu">Account menu</div>
<div class="card">
  <span class="badge">NEW</span>
  <div class="title">A very long product title that does not fit in one line</div>
</div>
`,
q:['What does <code>position: absolute</code> position the element against?',['Always the browser window','Its nearest ancestor that has a position other than static','The previous sibling'],1,'That is why a card is usually <code>position: relative</code>: the badge then sits relative to the card.'],
sol:r`
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  header { background: #1b2640; color: white; padding: 12px 16px; position: sticky; top: 0; }
  .card { width: 220px; padding: 16px; border: 1px solid #ccd; margin: 16px; position: relative; }
  .badge { background: #c0392b; color: white; font-size: 12px; padding: 2px 8px; border-radius: 10px; position: absolute; top: 8px; right: 8px; }
  .title { width: 180px; font-weight: 600; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .menu { background: white; border: 1px solid #ccd; padding: 8px; width: 140px; position: relative; z-index: 10; }
</style>
<header>My shop</header>
<div class="menu">Account menu</div>
<div class="card">
  <span class="badge">NEW</span>
  <div class="title">A very long product title that does not fit in one line</div>
</div>
`,
ck:[['uses position values in your new code',/position\s*:\s*(sticky|relative|absolute)/,'n']],
dom:[['the header is sticky at the top','const s=getComputedStyle(document.querySelector("header"));return s.position==="sticky"&&parseFloat(s.top)===0'],
['.card is a positioning context (position: relative)','return getComputedStyle(document.querySelector(".card")).position==="relative"'],
['.badge is absolutely positioned','return getComputedStyle(document.querySelector(".badge")).position==="absolute"'],
['.badge sits in the top-right corner of its card','const b=document.querySelector(".badge").getBoundingClientRect(),c=document.querySelector(".card").getBoundingClientRect();return b.top<=c.top+20&&b.right>=c.right-20&&b.right<=c.right+1'],
['long .title text is cut with an ellipsis','const s=getComputedStyle(document.querySelector(".title"));return s.overflow==="hidden"&&s.textOverflow==="ellipsis"&&s.whiteSpace==="nowrap"'],
['.menu is above the content (positioned, z-index 10 or more)','const s=getComputedStyle(document.querySelector(".menu"));return s.position!=="static"&&parseInt(s.zIndex)>=10']],
hint:'header { position: sticky; top: 0 }. .card { position: relative }. .badge { position: absolute; top: 8px; right: 8px }. .title { overflow: hidden; white-space: nowrap; text-overflow: ellipsis }. .menu { position: relative; z-index: 10 }.',
build:'Apply the three tricks to one of your own pages: a sticky header, a corner badge, and an ellipsis title.'});

X({id:'htx6',lv:'a',t:'DOM events: build an interactive to-do list',file:'todo.html',
x:r`<p>JavaScript makes a page react. <code>document.querySelector("#id")</code> finds an element, <code>addEventListener("click", fn)</code> runs code when something happens, <code>createElement</code> and <code>append</code> add new elements, <code>remove()</code> deletes one, and <code>textContent</code> sets text safely. Use <code>textContent</code> (not <code>innerHTML</code>) for text a user typed: that prevents code from being injected into your page. A form's <code>submit</code> event also fires when the user presses Enter, so listen for it and call <code>event.preventDefault()</code>.</p>`,
tr:r`Write the script: clicking <b>Add</b> appends an item with the typed text and a delete button, empty text is ignored, the input is cleared, and <code>#count</code> always shows how many items are in the list.`,
c:r`
<form id="form">
  <input id="todo-input" type="text" placeholder="What needs doing?">
  <button id="add" type="submit">Add</button>
</form>
<ul id="list"></ul>
<p><span id="count">0</span> items</p>
<script>
  const input = document.querySelector("#todo-input");
  const list = document.querySelector("#list");
  const count = document.querySelector("#count");
  // TODO: add a submit handler that creates the list items
<~/script>
`,
q:['Why set text with <code>textContent</code> instead of <code>innerHTML</code>?',['It is faster to type','It treats the text as plain text, so typed HTML cannot run as code','innerHTML does not exist in browsers'],1,'Putting user text into <code>innerHTML</code> can let an attacker inject a script (an XSS bug).'],
sol:r`
<form id="form">
  <input id="todo-input" type="text" placeholder="What needs doing?">
  <button id="add" type="submit">Add</button>
</form>
<ul id="list"></ul>
<p><span id="count">0</span> items</p>
<script>
  const input = document.querySelector("#todo-input");
  const list = document.querySelector("#list");
  const count = document.querySelector("#count");
  function update() {
    count.textContent = list.children.length;
  }
  document.querySelector("#form").addEventListener("submit", event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const li = document.createElement("li");
    li.append(text + " ");
    const del = document.createElement("button");
    del.type = "button";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      li.remove();
      update();
    });
    li.append(del);
    list.append(li);
    input.value = "";
    update();
  });
<~/script>
`,
ck:[['uses addEventListener in your new code',/addEventListener/,'n'],['creates elements with createElement',/createElement/,'n']],
dom:[['clicking Add appends an item with the typed text','const i=document.querySelector("#todo-input"),l=document.querySelector("#list");l.innerHTML="";i.value="buy milk";document.querySelector("#add").click();return l.children.length===1&&l.children[0].textContent.includes("buy milk")'],
['the input is cleared after adding','const i=document.querySelector("#todo-input");i.value="x";document.querySelector("#add").click();return i.value===""'],
['empty or blank text is ignored','const i=document.querySelector("#todo-input"),l=document.querySelector("#list");l.innerHTML="";i.value="   ";document.querySelector("#add").click();return l.children.length===0'],
['#count shows the number of items','const i=document.querySelector("#todo-input"),l=document.querySelector("#list");l.innerHTML="";for(const t of ["a","b","c"]){i.value=t;document.querySelector("#add").click()}return document.querySelector("#count").textContent.trim()==="3"'],
['each item has a delete button that removes it and updates #count','const i=document.querySelector("#todo-input"),l=document.querySelector("#list");l.innerHTML="";for(const t of ["a","b"]){i.value=t;document.querySelector("#add").click()}l.querySelector("button").click();return l.children.length===1&&document.querySelector("#count").textContent.trim()==="1"'],
['typed HTML stays text (no injected elements)','const i=document.querySelector("#todo-input"),l=document.querySelector("#list");l.innerHTML="";i.value="<b>bold</b>";document.querySelector("#add").click();return !!l.children[0]&&!l.querySelector("b")']],
hint:'Listen for "submit" on the form (call event.preventDefault()), read input.value.trim(), return if empty, create an li with textContent, a delete button whose click handler removes the li, append it, clear the input, and set count.textContent = list.children.length in one update() function.',
build:'Build the to-do list. Then add a "completed" toggle by clicking an item.'});

X({id:'htx7',lv:'a',t:'Accessibility: landmarks, labels, focus and contrast',file:'accessible.html',
x:r`<p>About one in five people uses some assistive technology or has a condition that affects how they use a page. Accessibility is mostly good HTML: set <code>lang</code> on <code>&lt;html&gt;</code>; use landmarks (<code>header</code>, <code>nav</code>, <code>main</code>, <code>footer</code>) and give a second nav an <code>aria-label</code>; give every input a <code>&lt;label&gt;</code>; give icon-only buttons an <code>aria-label</code>; add a <strong>skip link</strong> ("Skip to content") as the first focusable element; keep a visible focus outline; and make sure text has enough <strong>contrast</strong>: at least 4.5 to 1 against its background (WCAG AA). Native elements (<code>button</code>, <code>a</code>, <code>input</code>) are accessible by default; only add ARIA when HTML cannot express it.</p>`,
tr:r`Fix the page: add <code>lang</code>, a skip link, landmarks, a label for the input, an accessible name for the icon button, a name for the nav, and darker text so the contrast is at least 4.5:1.`,
c:r`
<!DOCTYPE html>
<html>
<head><title>Shop</title>
<style>
  body { font-family: system-ui, sans-serif; background: #ffffff; color: #aaaaaa; }
  a { color: #2f5bea; }
</style>
</head>
<body>
  <div class="top"><a href="/">Home</a> <a href="/cart">Cart</a></div>
  <div class="content">
    <h1>Search</h1>
    <input type="text" placeholder="Search products">
    <button><svg width="16" height="16"><circle cx="8" cy="8" r="6"/></svg></button>
    <p>Free shipping on orders over 50.</p>
  </div>
</body>
</html>
`,
q:['Why is <code>placeholder</code> not a replacement for a <code>&lt;label&gt;</code>?',['Placeholders disappear when typing and are not reliably announced','Labels are shorter','Placeholders are not valid HTML'],0,'A label stays visible and is read by screen readers; a placeholder is only a hint.'],
sol:r`
<!DOCTYPE html>
<html lang="en">
<head><title>Shop</title>
<style>
  body { font-family: system-ui, sans-serif; background: #ffffff; color: #1a1a1a; }
  a { color: #2f5bea; }
  .skip { position: absolute; left: -9999px; }
  .skip:focus { left: 8px; top: 8px; }
</style>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header>
    <nav aria-label="Main"><a href="/">Home</a> <a href="/cart">Cart</a></nav>
  </header>
  <main id="main">
    <h1>Search</h1>
    <label for="q">Search products</label>
    <input id="q" type="text" placeholder="Search products">
    <button aria-label="Search"><svg width="16" height="16"><circle cx="8" cy="8" r="6"/></svg></button>
    <p>Free shipping on orders over 50.</p>
  </main>
  <footer><p>Shop 2026</p></footer>
</body>
</html>
`,
ck:[],
dom:[['the page language is set (html lang)','return document.documentElement.lang.trim().length>=2'],
['the first link is a skip link to an element that exists','const a=document.querySelector("a[href]");if(!a)return false;const h=a.getAttribute("href");return h.startsWith("#")&&h.length>1&&!!document.getElementById(h.slice(1))'],
['header, nav, main and footer landmarks exist','return ["header","nav","main","footer"].every(t=>document.querySelector(t))'],
['the nav has an accessible name (aria-label)','const n=document.querySelector("nav");return !!n&&(n.getAttribute("aria-label")||"").trim().length>0'],
['every input has a label','const ins=[...document.querySelectorAll("input")];return ins.length>0&&ins.every(i=>(i.id&&document.querySelector(\'label[for="\'+i.id+\'"]\'))||i.closest("label")||i.getAttribute("aria-label"))'],
['icon-only buttons have an accessible name','const bs=[...document.querySelectorAll("button")];return bs.length>0&&bs.every(b=>b.textContent.trim().length>0||(b.getAttribute("aria-label")||"").trim().length>0)'],
['body text contrast is at least 4.5:1','const lum=c=>{const m=c.match(/[\\d.]+/g).map(Number);const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(m[0])+0.7152*f(m[1])+0.0722*f(m[2])};const s=getComputedStyle(document.querySelector("p"));let bg="rgb(255, 255, 255)";let e=document.querySelector("p");while(e){const b=getComputedStyle(e).backgroundColor;if(b!=="rgba(0, 0, 0, 0)"&&b!=="transparent"){bg=b;break}e=e.parentElement}const a=lum(s.color),b=lum(bg);return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)>=4.5']],
hint:'Add lang="en" to <html>. First thing in <body>: <a class="skip" href="#main">Skip to content</a>. Wrap links in <header><nav aria-label="Main">, content in <main id="main">, add a <footer>. Add <label for="q"> + id="q" on the input, aria-label="Search" on the button, and use a much darker text colour such as #1a1a1a.',
build:'Fix the page. Then tab through it with the keyboard only and check that every control is reachable.'});

X({id:'htx8',lv:'a',t:'SEO and sharing: the head of a good page',file:'seo.html',
x:r`<p>Search engines and social networks read the <code>&lt;head&gt;</code>. A good one has: <code>&lt;meta charset="utf-8"&gt;</code> and the viewport meta (mobile layout), a unique <code>&lt;title&gt;</code> of about 10 to 60 characters, <code>&lt;meta name="description"&gt;</code> (50 to 160 characters, shown in search results), a <code>&lt;link rel="canonical"&gt;</code> (the one true address), Open Graph tags (<code>og:title</code>, <code>og:description</code>, <code>og:image</code>) for link previews, a favicon, and one <code>&lt;h1&gt;</code> in the body. <strong>Structured data</strong> (JSON-LD in a <code>&lt;script type="application/ld+json"&gt;</code>) tells search engines what the page is, for example an article or a product. Check the result with the browser's developer tools.</p>`,
tr:r`Complete the head of this blog post page so it passes every check below.`,
c:r`
<!DOCTYPE html>
<html lang="en">
<head>
  <title>Post</title>
</head>
<body>
  <h1>Learning to code in 12 months</h1>
  <p>A realistic plan, week by week.</p>
</body>
</html>
`,
q:['What is the <code>canonical</code> link for?',['It makes the page load faster','It tells search engines which address is the main one when the same page has several','It sets the page language'],1,'It stops duplicate-content problems, for example when a page is reachable with and without tracking parameters.'],
sol:r`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Learning to code in 12 months | Zero to Dev</title>
  <meta name="description" content="A realistic week-by-week plan for going from absolute beginner to your first developer job in twelve months.">
  <link rel="canonical" href="https://example.com/learn-to-code">
  <link rel="icon" href="data:,">
  <meta property="og:title" content="Learning to code in 12 months">
  <meta property="og:description" content="A realistic week-by-week plan from beginner to first job.">
  <meta property="og:image" content="https://example.com/cover.png">
  <script type="application/ld+json">
    {"@context": "https://schema.org", "@type": "Article", "headline": "Learning to code in 12 months"}
  <~/script>
</head>
<body>
  <h1>Learning to code in 12 months</h1>
  <p>A realistic plan, week by week.</p>
</body>
</html>
`,
ck:[],
dom:[['has a charset meta','return !!document.querySelector("meta[charset]")'],
['has the viewport meta with width=device-width','const m=document.querySelector(\'meta[name="viewport"]\');return !!m&&/width\\s*=\\s*device-width/.test(m.content)'],
['the title is 10 to 60 characters','const n=document.title.trim().length;return n>=10&&n<=60'],
['the description is 50 to 160 characters','const m=document.querySelector(\'meta[name="description"]\');const n=m?m.content.trim().length:0;return n>=50&&n<=160'],
['has a canonical link with an https address','const l=document.querySelector(\'link[rel="canonical"]\');return !!l&&/^https:\\/\\//.test(l.getAttribute("href")||"")'],
['has og:title, og:description and og:image','return ["og:title","og:description","og:image"].every(p=>{const m=document.querySelector(\'meta[property="\'+p+\'"]\');return m&&m.content.trim().length>0})'],
['has a favicon link','return !!document.querySelector(\'link[rel~="icon"]\')'],
['has valid JSON-LD structured data with an @type','const s=document.querySelector(\'script[type="application/ld+json"]\');if(!s)return false;try{return !!JSON.parse(s.textContent)["@type"]}catch(e){return false}'],
['has exactly one h1','return document.querySelectorAll("h1").length===1']],
hint:'Inside <head>: <meta charset="utf-8">, <meta name="viewport" content="width=device-width, initial-scale=1">, a longer <title>, <meta name="description" content="...50 to 160 characters...">, <link rel="canonical" href="https://...">, <link rel="icon" href="data:,">, three og: meta tags with property= and content=, and a JSON-LD script.',
build:'Write the head for your own portfolio page, then paste its address into a link-preview checker once it is online.'});

/* ---------- Java (run with the real JDK in the desktop app) ---------- */
X({id:'jvx1',lv:'b',t:'Strings, StringBuilder and text blocks',file:'Main.java',
x:r`<p><code>String</code> is immutable: methods like <code>trim()</code>, <code>toUpperCase()</code> and <code>replace()</code> return a <em>new</em> string. Compare strings with <code>equals</code>, never <code>==</code> (that compares object identity). Useful methods: <code>length</code>, <code>charAt</code>, <code>substring</code>, <code>indexOf</code>, <code>contains</code>, <code>split</code>, <code>String.join</code>, <code>repeat</code>, <code>String.format</code>. When you build text in a loop use <code>StringBuilder</code> (appending to a String in a loop creates many temporary objects). A <strong>text block</strong> (<code>"""</code>) is a multi-line string. In a Java string a regex backslash is written twice: <code>"\\s+"</code> means "one or more whitespace".</p>`,
tr:r`Add four <code>static</code> methods to <code>Main</code>: <code>reverseWords(String)</code>, <code>isPalindrome(String)</code> (ignore case and non-alphanumerics), <code>countVowels(String)</code> and <code>capitalize(String)</code> ("hello wORLD" gives "Hello World").`,
c:r`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        String s = "  Hello, Java  ";
        System.out.println("[" + s.trim() + "] " + s.length() + " " + s.trim().length());
        System.out.println("hello".toUpperCase() + " " + "a,b,,c".split(",").length);
        System.out.println(String.join("-", "a", "b", "c") + " " + "abc".contains("bc") + " " + "abc".indexOf('c'));
        System.out.println("apple".compareTo("banana") < 0);
        System.out.println("a".equals("a") + " " + "Java".charAt(2) + " " + "x".repeat(3));

        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 3; i++) sb.append(i).append(i < 3 ? "," : "");
        System.out.println(sb.reverse());

        String block = """
            Line one
              indented
            """;
        System.out.print(block);
        System.out.println(String.format(Locale.ROOT, "%-6s|%6.2f|%04d", "ab", 3.14159, 42));
    }
}
`,
o:r`
[Hello, Java] 15 11
HELLO 4
a-b-c true 2
true
true v xxx
3,2,1
Line one
  indented
ab    |  3.14|0042
`,
q:['Why compare strings with <code>equals</code> and not <code>==</code>?',['== is slower','== compares whether both variables point at the same object, not whether the text is equal','equals only works on numbers'],1,'Two equal strings can be different objects, so <code>==</code> may be false.'],
sol:r`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        String s = "  Hello, Java  ";
        System.out.println("[" + s.trim() + "] " + s.length() + " " + s.trim().length());
        System.out.println("hello".toUpperCase() + " " + "a,b,,c".split(",").length);
        System.out.println(String.join("-", "a", "b", "c") + " " + "abc".contains("bc") + " " + "abc".indexOf('c'));
        System.out.println("apple".compareTo("banana") < 0);
        System.out.println("a".equals("a") + " " + "Java".charAt(2) + " " + "x".repeat(3));

        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 3; i++) sb.append(i).append(i < 3 ? "," : "");
        System.out.println(sb.reverse());

        String block = """
            Line one
              indented
            """;
        System.out.print(block);
        System.out.println(String.format(Locale.ROOT, "%-6s|%6.2f|%04d", "ab", 3.14159, 42));
    }

    static String reverseWords(String s) {
        String t = s.trim();
        if (t.isEmpty()) return "";
        String[] parts = t.split("\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = parts.length - 1; i >= 0; i--) {
            sb.append(parts[i]);
            if (i > 0) sb.append(' ');
        }
        return sb.toString();
    }

    static boolean isPalindrome(String s) {
        String clean = s.toLowerCase().replaceAll("[^a-z0-9]", "");
        return new StringBuilder(clean).reverse().toString().equals(clean);
    }

    static int countVowels(String s) {
        int n = 0;
        for (char c : s.toLowerCase().toCharArray()) if ("aeiou".indexOf(c) >= 0) n++;
        return n;
    }

    static String capitalize(String s) {
        StringBuilder sb = new StringBuilder();
        for (String w : s.trim().split("\\s+")) {
            if (w.isEmpty()) continue;
            if (sb.length() > 0) sb.append(' ');
            sb.append(Character.toUpperCase(w.charAt(0))).append(w.substring(1).toLowerCase());
        }
        return sb.toString();
    }
}
`,
ck:[['defines the four static methods with String parameters',c=>/static\s+String\s+reverseWords\s*\(\s*String\s+\w+\s*\)/.test(c)&&/static\s+boolean\s+isPalindrome\s*\(\s*String\s+\w+\s*\)/.test(c)&&/static\s+int\s+countVowels\s*\(\s*String\s+\w+\s*\)/.test(c)&&/static\s+String\s+capitalize\s*\(\s*String\s+\w+\s*\)/.test(c)],['uses StringBuilder, split or replaceAll in your new code',/StringBuilder|\.split\s*\(|replaceAll/,'n']],
test:r`
t("reverseWords reverses a sentence", () -> Main.reverseWords("hello big world"), "world big hello");
t("reverseWords ignores extra spaces", () -> Main.reverseWords("  a   b "), "b a");
t("reverseWords of an empty string", () -> Main.reverseWords(""), "");
t("isPalindrome ignores case and punctuation", () -> Main.isPalindrome("A man, a plan, a canal: Panama"), true);
t("isPalindrome says no to hello", () -> Main.isPalindrome("hello"), false);
t("an empty string is a palindrome", () -> Main.isPalindrome(""), true);
t("countVowels counts three in Banana", () -> Main.countVowels("Banana"), 3);
t("countVowels of rhythm is 0", () -> Main.countVowels("rhythm"), 0);
t("capitalize fixes mixed case", () -> Main.capitalize("hello wORLD"), "Hello World");
t("capitalize of an empty string", () -> Main.capitalize(""), "");`,
hint:'reverseWords: trim, split on "\\\\s+", then loop backwards with a StringBuilder. isPalindrome: lower-case, remove everything except a-z and 0-9, compare with the reversed text. capitalize: split into words, upper-case the first letter, lower-case the rest.',
build:'Write the four methods. Run Main, then call each method from main with your own text.'});

X({id:'jvx2',lv:'b',t:'Numbers, parsing and Scanner',file:'Main.java',
x:r`<p>Turn text into numbers with <code>Integer.parseInt</code> and <code>Double.parseDouble</code>; they throw <code>NumberFormatException</code> on bad input, so catch it when the text comes from a user. Watch the traps: <code>int</code> overflows silently (<code>Integer.MAX_VALUE + 1</code> becomes a huge negative number), <code>%</code> can be negative (<code>Math.floorMod</code> never is), and <code>Math.round(-2.5)</code> rounds toward positive infinity. <code>Scanner</code> reads tokens from the keyboard (<code>new Scanner(System.in)</code>), from a file or from a String: <code>hasNextInt()</code> peeks, <code>nextInt()</code> reads. <code>Scanner</code> and <code>printf</code> use the computer's language for decimals (a German computer expects <code>5,5</code> and prints <code>3,14</code>), so pass <code>Locale.ROOT</code> when the format must be fixed.</p>`,
tr:r`Add <code>parseIntOr(String, int)</code> (fallback on bad input, trims spaces), <code>sumTokens(String)</code> (sum every integer token with a Scanner, skip other words), <code>average(int[])</code> (0.0 for an empty array) and <code>gcd(int, int)</code>.`,
c:r`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(Integer.parseInt("42") + Integer.valueOf(8) + " " + Double.parseDouble("2.5"));
        try {
            Integer.parseInt("4x2");
        } catch (NumberFormatException e) {
            System.out.println("bad number: " + e.getMessage());
        }
        System.out.println(Integer.MAX_VALUE + 1);
        System.out.println(Math.floorMod(-7, 3) + " " + (-7 % 3) + " " + Math.round(2.5) + " " + Math.round(-2.5));
        System.out.println(Integer.toBinaryString(10) + " " + Integer.toHexString(255) + " " + Long.MAX_VALUE);
        Scanner in = new Scanner("3 4\nhello 5.5").useLocale(Locale.ROOT);
        int a = in.nextInt(), b = in.nextInt();
        String w = in.next();
        double d = in.nextDouble();
        System.out.println(a + b + " " + w + " " + d);
    }
}
`,
o:r`
50 2.5
bad number: For input string: "4x2"
-2147483648
2 -1 3 -2
1010 ff 9223372036854775807
7 hello 5.5
`,
q:['What is <code>Integer.MAX_VALUE + 1</code> in Java?',['An exception','2147483648','-2147483648 (it wraps around)'],2,'Integer arithmetic overflows silently. Use <code>Math.addExact</code> if you want an exception instead.'],
sol:r`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(Integer.parseInt("42") + Integer.valueOf(8) + " " + Double.parseDouble("2.5"));
        try {
            Integer.parseInt("4x2");
        } catch (NumberFormatException e) {
            System.out.println("bad number: " + e.getMessage());
        }
        System.out.println(Integer.MAX_VALUE + 1);
        System.out.println(Math.floorMod(-7, 3) + " " + (-7 % 3) + " " + Math.round(2.5) + " " + Math.round(-2.5));
        System.out.println(Integer.toBinaryString(10) + " " + Integer.toHexString(255) + " " + Long.MAX_VALUE);
        Scanner in = new Scanner("3 4\nhello 5.5").useLocale(Locale.ROOT);
        int a = in.nextInt(), b = in.nextInt();
        String w = in.next();
        double d = in.nextDouble();
        System.out.println(a + b + " " + w + " " + d);
    }

    static int parseIntOr(String s, int fallback) {
        try {
            return Integer.parseInt(s.trim());
        } catch (NumberFormatException e) {
            return fallback;
        }
    }

    static int sumTokens(String text) {
        Scanner in = new Scanner(text).useLocale(Locale.ROOT);
        int total = 0;
        while (in.hasNext()) {
            if (in.hasNextInt()) total += in.nextInt();
            else in.next();
        }
        return total;
    }

    static double average(int[] xs) {
        if (xs.length == 0) return 0.0;
        long sum = 0;
        for (int x : xs) sum += x;
        return (double) sum / xs.length;
    }

    static int gcd(int a, int b) {
        return b == 0 ? Math.abs(a) : gcd(b, a % b);
    }
}
`,
ck:[['defines parseIntOr, sumTokens, average and gcd',c=>/static\s+int\s+parseIntOr\s*\(\s*String\s+\w+\s*,\s*int\s+\w+\s*\)/.test(c)&&/static\s+int\s+sumTokens\s*\(\s*String\s+\w+\s*\)/.test(c)&&/static\s+double\s+average\s*\(\s*int\s*\[\s*\]\s+\w+\s*\)/.test(c)&&/static\s+int\s+gcd\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*\)/.test(c)],['catches NumberFormatException and uses a Scanner in your new code',c=>/NumberFormatException/.test(c)&&/new\s+Scanner/.test(c),'n']],
test:r`
t("parseIntOr reads a number", () -> Main.parseIntOr("12", 0), 12);
t("parseIntOr trims spaces", () -> Main.parseIntOr(" 5 ", 0), 5);
t("parseIntOr falls back on bad input", () -> Main.parseIntOr("x", 7), 7);
t("parseIntOr falls back on empty input", () -> Main.parseIntOr("", 9), 9);
t("sumTokens adds the integers and skips words", () -> Main.sumTokens("3 4\nfive 5"), 12);
t("sumTokens of an empty string is 0", () -> Main.sumTokens(""), 0);
t("average of 2 and 4 is 3.0", () -> Main.average(new int[]{2, 4}), 3.0);
t("average of an empty array is 0.0", () -> Main.average(new int[]{}), 0.0);
t("average does not overflow", () -> Main.average(new int[]{2000000000, 2000000000}), 2000000000.0);
t("gcd of 12 and 18 is 6", () -> Main.gcd(12, 18), 6);
t("gcd of 7 and 0 is 7", () -> Main.gcd(7, 0), 7);`,
hint:'parseIntOr: try { return Integer.parseInt(s.trim()); } catch (NumberFormatException e) { return fallback; }. sumTokens: while (in.hasNext()) { if (in.hasNextInt()) total += in.nextInt(); else in.next(); }. average: add up in a long, divide as double. gcd: gcd(b, a % b) until b is 0.',
build:'Write the four methods. Try parseIntOr with the text "٣" and "1e3" and see what happens.'});

X({id:'jvx3',lv:'i',t:'Exceptions, custom exceptions and try-with-resources',file:'Main.java',
x:r`<p><strong>Checked</strong> exceptions (<code>extends Exception</code>) must be caught or declared with <code>throws</code>; <strong>unchecked</strong> ones (<code>extends RuntimeException</code>) need not be. Use unchecked exceptions for programming errors and invalid arguments, checked ones when the caller can realistically recover. <code>try-with-resources</code> closes anything that implements <code>AutoCloseable</code> automatically, in reverse order, even if an exception is thrown. <code>finally</code> always runs. Catch the most specific type first, and never swallow an exception silently.</p>`,
tr:r`Add a nested <code>static class ValidationException extends RuntimeException</code>, <code>parseAge(String)</code> (throws it with "age must be a number" or "age must be between 0 and 150") and <code>safeParse(String)</code> returning "ok:36" or "error:" plus the message.`,
c:r`
public class Main {
    static class InsufficientFundsException extends Exception {
        final int missing;
        InsufficientFundsException(int missing) {
            super("short by " + missing);
            this.missing = missing;
        }
    }

    static class Resource implements AutoCloseable {
        final String name;
        Resource(String name) { this.name = name; System.out.println("open " + name); }
        @Override public void close() { System.out.println("close " + name); }
    }

    static int withdraw(int balance, int amount) throws InsufficientFundsException {
        if (amount > balance) throw new InsufficientFundsException(amount - balance);
        return balance - amount;
    }

    public static void main(String[] args) {
        try (Resource a = new Resource("A"); Resource b = new Resource("B")) {
            System.out.println(withdraw(100, 30));
            System.out.println(withdraw(100, 130));
        } catch (InsufficientFundsException e) {
            System.out.println(e.getMessage() + " / " + e.missing);
        } finally {
            System.out.println("done");
        }
        try {
            Object o = "text";
            Integer i = (Integer) o;
        } catch (ClassCastException | NullPointerException e) {
            System.out.println("caught " + e.getClass().getSimpleName());
        }
    }
}
`,
o:r`
open A
open B
70
close B
close A
short by 30 / 30
done
caught ClassCastException
`,
q:['In a try-with-resources with resources A then B, which closes first?',['A','B','They close at the same time'],1,'Resources close in the reverse order of creation, before any catch block runs.'],
sol:r`
public class Main {
    static class InsufficientFundsException extends Exception {
        final int missing;
        InsufficientFundsException(int missing) {
            super("short by " + missing);
            this.missing = missing;
        }
    }

    static class Resource implements AutoCloseable {
        final String name;
        Resource(String name) { this.name = name; System.out.println("open " + name); }
        @Override public void close() { System.out.println("close " + name); }
    }

    static class ValidationException extends RuntimeException {
        ValidationException(String message) {
            super(message);
        }
    }

    static int withdraw(int balance, int amount) throws InsufficientFundsException {
        if (amount > balance) throw new InsufficientFundsException(amount - balance);
        return balance - amount;
    }

    static int parseAge(String s) {
        int n;
        try {
            n = Integer.parseInt(s.trim());
        } catch (NumberFormatException e) {
            throw new ValidationException("age must be a number");
        }
        if (n < 0 || n > 150) throw new ValidationException("age must be between 0 and 150");
        return n;
    }

    static String safeParse(String s) {
        try {
            return "ok:" + parseAge(s);
        } catch (ValidationException e) {
            return "error:" + e.getMessage();
        }
    }

    public static void main(String[] args) {
        try (Resource a = new Resource("A"); Resource b = new Resource("B")) {
            System.out.println(withdraw(100, 30));
            System.out.println(withdraw(100, 130));
        } catch (InsufficientFundsException e) {
            System.out.println(e.getMessage() + " / " + e.missing);
        } finally {
            System.out.println("done");
        }
        try {
            Object o = "text";
            Integer i = (Integer) o;
        } catch (ClassCastException | NullPointerException e) {
            System.out.println("caught " + e.getClass().getSimpleName());
        }
        System.out.println(safeParse("36") + " " + safeParse("abc"));
    }
}
`,
ck:[['defines ValidationException extending RuntimeException',/class\s+ValidationException\s+extends\s+RuntimeException/],['defines parseAge and safeParse',c=>/static\s+int\s+parseAge\s*\(\s*String/.test(c)&&/static\s+String\s+safeParse\s*\(\s*String/.test(c)],['throws and catches your exception in your new code',c=>/throw\s+new\s+ValidationException/.test(c)&&/catch\s*\(\s*(\w+\s*\|\s*)?ValidationException/.test(c),'n']],
test:r`
t("parseAge reads a valid age", () -> Main.parseAge("40"), 40);
t("safeParse of a valid age", () -> Main.safeParse("36"), "ok:36");
t("safeParse of text", () -> Main.safeParse("abc"), "error:age must be a number");
t("safeParse of a too-high age", () -> Main.safeParse("200"), "error:age must be between 0 and 150");
t("safeParse of a negative age", () -> Main.safeParse("-1"), "error:age must be between 0 and 150");
t("parseAge throws ValidationException", () -> { try { Main.parseAge("x"); return "no exception"; } catch (Main.ValidationException e) { return "ValidationException"; } }, "ValidationException");
t("ValidationException is unchecked", () -> new Main.ValidationException("m") instanceof RuntimeException, true);`,
hint:'ValidationException(String message) { super(message); }. In parseAge catch NumberFormatException and throw new ValidationException("age must be a number"); then check the range. safeParse wraps parseAge in try/catch (ValidationException e).',
build:'Write ValidationException, parseAge and safeParse. Call safeParse from main with four different inputs.'});

X({id:'jvx4',lv:'i',t:'Collections in practice: sorting, maps and immutability',file:'Main.java',
x:r`<p>Know the main interfaces: <code>List</code> (ordered, <code>ArrayList</code>), <code>Set</code> (unique, <code>HashSet</code>, <code>LinkedHashSet</code> keeps insertion order, <code>TreeSet</code> sorted), <code>Map</code> (<code>HashMap</code>, <code>TreeMap</code> sorted, <code>LinkedHashMap</code>) and <code>Deque</code> (<code>ArrayDeque</code> as a stack or queue). <code>Comparator.comparing(...).thenComparing(...).reversed()</code> builds sorts. <code>map.merge(key, 1, Integer::sum)</code> counts and <code>computeIfAbsent</code> groups. <code>List.of(...)</code> and <code>Map.of(...)</code> are <strong>immutable</strong>: changing them throws <code>UnsupportedOperationException</code>. Declare variables with the interface type (<code>List&lt;String&gt; x = new ArrayList&lt;&gt;()</code>).</p>`,
tr:r`Add <code>wordFreq(String)</code> (a sorted <code>TreeMap</code> of lower-case word counts; words are letters only), <code>topN(Map&lt;String,Integer&gt;, int)</code> (most frequent first, ties alphabetical) and the generic <code>distinct(List&lt;T&gt;)</code> that keeps the first occurrence of each item.`,
c:r`
import java.util.*;

public class Main {
    record Player(String name, int score, int age) {}

    public static void main(String[] args) {
        List<Player> ps = new ArrayList<>(List.of(
            new Player("Ada", 90, 36), new Player("Linus", 72, 55),
            new Player("Grace", 90, 85), new Player("Alan", 72, 41)));
        ps.sort(Comparator.comparingInt(Player::score).reversed().thenComparing(Player::name));
        for (Player p : ps) System.out.println(p.name() + " " + p.score());

        Map<Integer, List<String>> byScore = new TreeMap<>();
        for (Player p : ps) byScore.computeIfAbsent(p.score(), k -> new ArrayList<>()).add(p.name());
        System.out.println(byScore);

        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(1);
        stack.push(2);
        System.out.println(stack.pop() + " " + stack.peek());
        Set<String> seen = new LinkedHashSet<>(List.of("b", "a", "b", "c"));
        System.out.println(seen + " " + Collections.max(List.of(3, 9, 4)));
        List<Integer> nums = List.of(1, 2, 3);
        try {
            nums.add(4);
        } catch (UnsupportedOperationException e) {
            System.out.println("immutable");
        }
    }
}
`,
o:r`
Ada 90
Grace 90
Alan 72
Linus 72
{72=[Alan, Linus], 90=[Ada, Grace]}
2 1
[b, a, c] 9
immutable
`,
q:['What does <code>map.merge(word, 1, Integer::sum)</code> do?',['Adds 1 to the existing count, or stores 1 if the key is new','Always stores 1','Removes the word'],0,'It is the shortest way to count: the function only runs when the key already has a value.'],
sol:r`
import java.util.*;

public class Main {
    record Player(String name, int score, int age) {}

    public static void main(String[] args) {
        List<Player> ps = new ArrayList<>(List.of(
            new Player("Ada", 90, 36), new Player("Linus", 72, 55),
            new Player("Grace", 90, 85), new Player("Alan", 72, 41)));
        ps.sort(Comparator.comparingInt(Player::score).reversed().thenComparing(Player::name));
        for (Player p : ps) System.out.println(p.name() + " " + p.score());

        Map<Integer, List<String>> byScore = new TreeMap<>();
        for (Player p : ps) byScore.computeIfAbsent(p.score(), k -> new ArrayList<>()).add(p.name());
        System.out.println(byScore);

        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(1);
        stack.push(2);
        System.out.println(stack.pop() + " " + stack.peek());
        Set<String> seen = new LinkedHashSet<>(List.of("b", "a", "b", "c"));
        System.out.println(seen + " " + Collections.max(List.of(3, 9, 4)));
        List<Integer> nums = List.of(1, 2, 3);
        try {
            nums.add(4);
        } catch (UnsupportedOperationException e) {
            System.out.println("immutable");
        }
    }

    static Map<String, Integer> wordFreq(String text) {
        Map<String, Integer> freq = new TreeMap<>();
        for (String w : text.toLowerCase().split("[^a-z]+")) {
            if (!w.isEmpty()) freq.merge(w, 1, Integer::sum);
        }
        return freq;
    }

    static List<String> topN(Map<String, Integer> freq, int n) {
        List<Map.Entry<String, Integer>> entries = new ArrayList<>(freq.entrySet());
        entries.sort(Map.Entry.<String, Integer>comparingByValue().reversed().thenComparing(Map.Entry.comparingByKey()));
        List<String> out = new ArrayList<>();
        for (int i = 0; i < Math.min(n, entries.size()); i++) out.add(entries.get(i).getKey());
        return out;
    }

    static <T> List<T> distinct(List<T> items) {
        return new ArrayList<>(new LinkedHashSet<>(items));
    }
}
`,
ck:[['defines wordFreq, topN and a generic distinct',c=>/static\s+Map\s*<\s*String\s*,\s*Integer\s*>\s+wordFreq\s*\(\s*String/.test(c)&&/static\s+List\s*<\s*String\s*>\s+topN\s*\(/.test(c)&&/static\s+<\s*T\s*>\s+List\s*<\s*T\s*>\s+distinct\s*\(/.test(c)],['uses merge or getOrDefault, and a sorted structure in your new code',c=>/\.merge\s*\(|getOrDefault|computeIfAbsent/.test(c)&&/TreeMap|\.sort\s*\(|sorted\s*\(/.test(c),'n']],
test:r`
t("wordFreq counts and sorts the words", () -> Main.wordFreq("The cat. the hat!").toString(), "{cat=1, hat=1, the=2}");
t("wordFreq of an empty string is empty", () -> Main.wordFreq("").size(), 0);
t("topN lists the most frequent first, ties alphabetical", () -> Main.topN(Main.wordFreq("b a b a c"), 2), List.of("a", "b"));
t("topN with n larger than the map", () -> Main.topN(Main.wordFreq("x y"), 5), List.of("x", "y"));
t("topN puts the most frequent word first", () -> Main.topN(Main.wordFreq("z z z a b"), 1), List.of("z"));
t("distinct keeps the first occurrences in order", () -> Main.distinct(List.of(3, 1, 3, 2, 1)), List.of(3, 1, 2));
t("distinct of an empty list", () -> Main.distinct(List.<String>of()), List.<String>of());`,
hint:'wordFreq: split the lower-cased text on "[^a-z]+", skip empty words, freq.merge(w, 1, Integer::sum) into a TreeMap. topN: copy the entries into a list, sort by value descending then key, take the first n keys. distinct: new ArrayList<>(new LinkedHashSet<>(items)).',
build:'Write the three methods. Run wordFreq on the text of one of your README files.'});

X({id:'jvx5',lv:'i',t:'Lambdas, functional interfaces and Optional',file:'Main.java',
x:r`<p>A <strong>functional interface</strong> has one abstract method, so a lambda can implement it: <code>Function&lt;A,B&gt;</code> (A in, B out), <code>Predicate&lt;T&gt;</code> (true or false), <code>Supplier&lt;T&gt;</code> (nothing in, T out), <code>Consumer&lt;T&gt;</code>, <code>BiFunction</code>. <strong>Method references</strong> (<code>String::toUpperCase</code>, <code>Integer::sum</code>, <code>ArrayList::new</code>) are shorthand for simple lambdas. Functions compose: <code>f.andThen(g)</code> runs f then g. <code>Optional&lt;T&gt;</code> is a return type that says "there may be no value": use <code>map</code>, <code>orElse</code> and <code>ifPresent</code> instead of null checks, and never call <code>get()</code> without checking.</p>`,
tr:r`Add <code>repeat(Function&lt;T,T&gt;, int)</code> (apply a function n times; 0 times is the identity), <code>totalLength(List&lt;String&gt;, Predicate&lt;String&gt;)</code> and <code>firstEven(List&lt;Integer&gt;)</code> returning an <code>Optional&lt;Integer&gt;</code>.`,
c:r`
import java.util.*;
import java.util.function.*;

public class Main {
    static Optional<String> findUser(Map<Integer, String> db, int id) {
        return Optional.ofNullable(db.get(id));
    }

    public static void main(String[] args) {
        Function<Integer, Integer> twice = x -> x * 2;
        Function<Integer, Integer> plus3 = x -> x + 3;
        System.out.println(twice.andThen(plus3).apply(5) + " " + twice.compose(plus3).apply(5));
        Predicate<String> empty = String::isEmpty;
        BiFunction<Integer, Integer, Integer> add = Integer::sum;
        Supplier<List<String>> make = ArrayList::new;
        System.out.println(empty.negate().test("x") + " " + add.apply(2, 3) + " " + make.get());

        Map<Integer, String> db = Map.of(1, "ada");
        System.out.println(findUser(db, 1).map(String::toUpperCase).orElse("nobody"));
        System.out.println(findUser(db, 2).map(String::toUpperCase).orElse("nobody"));
        findUser(db, 1).ifPresent(u -> System.out.println("hello " + u));
    }
}
`,
o:r`
13 16
true 5 []
ADA
nobody
hello ada
`,
q:['What is the main reason to return <code>Optional&lt;User&gt;</code> instead of <code>null</code>?',['It is faster','The type tells every caller there may be no value, so they cannot forget to handle it','null is not allowed in Java'],1,'A <code>null</code> return hides that possibility until a NullPointerException.'],
sol:r`
import java.util.*;
import java.util.function.*;

public class Main {
    static Optional<String> findUser(Map<Integer, String> db, int id) {
        return Optional.ofNullable(db.get(id));
    }

    public static void main(String[] args) {
        Function<Integer, Integer> twice = x -> x * 2;
        Function<Integer, Integer> plus3 = x -> x + 3;
        System.out.println(twice.andThen(plus3).apply(5) + " " + twice.compose(plus3).apply(5));
        Predicate<String> empty = String::isEmpty;
        BiFunction<Integer, Integer, Integer> add = Integer::sum;
        Supplier<List<String>> make = ArrayList::new;
        System.out.println(empty.negate().test("x") + " " + add.apply(2, 3) + " " + make.get());

        Map<Integer, String> db = Map.of(1, "ada");
        System.out.println(findUser(db, 1).map(String::toUpperCase).orElse("nobody"));
        System.out.println(findUser(db, 2).map(String::toUpperCase).orElse("nobody"));
        findUser(db, 1).ifPresent(u -> System.out.println("hello " + u));
    }

    static <T> Function<T, T> repeat(Function<T, T> f, int times) {
        Function<T, T> result = Function.identity();
        for (int i = 0; i < times; i++) result = result.andThen(f);
        return result;
    }

    static int totalLength(List<String> words, Predicate<String> keep) {
        int total = 0;
        for (String w : words) if (keep.test(w)) total += w.length();
        return total;
    }

    static Optional<Integer> firstEven(List<Integer> xs) {
        for (int x : xs) if (x % 2 == 0) return Optional.of(x);
        return Optional.empty();
    }
}
`,
ck:[['defines repeat, totalLength and firstEven',c=>/static\s+<\s*T\s*>\s+Function\s*<\s*T\s*,\s*T\s*>\s+repeat\s*\(/.test(c)&&/static\s+int\s+totalLength\s*\(\s*List\s*<\s*String\s*>\s+\w+\s*,\s*Predicate\s*<\s*String\s*>/.test(c)&&/static\s+Optional\s*<\s*Integer\s*>\s+firstEven\s*\(/.test(c)],['uses andThen or Function.identity, test and Optional.of in your new code',c=>/andThen|identity/.test(c)&&/\.test\s*\(/.test(c)&&/Optional\.(of|empty)/.test(c),'n']],
test:r`
t("repeat applies the function three times", () -> Main.<Integer>repeat(x -> x * 2, 3).apply(1), 8);
t("repeat zero times is the identity", () -> Main.<Integer>repeat(x -> x * 2, 0).apply(5), 5);
t("repeat works on strings", () -> Main.<String>repeat(s -> s + "!", 2).apply("hi"), "hi!!");
t("totalLength with a predicate", () -> Main.totalLength(List.of("a", "bb", "ccc"), s -> s.length() > 1), 5);
t("totalLength of nothing", () -> Main.totalLength(List.of(), s -> true), 0);
t("firstEven finds the first even number", () -> Main.firstEven(List.of(1, 3, 4, 6)), Optional.of(4));
t("firstEven is empty when there is none", () -> Main.firstEven(List.of(1, 3)), Optional.empty());`,
hint:'repeat: start with Function.identity() and loop times, result = result.andThen(f). totalLength: loop and add the length when keep.test(word) is true. firstEven: loop; return Optional.of(x) for the first even x, Optional.empty() at the end.',
build:'Write the three methods. Rewrite totalLength with a stream afterwards and compare.'});

X({id:'jvx6',lv:'i',t:'Dates and times with java.time',file:'Main.java',
x:r`<p>Forget the old <code>Date</code> and <code>Calendar</code>. <code>java.time</code> has immutable types: <code>LocalDate</code> (a day), <code>LocalDateTime</code>, <code>Instant</code> (a moment on the timeline), <code>ZonedDateTime</code>, <code>Duration</code> (hours and minutes between moments), <code>Period</code> (years, months, days between dates). <code>plusDays</code> returns a new date. <code>ChronoUnit.DAYS.between(a, b)</code> counts units. <code>DateTimeFormatter.ofPattern("dd.MM.yyyy")</code> formats; <strong>always pass a <code>Locale</code></strong> for day and month names, or the result depends on the computer's language setting.</p>`,
tr:r`Add <code>daysBetween(String, String)</code> (ISO dates, returns <code>long</code>), <code>addWorkdays(String, int)</code> (skips Saturday and Sunday), <code>format(String, String)</code> (English names via <code>Locale.ENGLISH</code>) and <code>isWeekend(String)</code>.`,
c:r`
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        LocalDate d = LocalDate.of(2026, 3, 14);
        System.out.println(d + " " + d.getDayOfWeek() + " " + d.plusDays(30) + " " + d.isLeapYear());
        System.out.println(ChronoUnit.DAYS.between(d, LocalDate.of(2026, 12, 24)));
        System.out.println(d.format(DateTimeFormatter.ofPattern("dd.MM.yyyy")));
        System.out.println(LocalDate.parse("2026-02-28").plusDays(1));
        LocalDateTime t = LocalDateTime.of(2026, 1, 1, 9, 30);
        System.out.println(Duration.between(t, t.plusHours(5).plusMinutes(15)));
        System.out.println(Period.between(LocalDate.of(2000, 1, 15), d));
        System.out.println(ZonedDateTime.of(t, ZoneId.of("UTC")).toInstant());
    }
}
`,
o:r`
2026-03-14 SATURDAY 2026-04-13 false
285
14.03.2026
2026-03-01
PT5H15M
P26Y1M27D
2026-01-01T09:30:00Z
`,
q:['Why pass <code>Locale.ENGLISH</code> to <code>DateTimeFormatter.ofPattern("EEEE")</code>?',['Otherwise the day name uses the computer\'s language, so output differs between machines','It makes formatting faster','EEEE only works with Locale'],0,'Without a locale Java uses the default one, so the same program prints "Saturday" on one machine and "Samstag" on another.'],
sol:r`
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        LocalDate d = LocalDate.of(2026, 3, 14);
        System.out.println(d + " " + d.getDayOfWeek() + " " + d.plusDays(30) + " " + d.isLeapYear());
        System.out.println(ChronoUnit.DAYS.between(d, LocalDate.of(2026, 12, 24)));
        System.out.println(d.format(DateTimeFormatter.ofPattern("dd.MM.yyyy")));
        System.out.println(LocalDate.parse("2026-02-28").plusDays(1));
        LocalDateTime t = LocalDateTime.of(2026, 1, 1, 9, 30);
        System.out.println(Duration.between(t, t.plusHours(5).plusMinutes(15)));
        System.out.println(Period.between(LocalDate.of(2000, 1, 15), d));
        System.out.println(ZonedDateTime.of(t, ZoneId.of("UTC")).toInstant());
    }

    static long daysBetween(String a, String b) {
        return ChronoUnit.DAYS.between(LocalDate.parse(a), LocalDate.parse(b));
    }

    static String addWorkdays(String iso, int n) {
        LocalDate d = LocalDate.parse(iso);
        while (n > 0) {
            d = d.plusDays(1);
            if (!isWeekend(d.toString())) n--;
        }
        return d.toString();
    }

    static String format(String iso, String pattern) {
        return LocalDate.parse(iso).format(DateTimeFormatter.ofPattern(pattern, Locale.ENGLISH));
    }

    static boolean isWeekend(String iso) {
        DayOfWeek day = LocalDate.parse(iso).getDayOfWeek();
        return day == DayOfWeek.SATURDAY || day == DayOfWeek.SUNDAY;
    }
}
`,
ck:[['defines daysBetween, addWorkdays, format and isWeekend',c=>/static\s+long\s+daysBetween\s*\(\s*String\s+\w+\s*,\s*String/.test(c)&&/static\s+String\s+addWorkdays\s*\(\s*String\s+\w+\s*,\s*int/.test(c)&&/static\s+String\s+format\s*\(\s*String\s+\w+\s*,\s*String/.test(c)&&/static\s+boolean\s+isWeekend\s*\(\s*String/.test(c)],['uses LocalDate.parse and Locale in your new code',c=>/LocalDate\.parse/.test(c)&&/Locale\./.test(c),'n']],
test:r`
t("daysBetween across a month", () -> Main.daysBetween("2026-01-01", "2026-01-31"), 30L);
t("daysBetween can be negative", () -> Main.daysBetween("2026-03-01", "2026-02-01"), -28L);
t("daysBetween across a leap day", () -> Main.daysBetween("2028-02-28", "2028-03-01"), 2L);
t("a Friday plus 1 workday is Monday", () -> Main.addWorkdays("2026-03-13", 1), "2026-03-16");
t("a Monday plus 5 workdays is next Monday", () -> Main.addWorkdays("2026-03-09", 5), "2026-03-16");
t("0 workdays changes nothing", () -> Main.addWorkdays("2026-03-13", 0), "2026-03-13");
t("format uses English names", () -> Main.format("2026-03-14", "EEEE, d MMMM yyyy"), "Saturday, 14 March 2026");
t("format with a numeric pattern", () -> Main.format("2026-03-14", "dd.MM.yyyy"), "14.03.2026");
t("Saturday is a weekend", () -> Main.isWeekend("2026-03-14"), true);
t("Monday is not a weekend", () -> Main.isWeekend("2026-03-16"), false);`,
hint:'daysBetween: ChronoUnit.DAYS.between(LocalDate.parse(a), LocalDate.parse(b)). addWorkdays: loop, plusDays(1) and only count the day if it is not a Saturday or Sunday. format: DateTimeFormatter.ofPattern(pattern, Locale.ENGLISH).',
build:'Write the four methods and compute how many days remain until your next birthday.'});

X({id:'jvx7',lv:'a',t:'Concurrency tools: CompletableFuture, atomics and ConcurrentHashMap',file:'Main.java',
x:r`<p>Plain threads and <code>synchronized</code> are the low level. The toolbox above them: an <strong><code>ExecutorService</code></strong> (a pool of worker threads), <strong><code>CompletableFuture</code></strong> (<code>supplyAsync</code> starts work in the background; <code>thenApply</code>, <code>thenCombine</code> chain and join results; <code>join()</code> waits), <strong>atomic classes</strong> like <code>AtomicInteger</code> (a counter that is safe to change from many threads) and <strong><code>ConcurrentHashMap</code></strong> (a map safe for many threads; <code>merge</code> is atomic). A normal <code>HashMap</code> or <code>int</code> counter shared by threads gives wrong answers randomly (a <em>race condition</em>). Always shut a pool down, or the program never exits.</p>`,
tr:r`Add <code>parallelSum(List&lt;Integer&gt;, int parts)</code> (split into <code>parts</code> chunks, sum each in a <code>CompletableFuture</code>, add the results) and <code>countParallel(List&lt;String&gt;)</code> (count words from several threads with a <code>ConcurrentHashMap</code> and return a sorted <code>TreeMap</code>). Do not let either method throw a checked exception.`,
c:r`
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public class Main {
    public static void main(String[] args) throws Exception {
        CompletableFuture<Integer> a = CompletableFuture.supplyAsync(() -> 20);
        CompletableFuture<Integer> b = CompletableFuture.supplyAsync(() -> 22);
        System.out.println(a.thenCombine(b, Integer::sum).get());
        System.out.println(CompletableFuture.supplyAsync(() -> "x").thenApply(String::toUpperCase).join());

        AtomicInteger counter = new AtomicInteger();
        ExecutorService pool = Executors.newFixedThreadPool(4);
        List<Future<?>> fs = new ArrayList<>();
        for (int i = 0; i < 4; i++) {
            fs.add(pool.submit(() -> {
                for (int j = 0; j < 1000; j++) counter.incrementAndGet();
            }));
        }
        for (Future<?> f : fs) f.get();
        pool.shutdown();
        System.out.println(counter.get());

        ConcurrentHashMap<String, Integer> hits = new ConcurrentHashMap<>();
        hits.merge("a", 1, Integer::sum);
        hits.merge("a", 1, Integer::sum);
        System.out.println(hits);
    }
}
`,
o:r`
42
X
4000
{a=2}
`,
q:['Why use <code>AtomicInteger</code> instead of a plain <code>int</code> shared by threads?',['It uses less memory','Increments from several threads cannot overwrite each other','int cannot be shared'],1,'<code>count++</code> is read, add, write. Two threads can read the same value and lose an update; an atomic does it in one step.'],
sol:r`
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public class Main {
    public static void main(String[] args) throws Exception {
        CompletableFuture<Integer> a = CompletableFuture.supplyAsync(() -> 20);
        CompletableFuture<Integer> b = CompletableFuture.supplyAsync(() -> 22);
        System.out.println(a.thenCombine(b, Integer::sum).get());
        System.out.println(CompletableFuture.supplyAsync(() -> "x").thenApply(String::toUpperCase).join());

        AtomicInteger counter = new AtomicInteger();
        ExecutorService pool = Executors.newFixedThreadPool(4);
        List<Future<?>> fs = new ArrayList<>();
        for (int i = 0; i < 4; i++) {
            fs.add(pool.submit(() -> {
                for (int j = 0; j < 1000; j++) counter.incrementAndGet();
            }));
        }
        for (Future<?> f : fs) f.get();
        pool.shutdown();
        System.out.println(counter.get());

        ConcurrentHashMap<String, Integer> hits = new ConcurrentHashMap<>();
        hits.merge("a", 1, Integer::sum);
        hits.merge("a", 1, Integer::sum);
        System.out.println(hits);
    }

    static int parallelSum(List<Integer> xs, int parts) {
        if (xs.isEmpty()) return 0;
        int size = (xs.size() + parts - 1) / parts;
        List<CompletableFuture<Integer>> futures = new ArrayList<>();
        for (int i = 0; i < xs.size(); i += size) {
            List<Integer> chunk = xs.subList(i, Math.min(i + size, xs.size()));
            futures.add(CompletableFuture.supplyAsync(() -> chunk.stream().mapToInt(Integer::intValue).sum()));
        }
        int total = 0;
        for (CompletableFuture<Integer> f : futures) total += f.join();
        return total;
    }

    static Map<String, Integer> countParallel(List<String> words) {
        ConcurrentHashMap<String, Integer> counts = new ConcurrentHashMap<>();
        ExecutorService pool = Executors.newFixedThreadPool(4);
        try {
            List<Future<?>> fs = new ArrayList<>();
            for (String w : words) fs.add(pool.submit(() -> counts.merge(w, 1, Integer::sum)));
            for (Future<?> f : fs) f.get();
        } catch (InterruptedException | ExecutionException e) {
            throw new RuntimeException(e);
        } finally {
            pool.shutdown();
        }
        return new TreeMap<>(counts);
    }
}
`,
ck:[['defines parallelSum and countParallel',c=>/static\s+int\s+parallelSum\s*\(\s*List\s*<\s*Integer\s*>\s+\w+\s*,\s*int\s+\w+\s*\)/.test(c)&&/static\s+Map\s*<\s*String\s*,\s*Integer\s*>\s+countParallel\s*\(\s*List\s*<\s*String\s*>/.test(c)],['uses CompletableFuture and ConcurrentHashMap in your new code',c=>/CompletableFuture/.test(c)&&/ConcurrentHashMap/.test(c),'n'],['shuts the pool down',/shutdown\s*\(/,'n']],
test:r`
t("parallelSum adds 1 to 100", () -> Main.parallelSum(java.util.stream.IntStream.rangeClosed(1, 100).boxed().toList(), 4), 5050);
t("parallelSum with more parts than items", () -> Main.parallelSum(List.of(1, 2, 3), 10), 6);
t("parallelSum of an empty list", () -> Main.parallelSum(List.of(), 4), 0);
t("countParallel counts words", () -> Main.countParallel(List.of("a", "b", "a", "c", "a")).toString(), "{a=3, b=1, c=1}");
t("countParallel is correct for many words", () -> Main.countParallel(Collections.nCopies(5000, "x")).toString(), "{x=5000}");`,
hint:'parallelSum: chunk size = (n + parts - 1) / parts; for each chunk CompletableFuture.supplyAsync(() -> sum of the chunk); then add up future.join() results. countParallel: submit one task per word that calls counts.merge(w, 1, Integer::sum), wait for all futures, shut the pool down, and return new TreeMap<>(counts).',
build:'Write both methods. Then replace the ConcurrentHashMap with a plain HashMap and watch the counts go wrong.'});

X({id:'jvx8',lv:'a',t:'Files and paths with java.nio.file',file:'Main.java',
x:r`<p><code>java.nio.file</code> is the modern way to work with files. A <code>Path</code> describes a location (<code>dir.resolve("a.txt")</code> adds a name, <code>getFileName()</code> and <code>getParent()</code> take it apart). <code>Files</code> has one-line helpers: <code>readString</code>, <code>readAllLines</code>, <code>writeString</code>, <code>write</code>, <code>exists</code>, <code>size</code>, <code>list</code>, <code>createTempDirectory</code>, <code>delete</code>. Most of them throw the <em>checked</em> <code>IOException</code>: catch it, or wrap it in an <code>UncheckedIOException</code> to keep your own method signatures clean. Streams from <code>Files.list</code> hold an open directory: close them with try-with-resources.</p>`,
tr:r`Add <code>countLines(Path)</code>, <code>listByExtension(Path dir, String ext)</code> (sorted list of paths whose name ends with <code>ext</code>) and <code>writeLines(Path, List&lt;String&gt;)</code> (every line ends with "\n"). Wrap <code>IOException</code> in <code>UncheckedIOException</code>.`,
c:r`
import java.io.*;
import java.nio.file.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        Path dir = Files.createTempDirectory("z2d");
        Path file = dir.resolve("notes.txt");
        Files.writeString(file, "one\ntwo\nthree\n");
        Files.writeString(file, "four\n", StandardOpenOption.APPEND);
        List<String> lines = Files.readAllLines(file);
        System.out.println(lines + " " + Files.size(file) + " " + Files.exists(file));
        System.out.println(file.getFileName() + " " + file.getParent().equals(dir));
        try (var stream = Files.list(dir)) {
            System.out.println(stream.count());
        }
        Files.delete(file);
        System.out.println(Files.notExists(file));
        try {
            Files.readString(dir.resolve("missing.txt"));
        } catch (NoSuchFileException e) {
            System.out.println("missing: " + e.getFile().endsWith("missing.txt"));
        }
        Files.delete(dir);
    }
}
`,
o:r`
[one, two, three, four] 19 true
notes.txt true
1
true
missing: true
`,
q:['Why use try-with-resources around <code>Files.list(dir)</code>?',['The stream holds the directory open and must be closed','It makes the list sorted','list returns null otherwise'],0,'Streams backed by files or directories must be closed, or the handle stays open.'],
sol:r`
import java.io.*;
import java.nio.file.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        Path dir = Files.createTempDirectory("z2d");
        Path file = dir.resolve("notes.txt");
        Files.writeString(file, "one\ntwo\nthree\n");
        Files.writeString(file, "four\n", StandardOpenOption.APPEND);
        List<String> lines = Files.readAllLines(file);
        System.out.println(lines + " " + Files.size(file) + " " + Files.exists(file));
        System.out.println(file.getFileName() + " " + file.getParent().equals(dir));
        try (var stream = Files.list(dir)) {
            System.out.println(stream.count());
        }
        Files.delete(file);
        System.out.println(Files.notExists(file));
        try {
            Files.readString(dir.resolve("missing.txt"));
        } catch (NoSuchFileException e) {
            System.out.println("missing: " + e.getFile().endsWith("missing.txt"));
        }
        Files.delete(dir);
    }

    static int countLines(Path p) {
        try {
            return Files.readAllLines(p).size();
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    static List<Path> listByExtension(Path dir, String ext) {
        try (var stream = Files.list(dir)) {
            return stream.filter(p -> p.getFileName().toString().endsWith(ext)).sorted().toList();
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    static void writeLines(Path p, List<String> lines) {
        try {
            Files.writeString(p, String.join("\n", lines) + "\n");
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }
}
`,
ck:[['defines countLines, listByExtension and writeLines',c=>/static\s+int\s+countLines\s*\(\s*Path\s+\w+\s*\)/.test(c)&&/static\s+List\s*<\s*Path\s*>\s+listByExtension\s*\(\s*Path\s+\w+\s*,\s*String\s+\w+\s*\)/.test(c)&&/static\s+void\s+writeLines\s*\(\s*Path\s+\w+\s*,\s*List\s*<\s*String\s*>/.test(c)],['wraps IOException in UncheckedIOException',c=>/catch\s*\(\s*IOException/.test(c)&&/UncheckedIOException/.test(c),'n'],['uses Files helpers in your new code',/Files\.(readAllLines|readString|writeString|write|list)/,'n']],
test:r`
java.nio.file.Path d = java.nio.file.Files.createTempDirectory("z2dt");
java.nio.file.Files.writeString(d.resolve("a.txt"), "x\ny\nz");
java.nio.file.Files.writeString(d.resolve("b.md"), "");
java.nio.file.Files.writeString(d.resolve("c.txt"), "");
t("countLines counts 3 lines without a final newline", () -> Main.countLines(d.resolve("a.txt")), 3);
t("countLines of an empty file is 0", () -> Main.countLines(d.resolve("c.txt")), 0);
t("listByExtension returns sorted names with that extension", () -> Main.listByExtension(d, ".txt").stream().map(p -> p.getFileName().toString()).toList(), List.of("a.txt", "c.txt"));
t("writeLines then countLines", () -> { Main.writeLines(d.resolve("o.txt"), List.of("p", "q")); return Main.countLines(d.resolve("o.txt")); }, 2);
t("writeLines ends every line with a newline", () -> { try { return java.nio.file.Files.readString(d.resolve("o.txt")); } catch (java.io.IOException e) { return "io error"; } }, "p\nq\n");
t("a missing file raises UncheckedIOException", () -> { try { Main.countLines(d.resolve("nope.txt")); return "no exception"; } catch (java.io.UncheckedIOException e) { return "UncheckedIOException"; } }, "UncheckedIOException");`,
hint:'countLines: Files.readAllLines(p).size() inside try/catch (IOException e) { throw new UncheckedIOException(e); }. listByExtension: try (var stream = Files.list(dir)) { return stream.filter(...endsWith(ext)).sorted().toList(); }. writeLines: Files.writeString(p, String.join("\\n", lines) + "\\n").',
build:'Write the three methods. Use listByExtension on a real folder of yours.'});

X({id:'jvx9',lv:'a',t:'Maven, dependencies and JUnit',nocode:true,
x:r`<p>Real Java projects are built with <strong>Maven</strong> or <strong>Gradle</strong>. They download libraries, compile, run tests and package the result. With Maven, a <code>pom.xml</code> describes the project; a dependency is a few lines (<code>groupId</code>, <code>artifactId</code>, <code>version</code>, <code>scope</code>). Source goes in <code>src/main/java</code>, tests in <code>src/test/java</code>. <strong>JUnit 5</strong> is the standard test library: a method marked <code>@Test</code> passes unless it throws; <code>assertEquals(expected, actual)</code> and <code>assertThrows</code> check results. Commands: <code>mvn compile</code>, <code>mvn test</code>, <code>mvn package</code>. Libraries you will meet next: <strong>Spring Boot</strong> (web apps), <strong>Jackson</strong> (JSON), <strong>Mockito</strong> (test doubles), <strong>SLF4J</strong> (logging).</p><p>Try it: install Maven (or use the Maven wrapper), create a project with one class and one JUnit test, run <code>mvn test</code> and read the result.</p>`,
tr:'',c:'',
q:['Where does Maven expect your test classes?',['src/main/java','src/test/java','test.java in the root folder'],1,'<code>src/main/java</code> holds the program, <code>src/test/java</code> the tests. Maven runs the tests during <code>mvn test</code> and <code>mvn package</code>.'],
ck:[['shows Maven or Gradle being used (mvn or gradle)',/\bmvn\b|\bgradle\b|Apache Maven/i],['shows the tests running (Tests run: ...)',/Tests run:\s*\d+|tests? completed|BUILD/i],['shows a successful build (BUILD SUCCESS or BUILD SUCCESSFUL)',/BUILD SUCCESS/i],['has at least 6 lines of real terminal text',c=>c.split('\n').filter(s=>s.trim()).length>=6]],
proof:'Paste what your terminal printed (no screenshots). Include the mvn test command and its result with "Tests run" and "BUILD SUCCESS".',
hint:'Create a folder with pom.xml (add the junit-jupiter dependency and the surefire plugin), src/main/java/App.java and src/test/java/AppTest.java with one @Test, then run mvn test. Copy the terminal text into the box.',
build:'Create a Maven project with one JUnit test, run mvn test, and paste the terminal text.'});
