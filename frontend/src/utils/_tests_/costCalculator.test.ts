
import { describe, it, expect } from "vitest";
import type { WorkloadLine } from "../../types";
import {
  calculateMonthlyCost,
  calculateTotalMonthlyCost,
} from "../costCalculator";

const createWorkload = (
  overrides: Partial<WorkloadLine> = {}
): WorkloadLine => ({
  id: 1,
  provider: "OpenAI",
  model: "gpt-4.1",
  requestsPerMonth: 10000,
  avgInputTokens: 500,
  avgOutputTokens: 200,
  taskType: "chat",
  qualityRequirement: "high",
  repeatedPrefixShare: 40,
  requestsCanWait24h: 3000,
  ...overrides,
});

describe("Cost Calculator", () => {
  it("calculates monthly input and output costs correctly", () => {
    const workload = createWorkload();
    const pricing = {
      inputPricePerMillion: 2,
      outputPricePerMillion: 8,
    };

    const result = calculateMonthlyCost(workload, pricing);

    expect(result).toBe(26);
  });

  it("returns zero when monthly requests are zero", () => {
    const workload = createWorkload({ requestsPerMonth: 0 });
    const pricing = {
      inputPricePerMillion: 2,
      outputPricePerMillion: 8,
    };

    expect(calculateMonthlyCost(workload, pricing)).toBe(0);
  });

  it("returns zero when input and output tokens are zero", () => {
    const workload = createWorkload({
      avgInputTokens: 0,
      avgOutputTokens: 0,
    });
    const pricing = {
      inputPricePerMillion: 2,
      outputPricePerMillion: 8,
    };

    expect(calculateMonthlyCost(workload, pricing)).toBe(0);
  });

  it("calculates the total cost of multiple workloads", () => {
    const workloads = [
      createWorkload(),
      createWorkload({
        id: 2,
        requestsPerMonth: 1000,
        avgInputTokens: 1000,
        avgOutputTokens: 500,
      }),
    ];

    const pricingList = [
      { inputPricePerMillion: 2, outputPricePerMillion: 8 },
      { inputPricePerMillion: 2, outputPricePerMillion: 8 },
    ];

    expect(
      calculateTotalMonthlyCost(workloads, pricingList)
    ).toBe(32);
  });

  it("counts each workload exactly once in the total", () => {
    const workloads = [
      createWorkload(),
      createWorkload({ id: 2 }),
    ];

    const pricingList = [
      { inputPricePerMillion: 2, outputPricePerMillion: 8 },
      { inputPricePerMillion: 2, outputPricePerMillion: 8 },
    ];

    expect(
      calculateTotalMonthlyCost(workloads, pricingList)
    ).toBe(52);
  });

  it("throws an error when pricing is missing", () => {
    const workloads = [
      createWorkload(),
      createWorkload({ id: 2 }),
    ];

    const pricingList = [
      { inputPricePerMillion: 2, outputPricePerMillion: 8 },
    ];

    expect(() =>
      calculateTotalMonthlyCost(workloads, pricingList)
    ).toThrow("Pricing not found for workload 2");
  });
});
