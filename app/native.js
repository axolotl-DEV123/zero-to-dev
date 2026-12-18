// Loaded after the page script: swaps the in-browser engines for real ones and adds folder check + key entry.
const NAT = z2dNative;
const NAMES = { py: 'Python', js: 'Node.js', jv: 'Java (JDK 11+)' };
const FILES = { py1: 'hello_python.py', py2: 'variables.py', py3: 'conditions.py', py4: 'lists_and_dicts.py', py5: 'functions.py', py6: 'comprehensions.py' };
const EXT = { py: 'py', js: 'js', ts: 'ts', sql: 'sql', html: 'html', jv: 'java', c: 'c', cp: 'cpp', cs: 'cs', rs: 'rs', as: 'asm', lu: 'lua', ht: 'html' };
// without Node.js, JS and TS keep running in the sandboxed iframe
const native = rn => rn === 'py' || rn === 'jv' || ((rn === 'js' || rn === 'ts') && TOOLS.includes('js'));
let TOOLS = [];

tsP = loadScript('vendor/typescript.js');
getSql = () => sqlP || (sqlP = loadScript('vendor/sql-asm.js').then(() => initSqlJs()));

async function exec(rn, code, stdin, mainClass) {
  let lang = rn;
  if (rn === 'ts') {
    await tsP;
    const r = tsToJs(code);
    if (r.err) return { stdout: '', stderr: r.err, exitCode: 1 };
    lang = 'js'; code = r.js;
  }
  if (!TOOLS.includes(lang)) return { stdout: '', stderr: 'Error: ' + NAMES[lang] + ' is not installed. Install it, then restart the app.', exitCode: 127 };
  const res = await NAT.run({ lang, code, stdin, mainClass });
  if (/EOFError/.test(res.stderr)) res.stderr += "\nThe program asked for more input than the check supplies. Press Run to type your own answers.";
  return res;
}

const webCapRun = capRun;
capRun = async (rn, code) => {
  if (!native(rn)) return webCapRun(rn, code);
  const r = await exec(rn, code, rn === 'py' ? stdinLines(true).join('\n') : '');
  return { text: r.stdout + r.stderr, err: r.exitCode !== 0 };
};

const JV_HEAD = `
class Z2dTests {
  static int bad = 0, total = 0;
  static void t(String name, java.util.function.Supplier<Object> fn, Object want) {
    Object got;
    try { got = fn.get(); } catch (Throwable e) { got = "error: " + e; }
    boolean ok = java.util.Objects.equals(got, want);
    total++;
    if (!ok) bad++;
    System.out.println((ok ? "PASS  " : "FAIL  ") + name + (ok ? "" : "   got " + got + ", want " + want));
  }
  static void run() throws Exception {
`;
const JV_END = `
  }
  public static void main(String[] args) throws Exception {
    run();
    System.out.println(bad == 0 ? "ALL TESTS PASSED" : bad + " test(s) failing. Keep going.");
  }
}
`;
const webRunHidden = runHidden;
runHidden = async (rn, code, tests) => {
  if (rn !== 'jv') return webRunHidden(rn, code, tests);
  const r = await exec('jv', code + '\n' + JV_HEAD + tests + JV_END, '', 'Z2dTests');
  return { text: r.stdout + r.stderr, err: r.exitCode !== 0 };
};

