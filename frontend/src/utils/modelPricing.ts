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
  // OpenAI — standard API pricing
  {
    provider: "OpenAI",
    model: "gpt-6.3-astra",
    inputPricePerMillion: 8,
    outputPricePerMillion: 40,
    source: "https://developers.openai.com/api/docs/pricing",
    checkedAt: "2026-12-16",
  },
  {
    provider: "OpenAI",
    model: "gpt-6.2-sol",
    inputPricePerMillion: 2,
    outputPricePerMillion: 10,
    source: "https://developers.openai.com/api/docs/pricing",
    checkedAt: "2026-12-16",
  },
  {
    provider: "OpenAI",
    model: "gpt-6.1-terra",
    inputPricePerMillion: 1,
    outputPricePerMillion: 5,
    source: "https://developers.openai.com/api/docs/pricing",
    checkedAt: "2026-12-16",
  },
  {
    provider: "OpenAI",
    model: "gpt-6-luna",
    inputPricePerMillion: 0.1,
    outputPricePerMillion: 0.5,
    source: "https://developers.openai.com/api/docs/pricing",
    checkedAt: "2026-12-16",
  },



  {
    provider: "OpenAI",
    model: "gpt-4.1",
    inputPricePerMillion: 1.5,
    outputPricePerMillion: 6,
    source: "https://developers.openai.com/api/docs/pricing",
    checkedAt: "2026-12-18",
    pricingNote: "Deprecated. Scheduled to shut down on January 14, 2027. Consider migrating to gpt-6-luna.",
  },


  // Anthropic — standard API pricing
  {
    provider: "Anthropic",
    model: "claude-fable-5-2",
    inputPricePerMillion: 8,
    outputPricePerMillion: 40,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-16",
  },
  {
    provider: "Anthropic",
    model: "claude-opus-5-5",
    inputPricePerMillion: 4,
    outputPricePerMillion: 20,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-16",
  },
  {
    provider: "Anthropic",
    model: "claude-sonnet-5-5",
    inputPricePerMillion: 2,
    outputPricePerMillion: 10,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-16",
  },

  // Mistral — standard API pricing
  {
    provider: "Mistral",
    model: "mistral-large-4-0",
    inputPricePerMillion: 0.7,
    outputPricePerMillion: 2.1,
    source: "https://docs.mistral.ai/inference/pricing",
    checkedAt: "2026-12-16",
  },

  // DeepSeek — peak, cache-miss input pricing
  {
    provider: "DeepSeek",
    model: "deepseek-flash",
    inputPricePerMillion: 0.3,
    outputPricePerMillion: 1.2,
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    checkedAt: "2026-12-16",
    pricingNote: "Peak cache-miss input rate. Cache hits and off-peak rates are lower.",
  },
  {
    provider: "DeepSeek",
    model: "deepseek-v4-pro",
    inputPricePerMillion: 1.32,
    outputPricePerMillion: 3.96,
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    checkedAt: "2026-12-16",
    pricingNote: "Peak cache-miss input rate. Cache hits and off-peak rates are lower.",
  },

  // Groq — hosted GPT-OSS models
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
  // Google Gemini — standard paid-tier text pricing
  {
    provider: "Google Gemini",
    model: "gemini-2.5-pro",
    inputPricePerMillion: 1.25,
    outputPricePerMillion: 10,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    checkedAt: "2026-12-16",
    pricingNote: "Standard pricing for prompts up to 200K input tokens.",
  },
  {
    provider: "Google Gemini",
    model: "gemini-2.5-flash",
    inputPricePerMillion: 0.30,
    outputPricePerMillion: 2.50,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    checkedAt: "2026-12-16",
  },
];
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


