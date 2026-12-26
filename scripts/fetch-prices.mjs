// Saves the few model prices the site needs (USD per 1M tokens) from models.dev.
// Run by `npm run deploy`; if the download fails the last saved file is kept.
import { writeFile } from "node:fs/promises";

const OUT = new URL("../src/data/model-prices.json", import.meta.url);
const WANTED = {
  deepseekFlash: ["deepseek", "deepseek-flash"],
  codex: ["openai", "gpt-6.1-sol"], // the model my Codex sessions use
};

try {
  const res = await fetch("https://models.dev/api.json");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const all = await res.json();
  const prices = {};
  for (const [key, [provider, model]] of Object.entries(WANTED)) {
    const { input, cache_read, output } = all[provider]?.models?.[model]?.cost ?? {};
    if (![input, cache_read, output].every((n) => n > 0)) throw new Error(`${model} price is missing`);
    prices[key] = { input, cache_read, output };
  }
  await writeFile(OUT, JSON.stringify(prices, null, 2) + "\n");
  console.log("Model prices saved:", prices);
} catch (err) {
  console.warn(`Could not refresh model prices, keeping the saved ones: ${err.message}`);
}