/* ---- interactive terminal: output streams in, typing goes to the running program ---- */
const webEdHtml = edHtml;
edHtml = (x, rn) => webEdHtml(x, rn).replace(/<div class="stdin">[\s\S]*?<\/div>(?=<div class="out)/, '');
const LIVE = new Map();
let liveSeq = 0, liveCur = null;
NAT.onRun(m => { const h = LIVE.get(m.id); if (h) h(m); });
const stopLive = () => { if (liveCur) NAT.runKill(liveCur); };

const webRunCode = runCode;
runCode = async x => {
  const rn = lessonMode(x);
  if (!native(rn)) return webRunCode(x);
  const btn = $('#run');
  if (liveCur && btn.dataset.live) { stopLive(); return; }
  stopLive();
  let code = $('#code').value, lang = rn;
  if (ED) { ED.err = null; ED.render(); }
  if (rn === 'ts') {
    await tsP;
    const r = tsToJs(code);
    if (r.err) { resetOut(); out('error', r.err); return; }
    lang = 'js'; code = r.js;
  }
  if (!TOOLS.includes(lang)) { resetOut(); out('error', 'Error: ' + NAMES[lang] + ' is not installed. Install it, then restart the app.'); return; }
  const id = ++liveSeq, o = $('#out');
  o.innerHTML = '';
  const term = document.createElement('div'), txt = document.createElement('span'), inp = document.createElement('input');
  term.className = 'term'; inp.className = 'tin'; inp.spellcheck = false; inp.autocomplete = 'off';
  inp.setAttribute('aria-label', 'Type input for the running program, then press Enter');
  term.append(txt, inp); o.append(term);
  o.onclick = () => { if (inp.isConnected && !getSelection().toString()) inp.focus(); };
  const label = btn.innerHTML;
  btn.dataset.live = '1'; btn.innerHTML = 'Stop &#9632;';
  let stdout = '', stderr = '';
  const add = (t, cls) => { const sp = document.createElement('span'); if (cls) sp.className = cls; sp.textContent = t; txt.append(sp); o.scrollTop = o.scrollHeight; };
  inp.oninput = () => { inp.style.width = Math.max(2, inp.value.length + 1) + 'ch'; };
  inp.onkeydown = ev => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      add(inp.value + '\n'); NAT.runWrite(id, inp.value + '\n');
      inp.value = ''; inp.style.width = '2ch';
    } else if (ev.ctrlKey && ev.key.toLowerCase() === 'd') { ev.preventDefault(); NAT.runWrite(id, null); }
    else if (ev.ctrlKey && ev.key.toLowerCase() === 'c' && !getSelection().toString()) { ev.preventDefault(); NAT.runKill(id); }
  };
  const done = () => { LIVE.delete(id); if (liveCur === id) liveCur = null; };
  LIVE.set(id, m => {
    if (!term.isConnected) { NAT.runKill(id); done(); return; }
    if (m.kind === 'out') { stdout += m.data; add(m.data); }
    else if (m.kind === 'err') { stderr += m.data; add(m.data, 'e'); }
    else {
      done(); inp.remove(); o.onclick = null;
      btn.disabled = false; btn.innerHTML = label; delete btn.dataset.live;
      if (m.data === 'stopped') out('sys', 'Stopped.');
      else if (m.data) { out('sys', 'Exited with code ' + m.data + '.'); if (ED && stderr.trim()) ED.setErr(errLineOf(stderr) || 0, stderr.trim()); }
      else if (!txt.textContent) out('sys', '(no output)');
      if (stdout.includes('ALL TESTS PASSED')) autoBuilt(x);
    }
  });
  liveCur = id;
  inp.focus();
  NAT.runStart({ id, lang, code });
};

/* ---- check my folder ---- */
const fileFor = x => FILES[x.id] || x.file || x.id + '.' + (EXT[lessonMode(x)] || EXT[x.lang.id] || 'txt');
const webWirePanel = wirePanel;
wirePanel = x => {
  webWirePanel(x);
  const ta = $('#code');
  if (!ta || (CHK[x.id] || {}).proof) return;
  const name = fileFor(x), box = document.createElement('div');
  box.className = 'natbox';
  box.innerHTML = '<p class="how">Or write it in your own editor: save it as <b>' + esc(name) + '</b> in your project folder.</p><div class="chrow"><button class="btn" type="button" id="natPick">Choose folder</button><button class="btn run" type="button" id="natChk">Check my folder</button><span class="how" id="natMsg" role="status"></span></div>';
  $('#chkOut').before(box);
  const msg = t => { box.querySelector('#natMsg').textContent = t; };
  NAT.folder().then(msg);
  box.querySelector('#natPick').onclick = async () => msg(await NAT.pickFolder());
  box.querySelector('#natChk').onclick = async () => {
    const r = await NAT.readFile(name);
    if (!ta.isConnected) return;
    if (r.error) return msg(r.error);
    msg('Read ' + name);
    ta.value = r.text; svDraft(x, ta.value); if (ED) ED.render();
    $('#chkBtn').click();
  };
};

