"""User API routes for profile and preferences."""

from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status, Header
from sqlalchemy.orm import Session

from app.core.config import get_db
from app.core.security import decode_token
from app.core.schemas import (
    UserResponseSchema,
    UserPreferencesSchema
)
from app.core.models import User
from app.services.auth import AuthService

router = APIRouter(prefix="/users", tags=["users"])


def get_current_user_from_header(
    authorization: str = Header(None),
    db: Session = Depends(get_db)
) -> User:
    """Extract user from authorization header."""
    if not authorization:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authorization header"
        )
    
    try:
        token = authorization.split(" ")[1] if " " in authorization else authorization
        payload = decode_token(token)
        
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token"
            )
        
        user_id = payload.get("sub")
        user = AuthService.get_current_user(db, user_id)
        return user
        
    except (IndexError, AttributeError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authorization header"
        )


@router.get("/profile", response_model=UserResponseSchema)
async def get_profile(user: User = Depends(get_current_user_from_header)):
    """
    Get user profile.
    
    Requires authentication.
    
    Args:
        user: Current user from token
        
    Returns:
        User profile information
    """
    return {
        "id": user.id,
        "email": user.email,
        "name": user.name,
        "image": user.image,
        "preferences": user.preferences,
        "created_at": user.created_at,
        "updated_at": user.updated_at
    }


@router.get("/preferences", response_model=UserPreferencesSchema)
async def get_preferences(
    user: User = Depends(get_current_user_from_header)
):
    """
    Get user preferences.
    
    Requires authentication.
    
    Args:
        user: Current user from token
        
    Returns:
        User preferences
    """
    preferences = user.preferences or {
        "art_styles": [],
        "neighborhoods": [],
        "notifications_enabled": True
    }
    
    return {
        "art_styles": preferences.get("art_styles", []),
        "budget": preferences.get("budget"),
        "neighborhoods": preferences.get("neighborhoods", []),
        "investment_objective": preferences.get("investment_objective"),
        "risk_tolerance": preferences.get("risk_tolerance"),
        "notifications_enabled": preferences.get("notifications_enabled", True)
    }


@router.put("/preferences", response_model=dict)
async def update_preferences(
    preferences: UserPreferencesSchema,
    user: User = Depends(get_current_user_from_header),
    db: Session = Depends(get_db)
):
    """
    Update user preferences.
    
    Requires authentication.
    
    Args:
        preferences: New preference values
        user: Current user from token
        db: Database session
        
    Returns:
        Success message with updated preferences
    """
    # Update user preferences
    user.preferences = {
        "art_styles": preferences.art_styles,
        "budget": preferences.budget,
        "neighborhoods": preferences.neighborhoods,
        "investment_objective": preferences.investment_objective,
        "risk_tolerance": preferences.risk_tolerance,
        "notifications_enabled": preferences.notifications_enabled
    }
    
    db.commit()
    db.refresh(user)
    
    return {
        "message": "Preferences updated successfully",
        "preferences": {
            "art_styles": user.preferences["art_styles"],
            "budget": user.preferences.get("budget"),
            "neighborhoods": user.preferences["neighborhoods"],
            "investment_objective": user.preferences.get("investment_objective"),
            "risk_tolerance": user.preferences.get("risk_tolerance"),
            "notifications_enabled": user.preferences["notifications_enabled"]
        }
    }


@router.put("/profile")
async def update_profile(
    name: Optional[str] = None,
    image: Optional[str] = None,
    user: User = Depends(get_current_user_from_header),
    db: Session = Depends(get_db)
):
    """
    Update user profile information.
    
    Requires authentication.
    
    Args:
        name: New user name
        image: New profile image URL
        user: Current user from token
        db: Database session
        
    Returns:
        Updated user profile
    """
    if name is not None:
        user.name = name
    if image is not None:
        user.image = image
    
    db.commit()
    db.refresh(user)
    
    return {
        "message": "Profile updated successfully",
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
