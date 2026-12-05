from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.db import get_db
from app.models.models import FoodItem
from app.schemas.schemas import FoodPlateGroupResponse, FoodPlateResponse

router = APIRouter(prefix="/api/plate", tags=["Healthy Food Plate"])

PLATE_METADATA = [
    {
        "id": "grains",
        "label": "Grains & Millets",
        "recommended_share": "Include in varied meals",
        "description": "Rice, wheat, and millets are common grain choices in Indian meals.",
        "fallback_examples": ["Ragi Mudde / Malt", "Steamed Rice", "Whole Wheat Roti", "Poha"],
    },
    {
        "id": "veggies_fruits",
        "label": "Fruits & Vegetables",
        "recommended_share": "Include a variety",
        "description": "Seasonal fruits and vegetables contribute different vitamins, minerals, and fiber.",
        "fallback_examples": ["Spinach (Palak)", "Carrot & Pumpkin", "Ripe Papaya", "Banana & Guava"],
    },
    {
        "id": "proteins",
        "label": "Pulses & Proteins",
        "recommended_share": "Include suitable sources",
        "description": "Pulses, beans, eggs, and other familiar foods can provide protein.",
        "fallback_examples": ["Moong Dal", "Toor Dal Sambar", "Boiled Egg", "Sprouted Chana"],
    },
    {
        "id": "dairy_fats",
        "label": "Milk, Dairy & Healthy Fats",
        "recommended_share": "As suitable",
        "description": "Dairy foods and cooking fats can be included when suitable; consider allergies and local guidance.",
        "fallback_examples": ["Plain Warm Milk", "Ragi Milk", "Milk Porridge", "Fresh Curd", "Cooking fat as locally recommended"],
    },
]


@router.get("/", response_model=FoodPlateResponse)
def get_healthy_food_plate(db: Session = Depends(get_db)):
    """Retrieve balanced food plate proportions and food group details."""
    foods = db.query(FoodItem).all()
    grouped = {}
    for food in foods:
        grouped.setdefault(food.food_group, []).append(food.name)

    groups = [
        FoodPlateGroupResponse(
            id=meta["id"],
            label=meta["label"],
            recommended_share=meta["recommended_share"],
            description=meta["description"],
            local_examples=grouped.get(meta["id"]) or meta["fallback_examples"],
        )
        for meta in PLATE_METADATA
    ]

    return FoodPlateResponse(
        title="NutriKids Illustrative Food Plate",
        age_group="Ages 3–6",
        variety_importance=(
            "No single food contains every nutrient. Offer a range of familiar foods over time, "
            "and follow local feeding guidance for portions, allergies, and individual needs."
        ),
        groups=groups,
    )
