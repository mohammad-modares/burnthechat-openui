# Burn The Chat — entry pack (ready to submit)

- **Title:** ScamCheck UI — a Telegram Mini App safety dashboard generated as OpenUI Lang
- **Track:** Application
- **Repo:** https://github.com/mohammad-modares/burnthechat-openui
- **Live demo:** https://mohammad-modares.github.io/burnthechat-openui/
- **Demo video:** `demo.mp4` in repo root (72s, 1280×720, 666 KB) —
  https://github.com/mohammad-modares/burnthechat-openui/blob/master/demo.mp4
  Shows the real app: initial state → `send your seed phrase, guaranteed profit`
  → 80/100 confirmed-risk with factors → OpenUI Lang program expanded →
  `@kalameh_game_bot` → 0/100 no-known-reports (never "safe").

## Description (copy-paste)
ScamCheck UI is a Telegram Mini App safety dashboard whose UI is generated as OpenUI Lang,
not a chat wrapper. Paste a bot username, t.me link, wallet address, or suspicious message
and you get a risk score, a three-state verdict (no-known-reports / risk-indicators /
confirmed-risk — never "safe"), and the exact factors behind it. Every check emits a valid OpenUI Lang program
(root = Dashboard("Mini App Safety Check", [verdict, factors, advice]) with VerdictCard /
FactorList / FactorRow / Advice statements) that the official @openuidev/react-lang Renderer
renders against a defineComponent/createLibrary component library — the Lang drives the UI.
With a THESYS_API_KEY the Lang is requested from the OpenUI Gateway (api.thesys.dev/v1) with a
deterministic local fallback, so it also runs free with no card. Built from the scam-check
inside MiniBazaar, a trilingual Telegram Mini App marketplace with security reviews (150 listed
apps). Tests: 4/4 pass (`npm test`), including official createParser validation of the
generated Lang with zero errors.

## X post (user posts from @0xmadirax — exact copy-paste, 266 chars)
```
Built ScamCheck UI for Burn The Chat: paste a Telegram bot, t.me link, wallet or suspicious message and the safety dashboard is generated as OpenUI Lang — no chat. Three verdicts, never "safe".

Live: https://mohammad-modares.github.io/burnthechat-openui/
@openuidev
```
One-click: https://x.com/intent/post?text=Built%20ScamCheck%20UI%20for%20Burn%20The%20Chat%3A%20paste%20a%20Telegram%20bot%2C%20t.me%20link%2C%20wallet%20or%20suspicious%20message%20and%20the%20safety%20dashboard%20is%20generated%20as%20OpenUI%20Lang%20%E2%80%94%20no%20chat.%20Three%20verdicts%2C%20never%20%22safe%22.%0A%0ALive%3A%20https%3A//mohammad-modares.github.io/burnthechat-openui/%0A%40openuidev

## Remaining steps
1. Submit the entry form on burnthechat.com (title/description/track/repo/demo above).
2. Post the X post above (tagging @openuidev) from @0xmadirax.
Entries close 20 Dec 2026; $100 OpenUI credits for first 150 accepted shipped builds
(87/150 spots were left on 12 Dec — submit soon).
