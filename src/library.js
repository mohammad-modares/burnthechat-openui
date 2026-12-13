// Official OpenUI component library: components are defined with
// defineComponent + Zod schemas and rendered by @openuidev/react-lang's
// Renderer from the OpenUI Lang program text. Prop order in each schema is
// the positional argument order in the Lang.
import React from "react";
import { defineComponent, createLibrary, useRenderNode } from "@openuidev/react-lang";
import { z } from "zod/v4";

const h = React.createElement;
const COLORS = { "confirmed-risk": "#f85149", "risk-indicators": "#d29922", "no-known-reports": "#3fb950" };

const Dashboard = defineComponent({
  name: "Dashboard",
  description: "Safety dashboard shell with a title and child sections",
  props: z.object({
    title: z.string().describe("Dashboard title"),
    children: z.array(z.any()).describe("Child components"),
  }),
  component: ({ props }) => {
    const renderNode = useRenderNode();
    return h("div", { className: "card" },
      h("h2", null, props.title),
      renderNode(props.children));
  },
});

const VerdictCard = defineComponent({
  name: "VerdictCard",
  description: "Risk score and three-state verdict for the checked input",
  props: z.object({
    verdict: z.enum(["no-known-reports", "risk-indicators", "confirmed-risk"]),
    score: z.number().describe("Risk score 0-100"),
    kind: z.string().describe("Input kind: wallet, bot/link or message"),
    input: z.string().describe("The checked input (truncated)"),
  }),
  component: ({ props }) => h("div", null,
    h("div", { className: "big", style: { color: COLORS[props.verdict] } }, `${props.score}/100`),
    h("p", null, h("b", null, props.verdict), ` · ${props.kind}`),
    props.input ? h("p", { className: "muted" }, props.input) : null),
});

const FactorList = defineComponent({
  name: "FactorList",
  description: "List of risk factors behind the score",
  props: z.object({
    children: z.array(z.any()).describe("FactorRow components"),
  }),
  component: ({ props }) => {
    const renderNode = useRenderNode();
    return h("ul", null, renderNode(props.children));
  },
});

const FactorRow = defineComponent({
  name: "FactorRow",
  description: "One risk factor with its point contribution",
  props: z.object({
    label: z.string(),
    points: z.number(),
  }),
  component: ({ props }) => h("li", null, `${props.label} (+${props.points})`),
});

const Advice = defineComponent({
  name: "Advice",
  description: "Safety advice matching the verdict",
  props: z.object({
    verdict: z.enum(["no-known-reports", "risk-indicators", "confirmed-risk"]),
  }),
  component: ({ props }) => h("p", null,
    props.verdict === "no-known-reports"
      ? "No known reports — that is not a guarantee of safety."
      : "Do not connect a wallet or share a seed phrase."),
});

export const library = createLibrary({
  components: [Dashboard, VerdictCard, FactorList, FactorRow, Advice],
  root: "Dashboard",
});
