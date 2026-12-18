// Self-check for the parts that do not need a window: node test.js
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { run, readIn, detect } = require('./runner');
const { ask } = require('./gemini');

(async () => {
  const t = detect();
  if (t.py) {
    const r = await run({ lang: 'py', code: 'print("hi " + input())', stdin: 'axo\n' });
    assert.deepStrictEqual([r.stdout, r.exitCode], ['hi axo\n', 0]);
    const e = await run({ lang: 'py', code: 'x = 1\nboom' });
    assert.ok(e.exitCode && /"<exec>", line 2/.test(e.stderr), e.stderr);
    const loop = await run({ lang: 'py', code: 'while True: pass', timeoutMs: 1000 });
    assert.ok(loop.exitCode && /Stopped after/.test(loop.stderr));
  }
  if (t.js) assert.strictEqual((await run({ lang: 'js', code: 'console.log([1,2], "a")' })).stdout, '[1,2] a\n');
  if (t.jv) assert.strictEqual((await run({ lang: 'jv', code: 'public class Main{public static void main(String[] a){System.out.println(2+3);}}' })).stdout, '5\n');

  if (t.jv) assert.strictEqual((await run({ lang: 'jv', code: 'class A{}\npublic class Zed{public static void main(String[] a){System.out.println("ü");}}', timeoutMs: 20000 })).stdout, 'ü\n');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'z2d-test-'));
  fs.writeFileSync(path.join(dir, 'a.py'), 'x\r\ny');
  assert.strictEqual(readIn(dir, 'a.py'), 'x\ny');
  for (const bad of ['../a.py', '..', 'C:\\Windows\\win.ini', '.env', 'missing.py']) assert.throws(() => readIn(dir, bad), bad);
  fs.rmSync(dir, { recursive: true });

  let sent;
  const fake = (status, body) => async (url, o) => { sent = o; return { ok: status < 300, status, json: async () => body }; };
  const ok = await ask('k', [{ role: 'user', content: 'a' }, { role: 'assistant', content: 'b' }], 'low', fake(200, { candidates: [{ content: { parts: [{ text: 'yo' }] } }] }));
  assert.strictEqual(ok.text, 'yo');
  assert.deepStrictEqual(JSON.parse(sent.body).contents.map(c => c.role), ['user', 'model']);
  assert.strictEqual(sent.headers['x-goog-api-key'], 'k');
  assert.strictEqual(JSON.parse(sent.body).generationConfig.thinkingConfig.thinkingLevel, 'low');
  assert.strictEqual(require('./gemini').MODEL, 'gemini-3.1-flash-lite');
  await assert.rejects(ask('', 'x'), { code: 'no_ai' });
  await assert.rejects(ask('k', 'x', 'medium', fake(429, {})), { code: 'rate_limited' });
  await assert.rejects(ask('k', 'x', 'medium', fake(400, { error: { message: 'API key not valid' } })), /API key not valid/);
  console.log('all tests passed; toolchains:', Object.keys(t).join(' '));
})();
