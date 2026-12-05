import json
from datetime import datetime
from typing import Literal, Optional
from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator


NutrientCategory = Literal["carbohydrates", "proteins", "vitamins", "minerals", "fats"]
FoodGroup = Literal["grains", "proteins", "veggies_fruits", "dairy_fats"]
MealType = Literal["breakfast", "lunch", "snack"]
ActivityType = Literal["quiz", "game", "session"]
DayOfWeek = Literal["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]


class ChildBase(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    display_name: str = Field(
        ...,
        min_length=2,
        max_length=80,
        description="Use a non-identifying label; never submit a child's full name or contact details.",
    )
    age_years: float = Field(..., ge=3.0, le=6.0, description="Child age in years (ages 3 to 6)")
    height_cm: Optional[float] = Field(None, gt=40.0, lt=160.0)
    weight_kg: Optional[float] = Field(None, gt=5.0, lt=50.0)
    growth_note: Optional[str] = Field(None, max_length=255)
    attendance_status: str = Field("Regular", min_length=2, max_length=50)
    awareness_milestone: Optional[str] = Field(None, max_length=120)


class ChildCreate(ChildBase):
    child_code: str = Field(..., min_length=3, max_length=32, pattern=r"^[A-Za-z0-9\-_]+$")
    is_demo: Literal[False] = False


class ChildUpdate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    display_name: Optional[str] = Field(
        None,
        min_length=2,
        max_length=80,
        description="Use a non-identifying label; never submit a child's full name or contact details.",
    )
    age_years: Optional[float] = Field(None, ge=3.0, le=6.0)
    height_cm: Optional[float] = Field(None, gt=40.0, lt=160.0)
    weight_kg: Optional[float] = Field(None, gt=5.0, lt=50.0)
    growth_note: Optional[str] = Field(None, max_length=255)
    attendance_status: Optional[str] = Field(None, min_length=2, max_length=50)
    awareness_milestone: Optional[str] = Field(None, max_length=120)

    @model_validator(mode="after")
    def validate_updates(self):
        if not self.model_fields_set:
            raise ValueError("Provide at least one field to update.")
        for field_name in ("display_name", "age_years", "attendance_status"):
            if field_name in self.model_fields_set and getattr(self, field_name) is None:
                raise ValueError(f"{field_name} cannot be null.")
        return self


class ChildResponse(ChildBase):
    id: int
    child_code: str
    is_demo: bool
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class NutritionInfoResponse(BaseModel):
    id: int
    nutrient_category: str
    title: str
    role: str
    summary: str
    age_group_note: str
    kid_tip: str

    model_config = ConfigDict(from_attributes=True)


class FoodItemCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    name: str = Field(..., min_length=2, max_length=120)
    local_name: Optional[str] = Field(None, max_length=120)
    nutrient_category: NutrientCategory
    food_group: FoodGroup
    is_local_affordable: bool = True
    benefits: str = Field(..., min_length=5, max_length=500)
    serving_tip: Optional[str] = Field(None, max_length=200)


class FoodItemResponse(FoodItemCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)


class MealPlanCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    day_of_week: DayOfWeek
    meal_type: MealType
    meal_title: str = Field(..., min_length=3, max_length=180)
    local_ingredients: str = Field(..., min_length=3, max_length=255)
    nutrition_highlight: str = Field(..., min_length=3, max_length=120)
    is_affordable_local: bool = True


class MealPlanResponse(MealPlanCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)


class AwarenessActivityCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    activity_type: ActivityType
    title: str = Field(..., min_length=3, max_length=160)
    description: str = Field(..., min_length=5, max_length=1000)
    target_group: str = Field("Ages 3–6", max_length=80)
    content_json: Optional[str] = Field(None, max_length=4000)
    scheduled_label: Optional[str] = Field(None, max_length=80)

    @field_validator("content_json")
    @classmethod
    def validate_content_json(cls, value):
        if value is None:
            return value
        try:
            parsed = json.loads(value)
        except json.JSONDecodeError as exc:
            raise ValueError("content_json must contain valid JSON.") from exc
        if not isinstance(parsed, (dict, list)):
            raise ValueError("content_json must be a JSON object or array.")
        return value

    @model_validator(mode="after")
    def validate_quiz_content(self):
        if self.activity_type != "quiz":
            return self
        if self.content_json is None:
            raise ValueError("Quiz activities require question content.")

        content = json.loads(self.content_json)
        if not isinstance(content, dict):
            raise ValueError("Quiz content must be a JSON object.")
        options = content.get("options")
        correct_index = content.get("correct_index")
        explanation = content.get("explanation")
        if (
            not isinstance(content.get("question"), str)
            or not content["question"].strip()
            or not isinstance(options, list)
            or not 2 <= len(options) <= 11
            or not all(isinstance(option, str) for option in options)
            or not all(option.strip() for option in options)
            or not isinstance(correct_index, int)
            or isinstance(correct_index, bool)
            or not 0 <= correct_index < len(options)
            or (
                explanation is not None
                and (
                    not isinstance(explanation, str)
                    or not explanation.strip()
                    or len(explanation) > 1000
                )
            )
        ):
            raise ValueError("Quiz content must include a question, options, and a valid correct_index.")
        return self


class AwarenessActivityResponse(AwarenessActivityCreate):
    id: int
    is_completed: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class QuizSubmission(BaseModel):
    model_config = ConfigDict(extra="forbid")

    activity_id: int = Field(..., gt=0)
    selected_index: int = Field(..., ge=0, le=10)


class QuizResult(BaseModel):
    activity_id: int
    is_correct: bool
    correct_index: int
    explanation: str


class FoodPlateGroupResponse(BaseModel):
    id: str
    label: str
    recommended_share: str
    description: str
    local_examples: list[str]


class FoodPlateResponse(BaseModel):
    title: str
    age_group: str
    variety_importance: str
    groups: list[FoodPlateGroupResponse]


class DashboardStatsResponse(BaseModel):
    is_demo_data: bool
    notice: str
    total_registered_children: int
    total_nutrition_activities: int
    completed_activities: int
    available_food_items: int
    total_meal_plans: int
    parent_awareness_reach_percent: Optional[int]