/* ---- Gemini key ---- */
const keyBtn = document.createElement('button');
keyBtn.type = 'button'; keyBtn.id = 'keyBtn'; keyBtn.className = 'btn2';
const webRenderIv = renderIv;
renderIv = sub => { webRenderIv(sub); $('#aiBadge').after(keyBtn); }; keyBtn.textContent = 'Gemini key';
const dlg = document.createElement('dialog');
dlg.id = 'keyDlg'; dlg.className = 'natdlg'; dlg.setAttribute('aria-labelledby', 'keyTitle');
dlg.innerHTML = '<h2 id="keyTitle">Gemini API key</h2><p class="how">Used for the AI interviewer and AI reviews. Create a key in Google AI Studio. It is stored encrypted on this computer. What you submit for AI review is sent to Google, and on the free tier Google may use it to improve their products.</p><label>Key <input type="password" id="keyIn" autocomplete="off"></label><p class="how" id="keyMsg" role="status"></p><div class="chrow"><button class="btn run" type="button" id="keySave">Save</button><button class="btn" type="button" id="keyDel">Remove key</button><button class="btn" type="button" id="keyClose">Close</button></div>';
document.body.append(dlg);
const keyMsg = t => { $('#keyMsg').textContent = t; };
keyBtn.onclick = async () => { keyMsg(await NAT.hasKey() ? 'A key is saved.' : 'No key saved.'); dlg.showModal(); };
$('#keyClose').onclick = () => dlg.close();
const setKey = async v => {
  try {
    const has = await NAT.setKey(v);
    IVSAM = has ? geminiSample : null; ivApply();
    $('#keyIn').value = '';
    keyMsg(has ? 'Saved.' : 'Key removed.');
  } catch (e) { keyMsg(e.message); }
};
$('#keySave').onclick = () => { const v = $('#keyIn').value.trim(); if (v) setKey(v); else keyMsg('Paste a key first.'); };
$('#keyDel').onclick = () => setKey('');

