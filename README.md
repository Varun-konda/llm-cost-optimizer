# LLM Cost Optimizer

An AI-powered application that helps teams estimate monthly Large Language Model (LLM) costs, compare model options, and identify more cost-effective alternatives based on workload requirements.

## Overview

Choosing an LLM involves balancing cost, response quality, and workload requirements. The LLM Cost Optimizer simplifies this process by allowing users to describe their workloads in plain English or enter workload details manually.

The application extracts workload information using Groq-powered AI, validates the input, estimates monthly costs, and recommends alternative models that may reduce spending while satisfying quality requirements.

## Features

- **AI-Powered Workload Extraction:** Convert plain-English workload descriptions into structured workload information using Groq.
- **Manual Workload Configuration:** Add and edit workload details, including provider, model, request volume, token usage, and task type.
- **Input Validation:** Validate workload fields and reject invalid or incomplete values.
- **Monthly Cost Estimation:** Calculate estimated input and output token costs for each workload.
- **Model Recommendations:** Compare available models and identify potentially cheaper alternatives.
- **Cost Savings Analysis:** View estimated savings from alternative model selections.
- **Interactive Dashboard:** Review workload costs and comparisons through visual charts.
- **Database Integration:** Save workload records using PostgreSQL hosted on Neon.
- **Duplicate Prevention:** Use database uniqueness constraints and UPSERT operations to prevent duplicate workload records.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Vercel |
| Styling | CSS |
| Backend | Python, Flask, Render |
| AI Integration | Groq API |
| Database | PostgreSQL, Neon |
| Database Driver | Psycopg |
| Data Validation | JSON Schema |
| Version Control | Git, GitHub |

## Key Technical Decisions

1. **React with TypeScript:** Chosen to build a component-based frontend with stronger type safety and easier maintenance.
2. **Flask Backend:** Chosen because it provides a lightweight Python API layer for workload processing and AI integration.
3. **Groq for AI Extraction:** Used to convert natural-language workload descriptions into structured data.
4. **JSON Schema Validation:** Added to validate AI-generated output and prevent incomplete or invalid workload data from reaching the cost engine.
5. **Neon PostgreSQL:** Chosen as a hosted relational database to persist workload records and support reliable data operations.

## Project Structure

```text
llm-cost-optimizer/
│
├── backend/
│   ├── app.py
│   ├── prompts.py
│   ├── schema.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── .github/
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
├── TESTS.md
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- A Groq API key
- A Neon PostgreSQL database

### 1. Clone the Repository

```bash
git clone https://github.com/Varun-konda/llm-cost-optimizer.git
cd llm-cost-optimizer
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Install dependencies:

```bash
venv\Scripts\python.exe -m pip install -r requirements.txt
```

Create a `.env` file inside the `backend` directory:

```env
GROQ_API_KEY=your_groq_api_key
DATABASE_URL=your_neon_postgresql_connection_string
```

Replace the placeholder values with your actual credentials.

Start the Flask backend:

```bash
venv\Scripts\python.exe app.py
```

The backend runs locally at:

```text
http://127.0.0.1:5000
```

### 3. Configure the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## How It Works

1. The user describes an LLM workload in plain English or enters its details manually.
2. The backend uses Groq to extract structured workload information.
3. The extracted information is validated against a JSON Schema.
4. The user reviews and validates the workload configuration.
5. The application calculates estimated monthly LLM costs.
6. The recommendation engine compares available models against workload requirements.
7. The dashboard displays cost estimates, alternative models, and potential savings.
8. Workload records are saved to the Neon PostgreSQL database.

## Cost Calculation

Monthly cost estimation considers:

- Requests per month
- Average input tokens per request
- Average output tokens per request
- Input token pricing
- Output token pricing

The calculation is based on:

```text
Monthly Input Tokens =
Requests per Month × Average Input Tokens

Monthly Output Tokens =
Requests per Month × Average Output Tokens

Monthly Cost =
(Input Tokens / 1,000,000 × Input Price)
+
(Output Tokens / 1,000,000 × Output Price)
```

## Documentation

Additional project documentation:

- [Architecture](ARCHITECTURE.md)
- [Build Log](BUILD_LOG.md)
- [Model Tiers](MODEL_TIERS.md)
- [Pricing Sources](PRICING_SOURCES.md)
- [AI Prompts](PROMPTS.md)
- [Testing Documentation](TESTS.md)

## Important Notes

- Cost estimates depend on the model pricing information configured in the application.
- Model prices and capabilities may change. Verify current provider pricing before making production decisions.
- AI-extracted workload information should be reviewed and validated before using it for cost estimates.
- Keep API keys and database credentials private. Never commit your actual `.env` file to GitHub.

## Future Improvements

- Add user authentication and personalized workload history.
- Expand the supported LLM model catalogue.
- Add detailed cost analytics and downloadable reports.
- Support additional LLM providers.
- Introduce automated pricing updates.
- Improve recommendation accuracy with more workload-specific evaluation metrics.

## Author

**Varun Konda**

GitHub: [Varun-konda](https://github.com/Varun-konda)

Project Repository: [LLM Cost Optimizer](https://github.com/Varun-konda/llm-cost-optimizer)


## Live Demo

**Frontend:** https://llm-cost-optimizer-teal.vercel.app/

**Backend Health Check:** https://llm-cost-optimizer-backend.onrender.com/api/health

The application is deployed using Vercel (frontend), Render (backend), and Neon PostgreSQL (database).

## Demo Video

[Watch the LLM Cost Optimizer Demo](https://drive.google.com/file/d/1iMNQrJQwcHJdhK3w5EVKIIZa_XOgUPYq/view?usp=sharing)

## Application Screenshots

### Dashboard
![Dashboard](./screenshots/Dashboard.jpg)

### AI-Powered Workload Extraction
![AI Workload Extraction](./screenshots/AI%20Workload%20Extraction.jpeg)

### Workload Management
![Workload Management](./screenshots/Workload%20Management.jpeg)

### Cost Analysis and Model Recommendations
![Results](./screenshots/Results.jpeg)