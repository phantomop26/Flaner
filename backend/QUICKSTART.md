"""Quick start guide for Flaner FastAPI backend."""

# Flaner Backend - Quick Start Guide

## 🚀 5-Minute Setup

### 1. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Database
```bash
cp .env.example .env
# Edit .env with your PostgreSQL connection string:
# DATABASE_URL=postgresql://user:password@localhost:5432/flaner_db
```

### 3. Run Server
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 4. Test API
- **Swagger UI**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health
- **API Root**: http://localhost:8000/

---

## 📝 Example Requests

### Register User
```bash
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepassword123",
    "name": "John Doe"
  }'
```

### Login
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepassword123"
  }'
```

### Create Gallery
```bash
curl -X POST http://localhost:8000/galleries \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{
    "name": "Gagosian Gallery",
    "description": "Leading contemporary art gallery",
    "address": "555 W 24th St",
    "city": "New York",
    "zip_code": "10011",
    "latitude": 40.7458,
    "longitude": -74.0028,
    "phone": "+1-212-555-0100",
    "website": "https://gagosian.com",
    "tags": ["Contemporary", "High-end"]
  }'
```

### List Galleries
```bash
curl http://localhost:8000/galleries?limit=20&offset=0&neighborhood=SoHo
```

### Search Galleries
```bash
curl 'http://localhost:8000/galleries/search?q=gagosian&limit=10'
```

### Get User Profile
```bash
curl -H "Authorization: Bearer <your_token>" \
  http://localhost:8000/users/profile
```

### Update Preferences
```bash
curl -X PUT http://localhost:8000/users/preferences \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{
    "art_styles": ["Contemporary", "Abstract"],
    "neighborhoods": ["Chelsea", "SoHo"],
    "investment_objective": "collecting",
    "notifications_enabled": true
  }'
```

---

## 🗂️ Project Structure

```
app/
├── main.py              # FastAPI app with CORS, middleware
├── api/                 # Route handlers
│   ├── auth.py         # /auth endpoints
│   ├── galleries.py    # /galleries endpoints
│   └── users.py        # /users endpoints
├── services/           # Business logic
│   ├── auth.py         # Auth service
│   └── gallery.py      # Gallery service
└── core/               # Configuration & utilities
    ├── models.py       # SQLAlchemy models
    ├── schemas.py      # Pydantic schemas
    ├── security.py     # JWT & hashing
    └── config.py       # Database config
```

---

## 🔐 Authentication

All protected routes require a Bearer token:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Tokens expire in 24 hours by default.

---

## 🛠️ Common Tasks

### SQLite for Development
```bash
# Edit .env:
DATABASE_URL=sqlite:///./flaner.db
```

### Reset Database
```python
from app.core.config import engine
from app.core.models import Base

Base.metadata.drop_all(bind=engine)
Base.metadata.create_all(bind=engine)
```

### View API Docs
- **Swagger**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **OpenAPI JSON**: http://localhost:8000/openapi.json

### Production Deployment
```bash
# Use Gunicorn with Uvicorn
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker \
  --bind 0.0.0.0:8000 --env ENV=production
```

---

## 📚 More Resources

- Full API spec: `../API.md`
- Development guide: `../DEVELOPMENT.md`
- Project status: `../PROJECT_STATUS.md`
- Backend README: `./README.md`

---

## ⚠️ Important Notes

1. **Change SECRET_KEY in production** - Current default is for development only
2. **Database Credentials** - Never commit .env to version control
3. **CORS Origins** - Configure CORS_ORIGINS for your frontend domain
4. **Rate Limiting** - Add rate limiting middleware before production deployment

Happy coding! 🎨
"""
