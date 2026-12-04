DEMO_CASE = {
    "applicant": {
        "id": "APP-001",
        "name": "Demo Applicant",
        "age": 32,
        "monthly_income": 85000,
        "credit_score": 742,
        "monthly_debt": 18000,
        "employment_years": 5,
        "requested_loan": 1200000,
    },
    "evidence": [
        {
            "id": "EV-001",
            "label": "Bank Statement",
            "source": "Primary Bank",
            "reliability": 0.96,
            "relevance": 0.95,
            "source_quality": 0.94,
            "value": 85000,
        },
        {
            "id": "EV-002",
            "label": "Credit Report",
            "source": "Credit Bureau",
            "reliability": 0.94,
            "relevance": 0.98,
            "source_quality": 0.97,
            "value": 742,
        },
        {
            "id": "EV-003",
            "label": "Uploaded Income Document",
            "source": "Applicant Upload",
            "reliability": 0.61,
            "relevance": 0.90,
            "source_quality": 0.65,
            "value": 55000,
        },
        {
            "id": "EV-004",
            "label": "Employment Verification",
            "source": "Employer",
            "reliability": 0.93,
            "relevance": 0.88,
            "source_quality": 0.92,
            "value": 5,
        },
    ],
    "policies": [
        {
            "code": "CREDIT_SCORE_MIN",
            "actual_value": 742,
            "operator": ">=",
            "threshold": 650,
        },
        {
            "code": "DTI_MAX",
            "actual_value": 21.18,
            "operator": "<",
            "threshold": 45,
        },
        {
            "code": "EMPLOYMENT_MIN",
            "actual_value": 5,
            "operator": ">=",
            "threshold": 2,
        },
    ],
    "required_information": [
        "Income Verification",
        "Credit Report",
        "Employment History",
    ],
    "available_information": [
        "Income Verification",
        "Credit Report",
        "Employment History",
    ],
    "conflicts": [
        {
            "id": "CON-001",
            "value_a": 85000,
            "value_b": 55000,
            "tolerance": 0.05,
        }
    ],
}