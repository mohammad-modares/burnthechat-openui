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
test("emits OpenUI Lang dashboard", () => {
  const lang = toOpenUILang(scoreInput("guaranteed profit 100x"));
  assert.match(lang, /<Dashboard/); assert.match(lang, /VerdictCard/); assert.match(lang, /FactorRow/);
});
