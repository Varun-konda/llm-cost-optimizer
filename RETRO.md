# Project Retrospective

## 1. What was the hardest bug you hit? How did you find it, and how did you fix it?

The hardest issue I faced was connecting the deployed React frontend with the Flask backend. The application worked locally, but after deploying the frontend to Vercel and the backend to Render, requests from the frontend were affected by CORS restrictions.

I had to understand that the issue was not necessarily with the API endpoints themselves, but with the browser restricting cross-origin requests. I investigated the frontend API configuration and the backend's CORS settings.

The problem was resolved by adding the deployed Vercel frontend URL to the allowed origins in the Flask CORS configuration. I then deployed the updated backend and checked that requests from the production frontend could reach the backend successfully.

This experience helped me understand the difference between local development and production environments. I also learned that deployment involves more than simply uploading frontend and backend code: URLs, environment variables, CORS policies, and server configuration must work together.

## 2. What technical decision did you reverse? What did you learn?

I did not significantly reverse any major technical decision during this project. I started with React and TypeScript for the frontend and Flask for the backend, and continued with that architecture throughout development.

However, I had to make practical configuration changes as the application moved from local development to production. For example, the frontend initially communicated with the locally running Flask server. For deployment, I configured it to use the Render backend URL through the `VITE_API_URL` environment variable.

I also had to configure Vercel rewrites so that direct navigation to frontend routes would work correctly in the deployed React application.

I learned that not every improvement requires changing the overall architecture. Sometimes, keeping the original technical approach and adjusting the configuration is the more appropriate solution. I also learned to verify changes in the actual deployment instead of assuming that a successful local build guarantees production functionality.

## 3. How did your intake prompt evolve? Include a failed input and how you fixed it.

The plain-English workload intake feature was one of the important parts of this project. My goal was to allow users to describe their AI workload in normal language and have the application convert that description into structured workload information.

During testing, I found that some AI-generated responses did not contain every field required by the application. For example, the generated output could omit fields such as `provider`, `model`, or `requestsCanWait24h`. This caused schema validation to fail, even when the rest of the response contained useful information.

I addressed this in two ways. First, I improved the prompt to explicitly request all the required workload fields and a structured response. Second, I retained backend schema validation rather than trusting the AI output directly. When required information is missing, the application can identify the fields that need attention and allow the user to correct them manually.

This taught me that a good prompt alone is not enough to make an LLM-powered feature reliable. AI output must be checked against a defined schema, and the application should provide a fallback when the output is incomplete.

## 4. How did you use AI coding tools? Give one example of an error you caught.

I used ChatGPT throughout the assignment for learning concepts, implementing features, debugging problems, and understanding unfamiliar parts of the technology stack. It helped me work through frontend and backend integration, deployment configuration, AI workload extraction, and automated testing.

I treated ChatGPT as a development assistant rather than relying on it as a replacement for understanding the code. I reviewed suggested changes, applied them to the project, and tested the resulting behaviour.

One example of an error I caught occurred while adding a recommendation engine test for estimated savings. The initial suggested expected monthly cost was incorrect. When I ran the Vitest suite, the new test failed because the actual savings did not match the expected value. Instead of assuming the implementation was wrong, I checked the workload token counts and model pricing. I found that the correct current monthly cost was $30, not $26, and corrected the test. The test suite then passed.

This experience reminded me that AI-generated suggestions can contain calculation mistakes, even when the overall approach is reasonable. Running tests, checking calculations independently, and understanding the code are essential. I learned that AI tools can speed up development, but the developer remains responsible for verifying correctness.

## 5. Self-assessment

**Discipline — 5/5:** I worked on the project across multiple days and maintained Git commits throughout development. I also tracked my progress through the build log and continued working through deployment and integration issues instead of stopping after the initial implementation. I completed the major development tasks, documentation, automated tests, and deployment verification within the assignment period. One area I want to improve is estimating development time more accurately, especially when working with unfamiliar technologies.

**Code quality — 4/5:** I used React with TypeScript for the frontend and Flask for the backend. I separated frontend and backend responsibilities, used structured data types, implemented workload validation, and added automated tests for cost calculations, recommendations, and backend schema validation. I also maintained environment-based configuration for deployment. However, there is still room to improve test coverage, error handling, and the maintainability of some components.

**Design — 5/5:** I focused on making the application visually understandable and easy to navigate. The workload input form, dashboard, workload management, and results pages were designed to help users understand their AI spending without requiring detailed technical knowledge. I also added visual cost comparisons and model recommendations. In future versions, I would like to improve accessibility and test the interface with more users.

**Problem-solving — 4/5:** I resolved several practical issues involving frontend/backend communication, CORS restrictions, deployment routing, database connectivity, and incomplete AI-generated responses. I learned to investigate problems systematically, inspect logs, test individual components, and verify fixes in the deployed application. I still need more experience debugging complex production issues independently.

**Product thinking — 4/5:** I considered the problem the application was solving rather than focusing only on implementing screens. The goal was to help users estimate LLM costs and identify potentially cheaper models that satisfy their quality requirements. I also included AI-assisted workload intake, manual correction, validation, and cost comparisons. However, I have not yet completed the required real-user validation conversations. Gathering feedback from people who pay for LLM APIs would help me validate assumptions and prioritize future improvements.