
import type { WorkloadLine } from "../types";

const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

interface SaveWorkloadResponse {
  status: string;
  message: string;
  databaseId?: number;
}

export async function saveWorkload(
  workload: WorkloadLine
): Promise<SaveWorkloadResponse> {
  const response = await fetch(`${API_URL}/api/workloads`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(workload),
  });

  const data = (await response.json()) as SaveWorkloadResponse;

  if (!response.ok) {
    throw new Error(data.message || "Failed to save workload.");
  }

  return data;
}
