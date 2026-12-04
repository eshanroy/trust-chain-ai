
import unittest
from types import SimpleNamespace
from unittest.mock import patch

from backend.app.services.ai_explanation_service import (
    AIExplanationService,
)


class TestAIExplanationService(unittest.TestCase):

    def setUp(self):
        self.service = AIExplanationService()
        self.audit_trace = {
            "decision": {
                "result": "APPROVE",
                "confidence_percentage": "71.88%",
                "risk_level": "low",
            },
            "evidence": [],
            "conflicts": [],
            "policies": [],
            "missing_information": [],
        }

    @patch(
        "backend.app.services.ai_explanation_service.Groq"
    )
    @patch(
        "backend.app.services.ai_explanation_service.settings.groq_api_key",
        "test-api-key",
    )
    def test_successful_explanation(
        self, mock_groq
    ):
        mock_client = mock_groq.return_value

        mock_client.chat.completions.create.return_value.choices = [
            SimpleNamespace(
                message=SimpleNamespace(
                    content="The decision is supported by the evidence."
                )
            )
        ]

        result = self.service.generate_explanation(
            self.audit_trace
        )

        self.assertEqual(result["status"], "generated")
        self.assertIn("supported", result["explanation"])
        mock_groq.assert_called_once()

    @patch(
        "backend.app.services.ai_explanation_service.Groq"
    )
    @patch(
        "backend.app.services.ai_explanation_service.settings.groq_api_key",
        "",
    )
    def test_missing_api_key_fallback(
        self, mock_groq
    ):
        result = self.service.generate_explanation(
            self.audit_trace
        )

        self.assertEqual(result["status"], "unavailable")
        self.assertIn("temporarily unavailable", result["explanation"])
        mock_groq.assert_not_called()

    @patch(
        "backend.app.services.ai_explanation_service.Groq"
    )
    @patch(
        "backend.app.services.ai_explanation_service.settings.groq_api_key",
        "test-api-key",
    )
    def test_api_error_fallback(
        self, mock_groq
    ):
        mock_client = mock_groq.return_value
        mock_client.chat.completions.create.side_effect = (
            Exception("Simulated API failure")
        )

        result = self.service.generate_explanation(
            self.audit_trace
        )

        self.assertEqual(result["status"], "unavailable")
        self.assertIn("temporarily unavailable", result["explanation"])


if __name__ == "__main__":
    unittest.main()
