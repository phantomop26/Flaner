"""Gallery service with CRUD operations."""

from typing import List, Optional, Tuple
from sqlalchemy.orm import Session
from sqlalchemy import and_, or_, func
from fastapi import HTTPException, status

from app.core.models import Gallery
from app.core.schemas import (
    GalleryCreateSchema,
    GalleryUpdateSchema,
    GalleryResponseSchema
)


class GalleryService:
    """Gallery service for CRUD and search operations."""

    @staticmethod
    def create(db: Session, gallery_data: GalleryCreateSchema) -> Gallery:
        """
        Create a new gallery.
        
        Args:
            db: Database session
            gallery_data: Gallery creation data
            
        Returns:
            Created gallery object
        """
        new_gallery = Gallery(
            name=gallery_data.name,
            description=gallery_data.description,
            address=gallery_data.address,
            city=gallery_data.city,
            zip_code=gallery_data.zip_code,
            latitude=gallery_data.latitude,
            longitude=gallery_data.longitude,
            phone=gallery_data.phone,
            website=gallery_data.website,
            email=gallery_data.email,
            hours=gallery_data.hours.dict() if gallery_data.hours else None,
            represented_artists=gallery_data.represented_artists,
            image=gallery_data.image,
            tags=gallery_data.tags
        )
        
        db.add(new_gallery)
        db.commit()
        db.refresh(new_gallery)
        
        return new_gallery

    @staticmethod
    def get_by_id(db: Session, gallery_id: str) -> Gallery:
        """
        Get gallery by ID.
        
        Args:
            db: Database session
            gallery_id: Gallery ID
            
        Returns:
            Gallery object
            
        Raises:
            HTTPException: If gallery not found
        """
        gallery = db.query(Gallery).filter(Gallery.id == gallery_id).first()
        if not gallery:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Gallery not found"
            )
        return gallery

    @staticmethod
    def list_galleries(
        db: Session,
        limit: int = 20,
        offset: int = 0,
        neighborhood: Optional[str] = None,
        tags: Optional[List[str]] = None,
        search: Optional[str] = None
    ) -> Tuple[List[Gallery], int]:
        """
        List galleries with filtering and pagination.
        
        Args:
            db: Database session
            limit: Results limit
            offset: Results offset
            neighborhood: Filter by neighborhood (city)
            tags: Filter by tags
            search: Search in name and description
            
        Returns:
            Tuple of (galleries list, total count)
        """
        query = db.query(Gallery)
        
        # Apply filters
        if neighborhood:
            query = query.filter(Gallery.city == neighborhood)
        
        if tags:
            query = query.filter(Gallery.tags.overlap(tags))
        
        if search:
            search_term = f"%{search}%"
            query = query.filter(
                or_(
                    Gallery.name.ilike(search_term),
                    Gallery.description.ilike(search_term)
                )
            )
        
        # Get total count
        total = query.count()
        
        # Apply pagination
        galleries = query.offset(offset).limit(limit).all()
        
        return galleries, total

    @staticmethod
    def search(
        db: Session,
        query_str: str,
        limit: int = 10
    ) -> List[Gallery]:
        """
        Search galleries by name and description.
        
        Args:
            db: Database session
            query_str: Search query
            limit: Results limit
            
        Returns:
            List of matching galleries
        """
        search_term = f"%{query_str}%"
        galleries = db.query(Gallery).filter(
            or_(
                Gallery.name.ilike(search_term),
                Gallery.description.ilike(search_term)
            )
        ).limit(limit).all()
        
        return galleries

    @staticmethod
    def update(
        db: Session,
        gallery_id: str,
        update_data: GalleryUpdateSchema
    ) -> Gallery:
        """
        Update a gallery.
        
        Args:
            db: Database session
            gallery_id: Gallery ID
            update_data: Update data
            
        Returns:
            Updated gallery object
            
        Raises:
            HTTPException: If gallery not found
        """
        gallery = GalleryService.get_by_id(db, gallery_id)
        
        # Update fields
        update_dict = update_data.dict(exclude_unset=True)
        for key, value in update_dict.items():
            if key == "hours" and value:
                setattr(gallery, key, value.dict() if hasattr(value, 'dict') else value)
            elif value is not None:
                setattr(gallery, key, value)
        
        db.commit()
        db.refresh(gallery)
        
        return gallery

    @staticmethod
    def delete(db: Session, gallery_id: str) -> bool:
        """
        Delete a gallery.
        
        Args:
            db: Database session
            gallery_id: Gallery ID
            
        Returns:
            True if deleted
            
        Raises:
            HTTPException: If gallery not found
        """
        gallery = GalleryService.get_by_id(db, gallery_id)
        
        db.delete(gallery)
        db.commit()
        
        return True

    @staticmethod
    def get_by_coordinates(
        db: Session,
        latitude: float,
        longitude: float,
        radius_km: float = 5
    ) -> List[Gallery]:
        """
        Get galleries near given coordinates.
        
        Args:
            db: Database session
            latitude: Latitude
            longitude: Longitude
            radius_km: Search radius in kilometers
            
        Returns:
            List of galleries within radius
        """
        # Simple distance calculation (Haversine formula approximation)
        # For production, use PostGIS or proper distance calculation
        lat_offset = radius_km / 111  # 1 degree latitude ≈ 111 km
        lon_offset = radius_km / (111 * abs(__import__('math').cos(__import__('math').radians(latitude))))
        
        galleries = db.query(Gallery).filter(
            and_(
                Gallery.latitude.between(latitude - lat_offset, latitude + lat_offset),
                Gallery.longitude.between(longitude - lon_offset, longitude + lon_offset)
            )
        ).all()
        
        return galleries
