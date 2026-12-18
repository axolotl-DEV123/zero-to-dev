// Loaded before the page script: stands in for Claude.ai's `sample` capability with Gemini.
const geminiSample = async (input, opts) => {
  const r = await z2dNative.ai(input, opts && opts.level);
  if (r.error) throw r.error;
  return r;
};
window.claude = { use: async name => (name === 'sample' && await z2dNative.hasKey()) ? geminiSample : null };
// Theme from saved settings: set before first paint. 'system' removes the attribute so the page follows Windows.
(() => {
  try {
    const t = (JSON.parse(localStorage.getItem('z2d-set') || '{}')).theme;
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch {}
})();
// Web Speech does not work inside Electron, so no mic button.
window.SpeechRecognition = window.webkitSpeechRecognition = undefined;
