
import type { Provider } from "../types";
import type { ModelPricing } from "./costCalculator";

export interface ModelCatalogEntry extends ModelPricing {
  provider: Provider;
  model: string;
  source: string;
  checkedAt: string;
  pricingNote?: string;
}

export const MODEL_PRICING: ModelCatalogEntry[] = [
  // Anthropic
  {
    provider: "Anthropic",
    model: "Claude Opus 5.5",
    inputPricePerMillion: 4,
    outputPricePerMillion: 20,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-16",
  },
  {
    provider: "Anthropic",
    model: "Claude Sonnet 5.5",
    inputPricePerMillion: 2,
    outputPricePerMillion: 10,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-16",
  },
  {
    provider: "Anthropic",
    model: "Claude Haiku 5.5",
    inputPricePerMillion: 0.1,
    outputPricePerMillion: 0.5,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-16",
    pricingNote: "Base rate for prompts up to 100,000 tokens.",
  },

  // Google Gemini
  {
    provider: "Google Gemini",
    model: "gemini-3.8-flash",
    inputPricePerMillion: 0.75,
    outputPricePerMillion: 3.75,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    checkedAt: "2026-12-16",
    pricingNote: "Prices effective through December 31, 2026.",
  },
  {
    provider: "Google Gemini",
    model: "gemini-3.5-flash-lite",
    inputPricePerMillion: 0.3,
    outputPricePerMillion: 2.5,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    checkedAt: "2026-12-16",
  },

  // DeepSeek
  {
    provider: "DeepSeek",
    model: "deepseek-flash",
    inputPricePerMillion: 0.3,
    outputPricePerMillion: 1.2,
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    checkedAt: "2026-12-16",
    pricingNote: "Peak rates; cache-hit pricing is not included.",
  },
  {
    provider: "DeepSeek",
    model: "deepseek-v4-pro",
    inputPricePerMillion: 1.32,
    outputPricePerMillion: 3.96,
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    checkedAt: "2026-12-16",
    pricingNote: "Peak rates; cache-hit pricing is not included.",
  },

  // Groq-hosted open-weight models
  {
    provider: "Groq",
    model: "openai/gpt-oss-120b",
    inputPricePerMillion: 0.33,
    outputPricePerMillion: 0.71,
    source: "https://console.groq.com/docs/models",
    checkedAt: "2026-12-16",
  },
  {
    provider: "Groq",
    model: "openai/gpt-oss-20b",
    inputPricePerMillion: 0.17,
    outputPricePerMillion: 0.36,
    source: "https://console.groq.com/docs/models",
    checkedAt: "2026-12-16",
  },
];

// Find pricing using provider and model name.
export function getModelPricing(
  provider: Provider,
  model: string
): ModelCatalogEntry | undefined {
  return MODEL_PRICING.find(
    (entry) =>
      entry.provider === provider &&
      entry.model.toLowerCase() === model.trim().toLowerCase()
  );
}
