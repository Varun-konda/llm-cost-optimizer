
import { Link, Navigate, useLocation } from "react-router-dom";
import type { WorkloadLine } from "../types";
import { calculateMonthlyCost } from "../utils/costCalculator";
import { getModelPricing } from "../utils/modelPricing";
import { getModelRecommendations } from "../utils/recommendationEngine";

function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function Results() {
  const location = useLocation();

  const state = location.state as
    | { workloads?: WorkloadLine[] }
    | null;

  const workloads = state?.workloads;

  if (!Array.isArray(workloads) || workloads.length === 0) {
    return <Navigate to="/workload" replace />;
  }

  const results = workloads.map((workload) => {
    const pricing = getModelPricing(
      workload.provider,
      workload.model
    );

    const currentCost = pricing
      ? calculateMonthlyCost(workload, pricing)
      : null;

    const recommendations =
        currentCost !== null
            ? getModelRecommendations(workload)
                .filter((item) => item.estimatedSavings > 0)
                .slice(0, 3)
            : [];

    const recommendation = recommendations[0] ?? null;

    const optimizedCost =
        recommendation?.monthlyCost ?? currentCost ?? 0;

    return {
      workload,
      currentCost,
      recommendations,
      recommendation,
      optimizedCost,
    };
  });

  const totalCurrentCost = results.reduce(
    (total, item) => total + (item.currentCost ?? 0),
    0
  );

  const totalOptimizedCost = results.reduce(
    (total, item) => total + item.optimizedCost,
    0
  );

  const totalSavings = totalCurrentCost - totalOptimizedCost;

  const savingsPercentage =
    totalCurrentCost > 0
      ? (totalSavings / totalCurrentCost) * 100
      : 0;

  const unpricedCount = results.filter(
    (item) => item.currentCost === null
  ).length;

  const chartMaximum = Math.max(totalCurrentCost, 1);

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link to="/" className="text-xl font-bold">
              Meterline<span className="text-blue-500">.</span>
            </Link>

            <h1 className="mt-6 text-3xl font-bold">
              Cost Analysis Dashboard
            </h1>

            <p className="mt-2 text-slate-400">
              Your LLM workload optimization results.
            </p>
          </div>

          <Link
            to="/workload"
            className="rounded-lg border border-slate-700 px-5 py-3 text-sm hover:bg-slate-800"
          >
            ← Edit Workloads
          </Link>
        </header>

        {/* Summary Cards */}
        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Current Monthly Cost
            </p>
            <p className="mt-3 text-2xl font-bold">
              {formatUsd(totalCurrentCost)}
            </p>
          </div>

          <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-6">
            <p className="text-sm text-green-400">
              Potential Monthly Savings
            </p>
            <p className="mt-3 text-2xl font-bold text-green-400">
              {formatUsd(totalSavings)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Optimized Monthly Cost
            </p>
            <p className="mt-3 text-2xl font-bold">
              {formatUsd(totalOptimizedCost)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Potential Savings
            </p>
            <p className="mt-3 text-2xl font-bold text-blue-400">
              {savingsPercentage.toFixed(1)}%
            </p>
          </div>

        </section>

        {/* Cost Comparison */}
        <section className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">
            Monthly Cost Comparison
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Current spending compared with the estimated optimized cost.
          </p>

          <div className="mt-8 space-y-6">

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-300">Current Cost</span>
                <span className="font-semibold">
                  {formatUsd(totalCurrentCost)}
                </span>
              </div>

              <div className="h-4 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-blue-500"
                  style={{
                    width: `${(totalCurrentCost / chartMaximum) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-300">Optimized Cost</span>
                <span className="font-semibold text-green-400">
                  {formatUsd(totalOptimizedCost)}
                </span>
              </div>

              <div className="h-4 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-green-500"
                  style={{
                    width: `${(totalOptimizedCost / chartMaximum) * 100}%`,
                  }}
                />
              </div>
            </div>

          </div>
        </section>

        {/* Workload Recommendations */}
        <section className="mt-8">
          <h2 className="text-xl font-semibold">
            Workload Recommendations
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Best cheaper compatible alternative for each workload.
          </p>

          <div className="mt-5 space-y-5">

            {results.map((item, index) => (
              <div
                key={item.workload.id}
                className="rounded-xl border border-slate-800 bg-slate-900 p-6"
              >
                <h3 className="text-lg font-semibold">
                  Workload {index + 1}
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Current model: {item.workload.provider} ·{" "}
                  {item.workload.model}
                </p>

                {item.currentCost === null ? (
                  <p className="mt-4 text-amber-400">
                    Pricing unavailable for this workload.
                  </p>
                ) : (
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">

                    <div className="rounded-lg bg-slate-800 p-4">
                      <p className="text-sm text-slate-400">
                        Current Monthly Cost
                      </p>
                      <p className="mt-2 text-xl font-bold">
                        {formatUsd(item.currentCost)}
                      </p>
                    </div>

                    <div className="rounded-lg bg-slate-800 p-4">
                      <p className="text-sm text-slate-400">
                        Optimized Monthly Cost
                      </p>
                      <p className="mt-2 text-xl font-bold text-green-400">
                        {formatUsd(item.optimizedCost)}
                      </p>
                    </div>

                    {item.recommendations.length > 0 ? (
                        <div className="sm:col-span-2 space-y-4">
                            <h3 className="text-lg font-semibold">
                            Top 3 Cheaper Alternatives
                            </h3>

                            {item.recommendations.map((recommendation, index) => (
                            <div
                                key={`${recommendation.provider}-${recommendation.model}`}
                                className="rounded-lg border border-slate-700 bg-slate-800 p-5"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <p className="text-sm text-blue-400">
                                    Alternative #{index + 1}
                                    </p>

                                    <h4 className="mt-1 text-lg font-semibold">
                                    {recommendation.provider} · {recommendation.model}
                                    </h4>
                                </div>

                                <span className="rounded-full bg-green-500/10 px-3 py-1 text-sm text-green-400">
                                    {recommendation.qualityTier} quality
                                </span>
                                </div>

                                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                                <div>
                                    <p className="text-sm text-slate-400">
                                    Monthly Cost
                                    </p>
                                    <p className="mt-1 font-semibold">
                                    {formatUsd(recommendation.monthlyCost)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-slate-400">
                                    Monthly Savings
                                    </p>
                                    <p className="mt-1 font-semibold text-green-400">
                                    {formatUsd(recommendation.estimatedSavings)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-slate-400">
                                    Savings Percentage
                                    </p>
                                    <p className="mt-1 font-semibold text-green-400">
                                    {recommendation.estimatedSavingsPercentage.toFixed(1)}%
                                    </p>
                                </div>
                                </div>

                                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                                {recommendation.reasoning}
                                </p>
                            </div>
                            ))}
                        </div>
                        ) : (
                        <div className="sm:col-span-2 rounded-lg bg-slate-800 p-4">
                            <p className="text-sm text-slate-300">
                            No cheaper compatible alternative was found.
                            Your current model remains the recommended choice.
                            </p>
                        </div>
                        )}

                  </div>
                )}
              </div>
            ))}

          </div>
        </section>

        {unpricedCount > 0 && (
          <p className="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-300">
            {unpricedCount} workload(s) were excluded from the cost
            calculation because pricing is unavailable.
          </p>
        )}

        {/* Disclaimer */}
        <p className="mt-8 text-xs leading-relaxed text-slate-500">
          Estimates are based on the available model pricing catalog and
          provisional quality-tier rules. Actual costs may vary.
          Test alternative models against your real workload before switching.
        </p>

      </div>
    </div>
  );
}

export default Results;
