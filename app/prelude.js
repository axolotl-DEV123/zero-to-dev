// Same console formatting as the web version's sandbox, so output checks behave identically.
const f = x => {
  try {
    if (typeof x === 'string') return x;
    if (x === null || typeof x !== 'object') return String(x);
    if (x instanceof Error) return x.stack || String(x);
    const rep = (k, v) => typeof v === 'function' ? '[Function]' : typeof v === 'bigint' ? v + 'n' : v instanceof Map ? { Map: Array.from(v) } : v instanceof Set ? { Set: Array.from(v) } : v;
    const s = JSON.stringify(x, rep);
    return s.length > 70 ? JSON.stringify(x, rep, 2) : s;
  } catch (e) { return String(x); }
};
for (const m of ['log', 'info', 'warn', 'error']) {
  const to = m === 'warn' || m === 'error' ? process.stderr : process.stdout;
  console[m] = (...a) => { to.write(a.map(f).join(' ') + '\n'); };
}
