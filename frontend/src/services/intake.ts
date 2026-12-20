import type { AiExtractedWorkload } from "../types";

const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

interface IntakeResponse {
  status: string;
  message: string;
  workload?: AiExtractedWorkload;
}

export async function extractWorkload(
  description: string
): Promise<AiExtractedWorkload> {
  const response = await fetch(`${API_URL}/api/intake`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ description }),
  });

  const data = (await response.json()) as IntakeResponse;

  if (!response.ok || !data.workload) {
    throw new Error(data.message || "AI extraction failed.");
  }

  return data.workload;
}
