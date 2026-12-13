import { test } from "node:test";
import assert from "node:assert";
import { scoreInput } from "../src/score.js";
import { toOpenUILang } from "../src/openui.js";

test("seed phrase = confirmed risk", () => {
  const r = scoreInput("send your seed phrase to verify");
  assert.equal(r.verdict, "confirmed-risk"); assert.ok(r.score >= 50);
});
test("clean bot = no known reports, never 'safe'", () => {
  const r = scoreInput("@kalameh_game_bot");
  assert.equal(r.verdict, "no-known-reports");
  assert.ok(!JSON.stringify(r).includes('"safe"'));
});
test("emits valid positional OpenUI Lang (no JSX markup)", () => {
  const lang = toOpenUILang(scoreInput("guaranteed profit 100x"));
  assert.match(lang, /^root = Dashboard\("Mini App Safety Check", \[verdict, factors, advice\]\)/m);
  assert.match(lang, /verdict = VerdictCard\("risk-indicators", 30, "message", /);
  assert.match(lang, /FactorRow\("Guaranteed-profit claim", 30\)/);
  assert.ok(!lang.includes("<"), "OpenUI Lang must not contain JSX/HTML markup");
});

test("official OpenUI parser accepts the generated program with zero errors", async () => {
  const { createParser } = await import("@openuidev/react-lang");
  const { library } = await import("../src/library.js");
  const parser = createParser(library.toJSONSchema(), library.root);
  for (const input of ["send your seed phrase, guaranteed profit", "@kalameh_game_bot", "0x" + "a".repeat(40)]) {
    const result = parser.parse(toOpenUILang(scoreInput(input)));
    assert.deepEqual(result.meta.errors, [], `parse errors for ${input}`);
    assert.deepEqual(result.meta.unresolved ?? [], [], `unresolved refs for ${input}`);
    assert.equal(result.root?.typeName, "Dashboard");
    assert.deepEqual(result.root.props.children.map(c => c.typeName), ["VerdictCard", "FactorList", "Advice"]);
  }
});
