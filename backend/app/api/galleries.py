"""Gallery API routes with CRUD and search operations."""

from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session

from app.core.config import get_db
from app.core.security import decode_token
from app.core.schemas import (
    GalleryCreateSchema,
    GalleryUpdateSchema,
    GalleryResponseSchema,
    GalleryListResponseSchema,
    PaginationSchema
)
from app.services.gallery import GalleryService
from app.services.auth import AuthService

router = APIRouter(prefix="/galleries", tags=["galleries"])


def get_current_user_id(authorization: Optional[str] = None):
    """Extract user ID from authorization token."""
    if not authorization:
        return None
    
    try:
        token = authorization.split(" ")[1] if " " in authorization else authorization
        payload = decode_token(token)
        return payload.get("sub") if payload else None
    except (IndexError, AttributeError):
        return None


@router.get("", response_model=GalleryListResponseSchema)
async def list_galleries(
    limit: int = Query(20, ge=1, le=100),
    offset: int = Query(0, ge=0),
    neighborhood: Optional[str] = Query(None),
    tags: Optional[List[str]] = Query(None),
    search: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """
    List galleries with filtering and pagination.
    
    Query Parameters:
        - limit: Results limit (1-100, default 20)
        - offset: Results offset (default 0)
        - neighborhood: Filter by city/neighborhood
        - tags: Filter by tags (can be multiple)
        - search: Search in name and description
        
    Returns:
        Paginated list of galleries
    """
    galleries, total = GalleryService.list_galleries(
        db,
        limit=limit,
        offset=offset,
        neighborhood=neighborhood,
        tags=tags,
        search=search
    )
    
    return {
        "data": [
            {
                "id": g.id,
                "name": g.name,
                "description": g.description,
                "address": g.address,
                "city": g.city,
                "zip_code": g.zip_code,
                "latitude": g.latitude,
                "longitude": g.longitude,
                "phone": g.phone,
                "website": g.website,
                "email": g.email,
                "hours": g.hours,
                "represented_artists": g.represented_artists,
                "image": g.image,
                "tags": g.tags,
                "created_at": g.created_at,
                "updated_at": g.updated_at
            }
            for g in galleries
        ],
        "total": total,
        "limit": limit,
        "offset": offset
    }


@router.get("/search", response_model=List[GalleryResponseSchema])
async def search_galleries(
    q: str = Query(..., min_length=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """
    Search galleries by name and description.
    
    Query Parameters:
        - q: Search query (required)
        - limit: Results limit (1-100, default 10)
        
    Returns:
        List of matching galleries
    """
    galleries = GalleryService.search(db, query_str=q, limit=limit)
    
    return [
        {
            "id": g.id,
            "name": g.name,
            "description": g.description,
            "address": g.address,
            "city": g.city,
            "zip_code": g.zip_code,
            "latitude": g.latitude,
            "longitude": g.longitude,
            "phone": g.phone,
            "website": g.website,
            "email": g.email,
            "hours": g.hours,
            "represented_artists": g.represented_artists,
            "image": g.image,
            "tags": g.tags,
            "created_at": g.created_at,
            "updated_at": g.updated_at
        }
        for g in galleries
    ]


@router.get("/{gallery_id}", response_model=GalleryResponseSchema)
async def get_gallery(gallery_id: str, db: Session = Depends(get_db)):
    """
    Get gallery details by ID.
    
    Args:
        gallery_id: Gallery ID
        db: Database session
        
    Returns:
        Gallery details
    """
    gallery = GalleryService.get_by_id(db, gallery_id)
    
    return {
        "id": gallery.id,
        "name": gallery.name,
        "description": gallery.description,
        "address": gallery.address,
        "city": gallery.city,
        "zip_code": gallery.zip_code,
        "latitude": gallery.latitude,
        "longitude": gallery.longitude,
        "phone": gallery.phone,
        "website": gallery.website,
        "email": gallery.email,
        "hours": gallery.hours,
        "represented_artists": gallery.represented_artists,
        "image": gallery.image,
        "tags": gallery.tags,
        "created_at": gallery.created_at,
        "updated_at": gallery.updated_at
    }


@router.post("", response_model=GalleryResponseSchema, status_code=status.HTTP_201_CREATED)
async def create_gallery(
    gallery_data: GalleryCreateSchema,
    db: Session = Depends(get_db),
    authorization: Optional[str] = None
):
    """
    Create a new gallery.
    
    Requires authentication.
    
    Args:
        gallery_data: Gallery creation data
        db: Database session
        authorization: Bearer token
        
    Returns:
        Created gallery
    """
    user_id = get_current_user_id(authorization)
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required"
        )
    
    gallery = GalleryService.create(db, gallery_data)
    
    return {
        "id": gallery.id,
        "name": gallery.name,
        "description": gallery.description,
        "address": gallery.address,
        "city": gallery.city,
        "zip_code": gallery.zip_code,
        "latitude": gallery.latitude,
        "longitude": gallery.longitude,
        "phone": gallery.phone,
        "website": gallery.website,
        "email": gallery.email,
        "hours": gallery.hours,
        "represented_artists": gallery.represented_artists,
        "image": gallery.image,
        "tags": gallery.tags,
        "created_at": gallery.created_at,
        "updated_at": gallery.updated_at
    }


@router.put("/{gallery_id}", response_model=GalleryResponseSchema)
async def update_gallery(
    gallery_id: str,
    update_data: GalleryUpdateSchema,
    db: Session = Depends(get_db),
    authorization: Optional[str] = None
):
    """
    Update a gallery.
    
    Requires authentication.
    
    Args:
        gallery_id: Gallery ID
        update_data: Fields to update
        db: Database session
        authorization: Bearer token
        
    Returns:
        Updated gallery
    """
    user_id = get_current_user_id(authorization)
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required"
        )
    
    gallery = GalleryService.update(db, gallery_id, update_data)
    
    return {
        "id": gallery.id,
        "name": gallery.name,
        "description": gallery.description,
        "address": gallery.address,
        "city": gallery.city,
        "zip_code": gallery.zip_code,
        "latitude": gallery.latitude,
        "longitude": gallery.longitude,
        "phone": gallery.phone,
        "website": gallery.website,
        "email": gallery.email,
        "hours": gallery.hours,
        "represented_artists": gallery.represented_artists,
        "image": gallery.image,
        "tags": gallery.tags,
        "created_at": gallery.created_at,
        "updated_at": gallery.updated_at
    }


@router.delete("/{gallery_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_gallery(
    gallery_id: str,
    db: Session = Depends(get_db),
    authorization: Optional[str] = None
):
    """
    Delete a gallery.
    
    Requires authentication.
    
    Args:
        gallery_id: Gallery ID
        db: Database session
        authorization: Bearer token
    """
    user_id = get_current_user_id(authorization)
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required"
        )
    
    GalleryService.delete(db, gallery_id)
    return None


@router.get("/nearby/coordinates")
async def get_nearby_galleries(
    latitude: float = Query(...),
    longitude: float = Query(...),
    radius_km: float = Query(5, ge=0.1, le=50),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """
    Get galleries near given coordinates.
    
    Query Parameters:
        - latitude: Latitude (required)
        - longitude: Longitude (required)
        - radius_km: Search radius in kilometers (0.1-50, default 5)
        - limit: Results limit (1-100, default 20)
        
    Returns:
        List of nearby galleries
    """
    galleries = GalleryService.get_by_coordinates(db, latitude, longitude, radius_km)
    
    return {
        "data": [
            {
                "id": g.id,
                "name": g.name,
                "description": g.description,
                "address": g.address,
                "city": g.city,
                "zip_code": g.zip_code,
                "latitude": g.latitude,
                "longitude": g.longitude,
                "phone": g.phone,
                "website": g.website,
                "email": g.email,
                "hours": g.hours,
                "represented_artists": g.represented_artists,
                "image": g.image,
                "tags": g.tags,
                "created_at": g.created_at,
                "updated_at": g.updated_at
            }
            for g in galleries[:limit]
        ],
        "total": len(galleries),
        "limit": limit,
        "offset": 0
    }
