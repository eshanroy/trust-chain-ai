# TrustChain AI

### Self-Auditing AI Decision Engine

TrustChain AI is a decision evaluation system designed to make automated decisions more transparent, explainable, and auditable.

It evaluates evidence, checks policies, identifies conflicting information, calculates confidence and risk, detects missing information, and generates a machine-readable audit trace.

The system also integrates **Groq-powered AI explanations** to make audit results easier to understand while keeping the original deterministic decision engine authoritative.

## Features

- **Evidence Evaluation:** Scores evidence using reliability, relevance, and source quality.
- **Policy Validation:** Evaluates predefined policies against their thresholds and conditions.
- **Conflict Detection:** Identifies discrepancies between numerical evidence values.
- **Confidence Calculation:** Calculates decision confidence using evaluation results.
- **Risk Assessment:** Assigns a risk level to the evaluated decision.
- **Missing Information Detection:** Identifies required information that is unavailable.
- **Evidence Graph:** Builds a graph connecting evidence, policies, and decisions.
- **Audit Trace:** Generates a structured record of the decision and its reasoning factors.
- **Groq AI Explanation:** Generates natural-language explanations from the structured audit trace.
- **Fallback Handling:** Preserves deterministic results when the Groq API is unavailable.
- **Interactive Dashboard:** Displays decision results, evidence, conflicts, policies, AI explanations, and graph relationships.

## Technology Stack

### Backend
- Python
- FastAPI
- Pydantic
- SQLAlchemy
- PostgreSQL driver (psycopg)
- NetworkX
- Groq Python SDK

### Frontend
- React
- Vite
- JavaScript
- React Flow (@xyflow/react)
- Recharts
- Lucide React

### AI Integration
- Groq API
- Configurable Groq language model
- Structured audit-trace-based prompting

## Architecture

The application follows a modular architecture.

```text
TrustChain AI
│
├── backend/
│   └── app/
│       ├── api/
│       │   └── decision.py
│       ├── core/
│       │   └── config.py
│       ├── database/
│       ├── engines/
│       │   ├── audit_engine.py
│       │   ├── confidence_engine.py
│       │   ├── conflict_engine.py
│       │   ├── decision_engine.py
│       │   ├── evidence_engine.py
│       │   ├── evidence_graph_engine.py
│       │   ├── missing_information_engine.py
│       │   ├── outcome_engine.py
│       │   └── policy_engine.py
│       ├── models/
│       ├── schemas/
│       ├── services/
│       │   ├── trustchain_orchestrator.py
│       │   └── ai_explanation_service.py
│       └── main.py
│
├── data/
│   └── demo_case.py
│
├── docs/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── App.jsx
│
├── tests/
│   ├── test_ai_explanation_service.py
│   └── ...
│
├── requirements.txt
├── .env.example
├── .gitignore
└── README.md
```

## How the Decision Pipeline Works

1. Evidence items are evaluated and scored.
2. Policy conditions are checked.
3. Conflicting evidence values are compared.
4. Missing required information is identified.
5. Evidence, policy results, conflicts, and missing information are used in decision evaluation.
6. An evidence graph is constructed.
7. A machine-readable audit trace is generated.
8. The deterministic decision and audit trace are passed to the separate AI explanation service.
9. Groq generates a natural-language explanation of the audit results.
10. The backend returns the decision, audit trace, and AI explanation to the frontend dashboard.

### Deterministic Decision Engine and AI Explanation Layer

TrustChain AI separates decision generation from AI-based explanation.

**Deterministic Layer**
- Evaluates evidence and policies.
- Detects conflicts and missing information.
- Calculates confidence and risk.
- Generates the final decision.
- Produces the machine-readable audit trace.

**AI Explanation Layer**
- Receives the structured audit trace.
- Uses Groq to explain the recorded results.
- Highlights evidence, policy outcomes, conflicts, and limitations.
- Does not make, modify, or override the final decision.

If the Groq API is unavailable or an API error occurs, the system returns a fallback explanation while retaining the deterministic decision and audit trace.

## Getting Started

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- Git
- A Groq API key (optional, but required for generated AI explanations)

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd trust-chain-ai
```

### 2. Set up the Python backend

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```cmd
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure environment variables

Create your local environment file:

```cmd
copy .env.example .env
```

Open the file:

```cmd
notepad .env
```

Configure the following variables:

```env
APP_NAME=TrustChain AI
APP_ENV=development
DEBUG=true
DATABASE_URL=postgresql+psycopg://postgres:password@localhost:5432/trustchain
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
```

Replace `your_groq_api_key` with your own Groq API key.

You can obtain an API key through the [Groq Console](https://console.groq.com/).

**Important:** Never commit `.env` or share your API key publicly. The repository includes `.env.example` for documenting configuration without exposing credentials.

### 4. Start the backend

From the project root:

```bash
uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend URL:

http://127.0.0.1:8000

Health check:

http://127.0.0.1:8000/health

### 5. Set up the React frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API status message |
| GET | `/health` | Health check |
| POST | `/api/decisions/demo` | Evaluate the predefined demo case |

Interactive API documentation:

http://127.0.0.1:8000/docs

The demo decision endpoint returns:
- Applicant information
- Decision summary
- Deterministic evaluation result
- Evidence and policy evaluation results
- Conflicts and missing information
- Evidence graph and audit trace
- Separate Groq AI explanation and its generation status

## Demo

The application includes a predefined loan evaluation case.

The sample case contains:
- Four evidence sources
- Three policy checks
- One numerical evidence conflict
- Required and available information
- A generated decision and audit trace
- A Groq-generated explanation when the API is available

Use the **Run Demo Decision** action in the dashboard to execute the evaluation.

## Testing

Run the backend automated tests from the project root:

```cmd
python -m unittest discover -s tests -p "test_*.py" -v
```

The test suite includes deterministic engine tests and AI explanation service tests covering:
- Successful AI explanation generation
- Missing API key fallback
- API failure fallback

Build the frontend for production:

```cmd
cd frontend
npm run build
```

## Security and Privacy

- Never commit `.env` or other files containing API keys, passwords, or credentials.
- Use `.env.example` to document configuration variables without exposing secrets.
- Keep API credentials on the backend; never expose them in frontend code.
- The deterministic decision engine remains authoritative.
- Groq is used for explanations, not for changing the decision.
- Avoid sending sensitive or personally identifiable real-world applicant data to external AI services without appropriate authorization, privacy safeguards, and review.
- Do not use the sample demo output as a real-world financial or lending decision.

## Current Scope and Limitations

The current implementation demonstrates the decision evaluation pipeline using predefined demo data.

It is a prototype and should not be treated as a production lending or financial decision system.

The AI explanation depends on the availability of the configured Groq API. When the service is unavailable, the deterministic evaluation remains accessible through the fallback mechanism.

## Future Improvements

- User-provided evidence and document ingestion
- Persistent decision history
- Authentication and role-based access control
- Expanded automated test coverage
- Additional policy configurations
- Production deployment and monitoring
- Improved explainability and audit visualization

## License

Add your chosen project license before public distribution.
