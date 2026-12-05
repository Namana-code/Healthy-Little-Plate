import json
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from app.database.db import get_db
from app.models.models import AwarenessActivity
from app.schemas.schemas import (
    ActivityType,
    AwarenessActivityCreate,
    AwarenessActivityResponse,
    QuizResult,
    QuizSubmission,
)
from app.services.auth import require_worker_auth

router = APIRouter(prefix="/api/activities", tags=["Awareness Activities & Games"])


@router.get("/", response_model=List[AwarenessActivityResponse])
def list_activities(
    activity_type: Optional[ActivityType] = Query(None, description="Filter by quiz, game, or session"),
    db: Session = Depends(get_db),
):
    """Retrieve nutrition quizzes, food learning games, and educational activities."""
    query = db.query(AwarenessActivity)
    if activity_type:
        query = query.filter(AwarenessActivity.activity_type == activity_type.lower())
    return query.order_by(AwarenessActivity.id.asc()).all()


@router.get("/quizzes", response_model=List[AwarenessActivityResponse])
def list_quizzes(db: Session = Depends(get_db)):
    """Retrieve child-friendly nutrition quizzes."""
    return db.query(AwarenessActivity).filter(AwarenessActivity.activity_type == "quiz").all()


@router.get("/games", response_model=List[AwarenessActivityResponse])
def list_games(db: Session = Depends(get_db)):
    """Retrieve food learning games."""
    return db.query(AwarenessActivity).filter(AwarenessActivity.activity_type == "game").all()


@router.post(
    "/",
    response_model=AwarenessActivityResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_worker_auth)],
)
def create_activity(payload: AwarenessActivityCreate, db: Session = Depends(get_db)):
    """Add a new nutrition quiz, game, or Anganwadi educational activity."""
    activity = AwarenessActivity(**payload.model_dump())
    db.add(activity)
    db.commit()
    db.refresh(activity)
    return activity


@router.patch(
    "/{activity_id}/toggle",
    response_model=AwarenessActivityResponse,
    dependencies=[Depends(require_worker_auth)],
)
def toggle_activity_completion(activity_id: int, db: Session = Depends(get_db)):
    """Mark an educational activity as completed or pending."""
    activity = db.query(AwarenessActivity).filter(AwarenessActivity.id == activity_id).first()
    if not activity:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Activity not found.")
    activity.is_completed = not activity.is_completed
    db.commit()
    db.refresh(activity)
    return activity


@router.post("/quizzes/check", response_model=QuizResult)
def check_quiz_answer(payload: QuizSubmission, db: Session = Depends(get_db)):
    """Evaluate a child-friendly quiz answer and return explanation."""
    activity = (
        db.query(AwarenessActivity)
        .filter(AwarenessActivity.id == payload.activity_id, AwarenessActivity.activity_type == "quiz")
        .first()
    )
    if not activity or not activity.content_json:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Quiz not found.")

    quiz_data = json.loads(activity.content_json)
    options = quiz_data.get("options")
    if not isinstance(options, list) or payload.selected_index >= len(options):
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Selected answer is not an option.")
    correct_index = quiz_data.get("correct_index", 0)
    return QuizResult(
        activity_id=activity.id,
        is_correct=(payload.selected_index == correct_index),
        correct_index=correct_index,
        explanation=quiz_data.get("explanation", "Great effort learning about healthy foods!"),
    )
