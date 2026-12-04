from dataclasses import dataclass


@dataclass
class MissingInformationResult:
    missing_items: list[str]
    penalty: float
    completeness_score: float


class MissingInformationEngine:
    """Identifies missing decision-critical information."""

    def analyze(
        self,
        required_information: list[str],
        available_information: list[str],
    ) -> MissingInformationResult:

        required = {
            item.strip().lower(): item
            for item in required_information
        }

        available = {
            item.strip().lower()
            for item in available_information
        }

        missing_keys = set(required.keys()) - available

        missing_items = [
            item
            for item in required_information
            if item.strip().lower() in missing_keys
        ]

        if not required_information:
            completeness_score = 1.0
        else:
            available_required = set(required.keys()) & available

            completeness_score = (
                len(available_required)
                / len(required)
            )

        penalty = 1.0 - completeness_score

        return MissingInformationResult(
            missing_items=missing_items,
            penalty=round(penalty, 4),
            completeness_score=round(completeness_score, 4),
        )