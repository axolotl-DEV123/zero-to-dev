// Turns ../src/zero-to-dev.html into web/index.html for the desktop app. The source page stays untouched.
const fs = require('fs');
const path = require('path');
const at = (...p) => path.join(__dirname, ...p);

let html = fs.readFileSync(at('..', 'src', 'zero-to-dev.html'), 'utf8').replace(/\r\n/g, '\n');
function swap(from, to) {
  const next = html.replace(from, () => to);
  if (next === html) throw new Error('build: pattern not found: ' + from);
  html = next;
}

// Scripts from the internet must never run in a page that can execute code on this computer.
swap('<meta charset="utf-8">', `<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="script-src 'self' 'unsafe-inline' 'unsafe-eval'; object-src 'none'">`);
swap(/syncInit\(\);\nroute\(\);/, 'route();');
swap("!runnable&&!proof&&!html?' This language", "!runnable&&!proof&&!html&&rn!=='jv'?' This language");
swap('Answer by voice with the Speak button where your browser allows it, or type.', 'Type your answers.');
swap("['py','js','ts','sql'].includes(rn)&&!proof", "(['py','js','ts','sql'].includes(rn)||(rn==='jv'&&C.t))&&!proof");
swap('(rn?3:2)', "(rn&&rn!=='jv'?3:2)");
swap(/AI feedback needs this page to be open in Claude while signed in\./g, 'AI feedback needs a Gemini API key (button next to this badge).');
swap(/ when this page is open in Claude\./g, ' after saving a Gemini API key.');
swap(/\bClaude\b/g, 'Gemini');

swap('<script>\nconst r=String.raw', `<style>
#syncst{display:none}
.natdlg{max-width:440px;border:1px solid var(--line);border-radius:12px;padding:20px;background:var(--surface);color:var(--ink)}
.natdlg::backdrop{background:#0008}
.natdlg input,.natdlg select{width:100%;padding:8px;font:inherit}
#setBtn{margin-left:auto}
</style>
<script src="../shim.js"></script>
<script>
const r=String.raw`);
// py10's top-level await only works in the in-browser engine; real Python needs asyncio.run.
swap(/^await main\(\)$/m, 'asyncio.run(main())');
// the last </body>: lessons contain the same tag inside strings
swap(/<\/body>(?![\s\S]*<\/body>)/, '<script src="../native.js"></script>\n<script src="../extras.js"></script>\n</body>');

fs.mkdirSync(at('web', 'vendor'), { recursive: true });
fs.writeFileSync(at('web', 'index.html'), html);
fs.copyFileSync(at('node_modules', 'typescript', 'lib', 'typescript.js'), at('web', 'vendor', 'typescript.js'));
fs.copyFileSync(at('node_modules', 'sql.js', 'dist', 'sql-asm.js'), at('web', 'vendor', 'sql-asm.js'));
console.log('built web/index.html');
