
import json
import os

from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from groq import Groq
import psycopg

from prompts import SYSTEM_PROMPT
from schema import validate_workload
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address


load_dotenv()

api_key = os.getenv("GROQ_API_KEY")

client = (
    Groq(api_key=api_key, timeout=20.0, max_retries=0)
    if api_key
    else None
)

app = Flask(__name__)
limiter = Limiter(
    get_remote_address,
    app=app,
    storage_uri="memory://"
)
MAX_DESCRIPTION_LENGTH = 4000
MAX_COMPLETION_TOKENS = 1024

DAILY_LLM_BUDGET_USD = 5.00
RESERVED_COST_PER_REQUEST_USD = 0.0015


def reserve_daily_llm_budget():
    """Atomically reserve estimated LLM spending in PostgreSQL."""

    with psycopg.connect(os.getenv("DATABASE_URL"), connect_timeout=10) as connection:
        with connection.cursor() as cursor:
            cursor.execute(
                """
                INSERT INTO llm_daily_usage (
                    usage_date,
                    reserved_usd,
                    request_count
                )
                VALUES (CURRENT_DATE, %s, 1)

                ON CONFLICT (usage_date)
                DO UPDATE SET
                    reserved_usd =
                        llm_daily_usage.reserved_usd + EXCLUDED.reserved_usd,
                    request_count =
                        llm_daily_usage.request_count + 1

                WHERE llm_daily_usage.reserved_usd
                    + EXCLUDED.reserved_usd <= %s

                RETURNING reserved_usd;
                """,
                (
                    RESERVED_COST_PER_REQUEST_USD,
                    DAILY_LLM_BUDGET_USD
                )
            )

            return cursor.fetchone() is not None

CORS(
    app,
    resources={
        r"/api/*": {
            "origins": [
                "http://localhost:5173",
                "https://llm-cost-optimizer-teal.vercel.app"
            ]
        }
    }
)


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "success",
        "message": "LLM Cost Optimizer backend is running!"
    })

@app.route("/api/db-health", methods=["GET"])
def database_health():
    database_url = os.getenv("DATABASE_URL")

    if not database_url:
        return jsonify({
            "status": "error",
            "message": "Database URL is not configured."
        }), 503

    try:
        with psycopg.connect(database_url, connect_timeout=10) as connection:
            with connection.cursor() as cursor:
                cursor.execute("SELECT version();")
                version = cursor.fetchone()[0]

        return jsonify({
            "status": "success",
            "message": "Neon PostgreSQL connection successful!",
            "database": "PostgreSQL",
            "version": version
        }), 200

    except Exception:
        app.logger.exception("Database connection failed.")

        return jsonify({
            "status": "error",
            "message": "Could not connect to the database."
        }), 503

@app.route("/api/workloads", methods=["POST"])
def save_workload():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Request must contain valid JSON."
        }), 400

    required_fields = [
        "id",
        "provider",
        "model",
        "requestsPerMonth",
        "avgInputTokens",
        "avgOutputTokens",
        "taskType",
        "qualityRequirement",
        "repeatedPrefixShare",
        "requestsCanWait24h"
    ]

    missing_fields = [
        field for field in required_fields
        if field not in data
    ]

    if missing_fields:
        return jsonify({
            "status": "error",
            "message": "Missing required workload fields.",
            "details": missing_fields
        }), 400

    try:
        with psycopg.connect(os.getenv("DATABASE_URL")) as connection:
            with connection.cursor() as cursor:
                cursor.execute(
                    """
                    INSERT INTO workloads (
                        client_workload_id,
                        provider,
                        model,
                        requests_per_month,
                        avg_input_tokens,
                        avg_output_tokens,
                        task_type,
                        quality_requirement,
                        repeated_prefix_share,
                        requests_can_wait_24h
                    )
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                    ON CONFLICT (client_workload_id)
                    DO UPDATE SET
                    provider = EXCLUDED.provider,
                    model = EXCLUDED.model,
                    requests_per_month = EXCLUDED.requests_per_month,
                    avg_input_tokens = EXCLUDED.avg_input_tokens,
                    avg_output_tokens = EXCLUDED.avg_output_tokens,
                    task_type = EXCLUDED.task_type,
                    quality_requirement = EXCLUDED.quality_requirement,
                    repeated_prefix_share = EXCLUDED.repeated_prefix_share,
                    requests_can_wait_24h = EXCLUDED.requests_can_wait_24h
RETURNING id;
                    """,
                    (
                        data["id"],
                        data["provider"],
                        data["model"],
                        data["requestsPerMonth"],
                        data["avgInputTokens"],
                        data["avgOutputTokens"],
                        data["taskType"],
                        data["qualityRequirement"],
                        data["repeatedPrefixShare"],
                        data["requestsCanWait24h"]
                    )
                )

                database_id = cursor.fetchone()[0]

        return jsonify({
            "status": "success",
            "message": "Workload saved successfully.",
            "databaseId": database_id
        }), 201

    except Exception:
        app.logger.exception("Saving workload failed.")

        return jsonify({
            "status": "error",
            "message": "Could not save workload."
        }), 500

