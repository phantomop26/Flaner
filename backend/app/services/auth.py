"""Authentication service with register/login logic."""

from typing import Optional, Tuple
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException, status

from app.core.models import User
from app.core.security import hash_password, verify_password, create_access_token
from app.core.schemas import UserRegisterSchema, UserLoginSchema, UserResponseSchema


class AuthService:
    """Authentication service."""

    @staticmethod
    def register(db: Session, user_data: UserRegisterSchema) -> Tuple[User, str]:
        """
        Register a new user.
        
        Args:
            db: Database session
            user_data: Registration data
            
        Returns:
            Tuple of (user, access_token)
            
        Raises:
            HTTPException: If email already exists
        """
        # Check if user already exists
        existing_user = db.query(User).filter(User.email == user_data.email).first()
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Create new user
        new_user = User(
            email=user_data.email,
            name=user_data.name,
            password_hash=hash_password(user_data.password),
            preferences={
                "art_styles": [],
                "neighborhoods": [],
                "notifications_enabled": True
            }
        )
        
        try:
            db.add(new_user)
            db.commit()
            db.refresh(new_user)
        except IntegrityError:
            db.rollback()
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Failed to create user"
            )
        
        # Generate access token
        access_token = create_access_token({"sub": str(new_user.id), "email": new_user.email})
        
        return new_user, access_token

    @staticmethod
    def login(db: Session, credentials: UserLoginSchema) -> Tuple[User, str]:
        """
        Login a user.
        
        Args:
            db: Database session
            credentials: Login credentials
            
        Returns:
            Tuple of (user, access_token)
            
        Raises:
            HTTPException: If credentials are invalid
        """
        # Find user by email
        user = db.query(User).filter(User.email == credentials.email).first()
        
        if not user or not verify_password(credentials.password, user.password_hash):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
                headers={"WWW-Authenticate": "Bearer"}
            )
        
        # Generate access token
        access_token = create_access_token({"sub": str(user.id), "email": user.email})
        
        return user, access_token

    @staticmethod
    def get_current_user(db: Session, user_id: str) -> User:
        """
        Get current user by ID.
        
        Args:
            db: Database session
            user_id: User ID
            
        Returns:
            User object
            
        Raises:
            HTTPException: If user not found
        """
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found"
            )
        return user
