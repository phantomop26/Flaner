"""Authentication API routes."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.config import get_db
from app.core.security import decode_token
from app.core.schemas import (
    UserRegisterSchema,
    UserLoginSchema,
    TokenResponseSchema,
    UserResponseSchema
)
from app.services.auth import AuthService

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=TokenResponseSchema, status_code=status.HTTP_201_CREATED)
async def register(user_data: UserRegisterSchema, db: Session = Depends(get_db)):
    """
    Register a new user.
    
    Args:
        user_data: Registration data with email, password, name
        db: Database session
        
    Returns:
        Token response with user data
    """
    user, access_token = AuthService.register(db, user_data)
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "email": user.email,
            "name": user.name,
            "image": user.image,
            "preferences": user.preferences,
            "created_at": user.created_at,
            "updated_at": user.updated_at
        }
    }


@router.post("/login", response_model=TokenResponseSchema)
async def login(credentials: UserLoginSchema, db: Session = Depends(get_db)):
    """
    Login a user.
    
    Args:
        credentials: Email and password
        db: Database session
        
    Returns:
        Token response with user data
    """
    user, access_token = AuthService.login(db, credentials)
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "email": user.email,
            "name": user.name,
            "image": user.image,
            "preferences": user.preferences,
            "created_at": user.created_at,
            "updated_at": user.updated_at
        }
    }


@router.post("/logout")
async def logout():
    """
    Logout a user.
    
    Returns:
        Success message
    """
    # Token invalidation is handled client-side by removing the token
    return {"message": "Logged out successfully"}


@router.get("/me", response_model=UserResponseSchema)
async def get_current_user(
    db: Session = Depends(get_db),
    token: str = None
):
    """
    Get current user profile.
    
    Args:
        db: Database session
        token: Bearer token (extracted from Authorization header)
        
    Returns:
        Current user data
        
    Raises:
        HTTPException: If token invalid or user not found
    """
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authorization token"
        )
    
    # Remove 'Bearer ' prefix if present
    if token.startswith("Bearer "):
        token = token[7:]
    
    payload = decode_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )
    
    user_id = payload.get("sub")
    user = AuthService.get_current_user(db, user_id)
    
    return {
        "id": user.id,
        "email": user.email,
        "name": user.name,
        "image": user.image,
        "preferences": user.preferences,
        "created_at": user.created_at,
        "updated_at": user.updated_at
    }
