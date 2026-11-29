"""Pydantic schemas for request/response validation."""

from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, EmailStr, Field


class UserPreferencesSchema(BaseModel):
    """User preferences schema."""
    art_styles: List[str] = Field(default_factory=list)
    budget: Optional[dict] = Field(default=None, description="Min and max budget")
    neighborhoods: List[str] = Field(default_factory=list)
    investment_objective: Optional[str] = Field(default=None)
    risk_tolerance: Optional[str] = Field(default=None)
    notifications_enabled: bool = True


class UserBaseSchema(BaseModel):
    """Base user schema."""
    email: EmailStr
    name: Optional[str] = None


class UserRegisterSchema(UserBaseSchema):
    """User registration schema."""
    password: str = Field(min_length=8)


class UserLoginSchema(BaseModel):
    """User login schema."""
    email: EmailStr
    password: str


class UserResponseSchema(UserBaseSchema):
    """User response schema."""
    id: str
    image: Optional[str] = None
    preferences: Optional[UserPreferencesSchema] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class TokenResponseSchema(BaseModel):
    """Token response schema."""
    access_token: str
    token_type: str = "bearer"
    user: UserResponseSchema


class GalleryHoursSchema(BaseModel):
    """Gallery hours schema."""
    monday: Optional[str] = None
    tuesday: Optional[str] = None
    wednesday: Optional[str] = None
    thursday: Optional[str] = None
    friday: Optional[str] = None
    saturday: Optional[str] = None
    sunday: Optional[str] = None


class GalleryBaseSchema(BaseModel):
    """Base gallery schema."""
    name: str
    description: str
    address: str
    city: str
    zip_code: str
    latitude: float
    longitude: float
    phone: Optional[str] = None
    website: Optional[str] = None
    email: Optional[str] = None
    hours: Optional[GalleryHoursSchema] = None
    represented_artists: Optional[List[str]] = None
    image: Optional[str] = None
    tags: Optional[List[str]] = None


class GalleryCreateSchema(GalleryBaseSchema):
    """Gallery creation schema."""
    pass


class GalleryUpdateSchema(BaseModel):
    """Gallery update schema."""
    name: Optional[str] = None
    description: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    zip_code: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    phone: Optional[str] = None
    website: Optional[str] = None
    email: Optional[str] = None
    hours: Optional[GalleryHoursSchema] = None
    represented_artists: Optional[List[str]] = None
    image: Optional[str] = None
    tags: Optional[List[str]] = None


class GalleryResponseSchema(GalleryBaseSchema):
    """Gallery response schema."""
    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class GalleryListResponseSchema(BaseModel):
    """Gallery list response schema."""
    data: List[GalleryResponseSchema]
    total: int
    limit: int
    offset: int


class PaginationSchema(BaseModel):
    """Pagination schema."""
    limit: int = Field(default=20, ge=1, le=100)
    offset: int = Field(default=0, ge=0)
