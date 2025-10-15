from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class AchievementBase(BaseModel):
    name: str
    description: str
    badge_icon: Optional[str] = None
    xp_reward: int = 0


class AchievementCreate(AchievementBase):
    requirement_type: str
    requirement_value: int


class AchievementResponse(AchievementBase):
    id: int
    requirement_type: str
    requirement_value: int
    created_at: datetime
    
    class Config:
        from_attributes = True


class UserAchievementResponse(BaseModel):
    id: int
    user_id: int
    achievement_id: int
    unlocked_at: datetime
    achievement: AchievementResponse
    
    class Config:
        from_attributes = True





