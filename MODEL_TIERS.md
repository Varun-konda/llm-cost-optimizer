# Model Quality Tiers

## Overview

LLM Cost Optimizer uses quality requirements to filter model recommendations.

The goal is to help users identify potentially cheaper models while respecting their minimum quality requirements.

## Quality Levels

### Low
Suitable for simpler workloads where response quality requirements are less demanding.

Examples:
- Basic classification
- Simple extraction
- Straightforward text processing

### Medium
Suitable for general-purpose workloads that need a balance between cost and capability.

Examples:
- General chat applications
- Summarization
- Standard coding assistance

### High
Suitable for workloads where stronger reasoning, accuracy, and response quality are important.

Examples:
- Complex coding assistance
- Detailed analysis
- More demanding conversational applications

## Recommendation Logic

The recommendation engine uses model capability metadata to identify models that support the requested task type and meet the selected quality requirement.

Eligible models are compared using their estimated monthly costs.

The current model is excluded from alternative recommendations.

## Important Limitations

- These quality tiers are provisional application heuristics, not official provider quality ratings.
- Actual model performance depends on the workload, prompts, evaluation criteria, and user expectations.
- Users should validate recommended alternatives against their own quality benchmarks.
- Pricing and model capabilities may change over time.

## Design Principle

The recommendation engine prioritizes cost efficiency without recommending models that fall below the user's selected quality requirement.