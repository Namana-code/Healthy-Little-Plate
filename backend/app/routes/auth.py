from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy.orm import Session
from app.database.db import get_db
from app.models.models import AnganwadiWorker
from app.services.auth import create_access_token, ensure_auth_configured, verify_worker_passcode

router = APIRouter(prefix="/api/auth", tags=["Worker Authentication"])


class WorkerLoginRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    worker_code: str = Field(..., min_length=3, max_length=32)
    passcode: str = Field(..., min_length=8, max_length=64)


class WorkerLoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    worker_code: str
    display_name: str
    center_name: str


@router.post("/login", response_model=WorkerLoginResponse)
def worker_login(payload: WorkerLoginRequest, db: Session = Depends(get_db)):
    """Authenticate an Anganwadi worker and issue a signed bearer token."""
    ensure_auth_configured()
    worker = (
        db.query(AnganwadiWorker)
        .filter(AnganwadiWorker.worker_code == payload.worker_code.strip())
        .first()
    )
    if not worker or not verify_worker_passcode(payload.passcode):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid worker code or passcode.",
        )

    token = create_access_token(worker.worker_code, worker.display_name)
    return WorkerLoginResponse(
        access_token=token,
        worker_code=worker.worker_code,
        display_name=worker.display_name,
        center_name=worker.center_name,
    )
