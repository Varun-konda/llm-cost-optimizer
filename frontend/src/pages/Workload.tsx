
import { useEffect, useState } from "react";
import type {
  WorkloadLine,
  Provider,
  QualityRequirement,
} from "../types";
import { calculateMonthlyCost } from "../utils/costCalculator";
import { getModelPricing, MODEL_PRICING } from "../utils/modelPricing";
import { getModelRecommendations } from "../utils/recommendationEngine";

const getDefaultModel = (provider: Provider): string =>
  MODEL_PRICING.find((item) => item.provider === provider)?.model ?? "";

const createWorkload = (id: number): WorkloadLine => ({
  id,
  provider: "OpenAI",
  model: getDefaultModel("OpenAI"),
  requestsPerMonth: 10000,
  avgInputTokens: 500,
  avgOutputTokens: 200,
  taskType: "chat",
  qualityRequirement: "medium",
  repeatedPrefixShare: 0,
  requestsCanWait24h: 0,
});

function normalizeWorkload(item: WorkloadLine): WorkloadLine {
  const models = MODEL_PRICING.filter(
    (entry) => entry.provider === item.provider
  );

  const modelExists = models.some(
    (entry) => entry.model.toLowerCase() === item.model?.trim().toLowerCase()
  );

  return {
    ...item,
    model: modelExists ? item.model : (models[0]?.model ?? ""),
  };
}

