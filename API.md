# Flaner Backend API Specification

## Overview

This document specifies the API endpoints required for the Flaner NYC Art Discovery Platform.

**Status**: 🚧 Coming Soon - Backend not yet implemented

## Base Configuration

- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL + PostGIS
- **Base URL**: `http://localhost:8000` (development)
- **Authentication**: Bearer tokens (JWT)
- **Content-Type**: `application/json`

## Authentication

All requests (except `/auth/register` and `/auth/login`) require:

```
Authorization: Bearer <token>
```

## API Endpoints

### Authentication

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "secure_password",
  "name": "User Name"
}

Response (201):
{
  "id": "user-id",
  "email": "user@example.com",
  "name": "User Name",
  "token": "jwt_token_here"
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password"
}

Response (200):
{
  "token": "jwt_token_here",
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "User Name"
  }
}
```

#### Get Current User
```
GET /auth/me

Response (200):
{
  "id": "user-id",
  "email": "user@example.com",
  "name": "User Name",
  "preferences": { ... }
}
```

#### Logout
```
POST /auth/logout

Response (200):
{
  "message": "Logged out successfully"
}
```

---

### Galleries

#### List All Galleries
```
GET /galleries?limit=10&offset=0&neighborhood=SoHo&tags=contemporary

Query Parameters:
  - limit: int (default: 20)
  - offset: int (default: 0)
  - neighborhood: string (optional)
  - tags: string[] (optional)
  - search: string (optional)

