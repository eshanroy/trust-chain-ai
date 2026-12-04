from datetime import datetime, timezone
from typing import Any

class AuditEngine:
    """Builds a machine-readable audit trace for a decision."""

    def build_trace(
        self,
        decision_id: str,
        decision: str,
        confidence_score: float,
        risk_level: str,
        evidence: list[dict[str, Any]],
        conflicts: list[dict[str, Any]],
        policies: list[dict[str, Any]],
        missing_information: list[str],
        reasoning_factors: list[str],
    ) -> dict[str, Any]:

        return {
            "trace_version": "1.0",
            "decision_id": decision_id,
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "decision": {
                "result": decision,
                "confidence_score": round(confidence_score, 4),
                "confidence_percentage": f"{confidence_score:.2%}",
                "risk_level": risk_level,
            },
            "evidence": evidence,
            "conflicts": conflicts,
            "policies": policies,
            "missing_information": missing_information,
            "reasoning_factors": reasoning_factors,
        }