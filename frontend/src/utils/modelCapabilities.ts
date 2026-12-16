import type { Provider, QualityRequirement } from "../types";

export type TaskType =
  | "chat"
  | "coding"
  | "summarization"
  | "classification"
  | "extraction";

export interface ModelCapability {
  provider: Provider;
  model: string;
  supportedTasks: TaskType[];
  qualityTier: QualityRequirement;
  reasoning: string;
}

// Provisional product heuristics, not official provider quality ratings.
export const MODEL_CAPABILITIES: ModelCapability[] = [
  // OpenAI
  {
    provider: "OpenAI",
    model: "gpt-6.3-astra",
    supportedTasks: ["chat", "coding", "summarization", "classification", "extraction"],
    qualityTier: "high",
    reasoning: "Flagship option for demanding reasoning and complex workloads.",
  },
  {
    provider: "OpenAI",
    model: "gpt-6.2-sol",
    supportedTasks: ["chat", "coding", "summarization", "classification", "extraction"],
    qualityTier: "medium",
    reasoning: "Balanced option for general-purpose workloads.",
  },
  {
    provider: "OpenAI",
    model: "gpt-6.1-terra",
    supportedTasks: ["chat", "summarization", "classification", "extraction"],
    qualityTier: "medium",
    reasoning: "Option for common text-processing workloads.",
  },
  {
    provider: "OpenAI",
    model: "gpt-6-luna",
    supportedTasks: ["chat", "summarization", "classification", "extraction"],
    qualityTier: "low",
    reasoning: "Budget-oriented option for simpler workloads.",
  },

  // Anthropic
  {
    provider: "Anthropic",
    model: "claude-fable-5-2",
    supportedTasks: ["chat", "coding", "summarization", "classification", "extraction"],
    qualityTier: "high",
    reasoning: "High-capability option for demanding reasoning and long-horizon tasks.",
  },
  {
    provider: "Anthropic",
    model: "claude-opus-5-5",
    supportedTasks: ["chat", "coding", "summarization", "classification", "extraction"],
    qualityTier: "high",
    reasoning: "Strong option for complex coding and knowledge work.",
  },
  {
    provider: "Anthropic",
    model: "claude-sonnet-5-5",
    supportedTasks: ["chat", "coding", "summarization", "classification", "extraction"],
    qualityTier: "medium",
    reasoning: "Balanced speed and capability for general-purpose tasks.",
  },

  // Mistral
  {
    provider: "Mistral",
    model: "mistral-large-4-0",
    supportedTasks: ["chat", "coding", "summarization", "classification", "extraction"],
    qualityTier: "high",
    reasoning: "General-purpose model for reasoning, coding, and agentic workloads.",
  },

  // DeepSeek
  {
    provider: "DeepSeek",
    model: "deepseek-flash",
    supportedTasks: ["chat", "summarization", "classification", "extraction"],
    qualityTier: "low",
    reasoning: "Budget-oriented option for high-volume and routine text workloads.",
  },
  {
    provider: "DeepSeek",
    model: "deepseek-v4-pro",
    supportedTasks: ["chat", "coding", "summarization", "classification", "extraction"],
    qualityTier: "high",
    reasoning: "Higher-capability option for complex reasoning and coding.",
  },

  // Groq-hosted open-weight models
  {
    provider: "Groq",
    model: "openai/gpt-oss-120b",
    supportedTasks: ["chat", "coding", "summarization", "classification", "extraction"],
    qualityTier: "high",
    reasoning: "Larger open-weight model for demanding reasoning and agentic tasks.",
  },
  {
    provider: "Groq",
    model: "openai/gpt-oss-20b",
    supportedTasks: ["chat", "summarization", "classification", "extraction"],
    qualityTier: "low",
    reasoning: "Smaller open-weight model for cost-sensitive routine tasks.",
  },


    // Google Gemini
  {
    provider: "Google Gemini",
    model: "gemini-2.5-pro",
    supportedTasks: [
      "chat",
      "coding",
      "summarization",
      "classification",
      "extraction",
    ],
    qualityTier: "high",
    reasoning: "Higher-capability option for complex reasoning and coding workloads.",
  },
  {
    provider: "Google Gemini",
    model: "gemini-2.5-flash",
    supportedTasks: [
      "chat",
      "coding",
      "summarization",
      "classification",
      "extraction",
    ],
    qualityTier: "medium",
    reasoning: "Balanced option for fast, cost-conscious general-purpose workloads.",
  },


];