Response (200):
{
  "data": [
    {
      "id": "gallery-1",
      "name": "Gagosian Gallery",
      "description": "Leading contemporary art gallery...",
      "address": "555 W 24th St",
      "city": "New York",
      "zipCode": "10011",
      "latitude": 40.7458,
      "longitude": -74.0028,
      "phone": "+1-212-555-0100",
      "website": "https://gagosian.com",
      "email": "info@gagosian.com",
      "hours": {
        "monday": "10:00-18:00",
        "tuesday": "10:00-18:00",
        ...
      },
      "representedArtists": ["artist-1", "artist-2"],
      "image": "https://...",
      "tags": ["Contemporary", "High-end"],
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 150,
  "limit": 10,
  "offset": 0
}
```

#### Get Gallery Details
```
GET /galleries/{id}

Response (200):
{
  "id": "gallery-1",
  "name": "Gagosian Gallery",
  ... (full gallery object)
}
```

#### Search Galleries
```
GET /galleries/search?q=gagosian

Query Parameters:
  - q: string (search query)
  - limit: int (default: 10)

Response (200):
{
  "results": [
    { ... gallery object ... }
  ]
}
```

---

### Artists

#### List All Artists
```
GET /artists?limit=20&offset=0

Response (200):
{
  "data": [
    {
      "id": "artist-1",
      "name": "Artist Name",
      "bio": "...",
      "image": "https://...",
      "website": "https://...",
      "representedGalleries": ["gallery-1"],
      "mediums": ["Painting", "Sculpture"],
      "style": "Contemporary",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 500
}
```

#### Get Artist Details
```
GET /artists/{id}

Response (200):
{
  "id": "artist-1",
  "name": "Artist Name",
  ... (full artist object)
}
```

---

### Exhibitions

#### List Exhibitions
```
GET /exhibitions?limit=20&offset=0&galleryId=gallery-1

Query Parameters:
  - limit: int (default: 20)
  - offset: int (default: 0)
  - galleryId: string (optional)
  - featured: boolean (optional)

Response (200):
{
  "data": [
    {
      "id": "exhibit-1",
      "title": "Exhibition Title",
      "description": "...",
      "galleryId": "gallery-1",
      "startDate": "2024-02-01T00:00:00Z",
      "endDate": "2024-03-01T00:00:00Z",
      "image": "https://...",
      "featured": true,
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 45
}
```

---

### User Preferences

#### Get User Preferences
```
GET /users/preferences

Response (200):
{
  "artStyles": ["Contemporary", "Abstract"],
  "budget": {
    "min": 1000,
    "max": 100000
  },
  "neighborhoods": ["SoHo", "Chelsea"],
  "investmentObjective": "investing",
  "riskTolerance": "medium",
  "notificationsEnabled": true
}
```

#### Update User Preferences
```
PUT /users/preferences

{
  "artStyles": ["Contemporary"],
  "budget": {
    "min": 5000,
    "max": 50000
  },
  "neighborhoods": ["Chelsea"],
  "investmentObjective": "collecting",
  "riskTolerance": "low",
  "notificationsEnabled": true
}

Response (200):
{
  "message": "Preferences updated",
  "preferences": { ... }
}
```

---

### Recommendations (Coming Later)

#### Get Personalized Recommendations
```
GET /recommendations/galleries?limit=10

Response (200):
{
  "galleries": [
    { ... gallery object ... }
  ],
  "reason": "Based on your preference for Contemporary art in Chelsea"
}
```

---

## Data Types

### Gallery
```typescript
{
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  zipCode: string;
  latitude: number;
  longitude: number;
  phone?: string;
  website?: string;
  email?: string;
  hours?: Record<string, string>;
  representedArtists?: string[];
  image?: string;
  tags?: string[];
  createdAt: string;  // ISO 8601
  updatedAt: string;  // ISO 8601
}
```

### Artist
```typescript
{
  id: string;
  name: string;
  bio?: string;
  image?: string;
  website?: string;
  representedGalleries?: string[];
  mediums?: string[];
  style?: string;
  createdAt: string;
  updatedAt: string;
}
```

### User
```typescript
{
  id: string;
  email: string;
  name?: string;
  image?: string;
  preferences?: UserPreferences;
  createdAt: string;
  updatedAt: string;
}
```

### UserPreferences
```typescript
{
  artStyles: string[];
  budget?: {
    min: number;
    max: number;
  };
  neighborhoods?: string[];
  investmentObjective?: 'collecting' | 'investing' | 'both' | 'casual';
  riskTolerance?: 'low' | 'medium' | 'high';
  notificationsEnabled: boolean;
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid request",
  "details": "Email is required"
}
```

### 401 Unauthorized
```json
{
  "error": "Unauthorized",
  "message": "Invalid token"
}
```

### 404 Not Found
```json
{
  "error": "Not found",
  "message": "Gallery not found"
}
```

### 500 Server Error
```json
{
  "error": "Internal server error",
  "message": "Something went wrong"
}
```

---

## Implementation Notes

### Database Schema (PostgreSQL)

**Users Table**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  password_hash VARCHAR NOT NULL,
  name VARCHAR,
  image VARCHAR,
  preferences JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Galleries Table**
```sql
CREATE TABLE galleries (
  id UUID PRIMARY KEY,
  name VARCHAR NOT NULL,
  description TEXT,
  address VARCHAR,
  city VARCHAR,
  zip_code VARCHAR,
  latitude DECIMAL,
  longitude DECIMAL,
  phone VARCHAR,
  website VARCHAR,
  email VARCHAR,
  hours JSONB,
  tags TEXT[],
  image VARCHAR,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- For PostGIS location-based queries
CREATE INDEX galleries_location ON galleries USING GIST(
  ST_GeomFromText('POINT(' || longitude || ' ' || latitude || ')', 4326)
);
```

### Authentication Strategy

- Use JWT tokens for stateless authentication
- Access tokens expire in 24 hours
- Refresh tokens for long-lived sessions
- Hash passwords with bcrypt

### Rate Limiting

- 100 requests per minute per IP
- 1000 requests per hour per authenticated user
- Implement exponential backoff for clients

### CORS Configuration

```python
CORS_ORIGINS = [
  "http://localhost:3000",    # Development
  "https://flaner.com",       # Production
]
```

---

## Frontend Integration

The frontend expects these endpoints to be available. Update the base URL in [src/lib/api/client.ts](/Users/sks/Documents/flaner/src/lib/api/client.ts):

```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
```

See [DEVELOPMENT.md](/Users/sks/Documents/flaner/DEVELOPMENT.md#api-integration) for frontend usage examples.
