from fastapi import APIRouter
from fastapi import Depends
from sqlalchemy import text
from sqlalchemy.orm import Session
from app.database.db import get_db

router = APIRouter(tags=["Health"])


@router.get("/health")
def health_check(db: Session = Depends(get_db)):
    """Verify the FastAPI backend is running."""
    db.execute(text("SELECT 1"))
    return {
        "status": "ok",
        "service": "NutriKids Backend API",
        "database": "connected",
    }
