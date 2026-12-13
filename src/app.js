// ScamCheck UI entry: scoring produces a result, the result becomes an
// OpenUI Lang program, and the official Renderer renders that program
// against src/library.js. The Lang text is the UI — nothing is hand-rendered.
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Renderer } from "@openuidev/react-lang";
import { library } from "./library.js";
import { scoreInput } from "./score.js";
import { toOpenUILang } from "./openui.js";

const h = React.createElement;

function App() {
  const params = new URLSearchParams(location.search);
  const [q, setQ] = useState(params.get("q") || "");
  const [lang, setLang] = useState(null);
  const [source, setSource] = useState("");
  const [errors, setErrors] = useState([]);

  async function go(value) {
    const text = value ?? q;
    let program, src;
    try {
      const res = await fetch("/api/check?q=" + encodeURIComponent(text));
      if (!res.ok) throw new Error(res.status);
      const r = await res.json();
      program = r.openuiLang; src = r.source;
    } catch {
      // Static fallback (GitHub Pages): same scoring + Lang generation in-page.
      program = toOpenUILang(scoreInput(text)); src = "local-generator";
    }
    setSource(src); setLang(program);
  }

  useEffect(() => { if (params.get("q")) go(params.get("q")); }, []);

  return h("main", null,
    h("h1", null, "🛡 ScamCheck UI"),
    h("p", null, "Paste a bot, t.me link, wallet, or suspicious message. The dashboard below is ",
      h("b", null, "OpenUI Lang"), " rendered by the official @openuidev/react-lang Renderer — no chat."),
    h("input", {
      value: q, placeholder: "@somebot, t.me/…, 0x…, or paste message",
      onChange: e => setQ(e.target.value),
      onKeyDown: e => { if (e.key === "Enter") go(); },
    }),
    h("button", { onClick: () => go() }, "Check"),
    lang && h(Renderer, {
      response: lang, library, isStreaming: false,
      onError: errs => setErrors(errs || []),
    }),
    lang && errors.length > 0 && h("p", { className: "muted" },
      "Renderer errors: " + errors.map(e => e.code || e.message).join(", ")),
    lang && h("details", params.get("open") === "1" ? { open: true } : null,
      h("summary", null, `OpenUI Lang (${source})`),
      h("pre", null, lang)));
}

createRoot(document.getElementById("root")).render(h(App));
