from dataclasses import dataclass

@dataclass
class OutcomeResult:
    predicted_outcome: str
    predicted_probability: float
    actual_outcome: str
    prediction_correct: bool
    error_attribution: str
    calibration_adjustment: float

class OutcomeEngine:
    """Compares predicted outcomes with actual outcomes."""

    def evaluate(
        self,
        predicted_outcome: str,
        predicted_probability: float,
        actual_outcome: str,
        error_attribution: str = "",
    ) -> OutcomeResult:

        if not 0 <= predicted_probability <= 1:
            raise ValueError(
                "Predicted probability must be between 0 and 1."
            )

        prediction_correct = (
            predicted_outcome.lower() == actual_outcome.lower()
        )

        if prediction_correct:
            calibration_adjustment = 0.02
        else:
            calibration_adjustment = -0.05

        if not error_attribution:
            error_attribution = (
                "Prediction matched the observed outcome."
                if prediction_correct
                else "Prediction did not match the observed outcome."
            )

        return OutcomeResult(
            predicted_outcome=predicted_outcome,
            predicted_probability=predicted_probability,
            actual_outcome=actual_outcome,
            prediction_correct=prediction_correct,
            error_attribution=error_attribution,
            calibration_adjustment=calibration_adjustment,
        )