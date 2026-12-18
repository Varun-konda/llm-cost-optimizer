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


export interface AiExtractedWorkload {
  provider: string | null;
  model: string | null;
  requestsPerMonth: number | null;
  avgInputTokens: number | null;
  avgOutputTokens: number | null;
  taskType:
    | "chat"
    | "coding"
    | "summarization"
    | "classification"
    | "extraction"
    | null;
  qualityRequirement: QualityRequirement | null;
  repeatedPrefixPercentage: number | null;
  shareCanWait24Hours: number | null;
  inferredFields: string[];
}
