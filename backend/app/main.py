from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import auth, users, transactions, goals, dashboard
from app.core.database import engine, SessionLocal, Base
from app.services.gamification import GamificationService
import app.models  # Import models so they register with Base

# Create database tables
Base.metadata.create_all(bind=engine)

# Initialize achievements
db = SessionLocal()
try:
    GamificationService.initialize_achievements(db)
finally:
    db.close()

app = FastAPI(
    title="FinanceQuest API",
    description="Gamified Personal Finance Application",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(transactions.router)
app.include_router(goals.router)
app.include_router(dashboard.router)


@app.get("/")
def root():
    return {
        "message": "Welcome to FinanceQuest API",
        "docs": "/docs",
        "version": "1.0.0"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}





