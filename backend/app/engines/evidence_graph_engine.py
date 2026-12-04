from typing import Any

import networkx as nx

class EvidenceGraphEngine:
    """Builds a graph connecting evidence, policies, risks, and decisions."""

    def __init__(self):
        self.graph = nx.DiGraph()

    def add_node(
        self,
        node_id: str,
        node_type: str,
        label: str,
        metadata: dict[str, Any] | None = None,
    ) -> None:
        self.graph.add_node(
            node_id,
            type=node_type,
            label=label,
            metadata=metadata or {},
        )

    def add_relationship(
        self,
        source_id: str,
        target_id: str,
        relationship: str,
    ) -> None:
        self.graph.add_edge(
            source_id,
            target_id,
            relationship=relationship,
        )

    def build_graph(
        self,
        applicant_id: str,
        evidence: list[dict[str, Any]],
        policies: list[dict[str, Any]],
        decision_id: str,
    ) -> nx.DiGraph:

        self.graph.clear()

        self.add_node(
            applicant_id,
            "applicant",
            "Applicant",
        )

        self.add_node(
            decision_id,
            "decision",
            "Decision",
        )

        for item in evidence:
            evidence_id = item["id"]

            self.add_node(
                evidence_id,
                "evidence",
                item.get("label", evidence_id),
                item,
            )

            self.add_relationship(
                applicant_id,
                evidence_id,
                "provided",
            )

            self.add_relationship(
                evidence_id,
                decision_id,
                "supports",
            )

        for policy in policies:
            policy_id = policy["code"]

            self.add_node(
                policy_id,
                "policy",
                policy.get("name", policy_id),
                policy,
            )

            self.add_relationship(
                policy_id,
                decision_id,
                "evaluates",
            )

        return self.graph

    def export_graph(self) -> dict[str, Any]:
        return nx.node_link_data(self.graph)