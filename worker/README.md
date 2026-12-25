# Free AI translator for the Leolingo website (Gemini)

1. Google AI Studio (aistudio.google.com, sign in with a Google account): Get API key > Create API key. The free tier needs no card. Keep it private.
2. Cloudflare (dash.cloudflare.com, free account): Workers & Pages > Create > Hello World > Deploy > Edit code, paste translate-worker.js, Deploy.
3. In the worker: Settings > Variables and secrets > Add > type Secret, name GEMINI_API_KEY, value = your key. Deploy again.
4. Copy the worker address (https://something.workers.dev) and put it in src/translate.js as WORKER, build, push.

If translations stop, check which model names your key can use in AI Studio and set a plain variable GEMINI_MODELS (comma separated, for example gemini-flash-latest) on the worker.
Backup: add a secret GROQ_API_KEY (console.groq.com > API Keys, free, no card). Groq is tried when Gemini fails.
Optional: add a secret ANTHROPIC_API_KEY and Claude is tried before Gemini (paid).

Speed (Dec 2026): Groq runs gpt-oss-120b, and gpt-oss-20b joins after 0.9 s; the first good answer wins. The app shows Google's answer meanwhile.

Visitor counter (Dec 2026): Cloudflare > Storage and databases > D1 SQL database > Create, name leolingo. Then the worker > Bindings > Add binding > D1 database, variable name DB, database leolingo. Paste translate-worker.js and Deploy. Numbers: worker address + /?stats. Until this is done the phones keep their days and send them later. Test: node worker/check.mjs (npm i --no-save miniflare@4 first).
