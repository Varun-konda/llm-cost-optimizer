
import json
import os

from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from groq import Groq

from prompts import SYSTEM_PROMPT
from schema import validate_workload


load_dotenv()

api_key = os.getenv("GROQ_API_KEY")

client = (
    Groq(api_key=api_key, timeout=20.0, max_retries=0)
    if api_key
    else None
)

app = Flask(__name__)

CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "success",
        "message": "LLM Cost Optimizer backend is running!"
    })


@app.route("/api/intake", methods=["POST"])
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

    if not client:
        return jsonify({
            "status": "error",
            "message": "AI service is not configured. Please use manual entry."
        }), 503

    try:
        completion = client.chat.completions.create(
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
