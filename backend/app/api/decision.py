
from fastapi import APIRouter

from data.demo_case import DEMO_CASE
from backend.app.services.trustchain_orchestrator import (
    TrustChainOrchestrator,
)
from backend.app.services.ai_explanation_service import (
    AIExplanationService,
)

router = APIRouter(
    prefix="/api/decisions",
    tags=["Decisions"],
)


@router.post("/demo")
def run_demo_decision():
    case = DEMO_CASE

    # 1. Generate the original deterministic decision
    result = TrustChainOrchestrator().evaluate(
        evidence_items=case["evidence"],
        policy_checks=case["policies"],
        required_information=case["required_information"],
        available_information=case["available_information"],
        conflicts=case["conflicts"],
    )

    # 2. Generate a separate AI explanation from the audit trace
    ai_explanation = AIExplanationService().generate_explanation(
        result["audit_trace"]
    )

    # 3. Build the original summary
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

    # 4. Return the original results plus the AI explanation
    return {
        "applicant": case["applicant"],
        "summary": summary,
        "result": result,
        "ai_explanation": ai_explanation,
    }
