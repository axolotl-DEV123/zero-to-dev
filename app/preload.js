const { contextBridge, ipcRenderer } = require('electron');
const call = name => (...a) => ipcRenderer.invoke(name, ...a);

contextBridge.exposeInMainWorld('z2dNative', {
  tools: call('tools'),
  run: call('run'),
  runStart: call('run:start'),
  runWrite: call('run:write'),
  runKill: call('run:kill'),
  onRun: cb => ipcRenderer.on('run:evt', (_e, m) => cb(m)),
  folder: call('folder:get'),
  pickFolder: call('folder:pick'),
  readFile: call('folder:read'),
  hasKey: call('key:has'),
  setKey: call('key:set'),
  ai: call('ai'),
});
