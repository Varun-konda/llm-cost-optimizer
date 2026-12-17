# Build Log

## Day 1 — 2026-12-16

**Hours worked:** Approximately 3 hours

**Shipped today:**
- Built the workload input form using React and TypeScript.
- Added provider and model selection.
- Implemented monthly cost calculation.
- Added model recommendations based on quality requirements.
- Added validation and tests for the recommendation engine.

**Learned:**
- How React components manage workload form data.
- How TypeScript types help structure application data.
- How deterministic cost calculations and recommendation logic work.

**Stuck on:**
- Understanding how the different frontend modules connect.
- Working with TypeScript and the recommendation engine.

**Tomorrow:**
- Set up the Flask backend.
- Connect the frontend to the backend.
- Start implementing plain-English workload intake.

## Day 2 — 2026-12-17

**Hours worked:** Approximately 1 hour 

**Shipped today:**
- Created a Python virtual environment.
- Installed Flask, Flask-CORS, and python-dotenv.
- Created a Flask backend with a health-check endpoint.
- Connected the React frontend to the Flask backend and verified the connection.
- Created a POST endpoint to receive workload descriptions.
- Tested the endpoint successfully using PowerShell.

**Learned:**
- How a Flask API works.
- The difference between GET and POST requests.
- How React communicates with a backend using fetch().
- How JSON data is sent and received between frontend and backend.

**Stuck on:**
- Recovering the original frontend after temporarily replacing App.tsx for the connection test.
- Understanding how the frontend and backend work together.

**Tomorrow:**
- Implement plain-English workload extraction using an LLM.
- Validate the extracted workload data.
- Add a fallback when AI intake fails.