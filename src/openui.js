// Generates a valid OpenUI Lang program for the safety dashboard.
// OpenUI Lang is positional statements, e.g. root = Dashboard("title", [...]).
// The program is rendered by the official @openuidev/react-lang Renderer
// against the component library in src/library.js — the Lang drives the UI.
// With THESYS_API_KEY set, the program is requested from OpenUI Gateway
// (https://api.thesys.dev/v1, OpenAI-compatible); without a key, a
// deterministic local generator emits the same Lang so the demo runs free.
const esc = s => String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, " ");
export function toOpenUILang(r) {
  const rows = r.factors.length
    ? r.factors.map(f => `FactorRow("${esc(f.label)}", ${f.pts})`).join(", ")
    : `FactorRow("No scam patterns matched", 0)`;
  return [
    `root = Dashboard("Mini App Safety Check", [verdict, factors, advice])`,
    `verdict = VerdictCard("${r.verdict}", ${r.score}, "${r.kind}", "${esc(r.input.slice(0, 80))}")`,
    `factors = FactorList([${rows}])`,
    `advice = Advice("${r.verdict}")`,
  ].join("\n");
}
export async function generateWithGateway(r, apiKey) {
  const res = await fetch("https://api.thesys.dev/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: "openui",
      messages: [
        { role: "system", content: "Emit only valid OpenUI Lang (positional statements, no JSX/HTML). Exact shape: root = Dashboard(\"Mini App Safety Check\", [verdict, factors, advice]) then verdict = VerdictCard(verdict, score, kind, input), factors = FactorList([FactorRow(label, points), ...]), advice = Advice(verdict). All strings double-quoted." },
        { role: "user", content: JSON.stringify(r) },
      ],
    }),
  });
  if (!res.ok) throw new Error(`Gateway ${res.status}`);
  const data = await res.json();
  const lang = data.choices?.[0]?.message?.content ?? "";
  // Only accept output that at least starts as a root statement; else fall back.
  return /^\s*root\s*=\s*Dashboard\(/.test(lang) ? lang.trim() : toOpenUILang(r);
}
