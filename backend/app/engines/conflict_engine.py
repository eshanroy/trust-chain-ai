from dataclasses import dataclass

@dataclass
class ConflictResult:
    conflict_detected: bool
    difference: float
    difference_ratio: float
    severity: str
    explanation: str

class ConflictEngine:
    """Detects conflicts between numeric evidence values."""

    def compare_numeric(
        self,
        value_a: float,
        value_b: float,
        tolerance: float = 0.05,
    ) -> ConflictResult:
        if value_a < 0 or value_b < 0:
            raise ValueError("Evidence values cannot be negative.")

        denominator = max(abs(value_a), abs(value_b), 1.0)
        difference = abs(value_a - value_b)
        difference_ratio = difference / denominator

        conflict_detected = difference_ratio > tolerance

        if not conflict_detected:
            severity = "none"
        elif difference_ratio <= 0.15:
            severity = "low"
        elif difference_ratio <= 0.30:
            severity = "medium"
        elif difference_ratio <= 0.50:
            severity = "high"
        else:
            severity = "critical"

        explanation = (
            f"Evidence values are {value_a} and {value_b}. "
            f"The relative difference is {difference_ratio:.2%}."
        )

        return ConflictResult(
            conflict_detected=conflict_detected,
            difference=round(difference, 4),
            difference_ratio=round(difference_ratio, 4),
            severity=severity,
            explanation=explanation,
        )