from uuid import UUID, uuid4

from sqlalchemy import JSON, String
from sqlalchemy.orm import Mapped, mapped_column

from backend.app.database.connection import Base
from backend.app.models.base import TimestampMixin


class AuditTrace(TimestampMixin, Base):
    __tablename__ = "audit_traces"

    id: Mapped[UUID] = mapped_column(
        primary_key=True,
        default=uuid4,
    )

    decision_id: Mapped[UUID] = mapped_column(
        nullable=False,
        unique=True,
        index=True,
    )

    trace_version: Mapped[str] = mapped_column(
        String(20),
        default="1.0",
        nullable=False,
    )

    trace: Mapped[dict] = mapped_column(
        JSON,
        nullable=False,
    )