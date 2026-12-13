# ScamCheck UI — Burn The Chat (OpenUI)

A Telegram Mini App safety dashboard whose UI is **generated as OpenUI Lang**, not a chat wrapper.
Paste a bot username, t.me link, wallet address, or suspicious message → get a risk score,
a three-state verdict (`no-known-reports` / `risk-indicators` / `confirmed-risk` — never "safe"),
and the exact factors behind it. Built from the scam-check inside [MiniBazaar](https://minibazaar.app),
a trilingual Telegram Mini App marketplace with security reviews.

## How OpenUI does real work
- `src/openui.js` emits a **valid OpenUI Lang** program for every check — positional statements, e.g.
  `root = Dashboard("Mini App Safety Check", [verdict, factors, advice])` with
  `verdict = VerdictCard("confirmed-risk", 80, "message", "…")`, `FactorList([FactorRow("…", 50), …])`, `Advice("…")`.
- `src/library.js` defines those components with the official `defineComponent` + Zod schemas and
  `createLibrary({ root: "Dashboard" })`; `src/app.js` renders the program with the official
  **`Renderer` from `@openuidev/react-lang`** — the Lang text drives the UI, nothing is hand-rendered.
- A test parses generated programs with the official `createParser` and asserts zero errors/unresolved refs.
- With `THESYS_API_KEY` set, the Lang is requested from **OpenUI Gateway**
  (`https://api.thesys.dev/v1`, OpenAI-compatible) and falls back to the local generator on error.
- Without a key it runs fully free — no card, no signup — so judges can run it instantly.

## Run
```bash
npm install
npm start          # builds bundle.js, serves http://localhost:4173
npm test           # 4 tests incl. official-parser validity
npm run build      # esbuild -> bundle.js (committed for GitHub Pages)
THESYS_API_KEY=sk-th-… npm start   # optional: generate via OpenUI Gateway
```

## Demo script (≤2 min)
1. Open the app. "This is not a chat — the whole dashboard is OpenUI Lang."
2. Paste `send your seed phrase, guaranteed profit` → 80/100, confirmed-risk, factors listed.
3. Expand "OpenUI Lang" → show the generated program.
4. Paste `@kalameh_game_bot` → no-known-reports, with the honest "not a guarantee" note.
5. Close: "Same engine powers MiniBazaar's scam-check for 150 listed Mini Apps."

## Live demo
https://mohammad-modares.github.io/burnthechat-openui/ (static build — same scoring in-page;
the Node server adds the optional OpenUI Gateway path). Demo video: `demo.mp4` (72s).
