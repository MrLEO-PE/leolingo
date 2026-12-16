// Cloudflare Worker: Claude translator for Leolingo's website. The API key lives only here, as the secret ANTHROPIC_API_KEY.
// The worker builds the prompt itself, so it cannot be used as a general Claude proxy. Only the Leolingo site may call it.
const NAMES = { id: 'Bahasa Indonesia (everyday spoken Indonesian)', vi: 'Vietnamese (northern, Hanoi speech)', zh: 'Mandarin Chinese (Simplified characters, as spoken in mainland China)', tl: 'Tagalog (Filipino)', ceb: 'Bisaya (Cebuano, as spoken in Cebu)' };
const ALLOWED = ['https://mrleo-pe.github.io']; // shortcut: add a domain here if the site moves
const MODEL = 'claude-sonnet-5-5';

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin' };
    const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST' || !ALLOWED.includes(origin)) return out({ error: 'not allowed' }, 403);
    let b; try { b = await req.json(); } catch (e) { return out({ error: 'bad request' }, 400); }
    const L = NAMES[b.lang], src = String(b.src || '').trim().slice(0, 600);
    if (!L || !src) return out({ error: 'bad request' }, 400);
    const ctx = (Array.isArray(b.ctx) ? b.ctx.slice(-4) : []).map(h => `${h.from === 'en' ? 'English speaker' : L + ' speaker'}: ${String(h.src).slice(0, 300)} (= ${String(h.out).slice(0, 300)})`).join('\n');
    const task = b.from === 'en' ? `Translate the new text from English into natural spoken ${L}.` : b.from ? `Translate the new text from ${L} into natural spoken English.`
      : `If the new text is English, translate it into natural spoken ${L}. Otherwise it is ${L}: translate it into natural spoken English.`;
    const prompt = `You are a live interpreter in a face-to-face conversation between an English speaker and a ${L} speaker.
${task} It may come from speech recognition: fix obvious recognition slips silently.
Translate the meaning the way a native speaker would say it, with the same tone and politeness; do not translate word for word, do not explain, add nothing.
Reply as JSON only: {"from": "en" or "${b.lang}" (the language of the new text), "translation": "...", "pinyin": "${b.lang === 'zh' ? 'pinyin with tone marks for the Chinese side, whichever side it is' : ''}"}
${ctx ? 'Conversation so far, for context only:\n' + ctx + '\n' : ''}New text:
${src}`;
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST', headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: MODEL, max_tokens: 500, messages: [{ role: 'user', content: prompt }] }) });
    if (!r.ok) return out({ error: 'upstream ' + r.status }, 502);
    const t = ((await r.json()).content || []).map(c => c.text || '').join(''), m = t.match(/\{[\s\S]*\}/);
    try { const j = JSON.parse(m[0]); if (!j.translation) throw 0; return out({ from: j.from === 'en' ? 'en' : b.lang, translation: String(j.translation), pinyin: String(j.pinyin || '') }); }
    catch (e) { return out({ error: 'bad answer' }, 502); }
  },
};
