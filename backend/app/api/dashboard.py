from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func, extract
from datetime import datetime, timedelta
from collections import defaultdict
from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.models.transaction import Transaction, TransactionType
from app.models.goal import Goal
from app.schemas.dashboard import DashboardResponse, DashboardStats, CategorySpending
from app.schemas.user import UserResponse
from app.schemas.transaction import TransactionResponse
from app.schemas.achievement import UserAchievementResponse

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("", response_model=DashboardResponse)
def get_dashboard(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get comprehensive dashboard data"""
    
    # Calculate stats
    total_income = db.query(func.sum(Transaction.amount)).filter(
        Transaction.user_id == current_user.id,
        Transaction.type == TransactionType.INCOME
    ).scalar() or 0.0
    
    total_expenses = db.query(func.sum(Transaction.amount)).filter(
        Transaction.user_id == current_user.id,
        Transaction.type == TransactionType.EXPENSE
    ).scalar() or 0.0
    
    transactions_count = db.query(Transaction).filter(
        Transaction.user_id == current_user.id
    ).count()
    
    goals_count = db.query(Goal).filter(
        Goal.user_id == current_user.id
    ).count()
    
    completed_goals_count = db.query(Goal).filter(
        Goal.user_id == current_user.id,
        Goal.is_completed == True
    ).count()
    
    stats = DashboardStats(
        total_income=total_income,
        total_expenses=total_expenses,
        net_savings=total_income - total_expenses,
        transactions_count=transactions_count,
        goals_count=goals_count,
        completed_goals_count=completed_goals_count
    )
    
    # Get recent transactions
    recent_transactions = db.query(Transaction).filter(
        Transaction.user_id == current_user.id
    ).order_by(Transaction.date.desc()).limit(10).all()
    
    # Get category spending (expenses only)
    category_data = db.query(
        Transaction.category,
        func.sum(Transaction.amount).label('total')
    ).filter(
        Transaction.user_id == current_user.id,
        Transaction.type == TransactionType.EXPENSE
    ).group_by(Transaction.category).all()
    
    category_spending = [
        CategorySpending(category=str(cat), amount=total)
        for cat, total in category_data
    ]
    
    # Get monthly trend (last 6 months)
    six_months_ago = datetime.utcnow() - timedelta(days=180)
    monthly_data = db.query(
        extract('year', Transaction.date).label('year'),
        extract('month', Transaction.date).label('month'),
        Transaction.type,
        func.sum(Transaction.amount).label('total')
    ).filter(
        Transaction.user_id == current_user.id,
        Transaction.date >= six_months_ago
    ).group_by('year', 'month', Transaction.type).all()
    
    # Process monthly trend
    monthly_trend = defaultdict(float)
    for year, month, trans_type, total in monthly_data:
        month_key = f"{int(year)}-{int(month):02d}"
        if trans_type == TransactionType.INCOME:
            monthly_trend[month_key] += total
        else:
            monthly_trend[month_key] -= total
    
    return DashboardResponse(
        user=UserResponse.model_validate(current_user),
        stats=stats,
        recent_transactions=[TransactionResponse.model_validate(t) for t in recent_transactions],
        achievements=[UserAchievementResponse.model_validate(a) for a in current_user.user_achievements],
        category_spending=category_spending,
        monthly_trend=dict(monthly_trend)
    )





