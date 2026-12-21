import { describe, it, expect } from "vitest";
import type { WorkloadLine } from "../../types";
import { getModelRecommendations } from "../recommendationEngine";

const createTestWorkload = (
  quality: "low" | "medium" | "high",
  taskType = "chat"
): WorkloadLine => ({
  id: 1,
  provider: "OpenAI",
  model: "gpt-6.2-sol",
  requestsPerMonth: 10000,
  avgInputTokens: 500,
  avgOutputTokens: 200,
  taskType,
  qualityRequirement: quality,
  repeatedPrefixShare: 0,
  requestsCanWait24h: 0,
});

describe("Recommendation Engine", () => {
  it("returns eligible models for low-quality workloads", () => {
    const recommendations = getModelRecommendations(createTestWorkload("low"));
    expect(recommendations.length).toBeGreaterThan(0);
  });

  it("returns only high-quality models for high-quality workloads", () => {
    const recommendations = getModelRecommendations(createTestWorkload("high"));
    expect(recommendations.length).toBeGreaterThan(0);
    expect(recommendations.every(model => model.qualityTier === "high")).toBe(true);
  });

  it("returns models sorted from cheapest to most expensive", () => {
    const recommendations = getModelRecommendations(createTestWorkload("low"));
    for (let i = 0; i < recommendations.length - 1; i++) {
      expect(recommendations[i].monthlyCost).toBeLessThanOrEqual(
        recommendations[i + 1].monthlyCost
      );
    }
  });

  it("returns no recommendations for an unsupported task", () => {
    const recommendations = getModelRecommendations(
      createTestWorkload("low", "unknown-task")
    );
    expect(recommendations).toHaveLength(0);
  });

  it("does not recommend the current model", () => {
    const workload = createTestWorkload("low");
    const recommendations = getModelRecommendations(workload);
    expect(recommendations.some(model => model.model === workload.model)).toBe(false);
  });

  it("calculates non-negative estimated savings", () => {
    const recommendations = getModelRecommendations(createTestWorkload("low"));
    expect(recommendations.every(model => model.estimatedSavings >= 0)).toBe(true);
  });


  it("calculates estimated savings exactly once against the current model", () => {
    const workload = createTestWorkload("low");
    const recommendations = getModelRecommendations(workload);

    const currentMonthlyCost = 30;

    for (const recommendation of recommendations) {
      expect(recommendation.estimatedSavings).toBe(
        Math.max(0, currentMonthlyCost - recommendation.monthlyCost)
      );

      expect(recommendation.estimatedSavingsPercentage).toBeCloseTo(
        (recommendation.estimatedSavings / currentMonthlyCost) * 100
      );
    }
  });

});

