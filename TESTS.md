# Test Documentation

## Overview

The project uses Vitest for frontend unit tests and Pytest for backend validation tests.

## Frontend Tests

**Framework:** Vitest

**Test files:**
- `src/utils/_tests_/recommendationEngine.test.ts`
- `src/utils/_tests_/costCalculator.test.ts`

### Recommendation Engine Tests
- Returns eligible models for low-quality workloads.
- Filters models based on high-quality requirements.
- Sorts recommendations by estimated cost.
- Handles unsupported task types.
- Does not recommend the currently selected model.
- Calculates non-negative estimated savings.

### Cost Calculator Tests
- Calculates monthly input and output costs.
- Returns zero when monthly requests are zero.
- Returns zero when input and output tokens are zero.
- Calculates total costs across multiple workloads.
- Counts each workload exactly once.
- Handles missing pricing information.

## Backend Tests

**Framework:** Pytest

**Test file:** `backend/tests/test_schema.py`

### Schema Validation Tests
- Accepts valid workload data.
- Rejects percentages outside the permitted range.
- Rejects unsupported task types.
- Rejects missing required fields.
- Rejects unexpected fields.

## Test Results

Latest recorded results:

| Test suite | Result |
|---|---:|
| Frontend | 12 passed |
| Backend | 5 passed |
| Total | 17 passed |

Frontend production build completed successfully.

## Running Tests

### Frontend

From the `frontend` directory:

```bash
npm install
npm test
npm run build
```

### Backend

From the `backend` directory:

```bash
pip install -r requirements.txt
python -m pytest tests -v
```

## Limitations

- Automated tests cover core cost calculations, recommendation behavior, and backend schema validation.
- The backend schema tests validate structured workload data used by the AI intake endpoint, but do not call the live Groq API.
- The recommendation engine calculates savings from model-price differences. Caching and batch-processing discounts are not currently applied as separate optimization levers.
- Integration tests for the complete frontend-to-backend AI extraction flow are not included.