const MODEL = 'gemini-3.1-flash-lite';
const URL_ = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const fail = (code, message) => Object.assign(new Error(message), { code });

// input: a prompt string, or [{role:'user'|'assistant', content}]
// level: thinking level, 'low' for quick checks, 'medium' (default) for interview prep
async function ask(key, input, level = 'medium', fetchFn = fetch) {
  if (!['minimal', 'low', 'medium', 'high'].includes(level)) level = 'medium';
  if (!key) throw fail('no_ai', 'No Gemini API key saved.');
  const msgs = typeof input === 'string' ? [{ role: 'user', content: input }] : input;
  const contents = msgs.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: String(m.content) }] }));
  const send = body => fetchFn(URL_, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(90000),
  });
  let res = await send({ contents, generationConfig: { thinkingConfig: { thinkingLevel: level } } });
  let j = await res.json().catch(() => ({}));
  // if the API rejects the thinking setting, answer without it rather than fail
  if (res.status === 400 && /think/i.test(JSON.stringify(j))) {
    res = await send({ contents });
    j = await res.json().catch(() => ({}));
  }
  if (!res.ok) {
    if (res.status === 429) throw fail('rate_limited', 'Gemini rate limit reached.');
    throw fail('api', `Gemini said: ${(j.error && j.error.message && j.error.message.replace(/\.$/, "")) || 'HTTP ' + res.status}`);
  }
  const text = (j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
  if (!text) throw fail('api', 'Gemini returned an empty answer.');
  return { text };
}

module.exports = { ask, MODEL };
