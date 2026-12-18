const { app, BrowserWindow, ipcMain, dialog, safeStorage, shell } = require('electron');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const runner = require('./runner');
const gemini = require('./gemini');

const smoke = process.argv.includes('--smoke');
if (smoke) app.setPath('userData', fs.mkdtempSync(path.join(require('os').tmpdir(), 'z2d-smoke-')));

const page = path.join(__dirname, 'web', 'index.html');
const settingsFile = () => path.join(app.getPath('userData'), 'settings.json');
const load = () => { try { return JSON.parse(fs.readFileSync(settingsFile(), 'utf8')); } catch { return {}; } };
const save = s => fs.writeFileSync(settingsFile(), JSON.stringify(s));

function getKey() {
  const k = load().key;
  try { return k ? safeStorage.decryptString(Buffer.from(k, 'base64')) : ''; } catch { return ''; }
}

// Only our own page may talk to the bridge.
const handle = (name, fn) => ipcMain.handle(name, (e, ...a) => {
  if (!e.senderFrame || e.senderFrame.url.split('#')[0] !== pathToFileURL(page).href) throw new Error('blocked');
  return fn(e, ...a);
});

handle('tools', () => Object.keys(runner.detect()));
handle('run', (e, req) => runner.run({ lang: req.lang, code: req.code, stdin: req.stdin, mainClass: req.mainClass }));
const live = new Map();
handle('run:start', (e, req) => {
  const id = Number(req.id);
  live.get(id)?.kill();
  const wc = e.sender;
  const h = runner.live({ lang: req.lang, code: String(req.code), mainClass: req.mainClass }, (kind, data) => {
    if (kind === 'exit') live.delete(id);
    if (!wc.isDestroyed()) wc.send('run:evt', { id, kind, data });
  });
  live.set(id, h);
});
handle('run:write', (e, id, text) => { live.get(Number(id))?.write(text); });
handle('run:kill', (e, id) => { live.get(Number(id))?.kill(); });
handle('folder:get', () => load().folder || '');
handle('folder:pick', async e => {
  const r = await dialog.showOpenDialog(BrowserWindow.fromWebContents(e.sender), { title: 'Choose your project folder', properties: ['openDirectory'] });
  if (!r.canceled) save({ ...load(), folder: r.filePaths[0] });
  return load().folder || '';
});
handle('folder:read', (e, name) => {
  try { return { text: runner.readIn(load().folder, name) }; } catch (err) { return { error: err.message }; }
});
handle('key:has', () => !!getKey());
handle('key:set', (e, key) => {
  key = String(key || '').trim();
  if (!key) { const s = load(); delete s.key; save(s); return false; }
  if (!safeStorage.isEncryptionAvailable()) throw new Error('This computer cannot encrypt the key, so it was not saved.');
  save({ ...load(), key: safeStorage.encryptString(key).toString('base64') });
  return true;
});
handle('ai', async (e, input, level) => {
  try { return await gemini.ask(getKey(), input, level); }
  catch (err) { return { error: { code: err.code || 'api', message: err.message } }; }
});

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1280, height: 860, show: !smoke, autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  const external = url => { if (/^https?:/.test(url)) shell.openExternal(url); };
  win.webContents.setWindowOpenHandler(({ url }) => { external(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => {
    if (url.split('#')[0] === pathToFileURL(page).href) return; // reload of our own page (language switch)
    e.preventDefault(); external(url);
  });
  win.loadFile(page);
  if (smoke) require('./smoke')(app, win);
});
app.on('window-all-closed', () => { live.forEach(h => h.kill()); app.quit(); });
