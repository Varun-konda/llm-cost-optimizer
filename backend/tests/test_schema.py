
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from schema import validate_workload


def valid_workload():
    return {
        "provider": "OpenAI",
        "model": "gpt-4.1",
        "requestsPerMonth": 10000,
        "avgInputTokens": 500,
        "avgOutputTokens": 200,
        "taskType": "chat",
        "qualityRequirement": "high",
        "repeatedPrefixPercentage": 40,
        "shareCanWait24Hours": 30,
        "inferredFields": []
    }


def test_valid_workload_is_accepted():
    is_valid, error = validate_workload(valid_workload())

    assert is_valid is True
    assert error is None


def test_invalid_percentage_is_rejected():
    workload = valid_workload()
    workload["repeatedPrefixPercentage"] = 150

    is_valid, error = validate_workload(workload)

    assert is_valid is False
    assert error is not None


def test_unsupported_task_type_is_rejected():
    workload = valid_workload()
    workload["taskType"] = "gaming"

    is_valid, error = validate_workload(workload)

    assert is_valid is False
    assert error is not None


def test_missing_required_field_is_rejected():
    workload = valid_workload()
    del workload["requestsPerMonth"]

    is_valid, error = validate_workload(workload)

    assert is_valid is False
    assert error is not None


def test_unexpected_field_is_rejected():
    workload = valid_workload()
    workload["extraField"] = "unexpected"

    is_valid, error = validate_workload(workload)

    assert is_valid is False
    assert error is not None
