// Generates an OpenUI Lang program for the safety dashboard.
// With THESYS_API_KEY set, the program is requested from OpenUI Gateway
// (https://api.thesys.dev/v1, OpenAI-compatible) and validated server-side;
// without a key, a deterministic local generator emits the same Lang so the
// demo runs free with no card. Either way the UI is OpenUI Lang, not chat.
const esc = s => String(s).replace(/"/g, '\\"');
export function toOpenUILang(r) {
  const rows = r.factors.length
    ? r.factors.map(f => `    FactorRow(label="${esc(f.label)}", points=${f.pts})`).join(",\n")
    : `    FactorRow(label="No scam patterns matched", points=0)`;
  return `<Dashboard title="Mini App Safety Check">
  <VerdictCard verdict="${r.verdict}" score=${r.score} kind="${r.kind}" input="${esc(r.input.slice(0, 80))}" />
  <FactorList>
${rows}
  </FactorList>
  <Advice verdict="${r.verdict}" />
</Dashboard>`;
}
export async function generateWithGateway(r, apiKey) {
  const res = await fetch("https://api.thesys.dev/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: "openui",
      messages: [
        { role: "system", content: "Emit only OpenUI Lang for a safety dashboard using Dashboard, VerdictCard, FactorList, FactorRow, Advice components." },
        { role: "user", content: JSON.stringify(r) },
      ],
    }),
  });
  if (!res.ok) throw new Error(`Gateway ${res.status}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? toOpenUILang(r);
}
