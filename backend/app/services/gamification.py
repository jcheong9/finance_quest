from sqlalchemy.orm import Session
from app.models.user import User
from app.models.transaction import Transaction, TransactionType
from app.models.achievement import Achievement
from app.models.user_achievement import UserAchievement
from typing import List


class GamificationService:
    """Service for handling gamification logic"""
    
    # XP rewards for different actions
    XP_REWARDS = {
        "add_transaction": 10,
        "complete_goal": 50,
        "weekly_savings": 30,
        "first_transaction": 20,
        "budget_adherence": 25,
    }
    
    @staticmethod
    def award_xp(db: Session, user: User, action: str, amount: int = None) -> int:
        """Award XP to user for an action"""
        xp_amount = amount if amount else GamificationService.XP_REWARDS.get(action, 0)
        user.add_xp(xp_amount)
        db.commit()
        db.refresh(user)
        return xp_amount
    
    @staticmethod
    def check_and_unlock_achievements(db: Session, user: User) -> List[Achievement]:
        """Check if user has unlocked any new achievements"""
        unlocked = []
        
        # Get all achievements
        all_achievements = db.query(Achievement).all()
        
        # Get user's existing achievements
        existing_achievement_ids = {
            ua.achievement_id for ua in 
            db.query(UserAchievement).filter(UserAchievement.user_id == user.id).all()
        }
        
        for achievement in all_achievements:
            if achievement.id in existing_achievement_ids:
                continue  # Already unlocked
            
            # Check if user meets requirement
            if GamificationService._meets_requirement(db, user, achievement):
                # Unlock achievement
                user_achievement = UserAchievement(
                    user_id=user.id,
                    achievement_id=achievement.id
                )
                db.add(user_achievement)
                
                # Award XP for achievement
                if achievement.xp_reward > 0:
                    user.add_xp(achievement.xp_reward)
                
                unlocked.append(achievement)
        
        if unlocked:
            db.commit()
        
        return unlocked
    
    @staticmethod
    def _meets_requirement(db: Session, user: User, achievement: Achievement) -> bool:
        """Check if user meets achievement requirement"""
        req_type = achievement.requirement_type
        req_value = achievement.requirement_value
        
        if req_type == "transactions_count":
            count = db.query(Transaction).filter(Transaction.user_id == user.id).count()
            return count >= req_value
        
        elif req_type == "total_xp":
            return user.xp >= req_value
        
        elif req_type == "level":
            return user.level >= req_value
        
        elif req_type == "savings_amount":
            total_income = db.query(Transaction).filter(
                Transaction.user_id == user.id,
                Transaction.type == TransactionType.INCOME
            ).count()
            total_expenses = db.query(Transaction).filter(
                Transaction.user_id == user.id,
                Transaction.type == TransactionType.EXPENSE
            ).count()
            # Simplified check - in real app would calculate actual amounts
            return (total_income - total_expenses) >= req_value
        
        return False
    
    @staticmethod
    def initialize_achievements(db: Session):
        """Initialize default achievements in database"""
        default_achievements = [
            {
                "name": "First Steps",
                "description": "Add your first transaction",
                "badge_icon": "🎯",
                "xp_reward": 20,
                "requirement_type": "transactions_count",
                "requirement_value": 1
            },
            {
                "name": "Getting Started",
                "description": "Add 10 transactions",
                "badge_icon": "📊",
                "xp_reward": 50,
                "requirement_type": "transactions_count",
                "requirement_value": 10
            },
            {
                "name": "Tracker Pro",
                "description": "Add 50 transactions",
                "badge_icon": "💎",
                "xp_reward": 100,
                "requirement_type": "transactions_count",
                "requirement_value": 50
            },
            {
                "name": "Level 5 Hero",
                "description": "Reach level 5",
                "badge_icon": "⭐",
                "xp_reward": 100,
                "requirement_type": "level",
                "requirement_value": 5
            },
            {
                "name": "Level 10 Master",
                "description": "Reach level 10",
                "badge_icon": "🏆",
                "xp_reward": 200,
                "requirement_type": "level",
                "requirement_value": 10
            },
            {
                "name": "XP Collector",
                "description": "Earn 500 total XP",
                "badge_icon": "💫",
                "xp_reward": 50,
                "requirement_type": "total_xp",
                "requirement_value": 500
            },
        ]
        
        for ach_data in default_achievements:
            # Check if achievement already exists
            existing = db.query(Achievement).filter(Achievement.name == ach_data["name"]).first()
            if not existing:
                achievement = Achievement(**ach_data)
                db.add(achievement)
        
        db.commit()





