from dataclasses import dataclass

@dataclass
class ConfidenceResult:
    confidence_score: float
    evidence_contribution: float
    policy_contribution: float
    conflict_penalty: float
    missing_information_penalty: float

class ConfidenceEngine:
    """Calculates decision confidence from measurable signals."""

    def calculate(
        self,
        evidence_score: float,
        policy_pass_rate: float,
        conflict_penalty: float = 0.0,
        missing_information_penalty: float = 0.0,
    ) -> ConfidenceResult:
        values = [
            evidence_score,
            policy_pass_rate,
            conflict_penalty,
            missing_information_penalty,
        ]

        if evidence_score < 0 or evidence_score > 1:
            raise ValueError("Evidence score must be between 0 and 1.")

        if policy_pass_rate < 0 or policy_pass_rate > 1:
            raise ValueError("Policy pass rate must be between 0 and 1.")

        if conflict_penalty < 0 or conflict_penalty > 1:
            raise ValueError("Conflict penalty must be between 0 and 1.")

        if missing_information_penalty < 0 or missing_information_penalty > 1:
            raise ValueError(
                "Missing information penalty must be between 0 and 1."
            )

        evidence_contribution = evidence_score * 0.45
        policy_contribution = policy_pass_rate * 0.35

        raw_score = (
            evidence_contribution
            + policy_contribution
            - conflict_penalty * 0.15
            - missing_information_penalty * 0.05
        )

        confidence_score = max(0.0, min(1.0, raw_score))

        return ConfidenceResult(
            confidence_score=round(confidence_score, 4),
            evidence_contribution=round(evidence_contribution, 4),
            policy_contribution=round(policy_contribution, 4),
            conflict_penalty=round(conflict_penalty, 4),
            missing_information_penalty=round(
                missing_information_penalty,
                4,
            ),
        )