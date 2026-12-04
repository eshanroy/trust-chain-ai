from dataclasses import dataclass

from backend.app.engines.confidence_engine import ConfidenceEngine

@dataclass
class DecisionResult:
    decision: str
    confidence_score: float
    risk_level: str
    explanation: str

class DecisionEngine:
    """Combines deterministic signals into a final decision."""

    def __init__(self):
        self.confidence_engine = ConfidenceEngine()

    def make_decision(
        self,
        evidence_score: float,
        policy_pass_rate: float,
        conflict_penalty: float = 0.0,
        missing_information_penalty: float = 0.0,
    ) -> DecisionResult:

        confidence = self.confidence_engine.calculate(
            evidence_score=evidence_score,
            policy_pass_rate=policy_pass_rate,
            conflict_penalty=conflict_penalty,
            missing_information_penalty=missing_information_penalty,
        )

        score = confidence.confidence_score

        if policy_pass_rate < 0.5:
            decision = "REJECT"
        elif score >= 0.70:
            decision = "APPROVE"
        elif score >= 0.50:
            decision = "REVIEW"
        else:
            decision = "REJECT"

        if score >= 0.70:
            risk_level = "low"
        elif score >= 0.50:
            risk_level = "medium"
        else:
            risk_level = "high"

        explanation = (
            f"Decision {decision} generated with confidence "
            f"{score:.2%}. Policy pass rate was "
            f"{policy_pass_rate:.2%}."
        )

        return DecisionResult(
            decision=decision,
            confidence_score=score,
            risk_level=risk_level,
            explanation=explanation,
        )