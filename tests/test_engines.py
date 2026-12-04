
import unittest

from backend.app.engines.decision_engine import DecisionEngine
from backend.app.engines.policy_engine import PolicyEngine
from backend.app.engines.evidence_engine import EvidenceEngine
from backend.app.engines.conflict_engine import ConflictEngine
from backend.app.engines.missing_information_engine import (
    MissingInformationEngine,
)


class TestDecisionEngine(unittest.TestCase):

    def setUp(self):
        self.engine = DecisionEngine()

    def test_approve_decision(self):
        result = self.engine.make_decision(
            evidence_score=1.0,
            policy_pass_rate=1.0,
        )
        self.assertEqual(result.decision, "APPROVE")
        self.assertEqual(result.risk_level, "low")

    def test_review_decision(self):
        result = self.engine.make_decision(
            evidence_score=0.8,
            policy_pass_rate=0.8,
            conflict_penalty=0.2,
        )
        self.assertEqual(result.decision, "REVIEW")

    def test_reject_when_policy_pass_rate_below_half(self):
        result = self.engine.make_decision(
            evidence_score=1.0,
            policy_pass_rate=0.4,
        )
        self.assertEqual(result.decision, "REJECT")

    def test_reject_when_confidence_is_low(self):
        result = self.engine.make_decision(
            evidence_score=0.1,
            policy_pass_rate=0.2,
        )
        self.assertEqual(result.decision, "REJECT")


class TestPolicyEngine(unittest.TestCase):

    def setUp(self):
        self.engine = PolicyEngine()

    def test_greater_than_passes(self):
        result = self.engine.evaluate("P1", 80, ">", 70)
        self.assertTrue(result.passed)

    def test_greater_than_or_equal_passes(self):
        result = self.engine.evaluate("P1", 70, ">=", 70)
        self.assertTrue(result.passed)

    def test_less_than_passes(self):
        result = self.engine.evaluate("P1", 60, "<", 70)
        self.assertTrue(result.passed)

    def test_less_than_or_equal_passes(self):
        result = self.engine.evaluate("P1", 70, "<=", 70)
        self.assertTrue(result.passed)

    def test_equal_passes(self):
        result = self.engine.evaluate("P1", 70, "==", 70)
        self.assertTrue(result.passed)

    def test_failed_policy(self):
        result = self.engine.evaluate("P1", 50, ">=", 70)
        self.assertFalse(result.passed)

    def test_unsupported_operator(self):
        with self.assertRaises(ValueError):
            self.engine.evaluate("P1", 50, "!=", 70)


class TestEvidenceEngine(unittest.TestCase):

    def setUp(self):
        self.engine = EvidenceEngine()

    def test_weighted_evidence_score(self):
        result = self.engine.calculate_score(
            evidence_id="EV-001",
            reliability=1.0,
            relevance=1.0,
            source_quality=1.0,
        )
        self.assertEqual(result.overall_score, 1.0)

    def test_weighted_score_calculation(self):
        result = self.engine.calculate_score(
            evidence_id="EV-002",
            reliability=0.8,
            relevance=0.6,
            source_quality=1.0,
        )
        self.assertEqual(result.overall_score, 0.78)

    def test_invalid_evidence_score(self):
        with self.assertRaises(ValueError):
            self.engine.calculate_score(
                evidence_id="EV-003",
                reliability=1.2,
                relevance=0.8,
                source_quality=0.9,
            )


class TestConflictEngine(unittest.TestCase):

    def setUp(self):
        self.engine = ConflictEngine()

    def test_no_conflict(self):
        result = self.engine.compare_numeric(100, 98)
        self.assertFalse(result.conflict_detected)
        self.assertEqual(result.severity, "none")

    def test_low_severity_conflict(self):
        result = self.engine.compare_numeric(100, 90)
        self.assertEqual(result.severity, "low")

    def test_medium_severity_conflict(self):
        result = self.engine.compare_numeric(100, 80)
        self.assertEqual(result.severity, "medium")

    def test_high_severity_conflict(self):
        result = self.engine.compare_numeric(100, 60)
        self.assertEqual(result.severity, "high")

    def test_critical_severity_conflict(self):
        result = self.engine.compare_numeric(100, 40)
        self.assertEqual(result.severity, "critical")

    def test_negative_values_rejected(self):
        with self.assertRaises(ValueError):
            self.engine.compare_numeric(-10, 20)


class TestMissingInformationEngine(unittest.TestCase):

    def setUp(self):
        self.engine = MissingInformationEngine()

    def test_all_information_available(self):
        result = self.engine.analyze(
            ["Income", "Credit Report"],
            ["Income", "Credit Report"],
        )
        self.assertEqual(result.missing_items, [])
        self.assertEqual(result.completeness_score, 1.0)
        self.assertEqual(result.penalty, 0.0)

    def test_missing_information_detected(self):
        result = self.engine.analyze(
            ["Income", "Credit Report", "Employment"],
            ["Income", "Credit Report"],
        )
        self.assertEqual(result.missing_items, ["Employment"])
        self.assertEqual(result.completeness_score, 0.6667)

    def test_case_insensitive_matching(self):
        result = self.engine.analyze(
            ["Income", "Credit Report"],
            ["income", "CREDIT REPORT"],
        )
        self.assertEqual(result.missing_items, [])

    def test_empty_required_information(self):
        result = self.engine.analyze([], [])
        self.assertEqual(result.completeness_score, 1.0)
        self.assertEqual(result.penalty, 0.0)


if __name__ == "__main__":
    unittest.main()
