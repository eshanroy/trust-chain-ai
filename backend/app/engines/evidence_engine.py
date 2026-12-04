from dataclasses import dataclass

@dataclass
class EvidenceScore:
    evidence_id: str
    reliability: float
    relevance: float
    source_quality: float
    overall_score: float

class EvidenceEngine:
    """Calculates deterministic evidence strength."""

    def calculate_score(
        self,
        evidence_id: str,
        reliability: float,
        relevance: float,
        source_quality: float,
    ) -> EvidenceScore:
        values = [reliability, relevance, source_quality]

        if any(value < 0 or value > 1 for value in values):
            raise ValueError("Evidence scores must be between 0 and 1.")

        overall_score = (
            reliability * 0.40
            + relevance * 0.35
            + source_quality * 0.25
        )

        return EvidenceScore(
            evidence_id=evidence_id,
            reliability=reliability,
            relevance=relevance,
            source_quality=source_quality,
            overall_score=round(overall_score, 4),
        )