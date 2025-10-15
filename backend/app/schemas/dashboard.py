from pydantic import BaseModel
from typing import List, Dict
from .user import UserResponse
from .transaction import TransactionResponse
from .achievement import UserAchievementResponse


class DashboardStats(BaseModel):
    total_income: float
    total_expenses: float
    net_savings: float
    transactions_count: int
    goals_count: int
    completed_goals_count: int


class CategorySpending(BaseModel):
    category: str
    amount: float


class DashboardResponse(BaseModel):
    user: UserResponse
    stats: DashboardStats
    recent_transactions: List[TransactionResponse]
    achievements: List[UserAchievementResponse]
    category_spending: List[CategorySpending]
    monthly_trend: Dict[str, float]  # month: amount





