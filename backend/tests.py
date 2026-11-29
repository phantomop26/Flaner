"""Test suite for Flaner FastAPI backend."""

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.main import app
from app.core.config import get_db
from app.core.models import Base, User, Gallery
from app.core.security import hash_password
import uuid


# Test database
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


# Override dependency
def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db

# Create test client
client = TestClient(app)


@pytest.fixture(autouse=True)
def setup_database():
    """Setup database before each test."""
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)


class TestHealth:
    """Health check endpoint tests."""
    
    def test_health_check(self):
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json()["status"] == "healthy"
    
    def test_root_endpoint(self):
        response = client.get("/")
        assert response.status_code == 200
        assert "name" in response.json()


class TestAuth:
    """Authentication endpoint tests."""
    
    def test_register_success(self):
        response = client.post(
            "/auth/register",
            json={
                "email": "test@example.com",
                "password": "securepassword123",
                "name": "Test User"
            }
        )
        assert response.status_code == 201
        data = response.json()
        assert data["user"]["email"] == "test@example.com"
        assert "access_token" in data
        assert data["token_type"] == "bearer"
    
    def test_register_duplicate_email(self):
        # Create first user
        client.post(
            "/auth/register",
            json={
                "email": "test@example.com",
                "password": "securepassword123",
                "name": "Test User"
            }
        )
        
        # Try to register with same email
        response = client.post(
            "/auth/register",
            json={
                "email": "test@example.com",
                "password": "securepassword123",
                "name": "Another User"
            }
        )
        assert response.status_code == 400
        assert "already registered" in response.json()["detail"]
    
    def test_register_weak_password(self):
        response = client.post(
            "/auth/register",
            json={
                "email": "test@example.com",
                "password": "weak",
                "name": "Test User"
            }
        )
        assert response.status_code == 422
    
    def test_login_success(self):
        # Register user
        client.post(
            "/auth/register",
            json={
                "email": "test@example.com",
                "password": "securepassword123",
                "name": "Test User"
            }
        )
        
        # Login
        response = client.post(
            "/auth/login",
            json={
                "email": "test@example.com",
                "password": "securepassword123"
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert data["user"]["email"] == "test@example.com"
        assert "access_token" in data
    
    def test_login_invalid_password(self):
        # Register user
        client.post(
            "/auth/register",
            json={
                "email": "test@example.com",
                "password": "securepassword123",
                "name": "Test User"
            }
        )
        
        # Try wrong password
        response = client.post(
            "/auth/login",
            json={
                "email": "test@example.com",
                "password": "wrongpassword"
            }
        )
        assert response.status_code == 401


class TestGalleries:
    """Gallery endpoint tests."""
    
    def test_list_galleries_empty(self):
        response = client.get("/galleries")
        assert response.status_code == 200
        data = response.json()
        assert data["total"] == 0
        assert len(data["data"]) == 0
    
    def test_create_gallery(self):
        # Register user first
        reg_response = client.post(
            "/auth/register",
            json={
                "email": "test@example.com",
                "password": "securepassword123",
                "name": "Test User"
            }
        )
        token = reg_response.json()["access_token"]
        
        # Create gallery
        response = client.post(
            "/galleries",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "name": "Test Gallery",
                "description": "A test gallery",
                "address": "123 Main St",
                "city": "New York",
                "zip_code": "10001",
                "latitude": 40.7128,
                "longitude": -74.0060,
                "phone": "+1-212-555-0100",
                "website": "https://example.com",
                "tags": ["contemporary", "art"]
            }
        )
        assert response.status_code == 201
        data = response.json()
        assert data["name"] == "Test Gallery"
        assert "id" in data
    
    def test_get_gallery(self):
        db = TestingSessionLocal()
        gallery = Gallery(
            name="Test Gallery",
            description="Test",
            address="123 Main St",
            city="New York",
            zip_code="10001",
            latitude=40.7128,
            longitude=-74.0060
        )
        db.add(gallery)
        db.commit()
        gallery_id = gallery.id
        db.close()
        
        response = client.get(f"/galleries/{gallery_id}")
        assert response.status_code == 200
        assert response.json()["name"] == "Test Gallery"
    
    def test_search_galleries(self):
        db = TestingSessionLocal()
        gallery = Gallery(
            name="Gagosian Gallery",
            description="Contemporary art",
            address="123 Main St",
            city="New York",
            zip_code="10001",
            latitude=40.7128,
            longitude=-74.0060
        )
        db.add(gallery)
        db.commit()
        db.close()
        
        response = client.get("/galleries/search?q=gagosian")
        assert response.status_code == 200
        assert len(response.json()) > 0
        assert response.json()[0]["name"] == "Gagosian Gallery"
    
    def test_list_galleries_pagination(self):
        db = TestingSessionLocal()
        for i in range(25):
            gallery = Gallery(
                name=f"Gallery {i}",
                description="Test",
                address=f"{i} Main St",
                city="New York",
                zip_code="10001",
                latitude=40.7128 + i * 0.01,
                longitude=-74.0060
            )
            db.add(gallery)
        db.commit()
        db.close()
        
        response = client.get("/galleries?limit=10&offset=0")
        assert response.status_code == 200
        data = response.json()
        assert len(data["data"]) == 10
        assert data["total"] == 25
        assert data["limit"] == 10
        assert data["offset"] == 0
    
    def test_delete_gallery_unauthorized(self):
        db = TestingSessionLocal()
        gallery = Gallery(
            name="Test Gallery",
            description="Test",
            address="123 Main St",
            city="New York",
            zip_code="10001",
            latitude=40.7128,
            longitude=-74.0060
        )
        db.add(gallery)
        db.commit()
        gallery_id = gallery.id
        db.close()
        
        # Try to delete without token
        response = client.delete(f"/galleries/{gallery_id}")
        assert response.status_code == 401


class TestUsers:
    """User endpoint tests."""
    
    def test_get_profile(self):
        # Register user
        reg_response = client.post(
            "/auth/register",
            json={
                "email": "test@example.com",
                "password": "securepassword123",
                "name": "Test User"
            }
        )
        token = reg_response.json()["access_token"]
        
        # Get profile
        response = client.get(
            "/users/profile",
            headers={"Authorization": f"Bearer {token}"}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["email"] == "test@example.com"
        assert data["name"] == "Test User"
    
    def test_update_preferences(self):
        # Register user
        reg_response = client.post(
            "/auth/register",
            json={
                "email": "test@example.com",
                "password": "securepassword123",
                "name": "Test User"
            }
        )
        token = reg_response.json()["access_token"]
        
        # Update preferences
        response = client.put(
            "/users/preferences",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "art_styles": ["Contemporary", "Abstract"],
                "neighborhoods": ["Chelsea", "SoHo"],
                "investment_objective": "collecting",
                "notifications_enabled": True
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert "Contemporary" in data["preferences"]["art_styles"]


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
