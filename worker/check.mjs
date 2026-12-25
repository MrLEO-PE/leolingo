// Self-check of the visitor counter with a real local D1. Run: npm i --no-save miniflare@4 && node worker/check.mjs
import { Miniflare } from 'miniflare'; import { readFileSync } from 'fs'; import assert from 'assert';
const mf = new Miniflare({ modules: true, script: readFileSync(new URL('./translate-worker.js', import.meta.url), 'utf8'), d1Databases: ['DB'], compatibilityDate: '2025-01-01' });
const t = Math.floor(Date.now() / 864e5), O = 'https://mrleo-pe.github.io', send = (b, origin = O) => mf.dispatchFetch('http://w/?count', { method: 'POST', headers: { Origin: origin, 'Content-Type': 'text/plain' }, body: JSON.stringify(b) }).then(r => r.status);
// three phones: one leaves, one practises once, one practises on three days
assert.equal(await send([[t - 2, 'o', 1]]), 200); assert.equal(await send([[t - 2, 'o', 1], [t - 2, 'p', 1]]), 200);
assert.equal(await send([[t - 2, 'o', 1], [t - 2, 'p', 1], [t - 1, 'o', 2], [t - 1, 'p', 2], [t, 'o', 3], [t, 'p', 3]]), 200);
for (const bad of [[[t, 'x', 1]], [[t, 'o', '1; DROP TABLE days']], [[t - 400, 'o', 1]], [[t, 'o', 0]], { a: 1 }, Array(41).fill([t, 'o', 1])]) assert.equal(await send(bad), 400);
assert.equal(await send([[t, 'o', 1]], 'https://example.com'), 403);
const h = await (await mf.dispatchFetch('http://w/?stats')).text(), n = a => h.match(new RegExp(`<th>${a}</th><td>(\\d+)</td><td>(.*?)</td>`)).slice(1).join(' ');
assert.deepEqual(['Opened the app', 'Came back another day', 'Practised', 'Practised on 2 days or more', 'Practised on 3 days or more', 'Practised on 7 days or more'].map(n), ['3 100%', '1 33%', '2 67%', '1 33%', '1 33%', '0 0%']);
await mf.dispose(); console.log('ok');
