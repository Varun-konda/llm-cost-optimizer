import type {
  WorkloadLine,
  Provider,
  QualityRequirement,
} from "../types";

import { calculateMonthlyCost } from "./costCalculator";
import { MODEL_PRICING } from "./modelPricing";
import { MODEL_CAPABILITIES } from "./modelCapabilities";

export interface ModelRecommendation {
  provider: Provider;
  model: string;
  monthlyCost: number;
  inputPricePerMillion: number;
  outputPricePerMillion: number;
  source: string;
  qualityTier: QualityRequirement;
  reasoning: string;
  estimatedSavings: number;
  estimatedSavingsPercentage: number;
}

const QUALITY_LEVEL: Record<QualityRequirement, number> = {
  low: 1,
  medium: 2,
  high: 3,
};

export function getModelRecommendations(
  workload: WorkloadLine
): ModelRecommendation[] {
  const currentPricing = MODEL_PRICING.find(
    (item) =>
      item.provider === workload.provider &&
      item.model.toLowerCase() === workload.model.trim().toLowerCase()
  );

  if (!currentPricing) return [];

  const currentMonthlyCost = calculateMonthlyCost(
    workload,
    currentPricing
  );

  const recommendations: ModelRecommendation[] = [];

  for (const pricing of MODEL_PRICING) {
    if (
      pricing.provider === workload.provider &&
      pricing.model.toLowerCase() === workload.model.trim().toLowerCase()
    ) continue;

    const capability = MODEL_CAPABILITIES.find(
      (item) =>
        item.provider === pricing.provider &&
        item.model === pricing.model
    );

    if (!capability) continue;

    if (!capability.supportedTasks.includes(workload.taskType as never)) {
      continue;
    }

    if (
      QUALITY_LEVEL[capability.qualityTier] <
      QUALITY_LEVEL[workload.qualityRequirement]
    ) continue;

    const monthlyCost = calculateMonthlyCost(workload, pricing);
    const estimatedSavings = Math.max(
      0,
      currentMonthlyCost - monthlyCost
    );

    const estimatedSavingsPercentage =
      currentMonthlyCost > 0
        ? (estimatedSavings / currentMonthlyCost) * 100
        : 0;

    recommendations.push({
      provider: pricing.provider,
      model: pricing.model,
      monthlyCost,
      inputPricePerMillion: pricing.inputPricePerMillion,
      outputPricePerMillion: pricing.outputPricePerMillion,
      source: pricing.source,
      qualityTier: capability.qualityTier,
      reasoning: capability.reasoning,
      estimatedSavings,
      estimatedSavingsPercentage,
    });
  }

  return recommendations.sort(
    (a, b) => a.monthlyCost - b.monthlyCost
  );
}
