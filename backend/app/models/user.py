from datetime import datetime
from typing import Optional
from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship, Mapped, mapped_column
from app.db.db import Base


class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement = True)
    username: Mapped[str] = mapped_column(String, unique=True, index=True, nullable = False)
    email: Mapped[str] = mapped_column(String, unique=True, index=True, nullable = False)
    password: Mapped[str] = mapped_column(String, nullable = False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    is_active: Mapped[bool] = mapped_column(Boolean, default=False)
    #is_staff: Mapped[bool] = mapped_column(Boolean, default=False)
    #is_superuser: Mapped[bool] = mapped_column(Boolean, default=False)
    