from enum import Enum
from uuid import UUID, uuid4

from sqlalchemy import Float, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from backend.app.database.connection import Base
from backend.app.models.base import TimestampMixin


class ConflictSeverity(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class Conflict(TimestampMixin, Base):
    __tablename__ = "conflicts"

    id: Mapped[UUID] = mapped_column(
        primary_key=True,
        default=uuid4,
    )

    decision_id: Mapped[UUID] = mapped_column(
        nullable=False,
        index=True,
    )

    evidence_a_id: Mapped[UUID] = mapped_column(
        nullable=False,
        index=True,
    )

    evidence_b_id: Mapped[UUID] = mapped_column(
        nullable=False,
        index=True,
    )

    description: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    severity: Mapped[str] = mapped_column(
        String(20),
        default=ConflictSeverity.MEDIUM.value,
        nullable=False,
    )

    resolution: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    resolution_confidence: Mapped[float] = mapped_column(
        Float,
        default=0.0,
        nullable=False,
    )