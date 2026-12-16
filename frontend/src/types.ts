export type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google Gemini"
  | "Mistral"
  | "DeepSeek"
  | "Groq";

export type QualityRequirement =
  | "low"
  | "medium"
  | "high";

export interface WorkloadLine {
  id: number;
  provider: Provider;
  model: string;
  requestsPerMonth: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  taskType: string;
  qualityRequirement: QualityRequirement;
  repeatedPrefixShare: number;
  requestsCanWait24h: number;
}