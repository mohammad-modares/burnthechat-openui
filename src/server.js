import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { scoreInput } from "./score.js";
import { toOpenUILang, generateWithGateway } from "./openui.js";

const port = process.env.PORT || 4173;
createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname === "/api/check") {
    const r = scoreInput(url.searchParams.get("q") || "");
    let lang = toOpenUILang(r), source = "local-generator";
    if (process.env.THESYS_API_KEY) {
      try { lang = await generateWithGateway(r, process.env.THESYS_API_KEY); source = "openui-gateway"; }
      catch { /* fall back to local Lang */ }
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ ...r, openuiLang: lang, source }));
  }
  const file = url.pathname === "/bundle.js" ? "../bundle.js" : "../index.html";
  const type = url.pathname === "/bundle.js" ? "text/javascript" : "text/html";
  const body = await readFile(new URL(file, import.meta.url));
  res.writeHead(200, { "Content-Type": type }); res.end(body);
}).listen(port, () => console.log(`http://localhost:${port}`));
