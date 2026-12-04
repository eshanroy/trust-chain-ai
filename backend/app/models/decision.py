from enum import Enum
from uuid import UUID, uuid4

from sqlalchemy import Float, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from backend.app.database.connection import Base
from backend.app.models.base import TimestampMixin


class DecisionStatus(str, Enum):
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"
    REVIEW = "review"


class Decision(TimestampMixin, Base):
    __tablename__ = "decisions"

    id: Mapped[UUID] = mapped_column(
        primary_key=True,
        default=uuid4,
    )

    decision_type: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    subject_id: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    input_summary: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    decision: Mapped[str] = mapped_column(
        String(50),
        nullable=False,
        default=DecisionStatus.PENDING.value,
    )

    confidence_score: Mapped[float] = mapped_column(
        Float,
        default=0.0,
        nullable=False,
    )

    risk_level: Mapped[str] = mapped_column(
        String(50),
        default="unknown",
        nullable=False,
    )