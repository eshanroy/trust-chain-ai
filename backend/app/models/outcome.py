from datetime import datetime
from uuid import UUID, uuid4

from sqlalchemy import DateTime, Float, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from backend.app.database.connection import Base
from backend.app.models.base import TimestampMixin


class Outcome(TimestampMixin, Base):
    __tablename__ = "outcomes"

    id: Mapped[UUID] = mapped_column(
        primary_key=True,
        default=uuid4,
    )

    decision_id: Mapped[UUID] = mapped_column(
        nullable=False,
        unique=True,
        index=True,
    )

    predicted_outcome: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    predicted_probability: Mapped[float] = mapped_column(
        Float,
        default=0.0,
        nullable=False,
    )

    actual_outcome: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )

    outcome_recorded_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    error_attribution: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    calibration_adjustment: Mapped[float] = mapped_column(
        Float,
        default=0.0,
        nullable=False,
    )