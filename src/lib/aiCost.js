import prices from "../data/model-prices.json" with { type: "json" };

// WakaTime prices DeepSeek and editor/CLI names at a much dearer default rate, so those are
// worked out here from what I run in them. List prices, so these are estimates.
const PRICED_HERE = [
  [/^(deepseek|opencode)/i, prices.deepseekFlash], // off-peak; I run DeepSeek Flash in OpenCode
  [/^codex-/i, prices.codex],
];
// A tool name, not a model: there is no way to know what to charge.
const UNKNOWN_MODEL = /^(cline|continue|goose|kiro|pi$|qoder|roo|windsurf)/i;

// USD for one entry of WakaTime's ai_model_breakdown, or null when it can't be known.
export const modelCost = (m) => {
  if (UNKNOWN_MODEL.test(m.name)) return null;
  const p = PRICED_HERE.find(([name]) => name.test(m.name))?.[1];
  if (!p) return m.cost ?? 0;
  return ((m.input_tokens ?? 0) * p.input +
    (m.cached_input_tokens ?? 0) * p.cache_read +
    (m.output_tokens ?? 0) * p.output) / 1e6;
};
