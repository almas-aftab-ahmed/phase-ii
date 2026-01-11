from fastapi import HTTPException, status, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import JWTError, jwt
from app.models.user import User
from sqlmodel import Session
from app.database import get_session
from typing import Generator
import os
from dotenv import load_dotenv
from contextlib import contextmanager

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY", "your-super-secret-key-change-in-production")
ALGORITHM = os.getenv("ALGORITHM", "HS256")

security = HTTPBearer()

@contextmanager
def get_db_session() -> Generator[Session, None, None]:
    session = next(get_session())
    try:
        yield session
    finally:
        session.close()

async def verify_token(token: str) -> str:
    """
    Verify the JWT token and return the email from the payload.
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
        return email
    except JWTError:
        raise credentials_exception

async def get_current_user_from_token(token: str) -> User:
    """
    Get the current user based on the JWT token.
    """
    email = await verify_token(token)
    
    with get_db_session() as session:
        user = session.get(User, email)
        if user is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found"
            )
        return user

async def jwt_required(request: Request) -> User:
    """
    Dependency to require JWT authentication for a route.
    """
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authorization header missing or malformed"
        )
    
    token = auth_header[7:]  # Remove "Bearer " prefix
    return await get_current_user_from_token(token)