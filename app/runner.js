// Runs lesson code with the real toolchains installed on this computer.
// The code is copied into a temp folder. It runs with your normal user rights and network access.
const { spawn, spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const LANGS = {
  py: { file: 'main.py', tries: [['python'], ['py', '-3'], ['python3']] },
  js: { file: 'main.js', tries: [['node']] },
  jv: { file: 'Main.java', tries: [['javac']] },
};
const MAX_OUT = 200000;
const PRELUDE = path.join(__dirname, 'prelude.js');

let found = null;
function detect() {
  if (found) return found;
  found = {};
  for (const [lang, l] of Object.entries(LANGS)) {
    const hit = l.tries.find(([cmd, ...a]) => spawnSync(cmd, [...a, '--version'], { windowsHide: true, timeout: 10000 }).status === 0);
    if (hit) found[lang] = hit;
  }
  return found;
}

// javac insists the file is named after a public class; main may sit in any class.
function javaNames(code) {
  // only top-level types (not indented), so nested helper classes before main are not mistaken for it
  const main = [...code.split(/\bstatic\s+(?:final\s+)?void\s+main\b/)[0].matchAll(/^(?:(?:public|final|abstract|sealed)\s+)*(?:class|record|enum|interface)\s+(\w+)/gm)].pop()?.[1] || 'Main';
  const pub = /^\s*public\s+(?:(?:final|abstract)\s+)?(?:class|record|enum|interface)\s+(\w+)/m.exec(code)?.[1];
  return { main, file: (pub || main) + '.java' };
}

async function run({ lang, code, stdin = '', timeoutMs = 10000, mainClass }) {
  const tool = Object.hasOwn(LANGS, lang) && detect()[lang];
  if (!tool) return { stdout: '', stderr: `No ${lang} toolchain found on this computer.`, exitCode: 127 };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'z2d-'));
  const java = lang === 'jv' ? javaNames(String(code)) : null;
  if (java && /^[A-Za-z_]\w*$/.test(mainClass || '')) java.main = mainClass;
  const name = java ? java.file : LANGS[lang].file;
  const file = path.join(dir, name);
  fs.writeFileSync(file, String(code));
  const [cmd, ...pre] = tool;
  const step = (cmd, args) => new Promise(resolve => {
    let stdout = '', stderr = '', done = false, why = '';
    const child = spawn(cmd, args, { cwd: dir, windowsHide: true, env: { ...process.env, PYTHONUTF8: '1' } });
    const kill = reason => {
      why = why || reason;
      if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/t', '/f'], { windowsHide: true });
      else child.kill('SIGKILL');
    };
    const timer = setTimeout(() => kill(`Stopped after ${timeoutMs / 1000} seconds (endless loop, or waiting for input?).`), timeoutMs);
    const finish = exitCode => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      const clean = s => s.replace(/\r\n/g, '\n').split(file).join(lang === 'py' ? '<exec>' : name);
      resolve({ stdout: clean(stdout), stderr: clean(stderr) + (why ? '\n' + why : ''), exitCode: why ? 1 : exitCode });
    };
    const add = (s, d) => {
      if (stdout.length + stderr.length > MAX_OUT) { kill('Stopped: too much output.'); return s; }
      return s + d;
    };
    child.stdout.setEncoding('utf8').on('data', d => { stdout = add(stdout, d); });
    child.stderr.setEncoding('utf8').on('data', d => { stderr = add(stderr, d); });
    child.stdin.on('error', () => {});
    child.stdin.end(String(stdin));
    child.on('error', e => { stderr += e.message; finish(127); });
    child.on('close', finish);
  });
  try {
    if (!java) return await step(cmd, lang === 'js' ? [...pre, '-r', PRELUDE, file] : [...pre, file]);
    const built = await step(cmd, ['-encoding', 'utf8', '-d', dir, file]);
    if (built.exitCode !== 0) return built;
    return await step('java', ['-Dstdout.encoding=UTF-8', '-Dstderr.encoding=UTF-8', '-cp', dir, java.main]);
  } finally {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
  }
}


// Interactive run: output streams out as it happens and the program can be fed input while it runs, like a terminal.
// emit(kind, data): kind is 'out', 'err' or 'exit' (data = exit code, or 'stopped').
function live({ lang, code, mainClass }, emit) {
  const tool = Object.hasOwn(LANGS, lang) && detect()[lang];
  if (!tool) {
    setImmediate(() => { emit('err', `No ${lang} toolchain found on this computer.\n`); emit('exit', 127); });
    return { write() {}, kill() {} };
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'z2d-'));
  const java = lang === 'jv' ? javaNames(String(code)) : null;
  if (java && /^[A-Za-z_]\w*$/.test(mainClass || '')) java.main = mainClass;
  const name = java ? java.file : LANGS[lang].file;
  const file = path.join(dir, name);
  fs.writeFileSync(file, String(code));
  const [cmd, ...pre] = tool;
  const clean = s => s.replace(/\r\n/g, '\n').split(file).join(lang === 'py' ? '<exec>' : name);
  let child = null, ended = false, killed = false, total = 0;
  const kill = () => {
    killed = true;
    if (!child) return;
    if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/t', '/f'], { windowsHide: true });
    else child.kill('SIGKILL');
  };
  const end = c => {
    if (ended) return;
    ended = true;
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
    emit('exit', killed ? 'stopped' : c);
  };
  const go = (c, args, next) => {
    if (killed) return end(1);
    child = spawn(c, args, { cwd: dir, windowsHide: true, env: { ...process.env, PYTHONUTF8: '1', PYTHONUNBUFFERED: '1' } });
    const pipe = kind => d => {
      total += d.length;
      if (total > 1000000) { emit('err', '\nStopped: too much output.\n'); kill(); return; }
      emit(kind, clean(d));
    };
    child.stdout.setEncoding('utf8').on('data', pipe('out'));
    child.stderr.setEncoding('utf8').on('data', pipe('err'));
    child.stdin.on('error', () => {});
    child.on('error', e => { emit('err', e.message + '\n'); end(127); });
    child.on('close', c2 => (c2 === 0 && next && !killed ? next() : end(c2)));
  };
  if (!java) go(cmd, lang === 'js' ? [...pre, '-r', PRELUDE, file] : [...pre, file]);
  else go(cmd, ['-encoding', 'utf8', '-d', dir, file], () => go('java', ['-Dstdout.encoding=UTF-8', '-Dstderr.encoding=UTF-8', '-cp', dir, java.main]));
  return {
    // text === null closes the input (like Ctrl+D)
    write(text) { try { if (child && !ended) { if (text === null) child.stdin.end(); else child.stdin.write(String(text)); } } catch {} },
    kill,
  };
}

// Reads one file by plain name from the chosen folder, never outside it.
function readIn(folder, name) {
  if (!folder) throw new Error('Choose your project folder first.');
  if (!/^\w[\w.-]*$/.test(String(name))) throw new Error('Bad file name.');
  const full = path.join(folder, name);
  if (!fs.existsSync(full)) throw new Error(`${name} is not in ${folder}. Save your file there with exactly that name.`);
  if (path.dirname(fs.realpathSync(full)) !== fs.realpathSync(folder)) throw new Error(`${name} points outside the folder.`);
  if (fs.statSync(full).size > 200000) throw new Error(`${name} is too large (over 200 KB).`);
  return fs.readFileSync(full, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
}

module.exports = { detect, run, live, readIn };
