import base64
import binascii
import hashlib
import hmac
import json
import os
import time
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

AUTH_SECRET_KEY = os.getenv("AUTH_SECRET_KEY", "").strip()
WORKER_PASSCODE = os.getenv("WORKER_PASSCODE", "")
APP_ENV = os.getenv("APP_ENV", "development").strip().lower()
DEVELOPMENT_PASSCODE = "123456789"

try:
    TOKEN_TTL_SECONDS = int(os.getenv("TOKEN_TTL_SECONDS", "28800"))
except ValueError as exc:
    raise RuntimeError("TOKEN_TTL_SECONDS must be a positive integer.") from exc

if TOKEN_TTL_SECONDS <= 0:
    raise RuntimeError("TOKEN_TTL_SECONDS must be a positive integer.")

security_scheme = HTTPBearer(auto_error=False)


def ensure_auth_configured() -> None:
    """Fail closed when the operator has not configured worker credentials."""
    placeholder_values = ("replace-with", "change-this", "your-secret")
    if (
        len(AUTH_SECRET_KEY.encode("utf-8")) < 32
        or len(WORKER_PASSCODE) < 8
        or any(value in AUTH_SECRET_KEY.lower() for value in placeholder_values)
        or any(value in WORKER_PASSCODE.lower() for value in placeholder_values)
        or (APP_ENV == "production" and WORKER_PASSCODE == DEVELOPMENT_PASSCODE)
    ):
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Worker authentication is not configured. Set AUTH_SECRET_KEY and WORKER_PASSCODE.",
        )


def verify_worker_passcode(passcode: str) -> bool:
    """Constant-time comparison for the Anganwadi worker passcode."""
    ensure_auth_configured()
    return hmac.compare_digest(passcode.encode("utf-8"), WORKER_PASSCODE.encode("utf-8"))


def create_access_token(worker_code: str, display_name: str) -> str:
    """Create a signed HMAC-SHA256 bearer token."""
    ensure_auth_configured()
    payload = {
        "sub": worker_code,
        "name": display_name,
        "exp": int(time.time()) + TOKEN_TTL_SECONDS,
    }
    payload_bytes = json.dumps(payload, separators=(",", ":")).encode("utf-8")
    payload_b64 = base64.urlsafe_b64encode(payload_bytes).decode("utf-8")
    sig = hmac.new(AUTH_SECRET_KEY.encode("utf-8"), payload_b64.encode("utf-8"), hashlib.sha256).hexdigest()
    return f"{payload_b64}.{sig}"


def verify_access_token(token: str) -> dict:
    """Verify token signature and expiration."""
    ensure_auth_configured()
    try:
        payload_b64, sig = token.split(".", 1)
    except ValueError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid authentication token.")

    expected_sig = hmac.new(
        AUTH_SECRET_KEY.encode("utf-8"), payload_b64.encode("utf-8"), hashlib.sha256
    ).hexdigest()

    if not hmac.compare_digest(sig, expected_sig):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired authentication token.")

    try:
        payload_bytes = base64.b64decode(payload_b64.encode("utf-8"), altchars=b"-_", validate=True)
        payload = json.loads(payload_bytes.decode("utf-8"))
    except (binascii.Error, UnicodeDecodeError, json.JSONDecodeError, ValueError):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired authentication token.")

    if (
        not isinstance(payload, dict)
        or not isinstance(payload.get("sub"), str)
        or not payload["sub"]
        or not isinstance(payload.get("exp"), int)
        or isinstance(payload.get("exp"), bool)
        or payload["exp"] <= int(time.time())
    ):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired authentication token.")

    return payload


def require_worker_auth(
    credentials: HTTPAuthorizationCredentials = Depends(security_scheme),
) -> dict:
    """FastAPI dependency to protect Anganwadi worker endpoints."""
    if not credentials or credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Please sign in as an Anganwadi worker.",
        )
    return verify_access_token(credentials.credentials)
