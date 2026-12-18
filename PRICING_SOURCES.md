# Pricing Sources

## Overview

LLM Cost Optimizer uses provider-published API pricing to estimate monthly LLM usage costs.

All prices are expressed in USD per one million tokens.

The catalog stores standard input and output token prices. Special pricing conditions, including caching, batch processing, and context-length limits, are documented separately.

## Provider Pricing Catalog

### OpenAI

Source: https://developers.openai.com/api/docs/pricing

| Model | Input ($/1M) | Output ($/1M) |
|---|---:|---:|
| GPT-6.3 Astra | 8.00 | 40.00 |
| GPT-6.2 Sol | 2.00 | 10.00 |
| GPT-6.1 Terra | 1.00 | 5.00 |
| GPT-6 Luna | 0.10 | 0.50 |
| GPT-4.1 | 1.50 | 6.00 |

Note: GPT-4.1 is deprecated. Check the provider's deprecation schedule before using it for new workloads.

### Anthropic

Source: https://platform.claude.com/docs/en/about-claude/pricing

| Model | Input ($/1M) | Output ($/1M) |
|---|---:|---:|
| Claude Fable 5.2 | 8.00 | 40.00 |
| Claude Opus 5.5 | 4.00 | 20.00 |
| Claude Sonnet 5.5 | 2.00 | 10.00 |

### Mistral

Source: https://docs.mistral.ai/inference/pricing

| Model | Input ($/1M) | Output ($/1M) |
|---|---:|---:|
| Mistral Large 4 | 0.70 | 2.10 |

### DeepSeek

Source: https://api-docs.deepseek.com/quick_start/pricing/

| Model | Input ($/1M) | Output ($/1M) |
|---|---:|---:|
| DeepSeek Flash | 0.30 | 1.20 |
| DeepSeek V4 Pro | 1.32 | 3.96 |

Note: These input prices represent peak cache-miss rates. Cache-hit and off-peak rates are lower.

### Groq

Sources:
- https://console.groq.com/docs/model/openai/gpt-oss-120b
- https://console.groq.com/docs/model/openai/gpt-oss-20b

| Model | Input ($/1M) | Output ($/1M) |
|---|---:|---:|
| GPT-OSS 120B | 0.33 | 0.71 |
| GPT-OSS 20B | 0.17 | 0.36 |

### Google Gemini

Source: https://ai.google.dev/gemini-api/docs/pricing

| Model | Input ($/1M) | Output ($/1M) |
|---|---:|---:|
| Gemini 2.5 Pro | 1.25 | 10.00 |
| Gemini 2.5 Flash | 0.30 | 2.50 |

Note: Gemini 2.5 Pro has higher rates for prompts exceeding 200,000 input tokens. Verify current model availability and pricing before production use.

## Verification Dates

- Initial provider pricing checks: December 16, 2026.
- GPT-4.1 pricing rechecked: December 18, 2026.
- Pricing should be reviewed whenever a provider changes its models or rates.

## Calculation Method

The application estimates monthly cost using:

Monthly Input Cost = (Monthly Input Tokens / 1,000,000) × Input Price

Monthly Output Cost = (Monthly Output Tokens / 1,000,000) × Output Price

Monthly Total Cost = Monthly Input Cost + Monthly Output Cost

## Pricing Limitations

- Estimates use standard input and output token rates.
- Taxes, discounts, regional differences, and provider-specific fees may not be included.
- Prompt caching and batch discounts are not automatically applied unless explicitly implemented in the calculation logic.
- Actual invoices may differ due to additional provider billing rules.
- Prices are snapshots and should not be treated as guaranteed future rates.

## Design Principle

Pricing data is maintained separately from the cost calculation logic so that provider rates can be updated without changing the underlying calculation formulas.