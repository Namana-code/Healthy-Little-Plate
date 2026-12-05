from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from app.database.db import get_db
from app.models.models import FoodItem, NutritionInfo
from app.schemas.schemas import FoodItemCreate, FoodItemResponse, NutrientCategory, NutritionInfoResponse
from app.services.auth import require_worker_auth

router = APIRouter(prefix="/api/nutrition", tags=["Nutrition Management"])


@router.get("/education", response_model=List[NutritionInfoResponse])
def get_nutrition_education(
    category: Optional[NutrientCategory] = Query(
        None, description="Filter by carbohydrates, proteins, vitamins, minerals, or fats"
    ),
    db: Session = Depends(get_db),
):
    """Retrieve age-appropriate nutrition education content for ages 3–6."""
    query = db.query(NutritionInfo)
    if category:
        query = query.filter(NutritionInfo.nutrient_category == category.lower())
    return query.order_by(NutritionInfo.id.asc()).all()


@router.get("/foods", response_model=List[FoodItemResponse])
def list_foods(
    category: Optional[NutrientCategory] = Query(None, description="Filter by nutrient category"),
    local_only: bool = Query(False, description="Only return locally available affordable foods"),
    search: Optional[str] = Query(None, min_length=1, max_length=120, description="Search food name or benefits"),
    db: Session = Depends(get_db),
):
    """Display locally available Indian foods categorized by nutrient group."""
    query = db.query(FoodItem)
    if category:
        query = query.filter(FoodItem.nutrient_category == category.lower())
    if local_only:
        query = query.filter(FoodItem.is_local_affordable.is_(True))
    items = query.order_by(FoodItem.id.asc()).all()

    if search:
        term = search.strip().lower()
        items = [
            item
            for item in items
            if term in item.name.lower()
            or (item.local_name and term in item.local_name.lower())
            or term in item.benefits.lower()
        ]
    return items


@router.post(
    "/foods",
    response_model=FoodItemResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_worker_auth)],
)
def add_food_item(payload: FoodItemCreate, db: Session = Depends(get_db)):
    """Add nutritious local Indian food information."""
    existing = db.query(FoodItem).filter(FoodItem.name.ilike(payload.name)).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Food item '{payload.name}' already exists.",
        )

    food = FoodItem(**payload.model_dump())
    db.add(food)
    db.commit()
    db.refresh(food)
    return food
