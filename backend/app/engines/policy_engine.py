from dataclasses import dataclass
from typing import Any

@dataclass
class PolicyResult:
    policy_code: str
    passed: bool
    actual_value: Any
    expected_condition: str
    explanation: str

class PolicyEngine:
    """Deterministic policy evaluation engine."""

    def evaluate(
        self,
        policy_code: str,
        actual_value: float,
        operator: str,
        threshold: float,
    ) -> PolicyResult:
        if operator == ">":
            passed = actual_value > threshold
        elif operator == ">=":
            passed = actual_value >= threshold
        elif operator == "<":
            passed = actual_value < threshold
        elif operator == "<=":
            passed = actual_value <= threshold
        elif operator == "==":
            passed = actual_value == threshold
        else:
            raise ValueError(f"Unsupported operator: {operator}")

        condition = f"{operator} {threshold}"

        explanation = (
            f"Actual value {actual_value} "
            f"{'satisfies' if passed else 'does not satisfy'} "
            f"the policy condition {condition}."
        )

        return PolicyResult(
            policy_code=policy_code,
            passed=passed,
            actual_value=actual_value,
            expected_condition=condition,
            explanation=explanation,
        )