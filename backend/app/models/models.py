from datetime import datetime, timezone
from sqlalchemy import Boolean, Column, DateTime, Float, Integer, String, Text
from app.database.db import Base


def utc_now():
    return datetime.now(timezone.utc)


class ChildRecord(Base):
    """Worker-only child growth and nutrition awareness record."""

    __tablename__ = "children"

    id = Column(Integer, primary_key=True, index=True)
    child_code = Column(String(32), unique=True, nullable=False, index=True)
    display_name = Column(String(80), nullable=False)
    age_years = Column(Float, nullable=False)
    height_cm = Column(Float, nullable=True)
    weight_kg = Column(Float, nullable=True)
    growth_note = Column(String(255), nullable=True)
    attendance_status = Column(String(50), nullable=False, default="Regular")
    awareness_milestone = Column(String(120), nullable=True)
    is_demo = Column(Boolean, nullable=False, default=False)
    created_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=utc_now, onupdate=utc_now, nullable=False)


class NutritionInfo(Base):
    """Age-appropriate nutrition education content."""

    __tablename__ = "nutrition_info"

    id = Column(Integer, primary_key=True, index=True)
    nutrient_category = Column(String(40), nullable=False, index=True)
    title = Column(String(100), nullable=False)
    role = Column(String(100), nullable=False)
    summary = Column(Text, nullable=False)
    age_group_note = Column(String(200), nullable=False, default="Suitable for ages 3–6")
    kid_tip = Column(String(200), nullable=False)


class FoodItem(Base):
    """Locally available Indian food items categorized by nutrient and plate group."""

    __tablename__ = "food_items"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False, unique=True)
    local_name = Column(String(120), nullable=True)
    nutrient_category = Column(String(40), nullable=False, index=True)
    food_group = Column(String(50), nullable=False, index=True)
    is_local_affordable = Column(Boolean, nullable=False, default=True)
    benefits = Column(Text, nullable=False)
    serving_tip = Column(String(200), nullable=True)


class WeeklyMealPlan(Base):
    """Weekly Anganwadi meal suggestions for breakfast, lunch, and snacks."""

    __tablename__ = "weekly_meal_plans"

    id = Column(Integer, primary_key=True, index=True)
    day_of_week = Column(String(20), nullable=False, index=True)
    meal_type = Column(String(20), nullable=False, index=True)
    meal_title = Column(String(180), nullable=False)
    local_ingredients = Column(String(255), nullable=False)
    nutrition_highlight = Column(String(120), nullable=False)
    is_affordable_local = Column(Boolean, nullable=False, default=True)


class AwarenessActivity(Base):
    """Nutrition quizzes, food learning games, and Anganwadi awareness sessions."""

    __tablename__ = "awareness_activities"

    id = Column(Integer, primary_key=True, index=True)
    activity_type = Column(String(30), nullable=False, index=True)  # quiz, game, session
    title = Column(String(160), nullable=False)
    description = Column(Text, nullable=False)
    target_group = Column(String(80), nullable=False, default="Ages 3–6")
    content_json = Column(Text, nullable=True)
    is_completed = Column(Boolean, nullable=False, default=False)
    scheduled_label = Column(String(80), nullable=True)
    created_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)


class AnganwadiWorker(Base):
    """Anganwadi worker profile records."""

    __tablename__ = "anganwadi_workers"

    id = Column(Integer, primary_key=True, index=True)
    worker_code = Column(String(32), unique=True, nullable=False, index=True)
    display_name = Column(String(100), nullable=False)
    center_name = Column(String(120), nullable=False)
    language_preference = Column(String(10), nullable=False, default="en")
    is_demo = Column(Boolean, nullable=False, default=True)
