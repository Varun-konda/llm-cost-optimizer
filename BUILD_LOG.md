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


## Day 3 — 2026-12-18

**Hours worked:** Approximately 3 hours

**Shipped today:**
- Integrated Groq-powered plain-English workload extraction.
- Added JSON Schema validation for AI-generated workload data.
- Added frontend integration for AI extraction.
- Added cost calculator tests.
- Updated backend requirements and added `.env.example`.
- Created ARCHITECTURE.md, TESTS.md, PROMPTS.md, MODEL_TIERS.md, and PRICING_SOURCES.md.
- Added GitHub Actions CI workflow.

**Learned:** How to integrate an LLM API with a Flask backend, validate structured AI output, and automate testing through GitHub Actions.

**Stuck on:** Completing pricing verification and remaining assignment documentation.

**Tomorrow:** Review optimization calculations, complete remaining documentation, and improve test coverage.

## Day 4 — 2026-12-19

**Hours worked:** Approximately 2 hours

**Shipped today:**
- Improved the workload management and results experience.
- Integrated Groq-powered workload extraction with the frontend.
- Worked on model selection and workload recommendation behavior.
- Connected the application to the deployed backend and database.
- Fixed frontend and backend integration issues.

**Learned:**
- How frontend components interact with backend API responses.
- How to debug API integration and deployment issues.
- How model recommendations can be presented based on workload requirements.

**Stuck on:**
- Resolving deployment and database connectivity issues.
- Handling inconsistencies in AI-extracted workload fields.

**Tomorrow:**
- Improve the dashboard and results experience.
- Verify deployment behavior.
- Complete screenshots and documentation.

## Day 5 — 2026-12-20

**Hours worked:** Approximately 1.5 hours

**Shipped today:**
- Improved the dashboard and results page.
- Fixed GitHub README screenshot paths.
- Verified screenshots render correctly in the repository.
- Worked on frontend production build and deployment configuration.
- Reviewed project documentation and automated checks.

**Learned:**
- How Vercel handles frontend deployment and routing.
- How to troubleshoot static asset paths in GitHub.
- How production builds help identify frontend issues.

**Stuck on:**
- Resolving deployment and configuration issues.
- Verifying that all documentation and project assets were correct.

**Tomorrow:**
- Record and add the project demo video.
- Complete final documentation checks.
- Improve automated test coverage and verify CI.

## Day 6 — 2026-12-21

**Hours worked:** Approximately 1.5 hours

**Shipped today:**
- Recorded and uploaded the project demonstration video.
- Added the demo video link to README.md.
- Improved recommendation engine test coverage with an additional savings calculation test.
- Updated TESTS.md with the verified test coverage and limitations.
- Ran frontend tests: 13 passed.
- Ran backend tests: 5 passed.
- Committed and pushed the final testing updates.
- Verified that GitHub Actions CI completed successfully.

**Learned:**
- How to verify savings calculations with unit tests.
- How to document test coverage and known limitations accurately.
- How GitHub Actions validates changes after pushing commits.

**Stuck on:**
- Correcting an expected savings value in the new recommendation test.
- Ensuring test documentation accurately reflected the implementation.

**Tomorrow:**
- Final review of assignment requirements and project submission.