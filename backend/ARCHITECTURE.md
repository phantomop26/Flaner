# Flaner Backend - Architecture & Development Guide

## 📚 Documentation

### Quick Reference
- **API Specification**: See `API.md` in project root
- **Quick Start**: Read `QUICKSTART.md` in backend directory
- **Full Setup Guide**: See `README.md` in backend directory

## 🏗️ Architecture Overview

### Technology Stack
- **Framework**: FastAPI (async Python web framework)
- **Database**: PostgreSQL with SQLAlchemy ORM
- **Authentication**: JWT (JSON Web Tokens) with Bcrypt hashing
- **Server**: Uvicorn (ASGI server)
- **Validation**: Pydantic for request/response schemas

### Design Patterns

#### 1. **Layered Architecture**
```
API Layer (Routers)
    ↓
Service Layer (Business Logic)
    ↓
Data Access Layer (Models/ORM)
    ↓
Database
```

#### 2. **Separation of Concerns**
- **Routes** (`app/api/`): HTTP endpoint handlers
- **Services** (`app/services/`): Business logic and operations
- **Models** (`app/core/models.py`): Database schema
- **Schemas** (`app/core/schemas.py`): Request/response validation
- **Security** (`app/core/security.py`): Authentication utilities
- **Config** (`app/core/config.py`): Database and app configuration

### Request Flow

```
HTTP Request
    ↓
FastAPI Router (app/api/*.py)
    ↓
Input Validation (Pydantic Schema)
    ↓
Service Method (app/services/*.py)
    ↓
Database Operation (SQLAlchemy)
    ↓
Response Serialization
    ↓
HTTP Response
```

## 🔄 Core Components

### Authentication Service (`app/services/auth.py`)

**Purpose**: Handle user registration, login, and authentication

**Key Methods**:
- `register(db, user_data)`: Create new user account
  - Validates email uniqueness
  - Hashes password with bcrypt
  - Creates JWT token
  - Initializes default preferences

- `login(db, credentials)`: Authenticate user
  - Finds user by email
  - Verifies password hash
  - Generates access token
  - Returns user and token

- `get_current_user(db, user_id)`: Retrieve user by ID
  - Used for protected endpoints
  - Raises 401 if not found

**Error Handling**:
- Duplicate email: HTTP 400
- Invalid credentials: HTTP 401
- Database errors: HTTP 400

### Gallery Service (`app/services/gallery.py`)

**Purpose**: Handle gallery CRUD operations and search

**Key Methods**:
- `create(db, gallery_data)`: Create new gallery
- `get_by_id(db, gallery_id)`: Retrieve by ID
- `list_galleries(db, limit, offset, filters)`: List with pagination
- `search(db, query_str, limit)`: Full-text search
- `update(db, gallery_id, update_data)`: Update gallery
- `delete(db, gallery_id)`: Delete gallery
- `get_by_coordinates(db, lat, lon, radius)`: Nearby galleries

**Filtering Support**:
- By neighborhood (city)
- By tags
- By search term
- By coordinates and radius

**Error Handling**:
- Gallery not found: HTTP 404
- Database errors: HTTP 400

## 🔐 Authentication Flow

### Registration Flow
```
POST /auth/register
    ↓
Validate email format and password strength (Pydantic)
    ↓
Check email uniqueness in database
    ↓
Hash password with bcrypt
    ↓
Create User record with default preferences
    ↓
Generate JWT token (24h expiration)
    ↓
Return token + user data
```

### Login Flow
```
POST /auth/login
    ↓
Validate credentials format (Pydantic)
    ↓
Query user by email
    ↓
Verify password hash
    ↓
Generate JWT token (24h expiration)
    ↓
Return token + user data
```

### Protected Endpoint Flow
```
Request with Authorization: Bearer <token>
    ↓
Extract token from header
    ↓
Decode JWT (verify signature and expiration)
    ↓
Extract user ID from token
    ↓
Query user from database
    ↓
Proceed with request
```

## 📦 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  image VARCHAR(500),
  preferences JSONB DEFAULT '{
    "art_styles": [],
    "neighborhoods": [],
    "notifications_enabled": true
  }',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
```

### Galleries Table
```sql
CREATE TABLE galleries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  address VARCHAR(255),
  city VARCHAR(100),
  zip_code VARCHAR(20),
  latitude FLOAT NOT NULL,
  longitude FLOAT NOT NULL,
  phone VARCHAR(20),
  website VARCHAR(500),
  email VARCHAR(255),
  hours JSONB,
  represented_artists TEXT[],
  tags TEXT[],
  image VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_galleries_name ON galleries(name);
