from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.api.decision import router as decision_router

app = FastAPI(
    title="TrustChain AI",
    description="Self-auditing AI decision engine",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(decision_router)

@app.get("/")
def root():
    return {"message": "TrustChain AI API is running"}

@app.get("/health")
def health():
    return {"status": "healthy"}