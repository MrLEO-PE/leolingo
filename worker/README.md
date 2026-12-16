# Claude translator for the Leolingo website

1. Anthropic Console (console.anthropic.com): create an API key, and under Limits set a monthly spend limit (for example 5 USD).
2. Cloudflare (dash.cloudflare.com, free): Workers & Pages > Create > Hello World > Deploy, then Edit code, paste translate-worker.js, Deploy.
3. In the worker: Settings > Variables and secrets > Add > type Secret, name ANTHROPIC_API_KEY, value = your key. Deploy again.
4. Copy the worker address (https://something.workers.dev) and put it in src/translate.js as WORKER, build, push.