function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function Workload() {
  const [workloads, setWorkloads] = useState<WorkloadLine[]>(() => {
    const saved = localStorage.getItem("llm-workloads");

    if (saved) {
      try {
        const parsed = JSON.parse(saved) as WorkloadLine[];
        return parsed.map(normalizeWorkload);
      } catch {
        return [createWorkload(1)];
      }
    }

    const oldSaved = localStorage.getItem("llm-workload");

    if (oldSaved) {
      try {
        return [normalizeWorkload(JSON.parse(oldSaved) as WorkloadLine)];
      } catch {
        return [createWorkload(1)];
      }
    }

    return [createWorkload(1)];
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [validated, setValidated] = useState(false);

  useEffect(() => {
    localStorage.setItem("llm-workloads", JSON.stringify(workloads));
  }, [workloads]);

  const getWorkloadCost = (workload: WorkloadLine): number | null => {
    const pricing = getModelPricing(workload.provider, workload.model);

    if (!pricing) return null;

    if (
      !Number.isFinite(workload.requestsPerMonth) ||
      workload.requestsPerMonth <= 0 ||
      !Number.isFinite(workload.avgInputTokens) ||
      workload.avgInputTokens < 0 ||
      !Number.isFinite(workload.avgOutputTokens) ||
      workload.avgOutputTokens < 0
    ) {
      return null;
    }

    return calculateMonthlyCost(workload, pricing);
  };

  const updateField = <K extends keyof WorkloadLine>(
    id: number,
    field: K,
    value: WorkloadLine[K]
  ) => {
    setWorkloads((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );

    setValidated(false);
  };

  const updateProvider = (id: number, provider: Provider) => {
    const firstModel = getDefaultModel(provider);

    setWorkloads((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, provider, model: firstModel }
          : item
      )
    );

    setValidated(false);
  };

  const addWorkload = () => {
    setWorkloads((previous) => [
      ...previous,
      createWorkload(Date.now()),
    ]);
    setValidated(false);
  };

  const removeWorkload = (id: number) => {
    setWorkloads((previous) =>
      previous.filter((item) => item.id !== id)
    );
    setValidated(false);
  };

  const validateWorkloads = () => {
    const newErrors: string[] = [];

    if (workloads.length === 0) {
      newErrors.push("Please add at least one workload.");
    }

    workloads.forEach((item, index) => {
      const number = index + 1;

      if (!item.model.trim()) {
        newErrors.push(`Workload ${number}: Please select a model.`);
      }

      if (!getModelPricing(item.provider, item.model)) {
        newErrors.push(
          `Workload ${number}: Pricing is unavailable for the selected model.`
        );
      }

      if (
        !Number.isFinite(item.requestsPerMonth) ||
        item.requestsPerMonth <= 0
      ) {
        newErrors.push(
          `Workload ${number}: Monthly requests must be greater than zero.`
        );
      }

      if (
        !Number.isFinite(item.avgInputTokens) ||
        item.avgInputTokens < 0 ||
        !Number.isFinite(item.avgOutputTokens) ||
        item.avgOutputTokens < 0
      ) {
        newErrors.push(
          `Workload ${number}: Token values cannot be negative.`
        );
      }

      if (
        !Number.isFinite(item.repeatedPrefixShare) ||
        item.repeatedPrefixShare < 0 ||
        item.repeatedPrefixShare > 100
      ) {
        newErrors.push(
          `Workload ${number}: Repeated prefix share must be between 0 and 100.`
        );
      }

      if (
        !Number.isFinite(item.requestsCanWait24h) ||
        item.requestsCanWait24h < 0 ||
        item.requestsCanWait24h > item.requestsPerMonth
      ) {
        newErrors.push(
          `Workload ${number}: Requests that can wait must be between 0 and total monthly requests.`
        );
      }
    });

    setErrors(newErrors);
    setValidated(true);
    return newErrors.length === 0;
  };

  const totalMonthlyCost = workloads.reduce(
    (total, workload) => total + (getWorkloadCost(workload) ?? 0),
    0
  );

  const unpricedWorkloads = workloads.filter(
    (workload) => getWorkloadCost(workload) === null
  ).length;

  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold">Analyze Your Workload</h1>

        <p className="mt-2 text-slate-400">
          Add all the LLM workloads you want to analyze.
        </p>

        {workloads.map((workload, index) => {
          const availableModels = MODEL_PRICING.filter(
            (item) => item.provider === workload.provider
          );

          const workloadCost = getWorkloadCost(workload);

          const recommendations =
            workloadCost !== null
              ? getModelRecommendations(workload)
                  .filter(
                    (recommendation) =>
                      recommendation.estimatedSavings > 0
                  )
                  .slice(0, 3)
              : [];

          return (
            <div
              key={workload.id}
              className="mt-8 space-y-5 rounded-xl border border-slate-800 bg-slate-900 p-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">
                  Workload {index + 1}
                </h2>

                {workloads.length > 1 && (
                  <button
                    onClick={() => removeWorkload(workload.id)}
                    className="text-sm text-red-400 hover:text-red-300"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  AI Provider
                </label>

                <select
                  value={workload.provider}
                  onChange={(e) =>
                    updateProvider(workload.id, e.target.value as Provider)
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                >
                  <option value="OpenAI">OpenAI</option>
                  <option value="Anthropic">Anthropic</option>
                  <option value="Google Gemini">Google Gemini</option>
                  <option value="Mistral">Mistral</option>
                  <option value="DeepSeek">DeepSeek</option>
                  <option value="Groq">Groq</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Model
                </label>

                <select
                  value={workload.model}
                  onChange={(e) =>
                    updateField(workload.id, "model", e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                >
                  {availableModels.length === 0 && (
                    <option value="">No models available</option>
                  )}

                  {availableModels.map((item) => (
                    <option key={item.model} value={item.model}>
                      {item.model}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Monthly Requests
                </label>
                <input
                  type="number"
                  min="1"
                  value={workload.requestsPerMonth}
                  onChange={(e) =>
                    updateField(
                      workload.id,
                      "requestsPerMonth",
                      Number(e.target.value)
                    )
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Average Input Tokens
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={workload.avgInputTokens}
                    onChange={(e) =>
                      updateField(
                        workload.id,
                        "avgInputTokens",
                        Number(e.target.value)
                      )
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Average Output Tokens
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={workload.avgOutputTokens}
                    onChange={(e) =>
                      updateField(
                        workload.id,
                        "avgOutputTokens",
                        Number(e.target.value)
                      )
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Task Type
                </label>
                <select
                  value={workload.taskType}
                  onChange={(e) =>
                    updateField(workload.id, "taskType", e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                >
                  <option value="chat">Chat / Customer Support</option>
                  <option value="coding">Coding</option>
                  <option value="summarization">Summarization</option>
                  <option value="classification">Classification</option>
                  <option value="extraction">Data Extraction</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Quality Requirement
                </label>
                <select
                  value={workload.qualityRequirement}
                  onChange={(e) =>
                    updateField(
                      workload.id,
                      "qualityRequirement",
                      e.target.value as QualityRequirement
                    )
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Repeated Prefix Share (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={workload.repeatedPrefixShare}
                  onChange={(e) =>
                    updateField(
                      workload.id,
                      "repeatedPrefixShare",
                      Number(e.target.value)
                    )
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Requests That Can Wait Up to 24 Hours
                </label>
                <input
                  type="number"
                  min="0"
                  value={workload.requestsCanWait24h}
                  onChange={(e) =>
                    updateField(
                      workload.id,
                      "requestsCanWait24h",
                      Number(e.target.value)
                    )
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                />
              </div>

              <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                <p className="text-sm text-slate-400">
                  Estimated Monthly Cost
                </p>

                {workloadCost !== null ? (
                  <p className="mt-1 text-2xl font-bold text-green-400">
                    {formatUsd(workloadCost)}
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-amber-400">
                    Pricing unavailable for this provider/model combination.
                  </p>
                )}
              </div>

              {/* Model recommendations */}
              {workloadCost !== null && (
                <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
                  <h3 className="text-lg font-semibold text-blue-300">
                    Cheaper Model Recommendations
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    Alternative models that meet your selected minimum
                    quality tier and have a lower estimated cost.
                  </p>

                  {recommendations.length > 0 ? (
                    <div className="mt-4 space-y-3">
                      {recommendations.map((recommendation, i) => (
                        <div
                          key={`${recommendation.provider}-${recommendation.model}`}
                          className="rounded-lg border border-slate-700 bg-slate-900 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="font-semibold">
                                {i + 1}. {recommendation.model}
                              </p>
                              <p className="text-sm text-slate-400">
                                {recommendation.provider} ·{" "}
                                {recommendation.qualityTier} quality tier
                              </p>
                            </div>

                            <span className="rounded-full bg-green-500/10 px-3 py-1 text-sm font-semibold text-green-400">
                              Save{" "}
                              {recommendation.estimatedSavingsPercentage.toFixed(
                                1
                              )}
                              %
                            </span>
                          </div>

                          <div className="mt-3 grid grid-cols-2 gap-3">
                            <div>
                              <p className="text-xs text-slate-400">
                                Estimated monthly cost
                              </p>
                              <p className="mt-1 font-semibold">
                                {formatUsd(recommendation.monthlyCost)}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-slate-400">
                                Estimated monthly savings
                              </p>
                              <p className="mt-1 font-semibold text-green-400">
                                {formatUsd(recommendation.estimatedSavings)}
                              </p>
                            </div>
                          </div>

                          <p className="mt-3 text-sm text-slate-400">
                            {recommendation.reasoning}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-4 text-sm text-slate-400">
                      No cheaper compatible alternatives were found for
                      this workload using the current model catalog and
                      quality rules.
                    </p>
                  )}

                  <p className="mt-4 text-xs text-slate-500">
                    Estimates are based on catalog pricing and provisional
                    quality-tier rules. Test alternatives against your
                    actual workload before switching.
                  </p>
                </div>
              )}
            </div>
          );
        })}

        <button
          onClick={addWorkload}
          className="mt-6 w-full rounded-lg border border-blue-500 py-3 text-blue-400 hover:bg-blue-500/10"
        >
          + Add Another Workload
        </button>

        <button
          onClick={validateWorkloads}
          className="mt-4 w-full rounded-lg bg-blue-600 py-3 font-semibold hover:bg-blue-700"
        >
          Validate Workloads
        </button>

        {validated && errors.length > 0 && (
          <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-4">
            <h3 className="font-semibold text-red-400">
              Please correct these errors:
            </h3>
            {errors.map((error, index) => (
              <p key={index} className="mt-2 text-sm text-red-300">
                {error}
              </p>
            ))}
          </div>
        )}

        {validated && errors.length === 0 && (
          <p className="mt-4 rounded-lg bg-green-500/10 p-4 text-green-400">
            All workloads passed validation!
          </p>
        )}

        <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="font-semibold">Workload Summary</h2>

          <p className="mt-2 text-slate-400">
            Total workload entries: {workloads.length}
          </p>

          <p className="mt-1 text-slate-400">
            Total monthly requests:{" "}
            {workloads
              .reduce((total, item) => total + item.requestsPerMonth, 0)
              .toLocaleString()}
          </p>

          <div className="mt-4 border-t border-slate-700 pt-4">
            <p className="text-sm text-slate-400">Known Monthly Cost</p>
            <p className="mt-1 text-3xl font-bold text-green-400">
              {formatUsd(totalMonthlyCost)}
            </p>

            {unpricedWorkloads > 0 && (
              <p className="mt-2 text-sm text-amber-400">
                {unpricedWorkloads} workload(s) excluded because pricing is
                unavailable or the token/request values are invalid.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Workload;
