from fastapi import APIRouter

from data.demo_case import DEMO_CASE
from backend.app.services.trustchain_orchestrator import (
    TrustChainOrchestrator,
)

router = APIRouter(
    prefix="/api/decisions",
    tags=["Decisions"],
)

@router.post("/demo")
def run_demo_decision():
    case = DEMO_CASE

    result = TrustChainOrchestrator().evaluate(
        evidence_items=case["evidence"],
        policy_checks=case["policies"],
        required_information=case["required_information"],
        available_information=case["available_information"],
        conflicts=case["conflicts"],
    )

    summary = {
        "decision_id": result["decision_id"],
        "decision": result["decision"],
        "confidence_score": result["confidence_score"],
        "risk_level": result["risk_level"],
        "evidence_count": len(result["audit_trace"]["evidence"]),
        "conflict_count": len(result["audit_trace"]["conflicts"]),
        "missing_information_count": len(
            result["missing_information"]
        ),
        "policy_pass_rate": result["policy_pass_rate"],
    }

    return {
        "applicant": case["applicant"],
        "summary": summary,
        "result": result,
    }