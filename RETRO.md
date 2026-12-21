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

I used ChatGPT throughout the assignment for learning concepts, implementing features, and debugging problems. It helped me understand unfamiliar parts of the technology stack, work through implementation challenges, and investigate errors encountered during development.

I used it as a development assistant rather than relying on it as a replacement for understanding the code. I reviewed the suggested solutions, applied them to my project, and tested the resulting behaviour.

I do not recall a specific instance where ChatGPT gave me an incorrect suggestion that I identified and corrected. I do not want to invent an example just to fill this section.

One important practice I followed was manually testing every feature after implementation. I also used automated tests for parts of the application, particularly the cost calculation and validation logic. This helped me verify the actual behaviour of the application rather than assuming that generated code was correct.

Using ChatGPT made it easier to work through unfamiliar problems, but testing and verifying the implementation remained part of my responsibility.

## 5. Self-assessment

**Discipline — 5/5:** I worked on the project across multiple days, maintained Git commits throughout development, and kept track of my progress through the build log. I continued working through deployment and integration issues rather than stopping when the initial implementation was complete.

**Code quality — 4/5:** I used React with TypeScript, separated frontend and backend responsibilities, implemented validation, and added automated tests. I believe the code is reasonably organized, although there is still room for improvement in maintainability and optimization.

**Design — 5/5:** I am satisfied with the application's visual presentation and usability. I focused on making the workload input, dashboard, and results understandable and easy to navigate.

**Problem-solving — 4/5:** I worked through practical issues involving frontend/backend communication, CORS, deployment routing, database connectivity, and incomplete AI responses. These challenges improved my ability to investigate and resolve problems systematically.

**Product thinking — 4/5:** I considered the application's purpose beyond simply implementing screens. The project helps users understand potential LLM costs and compare model choices. I also considered input validation, manual fallback, and the importance of presenting useful cost information. I would like to improve further by validating the product with more real users.