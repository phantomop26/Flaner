# Flaner Backend

This is the FastAPI backend for the Flaner NYC Art Discovery Platform.

## Project Structure

```
backend/
├── app/
│   ├── __init__.py              # App initialization
│   ├── main.py                  # FastAPI application setup
│   ├── api/
│   │   ├── __init__.py
│   │   ├── auth.py              # Authentication routes
│   │   ├── galleries.py         # Gallery CRUD routes
│   │   └── users.py             # User profile & preferences routes
│   ├── services/
│   │   ├── __init__.py
│   │   ├── auth.py              # Authentication business logic
│   │   └── gallery.py           # Gallery business logic
│   ├── core/
│   │   ├── __init__.py
│   │   ├── models.py            # SQLAlchemy database models
│   │   ├── schemas.py           # Pydantic request/response schemas
│   │   ├── security.py          # JWT & password utilities
│   │   └── config.py            # Database configuration
│   ├── utils/
│   │   └── __init__.py          # Utility functions
│   └── db/
│       └── __init__.py
├── requirements.txt              # Python dependencies
├── .env.example                  # Environment variables template
└── README.md                      # This file
```

## Features

✅ **Authentication**
- User registration with email validation
- Login with JWT tokens
- Current user endpoint
- Logout endpoint

✅ **Gallery Management**
- Create, Read, Update, Delete galleries
- List galleries with pagination
- Search galleries by name/description
- Filter by neighborhood and tags
- Get galleries by coordinates (nearby)

✅ **User Management**
- Get user profile
- Update profile (name, image)
- Get user preferences
- Update preferences (art styles, budget, neighborhoods, etc.)

✅ **Production-Ready Features**
- CORS middleware configuration
- Request logging and error handling
- Database transaction support
- Password hashing with bcrypt
- JWT token-based authentication
- Pagination support
- Input validation with Pydantic
- Health check endpoint

## Installation

### Prerequisites
- Python 3.8+
- PostgreSQL 12+
- pip or poetry

### Setup

1. **Clone or navigate to project**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Initialize database**
   ```bash
   python -m app.main
   ```

## Running the Server

### Development

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Production

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

## API Documentation

Once running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **Health Check**: http://localhost:8000/health

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user

### Galleries
- `GET /galleries` - List galleries (with pagination & filters)
- `GET /galleries/{id}` - Get gallery details
- `GET /galleries/search?q=query` - Search galleries
- `GET /galleries/nearby/coordinates` - Get nearby galleries
- `POST /galleries` - Create gallery (authenticated)
- `PUT /galleries/{id}` - Update gallery (authenticated)
- `DELETE /galleries/{id}` - Delete gallery (authenticated)

### Users
- `GET /users/profile` - Get user profile (authenticated)
- `PUT /users/profile` - Update profile (authenticated)
- `GET /users/preferences` - Get preferences (authenticated)
- `PUT /users/preferences` - Update preferences (authenticated)

## Environment Variables

```env
# Server
ENV=development                    # development or production
PORT=8000                         # Server port
LOG_LEVEL=info                    # Logging level

# Database
DATABASE_URL=postgresql://...     # PostgreSQL connection string
SQL_ECHO=false                    # Log SQL queries

# Security
SECRET_KEY=your-secret-key        # JWT secret (change in production!)
ACCESS_TOKEN_EXPIRE_MINUTES=1440  # Token expiration (24 hours)

# CORS
CORS_ORIGINS=http://localhost:3000  # Allowed origins
ALLOWED_HOSTS=localhost,127.0.0.1   # Allowed hosts

# API
API_TITLE=Flaner API              # API title
API_VERSION=1.0.0                 # API version
```

## Database Schema

### Users Table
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

### Galleries Table
```sql
CREATE TABLE galleries (
  id UUID PRIMARY KEY,
  name VARCHAR NOT NULL,
  description TEXT,
  address VARCHAR,
  city VARCHAR,
  zip_code VARCHAR,
  latitude FLOAT,
  longitude FLOAT,
  phone VARCHAR,
  website VARCHAR,
  email VARCHAR,
  hours JSONB,
  represented_artists TEXT[],
  tags TEXT[],
  image VARCHAR,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## Authentication

### Bearer Token Format
All authenticated requests require an `Authorization` header:

```
Authorization: Bearer <jwt_token>
```

### Token Structure
Tokens are JWT tokens containing:
- `sub`: User ID
- `email`: User email
- `exp`: Expiration time (24 hours)

## Error Handling

All endpoints return standardized error responses:

```json
{
  "error": "Error type",
  "message": "Detailed error message",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

Common status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Server Error

## Pagination

List endpoints support pagination via query parameters:

```
GET /galleries?limit=20&offset=0
```

Response includes:
- `data`: Array of items
- `total`: Total count
- `limit`: Items per page
- `offset`: Starting position

## Development

### Adding New Routes

1. Create route handler in appropriate file under `app/api/`
2. Add service logic under `app/services/`
3. Use existing schemas or create new ones in `app/core/schemas.py`
4. Routes are automatically included in `app/main.py`

### Database Migrations

For production use Alembic for migrations:

```bash
# Install Alembic
pip install alembic

# Generate migration
alembic revision --autogenerate -m "Description"

# Apply migration
alembic upgrade head
```

## Testing

(Testing infrastructure to be added)

## Security Considerations

⚠️ **Before Production Deployment:**

1. Change `SECRET_KEY` in environment variables
2. Use strong database passwords
3. Enable HTTPS
4. Configure proper CORS origins
5. Set `ENV=production`
6. Use environment-specific secrets management (e.g., AWS Secrets Manager)
7. Enable SQL query logging in development only
8. Implement rate limiting
9. Add request validation
10. Use database connection pooling

## Performance Optimization

- Database indexes on frequently queried fields
- Pagination to limit response sizes
- Connection pooling
- Query optimization with proper SELECT statements
- Caching strategy (can be added with Redis)

## Support

For issues or questions, refer to:
- API Specification: `../API.md`
- Development Guide: `../DEVELOPMENT.md`
- Project Status: `../PROJECT_STATUS.md`
