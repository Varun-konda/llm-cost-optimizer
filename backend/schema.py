
from jsonschema import validate, ValidationError

WORKLOAD_SCHEMA = {
    "type": "object",
    "properties": {
        "provider": {"type": ["string", "null"]},
        "model": {"type": ["string", "null"]},
        "requestsPerMonth": {
            "type": ["number", "null"],
            "minimum": 0
        },
        "avgInputTokens": {
            "type": ["number", "null"],
            "minimum": 0
        },
        "avgOutputTokens": {
            "type": ["number", "null"],
            "minimum": 0
        },
        "taskType": {
            "type": ["string", "null"],
            "enum": [
                "chat", "coding", "summarization",
                "classification", "extraction", None
            ]
        },
        "qualityRequirement": {
            "type": ["string", "null"],
            "enum": ["low", "medium", "high", None]
        },
        "repeatedPrefixPercentage": {
            "type": ["number", "null"],
            "minimum": 0,
            "maximum": 100
        },
        "shareCanWait24Hours": {
            "type": ["number", "null"],
            "minimum": 0,
            "maximum": 100
        },
        "inferredFields": {
            "type": "array",
            "items": {"type": "string"}
        }
    },
    "required": [
        "provider", "model", "requestsPerMonth",
        "avgInputTokens", "avgOutputTokens",
        "taskType", "qualityRequirement",
        "repeatedPrefixPercentage", "shareCanWait24Hours",
        "inferredFields"
    ],
    "additionalProperties": False
}


def validate_workload(data):
    try:
        validate(instance=data, schema=WORKLOAD_SCHEMA)
        return True, None
    except ValidationError as error:
        return False, error.message