/* ---- settings: theme + AI language ---- */
const SET = Object.assign({ theme: 'system', lang: 'en', ui: 'en', adhd: false }, ld('z2d-set', {}));
const applySet = () => {
  if (SET.theme === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = SET.theme;
  MI_SET.spoken = SET.ui !== 'en' ? SET.ui : SET.lang;
  document.body.classList.toggle('adhd', !!SET.adhd);
  if (adReady) adhdSync();
  lsSet('zl-rsp', MI_SET.spoken);
};
applySet();
const setBtn = document.createElement('button');
setBtn.type = 'button'; setBtn.id = 'setBtn'; setBtn.className = 'btn2'; setBtn.textContent = 'Settings';
document.querySelector('header.top').append(setBtn);
const setDlg = document.createElement('dialog');
setDlg.id = 'setDlg'; setDlg.className = 'natdlg'; setDlg.setAttribute('aria-labelledby', 'setTitle');
setDlg.innerHTML = '<h2 id="setTitle">Settings</h2><div class="form"><label>Theme<select id="setTheme"><option value="system">Same as Windows</option><option value="light">Light</option><option value="dark">Dark</option></select></label><label>App language<select id="setUi">' + Object.keys(IVLANG).map(k => '<option value="' + k + '">' + IVLANG[k][0] + '</option>').join('') + '</select></label><label>AI language<select id="setLang">' + Object.keys(IVLANG).map(k => '<option value="' + k + '">' + IVLANG[k][0] + '</option>').join('') + '</select></label><label><input type="checkbox" id="setAdhd" style="width:auto"> ADHD focus mode</label></div><p class="how">ADHD focus mode hides the lesson list, calms the page, adds a 15-minute focus timer with breaks, a box to park distracting thoughts, and a nudge after 3 idle minutes. AI language is what Gemini uses for mock interviews and résumé reviews. In German, menus are translated at once. Every other app language, and all lesson text, is translated by Gemini the first time you open it (needs a Gemini key, then it is saved on this computer).</p><div class="chrow"><button class="btn" type="button" id="setClose">Close</button></div>';
document.body.append(setDlg);
setBtn.onclick = () => { $('#setTheme').value = SET.theme; $('#setLang').value = SET.lang; $('#setUi').value = SET.ui; $('#setAdhd').checked = !!SET.adhd; setDlg.showModal(); };
$('#setClose').onclick = () => setDlg.close();
$('#setTheme').onchange = $('#setLang').onchange = $('#setUi').onchange = $('#setAdhd').onchange = () => {
  const ui = SET.ui;
  SET.theme = $('#setTheme').value; SET.lang = $('#setLang').value; SET.ui = $('#setUi').value; SET.adhd = $('#setAdhd').checked;
  sv('z2d-set', SET); applySet();
  if (SET.ui !== ui) { location.reload(); return; }
  if (location.hash.indexOf('#iv') === 0) route();
};

/* ---- ADHD focus mode ---- */
var adReady = false;
const adhdCss = document.createElement('style');
adhdCss.textContent = 'body.adhd *{animation:none!important;transition:none!important}body.adhd .shell{grid-template-columns:minmax(0,1fr);max-width:820px}body.adhd nav#nav{display:none;position:static;max-height:none;border-right:0;border-bottom:1px solid var(--line)}body.adhd nav#nav.open{display:block}body.adhd .menu{display:inline-block}body.adhd main#main{font-size:1.08em;line-height:1.75}body.adhd main#main .prose,body.adhd main#main .try{max-width:68ch}#adhdBar{display:none;position:fixed;right:12px;bottom:12px;z-index:50;max-width:320px;padding:10px 12px;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:12px;box-shadow:0 4px 18px #0004;font-size:14px}body.adhd #adhdBar{display:block}#adhdBar .tm{font:600 22px ui-monospace,monospace}#adhdBar input{width:100%;margin-top:6px;padding:5px;font:inherit}#adhdBar button{margin-right:6px}#adhdNudge{margin-top:8px;padding:8px;border-radius:8px;background:var(--line)}';
document.head.append(adhdCss);
const adhdBar = document.createElement('div');
adhdBar.id = 'adhdBar'; adhdBar.setAttribute('role', 'region'); adhdBar.setAttribute('aria-label', 'Focus helper');
adhdBar.innerHTML = '<div><span id="adhdPh">Focus</span> <span class="tm" id="adhdTm">15:00</span></div><div><button class="btn2" type="button" id="adhdGo">Start</button><button class="btn2" type="button" id="adhdSkip">Skip</button></div><input id="adhdPark" placeholder="Distracted? Park the thought here, press Enter" aria-label="Park a thought"><details><summary id="adhdCnt">Parked: 0</summary><ul id="adhdList"></ul></details><div id="adhdNudge" hidden></div>';
document.body.append(adhdBar);
const AD = { focus: 15 * 60, brk: 5 * 60 };
let adPh = 'Focus', adLeft = AD.focus, adRun = false, adIdle = 0, adTick = 0;
const adPark = ld('z2d-park', []);
const adDraw = () => {
  $('#adhdPh').textContent = adPh;
  $('#adhdTm').textContent = String(Math.floor(adLeft / 60)).padStart(2, '0') + ':' + String(adLeft % 60).padStart(2, '0');
  $('#adhdGo').textContent = adRun ? 'Pause' : 'Start';
  $('#adhdCnt').textContent = 'Parked: ' + adPark.length;
  $('#adhdList').innerHTML = adPark.map(t => '<li>' + esc(t) + '</li>').join('');
};
const adBeep = () => { try { const a = new AudioContext(), o = a.createOscillator(); o.connect(a.destination); o.frequency.value = 660; o.start(); o.stop(a.currentTime + 0.25); } catch (e) {} };
const adNudge = m => { const n = $('#adhdNudge'); n.textContent = m; n.hidden = !m; };
const adSwitch = () => {
  adPh = adPh === 'Focus' ? 'Break' : 'Focus'; adLeft = adPh === 'Focus' ? AD.focus : AD.brk; adRun = false;
  adNudge(adPh === 'Break' ? 'Break time. Stand up, drink water, look away from the screen.' : 'Ready? Pick one tiny step and press Start.');
  adBeep(); adDraw();
};
const adStep = () => {
  if (!document.body.classList.contains('adhd')) return;
  if (adRun) { adLeft--; adIdle = 0; if (adLeft <= 0) adSwitch(); }
  else if (adPh === 'Focus' && ++adIdle === 180) { adNudge('Stuck? Do only the next tiny step: read the task once, then write one line.'); adBeep(); }
  adDraw();
};
function adhdSync() { clearInterval(adTick); if (document.body.classList.contains('adhd')) { adTick = setInterval(adStep, 1000); adDraw(); } }
$('#adhdGo').onclick = () => { adRun = !adRun; adIdle = 0; adNudge(''); adDraw(); };
$('#adhdSkip').onclick = adSwitch;
$('#adhdPark').onkeydown = e => { if (e.key === 'Enter' && e.target.value.trim()) { adPark.push(e.target.value.trim()); sv('z2d-park', adPark); e.target.value = ''; adDraw(); } };
['keydown', 'pointerdown'].forEach(ev => addEventListener(ev, () => { adIdle = 0; if (!$('#adhdNudge').hidden && adRun) adNudge(''); }, true));
adReady = true; adhdSync();

/* ---- start ---- */
NAT.tools().then(t => {
  TOOLS = t;
  if (t.includes('jv')) BY.jv.run = 'jv';
  route();
});
