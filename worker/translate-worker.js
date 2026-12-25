// Cloudflare Worker: AI translator for Leolingo's website. Free: Gemini (secret GEMINI_API_KEY, key from aistudio.google.com).
// Optional: if ANTHROPIC_API_KEY is also set, Claude is tried first. Keys live only here, never in the website.
// The worker builds the prompt itself, so it cannot be used as a general Claude proxy. Only the Leolingo site may call it.
const NAMES = { id: 'Bahasa Indonesia (everyday spoken Indonesian)', vi: 'Vietnamese (northern, Hanoi speech)', zh: 'Mandarin Chinese (Simplified characters, as spoken in mainland China)', tl: 'Tagalog (Filipino)', ceb: 'Bisaya (Cebuano, as spoken in Cebu)',
  ko: 'Korean (polite 해요 style)', ja: 'Japanese (polite です/ます style)', es: 'Spanish (Spain, easy to understand everywhere)', fr: 'French (France)' };
const ALLOWED = ['https://mrleo-pe.github.io']; // shortcut: add a domain here if the site moves
const CLAUDE = 'claude-sonnet-5-5';
// shortcut: Google's -latest aliases so a retired model name cannot break it; the first one that answers wins. Override with the variable GEMINI_MODELS (comma separated).
const GEMINI = ['gemini-flash-latest', 'gemini-flash-lite-latest'];
// Groq (free, no card; secret GROQ_API_KEY from console.groq.com): the good model first; if it has not answered after 0.9 s the small,
// twice as fast one starts too, and the first valid answer wins. Override with GROQ_MODELS. (Groq shut llama-3.3-70b down in August 2026.)
const GROQ = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b'], HEDGE = 900;

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin' };
    const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    // Voice for the audio lessons: GET ?tts=1&tl=id&q=word. Plays in an <audio> element, which sends the page as Referer (no Origin), so check that.
    const u = new URL(req.url);
    if (req.method === 'GET' && u.searchParams.get('tts')) {
      if (!ALLOWED.some(o => (req.headers.get('Referer') || '').startsWith(o + '/'))) return new Response('not allowed', { status: 403 });
      const tl = u.searchParams.get('tl') || '', q = (u.searchParams.get('q') || '').slice(0, 100);
      if (!/^[a-zA-Z-]{2,6}$/.test(tl) || !q) return new Response('bad request', { status: 400 });
      const g = 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + tl + '&q=' + encodeURIComponent(q);
      const r = await fetch(g, { headers: { 'User-Agent': 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36', 'Referer': 'https://translate.google.com/' }, cf: { cacheEverything: true, cacheTtl: 2592000 } });
      if (!r.ok || !/audio/.test(r.headers.get('Content-Type') || '')) return new Response('tts ' + r.status, { status: 502 });
      return new Response(r.body, { headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=2592000', 'Access-Control-Allow-Origin': '*' } });
    }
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
    const parse = (t, by) => { const m = String(t || '').match(/\{[\s\S]*\}/); const j = JSON.parse(m[0]); if (!j.translation) throw 0;
      return { from: j.from === 'en' ? 'en' : b.lang, translation: String(j.translation), pinyin: String(j.pinyin || ''), by }; };
    const errs = [], t0 = Date.now(), left = () => 11000 - (Date.now() - t0); // the app waits 12 s, so stop trying in time
    const call = (u, o, ms) => fetch(u, { ...o, signal: AbortSignal.timeout(Math.max(1000, Math.min(ms, left()))) });
    if (env.ANTHROPIC_API_KEY) try {
      const r = await call('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
        body: JSON.stringify({ model: CLAUDE, max_tokens: 500, messages: [{ role: 'user', content: prompt }] }) }, 9000);
      if (!r.ok) throw new Error('claude ' + r.status);
      return out(parse(((await r.json()).content || []).map(c => c.text || '').join(''), 'Claude'));
    } catch (e) { errs.push(e && e.name === 'TimeoutError' ? 'timeout' : String(e && e.message || e)); }
    // Gemini is paused (slow replies); the key stays saved. To use it again, add a plain variable USE_GEMINI = yes.
    if (env.GEMINI_API_KEY && env.USE_GEMINI === 'yes') for (const model of (env.GEMINI_MODELS ? env.GEMINI_MODELS.split(',') : GEMINI)
      .map(x => x.trim())) if (left() > 1500) try {
      const r = await call(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: 'POST', headers: { 'x-goog-api-key': env.GEMINI_API_KEY, 'content-type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.2, maxOutputTokens: 1500 } }) }, 7000);
      if (!r.ok) throw new Error(model + ' ' + r.status);
      return out(parse(((await r.json()).candidates?.[0]?.content?.parts || []).map(c => c.text || '').join(''), 'Gemini'));
    } catch (e) { if (e && e.name === 'TimeoutError') { errs.push(model + ' timeout'); break; } errs.push(String(e && e.message || e)); }
    if (env.GROQ_API_KEY) {
      const ask = async model => {
        const r = await call('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { 'authorization': 'Bearer ' + env.GROQ_API_KEY, 'content-type': 'application/json' },
          body: JSON.stringify({ model, temperature: 0.2, max_tokens: 800, messages: [{ role: 'user', content: prompt }], ...(/gpt-oss/.test(model) ? { reasoning_effort: 'low' } : {}) }) }, 6000);
        if (!r.ok) throw new Error(model + ' ' + r.status);
        return parse((await r.json()).choices?.[0]?.message?.content, 'Groq');
      };
      let failed, won = false; const early = new Promise(ok => { failed = ok; }); // a model that fails at once does not make the next one wait
      const runs = (env.GROQ_MODELS ? env.GROQ_MODELS.split(',').map(x => x.trim()) : GROQ).map(async (model, i) => {
        if (i) await Promise.race([new Promise(ok => setTimeout(ok, HEDGE * i)), early]);
        if (won) return null;
        try { const r = await ask(model); won = true; return r; } catch (e) { failed(); errs.push(e && e.name === 'TimeoutError' ? model + ' timeout' : String(e && e.message || e)); throw e; }
      });
      try { return out(await Promise.any(runs)); } catch (e) {}
    }
    return out({ error: errs.join('; ') || 'no key set' }, 502);
  },
};
