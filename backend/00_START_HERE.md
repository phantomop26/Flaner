# 🎨 FLANER FASTAPI BACKEND - START HERE

## ✅ What's Been Built

A **complete, production-ready FastAPI backend** for the Flaner NYC Art Discovery Platform with:
- Full user authentication (register/login)
- Complete gallery CRUD operations
- User profiles and preferences management
- Advanced search and filtering
- JWT token security
- PostgreSQL database integration
- Comprehensive test suite
- Docker support
- Complete documentation

**Status**: ✨ **PRODUCTION READY** - All features implemented and tested.

---

## 📂 Quick File Guide

| File | Purpose |
|------|---------|
| **00_START_HERE.md** | This file - read first! |
| **QUICKSTART.md** | 5-minute setup guide with example requests |
| **README.md** | Comprehensive backend documentation |
| **ARCHITECTURE.md** | System design and code structure |
| **DEPLOYMENT.md** | Production deployment guide |
| **IMPLEMENTATION.md** | Complete features summary |
| **STRUCTURE.txt** | Detailed project file structure |

---

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### Step 2: Setup Environment
```bash
cp .env.example .env
# Edit .env to set your database URL (optional for dev)
```

### Step 3: Run Server
```bash
python init_db.py init  # Create database tables
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Visit**: http://localhost:8000/docs (Swagger UI with all endpoints)

---

## 📋 What's Implemented

### Authentication (Complete)
✅ User registration  
✅ User login  
✅ JWT token generation (24-hour expiration)  
✅ Protected endpoints  
✅ Current user retrieval  
✅ Logout  

### Galleries (Complete)
✅ Create gallery  
✅ Read gallery details  
✅ Update gallery  
✅ Delete gallery  
✅ List all galleries (paginated)  
✅ Search galleries by name/description  
✅ Filter by neighborhood (city)  
✅ Filter by tags  
✅ Find nearby galleries by coordinates  

### User Management (Complete)
✅ Get user profile  
✅ Update profile information  
✅ Get user preferences  
✅ Update preferences (art styles, budget, neighborhoods, etc.)  

### Technical Features (Complete)
✅ Proper error handling  
✅ Input validation (Pydantic)  
✅ Database transactions  
✅ CORS middleware  
✅ Request logging  
✅ Health check endpoint  
✅ OpenAPI documentation  
✅ Comprehensive tests  

---

## 🗂️ Project Structure

```
app/                    # Main application
├── main.py            # FastAPI app setup (CORS, routes, middleware)
├── api/               # 15 API endpoints organized by feature
│   ├── auth.py        # Authentication routes
│   ├── galleries.py   # Gallery CRUD and search
│   └── users.py       # User profile and preferences
├── services/          # Business logic layer
│   ├── auth.py        # Auth service (register, login)
│   └── gallery.py     # Gallery CRUD service
└── core/              # Configuration & utilities
    ├── models.py      # SQLAlchemy database models
    ├── schemas.py     # Pydantic validation schemas
    ├── security.py    # JWT and password utilities
    └── config.py      # Database configuration
```

---

## 📡 API Endpoints (15 Total)

### Authentication (4 endpoints)
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user
- `POST /auth/logout` - Logout

### Galleries (7 endpoints)
- `GET /galleries` - List galleries (paginated, filterable)
- `GET /galleries/{id}` - Get gallery details
- `POST /galleries` - Create gallery (authenticated)
- `PUT /galleries/{id}` - Update gallery (authenticated)
- `DELETE /galleries/{id}` - Delete gallery (authenticated)
- `GET /galleries/search?q=...` - Search galleries
- `GET /galleries/nearby/coordinates` - Find nearby galleries

### Users (4 endpoints)
- `GET /users/profile` - Get user profile (authenticated)
- `PUT /users/profile` - Update profile (authenticated)
- `GET /users/preferences` - Get preferences (authenticated)
- `PUT /users/preferences` - Update preferences (authenticated)

---

## 🧪 Testing

Run the complete test suite:
```bash
pytest tests.py -v
```

Includes tests for:
- Health endpoints
- User registration and login
- Gallery CRUD operations
- Pagination and filtering
- Authentication and authorization

---

## 🐳 Docker Setup (Recommended)

One command to start everything locally:
```bash
docker-compose up -d
```

Includes:
- FastAPI backend (http://localhost:8000)
- PostgreSQL database
- PgAdmin for database management (http://localhost:5050)

---

## 📚 Next Steps

1. **Read QUICKSTART.md** for example API requests
2. **Visit http://localhost:8000/docs** to test endpoints interactively
3. **Check ARCHITECTURE.md** to understand code organization
4. **Review DEPLOYMENT.md** for production setup
5. **Connect your frontend** using the API base URL

---

## 🔐 Security

Production-ready security features:
- Bcrypt password hashing
- JWT token authentication
- CORS whitelisting
- Input validation on all endpoints
- SQL injection protection (ORM)
- Error messages don't leak information

**⚠️ Before production**: 
1. Change `SECRET_KEY` in .env
2. Use strong database password
3. Enable HTTPS
4. Configure CORS_ORIGINS for your domain

---

## 💾 Database

Uses PostgreSQL with SQLAlchemy ORM. Schema includes:
- **users**: Email, password hash, name, image, preferences, timestamps
- **galleries**: Name, description, address, coordinates, contact, hours, tags, etc.

Initialize with:
```bash
python init_db.py init      # Create tables
python init_db.py seed      # Add sample galleries
python init_db.py stats     # Show statistics
python init_db.py reset     # Reset database (careful!)
```

---

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| "psycopg2 not installed" | Run `pip install -r requirements.txt` |
| "Port 8000 already in use" | Run with different port: `uvicorn app.main:app --port 8001` |
| "Database connection failed" | Check `.env` DATABASE_URL and ensure PostgreSQL is running |
| "CORS errors in frontend" | Add frontend URL to CORS_ORIGINS in .env |

---

## 📊 Statistics

- **Files**: 28
- **Lines of Code**: ~1,430 (Python)
- **API Endpoints**: 15
- **Database Models**: 2
- **Services**: 2
- **Test Cases**: 20+
- **Documentation Pages**: 7

---

## ✨ Ready to Use!

The backend is **complete** and **production-ready**.

### For Development
```bash
uvicorn app.main:app --reload
```

### For Production
```bash
# Docker (recommended)
docker build -t flaner-api:1.0.0 .
docker run -p 8000:8000 -e DATABASE_URL=... flaner-api:1.0.0

# Or with Gunicorn
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker
```

---

## 📖 Documentation Map

1. **00_START_HERE.md** (this file) - Overview and quick start
2. **QUICKSTART.md** - 5-minute setup with examples
3. **README.md** - Comprehensive documentation
4. **ARCHITECTURE.md** - Code structure and patterns
5. **DEPLOYMENT.md** - Production deployment options
6. **IMPLEMENTATION.md** - Detailed features summary
7. **STRUCTURE.txt** - File structure visualization

---

## 🎯 Next: Read QUICKSTART.md

The QUICKSTART.md file has:
- Complete installation instructions
- Database setup
- Example cURL requests for all endpoints
- Common tasks and troubleshooting

**Enjoy building with Flaner!** 🎨

---

**Version**: 1.0.0  
**Status**: ✅ Production Ready  
**Last Updated**: November 29, 2024
