import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app import app


def test_intake_rejects_description_over_4000_characters():
    client = app.test_client()

    response = client.post(
        "/api/intake",
        json={"description": "a" * 4001}
    )

    assert response.status_code == 413
    assert "4000 characters" in response.get_json()["message"]


def test_intake_rejects_empty_description():
    client = app.test_client()

    response = client.post(
        "/api/intake",
        json={"description": "   "}
    )

    assert response.status_code == 400
    assert "cannot be empty" in response.get_json()["message"]

def test_intake_rate_limit_blocks_sixth_request():
    client = app.test_client()
    responses = []

    for _ in range(6):
        response = client.post(
            "/api/intake",
            json={"description": "I need a chatbot for customer support."},
            environ_overrides={"REMOTE_ADDR": "192.0.2.10"}
        )
        responses.append(response.status_code)

    assert all(status != 429 for status in responses[:5])
    assert responses[5] == 429