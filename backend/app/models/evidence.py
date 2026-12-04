from datetime import datetime
from uuid import UUID, uuid4

from sqlalchemy import DateTime, Float, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from backend.app.database.connection import Base
from backend.app.models.base import TimestampMixin


class Evidence(TimestampMixin, Base):
    __tablename__ = "evidence"

    id: Mapped[UUID] = mapped_column(
        primary_key=True,
        default=uuid4,
    )

    decision_id: Mapped[UUID] = mapped_column(
        nullable=False,
        index=True,
    )

    source_type: Mapped[str] = mapped_column(
        String(50),
        nullable=False,
    )

    source_name: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    content: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    reliability_score: Mapped[float] = mapped_column(
        Float,
        default=0.5,
        nullable=False,
    )

    relevance_score: Mapped[float] = mapped_column(
        Float,
        default=0.5,
        nullable=False,
    )

    observed_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=datetime.utcnow,
        nullable=False,
    )