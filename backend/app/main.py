import logging
import os
from contextlib import asynccontextmanager
from urllib.parse import urlsplit
from dotenv import load_dotenv
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy.exc import IntegrityError

load_dotenv()

from app.database.db import SessionLocal, init_db
from app.routes import activities, auth, children, dashboard, health, meals, nutrition, plate
from app.services.seed_data import seed_database

logger = logging.getLogger(__name__)

app_environment = os.getenv("APP_ENV", "development").strip().lower()
if app_environment not in {"development", "production"}:
    raise RuntimeError("APP_ENV must be either 'development' or 'production'.")

configured_origins = os.getenv("ALLOWED_ORIGINS")
if app_environment == "production" and not configured_origins:
    raise RuntimeError("Set ALLOWED_ORIGINS to the exact HTTPS frontend origin in production.")

allowed_origins = [
    origin.strip()
    for origin in (
        configured_origins
        or "http://localhost:5173,http://127.0.0.1:5173"
    ).split(",")
    if origin.strip()
]

if not allowed_origins or "*" in allowed_origins:
    raise RuntimeError("ALLOWED_ORIGINS must contain explicit frontend origins.")

if app_environment == "production":
    for origin in allowed_origins:
        try:
            parsed_origin = urlsplit(origin)
            _ = parsed_origin.port
        except ValueError as exc:
            raise RuntimeError("ALLOWED_ORIGINS contains an invalid HTTPS origin.") from exc
        if (
            parsed_origin.scheme != "https"
            or not parsed_origin.hostname
            or parsed_origin.path
            or parsed_origin.query
            or parsed_origin.fragment
            or parsed_origin.username is not None
            or parsed_origin.password is not None
            or any(character.isspace() for character in origin)
        ):
            raise RuntimeError(
                "Production ALLOWED_ORIGINS entries must be exact HTTPS origins without paths."
            )


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize SQLite tables and seed educational/demo records on startup."""
    init_db()
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title="NutriKids – Smart Anganwadi Nutrition & Health Awareness API",
    description="Backend API for child nutrition awareness, local Indian foods, meal planning, and Anganwadi worker dashboard.",
    version="1.0.0",
    lifespan=lifespan,
    docs_url=None if app_environment == "production" else "/docs",
    redoc_url=None if app_environment == "production" else "/redoc",
    openapi_url=None if app_environment == "production" else "/openapi.json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "PATCH", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)


@app.exception_handler(IntegrityError)
async def integrity_error_handler(request: Request, exc: IntegrityError):
    logger.info("Database constraint rejected %s %s", request.method, request.url.path)
    return JSONResponse(
        status_code=409,
        content={"detail": "The record conflicts with existing data."},
    )


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(
        "Unhandled error while handling %s %s",
        request.method,
        request.url.path,
        exc_info=(type(exc), exc, exc.__traceback__),
    )
    return JSONResponse(
        status_code=500,
        content={"detail": "An unexpected server error occurred. Please check your request."},
    )


app.include_router(health.router)
app.include_router(auth.router)
app.include_router(children.router)
app.include_router(nutrition.router)
app.include_router(plate.router)
app.include_router(meals.router)
app.include_router(activities.router)
app.include_router(dashboard.router)