@app.route("/api/intake", methods=["POST"])
@limiter.limit("5 per minute")
def workload_intake():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Request must contain valid JSON."
        }), 400

    description = data.get("description")

    if not isinstance(description, str):
        return jsonify({
            "status": "error",
            "message": "Description must be text."
        }), 400

    description = description.strip()

    if not description:
        return jsonify({
            "status": "error",
            "message": "Workload description cannot be empty."
        }), 400

    if len(description) > MAX_DESCRIPTION_LENGTH:
        return jsonify({
            "status": "error",
            "message": f"Description must not exceed {MAX_DESCRIPTION_LENGTH} characters."
        }), 413

    if not client:
        return jsonify({
            "status": "error",
            "message": "AI service is not configured. Please use manual entry."
        }), 503

    try:
        budget_available = reserve_daily_llm_budget()

        if not budget_available:
            return jsonify({
                "status": "error",
                "message": "Daily AI usage budget reached. Please try again tomorrow or use manual entry."
            }), 429

    except Exception:
            app.logger.exception("Daily LLM budget reservation failed.")

            return jsonify({
                "status": "error",
                "message": "AI usage limit could not be verified. Please try manual entry."
            }), 503

    try:
        completion = client.chat.completions.create(
            max_completion_tokens=MAX_COMPLETION_TOKENS,
            model="openai/gpt-oss-20b",
            messages=[
                {
                    "role": "system",
                    "content": SYSTEM_PROMPT
                },
                {
                    "role": "user",
                    "content": description
                }
            ],
            response_format={"type": "json_object"},
            temperature=0
        )

        content = completion.choices[0].message.content

        if not content:
            raise ValueError("AI returned an empty response.")


        extracted_data = json.loads(content)

        # Convert boolean values to percentages.
        if isinstance(extracted_data, dict):
            wait_value = extracted_data.get("shareCanWait24Hours")

            if isinstance(wait_value, bool):
                extracted_data["shareCanWait24Hours"] = (
                    100 if wait_value else 0
                )

        is_valid, error_message = validate_workload(extracted_data)
       
        if not is_valid:
            return jsonify({
                "status": "error",
                "message": "AI returned data that failed validation.",
                "details": error_message
            }), 502

        return jsonify({
            "status": "success",
            "message": "Workload extracted successfully.",
            "workload": extracted_data
        }), 200

    except json.JSONDecodeError:
        return jsonify({
            "status": "error",
            "message": "AI returned invalid JSON. Please use manual entry."
        }), 502

    except Exception:
        app.logger.exception("Workload extraction failed.")

        return jsonify({
            "status": "error",
            "message": "AI extraction failed. Please use manual entry."
        }), 502


if __name__ == "__main__":
    app.run(debug=True, port=5000)
