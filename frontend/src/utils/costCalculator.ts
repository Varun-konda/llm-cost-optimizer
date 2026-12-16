
import type { WorkloadLine } from "../types";

// Prices are in USD per 1 million tokens.
export interface ModelPricing {
  inputPricePerMillion: number;
  outputPricePerMillion: number;
}

// Calculate the monthly cost of one workload.
export function calculateMonthlyCost(
  workload: WorkloadLine,
  pricing: ModelPricing
): number {
  const monthlyInputTokens =
    workload.requestsPerMonth * workload.avgInputTokens;

  const monthlyOutputTokens =
    workload.requestsPerMonth * workload.avgOutputTokens;

  const inputCost =
    (monthlyInputTokens / 1_000_000) *
    pricing.inputPricePerMillion;

  const outputCost =
    (monthlyOutputTokens / 1_000_000) *
    pricing.outputPricePerMillion;

  return inputCost + outputCost;
}

// Calculate the total cost of multiple workloads.
export function calculateTotalMonthlyCost(
  workloads: WorkloadLine[],
  pricingList: ModelPricing[]
): number {
  return workloads.reduce((total, workload, index) => {
    const pricing = pricingList[index];

    if (!pricing) {
      throw new Error(`Pricing not found for workload ${index + 1}`);
    }

    return total + calculateMonthlyCost(workload, pricing);
  }, 0);
}
