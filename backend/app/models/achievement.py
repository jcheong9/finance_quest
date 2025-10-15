from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base


class Achievement(Base):
    __tablename__ = "achievements"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, nullable=False)
    description = Column(String, nullable=False)
    badge_icon = Column(String, nullable=True)  # emoji or icon identifier
    xp_reward = Column(Integer, default=0)
    requirement_type = Column(String, nullable=False)  # e.g., "transactions_count", "savings_milestone"
    requirement_value = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    user_achievements = relationship("UserAchievement", back_populates="achievement")





