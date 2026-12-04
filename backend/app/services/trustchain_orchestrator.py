from uuid import uuid4

from backend.app.engines.audit_engine import AuditEngine
from backend.app.engines.confidence_engine import ConfidenceEngine
from backend.app.engines.conflict_engine import ConflictEngine
from backend.app.engines.decision_engine import DecisionEngine
from backend.app.engines.evidence_engine import EvidenceEngine
from backend.app.engines.evidence_graph_engine import EvidenceGraphEngine
from backend.app.engines.missing_information_engine import (
    MissingInformationEngine,
)
from backend.app.engines.outcome_engine import OutcomeEngine
from backend.app.engines.policy_engine import PolicyEngine


class TrustChainOrchestrator:
    """Coordinates the complete TrustChain decision pipeline."""

    def __init__(self):
        self.policy_engine = PolicyEngine()
        self.evidence_engine = EvidenceEngine()
        self.conflict_engine = ConflictEngine()
        self.confidence_engine = ConfidenceEngine()
        self.decision_engine = DecisionEngine()
        self.audit_engine = AuditEngine()
        self.outcome_engine = OutcomeEngine()
        self.graph_engine = EvidenceGraphEngine()
        self.missing_information_engine = MissingInformationEngine()

    def evaluate(
        self,
        evidence_items: list[dict],
        policy_checks: list[dict],
        required_information: list[str],
        available_information: list[str],
        conflicts: list[dict] | None = None,
    ) -> dict:
        decision_id = str(uuid4())

        # 1. Score evidence
        scored_evidence = []

        for item in evidence_items:
            score = self.evidence_engine.calculate_score(
                evidence_id=item["id"],
                reliability=item["reliability"],
                relevance=item["relevance"],
                source_quality=item["source_quality"],
            )

            scored_evidence.append(
                {
                    **item,
                    "overall_score": score.overall_score,
                }
            )

        if scored_evidence:
            evidence_score = sum(
                item["overall_score"]
                for item in scored_evidence
            ) / len(scored_evidence)
        else:
            evidence_score = 0.0

        # 2. Evaluate policies
        policy_results = []

        for policy in policy_checks:
            result = self.policy_engine.evaluate(
                policy_code=policy["code"],
                actual_value=policy["actual_value"],
                operator=policy["operator"],
                threshold=policy["threshold"],
            )

            policy_results.append(
                {
                    "code": result.policy_code,
                    "passed": result.passed,
                    "actual_value": result.actual_value,
                    "expected_condition": result.expected_condition,
                    "explanation": result.explanation,
                }
            )

        if policy_results:
            policy_pass_rate = sum(
                result["passed"]
                for result in policy_results
            ) / len(policy_results)
        else:
            policy_pass_rate = 0.0

        # 3. Detect conflicts
        conflict_results = []

        for conflict in conflicts or []:
            result = self.conflict_engine.compare_numeric(
                value_a=conflict["value_a"],
                value_b=conflict["value_b"],
                tolerance=conflict.get("tolerance", 0.05),
            )

            conflict_results.append(
                {
                    "id": conflict["id"],
                    "severity": result.severity,
                    "difference": result.difference,
                    "difference_ratio": result.difference_ratio,
                    "description": result.explanation,
                }
            )

        conflict_penalty = 0.0

        for conflict in conflict_results:
            severity_penalties = {
                "low": 0.05,
                "medium": 0.10,
                "high": 0.20,
                "critical": 0.30,
            }

            conflict_penalty += severity_penalties.get(
                conflict["severity"],
                0.0,
            )

        conflict_penalty = min(conflict_penalty, 1.0)

        # 4. Detect missing information
        missing_result = self.missing_information_engine.analyze(
            required_information=required_information,
            available_information=available_information,
        )

        # 5. Make decision
        decision_result = self.decision_engine.make_decision(
            evidence_score=evidence_score,
            policy_pass_rate=policy_pass_rate,
            conflict_penalty=conflict_penalty,
            missing_information_penalty=missing_result.penalty,
        )

        # 6. Build evidence graph
        graph = self.graph_engine.build_graph(
            applicant_id="APP-001",
            evidence=evidence_items,
            policies=policy_results,
            decision_id=decision_id,
        )

        # 7. Build audit trace
        audit_trace = self.audit_engine.build_trace(
            decision_id=decision_id,
            decision=decision_result.decision,
            confidence_score=decision_result.confidence_score,
            risk_level=decision_result.risk_level,
            evidence=scored_evidence,
            conflicts=conflict_results,
            policies=policy_results,
            missing_information=missing_result.missing_items,
            reasoning_factors=[
                decision_result.explanation,
                f"Evidence score: {evidence_score:.2%}",
                f"Policy pass rate: {policy_pass_rate:.2%}",
            ],
        )

        return {
            "decision_id": decision_id,
            "decision": decision_result.decision,
            "confidence_score": decision_result.confidence_score,
            "risk_level": decision_result.risk_level,
            "evidence_score": round(evidence_score, 4),
            "policy_pass_rate": round(policy_pass_rate, 4),
            "conflict_penalty": round(conflict_penalty, 4),
            "missing_information": missing_result.missing_items,
            "completeness_score": missing_result.completeness_score,
            "audit_trace": audit_trace,
            "graph": self.graph_engine.export_graph(),
        }