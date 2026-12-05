from typing import List, Optional
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session
from app.database.db import get_db
from app.models.models import WeeklyMealPlan
from app.schemas.schemas import DayOfWeek, MealPlanCreate, MealPlanResponse, MealType
from app.services.auth import require_worker_auth

router = APIRouter(prefix="/api/meals", tags=["Weekly Meal Planner"])


@router.get("/", response_model=List[MealPlanResponse])
def list_meal_plans(
    day: Optional[DayOfWeek] = Query(None, description="Filter by day of week"),
    meal_type: Optional[MealType] = Query(None, description="Filter by breakfast, lunch, or snack"),
    affordable_only: bool = Query(False, description="Only return affordable local food options"),
    db: Session = Depends(get_db),
):
    """Retrieve weekly meal plans with breakfast, lunch, and snack suggestions."""
    query = db.query(WeeklyMealPlan)
    if day:
        query = query.filter(WeeklyMealPlan.day_of_week == day)
    if meal_type:
        query = query.filter(WeeklyMealPlan.meal_type == meal_type)
    if affordable_only:
        query = query.filter(WeeklyMealPlan.is_affordable_local.is_(True))
    return query.order_by(WeeklyMealPlan.id.asc()).all()


@router.post(
    "/",
    response_model=MealPlanResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_worker_auth)],
)
def create_meal_plan(payload: MealPlanCreate, db: Session = Depends(get_db)):
    """Add a new weekly meal plan entry."""
    meal = WeeklyMealPlan(**payload.model_dump())
    db.add(meal)
    db.commit()
    db.refresh(meal)
    return meal
