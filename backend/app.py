
from flask import Flask, jsonify, request
from flask_cors import CORS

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

    return jsonify({
        "status": "success",
        "message": "Workload description received successfully.",
        "description": description
    }), 200


if __name__ == "__main__":
    app.run(debug=True, port=5000)