CREATE INDEX idx_galleries_city ON galleries(city);
CREATE INDEX idx_galleries_tags ON galleries USING GIN(tags);
```

## 🔄 API Response Format

### Success Response (200, 201)
```json
{
  "id": "uuid",
  "field": "value",
  ...
}
```

### List Response
```json
{
  "data": [...],
  "total": 100,
  "limit": 20,
  "offset": 0
}
```

### Error Response
```json
{
  "error": "Error type",
  "message": "Detailed message",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

## 🛡️ Security Features

### Password Security
- Bcrypt hashing with automatic salt
- Minimum 8 characters required
- Never stored in plain text
- Verified using `passlib.verify()`

### JWT Tokens
- HS256 algorithm
- 24-hour expiration
- Contains user ID and email
- Server-side verification

### CORS Protection
- Whitelist specific origins
- Credentials support
- Method restrictions possible
- Header validation

### Input Validation
- Pydantic models enforce types
- Email format validation
- Length constraints
- Enum validation for specific fields

### Error Messages
- Generic error messages (no information leakage)
- 401 for auth failures
- 404 for not found
- 400 for validation errors

## 🚀 Deployment Considerations

### Environment Variables
```bash
# MUST be changed in production
SECRET_KEY=your-production-secret-key

# Production database URL
DATABASE_URL=postgresql://user:pass@prod-host/flaner_db

# CORS origins for production frontend
CORS_ORIGINS=https://flaner.com,https://www.flaner.com

# Server settings
ENV=production
PORT=8000
LOG_LEVEL=info
```

### Database Optimization
1. **Connection Pooling**: Configure pool size based on load
2. **Indexes**: Added on frequently queried fields
3. **Query Optimization**: Use `.select_from()` and joins efficiently
4. **Transactions**: Auto-commit/rollback by default

### Performance Tips
1. Enable pagination (always use limit/offset)
2. Use search indexes for text queries
3. Cache frequently accessed data
4. Consider Redis for session storage
5. Monitor slow queries with SQL_ECHO in development

### Production Checklist
- [ ] Change SECRET_KEY
- [ ] Configure production database
- [ ] Set CORS_ORIGINS correctly
- [ ] Enable HTTPS/SSL
- [ ] Set ENV=production
- [ ] Configure logging
- [ ] Add rate limiting
- [ ] Enable database backups
- [ ] Setup error tracking (Sentry)
- [ ] Enable monitoring

## 🧪 Testing

### Unit Tests (to be added)
```python
def test_register_user():
    # Test successful registration
    # Test duplicate email
    # Test weak password
    # Test invalid email format
```

### Integration Tests (to be added)
```python
def test_auth_flow():
    # Register user
    # Login user
    # Access protected endpoint
    # Verify token expiration
```

### Manual Testing
Use the included cURL examples in `QUICKSTART.md` or test via Swagger UI.

## 📊 Monitoring & Logging

### Request Logging
Automatic logging of all requests:
```
[2024-01-01T12:00:00] GET /galleries - 200 (0.123s)
```

### Database Logging
Enable with `SQL_ECHO=true` in .env to see all queries.

### Error Tracking
Current: Print to console

Recommended for production:
- Sentry for error tracking
- DataDog for performance monitoring
- CloudWatch for AWS deployments

## 🔄 Extending the Backend

### Adding a New Endpoint

1. **Create Schema** (`app/core/schemas.py`):
```python
class NewItemSchema(BaseModel):
    field: str
```

2. **Create Model** (`app/core/models.py`):
```python
class NewItem(Base):
    __tablename__ = "new_items"
    id = Column(String(36), primary_key=True, ...)
```

3. **Create Service** (`app/services/new_item.py`):
```python
class NewItemService:
    @staticmethod
    def get_all(db):
        return db.query(NewItem).all()
```

4. **Create Route** (`app/api/new_items.py`):
```python
router = APIRouter(prefix="/new_items", tags=["new_items"])

@router.get("")
async def list_items(db = Depends(get_db)):
    return NewItemService.get_all(db)
```

5. **Register Route** (`app/main.py`):
```python
from app.api import new_items
app.include_router(new_items.router)
```

## 📝 Code Style

### Follow FastAPI Best Practices
- Use dependency injection via `Depends()`
- Type hints on all function parameters
- Document endpoints with docstrings
- Use appropriate HTTP status codes
- Validate inputs with Pydantic

### Naming Conventions
- Routes: kebab-case (`/user-preferences`)
- Database columns: snake_case (`user_preferences`)
- Python variables: snake_case (`user_id`)
- Python classes: PascalCase (`UserService`)

## 🐛 Debugging

### Enable SQL Logging
```bash
# In .env
SQL_ECHO=true
```

### Check Database Connection
```bash
# In Python shell
from app.core.config import engine
engine.execute("SELECT 1")
```

### View Current Requests
```bash
# Check logs during test
tail -f backend.log
```

## 📚 Additional Resources

- **FastAPI Docs**: https://fastapi.tiangolo.com/
- **SQLAlchemy Docs**: https://docs.sqlalchemy.org/
- **Pydantic Docs**: https://docs.pydantic.dev/
- **JWT Guide**: https://jwt.io/introduction
- **PostgreSQL Docs**: https://www.postgresql.org/docs/

## 🤝 Contributing

When adding features:
1. Follow existing code style and patterns
2. Add appropriate error handling
3. Document with docstrings
4. Add validation with Pydantic schemas
5. Write tests (when test suite added)
6. Update API documentation

---

**Last Updated**: 2024
**Version**: 1.0.0
**Status**: Production-Ready
