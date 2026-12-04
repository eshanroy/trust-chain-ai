

# TrustChain AI

### Self-Auditing AI Decision Engine



TrustChain AI is a decision evaluation system designed to make automated decisions more transparent, explainable, and auditable.



It evaluates evidence, checks policies, identifies conflicting information, calculates confidence and risk, detects missing information, and generates a machine-readable audit trace.



## Features



- **Evidence Evaluation:** Scores evidence using reliability, relevance, and source quality.

- **Policy Validation:** Evaluates predefined policies against their thresholds and conditions.

- **Conflict Detection:** Identifies discrepancies between numerical evidence values.

- **Confidence Calculation:** Calculates decision confidence using evaluation results.

- **Risk Assessment:** Assigns a risk level to the evaluated decision.

- **Missing Information Detection:** Identifies required information that is unavailable.

- **Evidence Graph:** Builds a graph connecting evidence, policies, and decisions.

- **Audit Trace:** Generates a structured record of the decision and its reasoning factors.

- **Interactive Dashboard:** Displays decision results, evidence, conflicts, policies, and graph relationships.



## Technology Stack



### Backend

- Python

- FastAPI

- Pydantic

- SQLAlchemy

- PostgreSQL driver (psycopg)

- NetworkX



### Frontend

- React

- Vite

- JavaScript

- React Flow (@xyflow/react)

- Recharts

- Lucide React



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

│       │   └── trustchain_orchestrator.py

│       └── main.py

│

├── data/

│   └── demo_case.py

│

├── docs/

├── frontend/

│   └── src/

│       ├── components/

│       ├── pages/

│       ├── services/

│       └── App.jsx

│

├── tests/

├── requirements.txt

├── .env.example

└── .gitignore

```



## How the Decision Pipeline Works



1. Evidence items are evaluated and scored.

2. Policy conditions are checked.

3. Conflicting evidence values are compared.

4. Missing required information is identified.

5. Evidence, policy results, conflicts, and missing information are used in decision evaluation.

6. An evidence graph is constructed.

7. An audit trace is generated.

8. Results are returned to the frontend dashboard.



## Getting Started



### Prerequisites



- Python 3.10 or later

- Node.js and npm

- Git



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



Start the backend:



```bash

uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000

```



Backend URL:



http://127.0.0.1:8000



### 3. Set up the React frontend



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



## Demo



The application includes a predefined loan evaluation case.



The sample case contains:

- Four evidence sources

- Three policy checks

- One numerical evidence conflict

- Required and available information

- A generated decision and audit trace



Use the **Run Demo Decision** action in the dashboard to execute the evaluation.



## Security



- Never commit `.env` or other files containing API keys, passwords, or credentials.

- Use `.env.example` to document configuration variables without exposing secrets.

- Do not use the sample demo output as a real-world financial or lending decision.



## Current Scope and Limitations



The current implementation demonstrates the decision evaluation pipeline using predefined demo data.



It is a prototype and should not be treated as a production lending or financial decision system.



## Future Improvements



- User-provided evidence and document ingestion

- Persistent decision history

- Authentication and role-based access control

- Expanded automated test coverage

- Additional policy configurations

- Production deployment and monitoring



## License



Add your chosen project license before public distribution.
