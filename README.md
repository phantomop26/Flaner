# Flaner - NYC Art Discovery & Investment Platform

A centralized art discovery and investment platform connecting users with galleries, artists, exhibitions and investment opportunities in NYC.

## Project Status
🚀 **MVP Phase 1: Foundation** - Gallery discovery, interactive map, and user authentication

## Tech Stack

### Frontend ✅
- **Framework**: Next.js 16+ (TypeScript)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Maps**: React Map GL + Mapbox
- **HTTP Client**: Axios

### Backend (Coming Soon)
- **Language**: Python
- **Framework**: FastAPI
- **Database**: PostgreSQL + PostGIS
- **Search**: Meilisearch

## Project Structure

```
flaner/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Home page
│   ├── layout.tsx           # Root layout
│   ├── galleries/
│   │   └── page.tsx         # Gallery directory
│   ├── map/
│   │   └── page.tsx         # Interactive map (placeholder)
│   └── auth/
│       ├── login/
│       │   └── page.tsx     # Login page
│       └── signup/
│           └── page.tsx     # Signup page
├── src/
│   ├── components/          # Reusable React components
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utilities and helpers
│   ├── store/               # State management (Zustand)
│   └── types/               # TypeScript type definitions
└── package.json
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

## MVP Features (Phase 1) ✅

- ✅ Next.js + TypeScript setup
- ✅ Home page with feature overview
- ✅ Gallery discovery page with search and filtering
- ✅ Mock gallery data
- ✅ Authentication UI (login/signup)
- ✅ Interactive map placeholder
- ✅ State management (Zustand)
- ✅ Type definitions
- ✅ API client setup

## Quick Start

```bash
npm run dev
# Navigate to http://localhost:3000
```

### Pages
- **Home** (`/`): Landing page with features
- **Galleries** (`/galleries`): Browse & filter galleries
- **Map** (`/map`): Interactive map (placeholder)
- **Login** (`/auth/login`): Login page
- **Sign Up** (`/auth/signup`): Registration page

## Next Steps

1. **Backend Setup**: Build FastAPI server with PostgreSQL
2. **Real Data**: Integrate actual gallery data
3. **Maps**: Implement Mapbox integration
4. **Auth**: Connect authentication to backend
5. **Details**: Create gallery detail pages

## Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_MAPBOX_TOKEN=your_token_here
```

## Development Workflow

```bash
# Start dev server
npm run dev

# Build for production
npm run build
npm run start

# Run linting
npm run lint
```

## Project Roadmap

**Phase 1 (Weeks 1-2)**: Foundation ✅ COMPLETE
- Gallery discovery
- Auth pages
- Interactive map
- Mock data

**Phase 2 (Weeks 3-4)**: Core Backend
- FastAPI + PostgreSQL
- Real authentication
- Gallery data storage

**Phase 3 (Weeks 5-6)**: Quiz & Matching
- Personalized quiz
- Recommendation engine
- User preferences

**Phase 4 (Weeks 7-10)**: Market Intelligence
- Auction data
- Price trends
- Artist analytics

**Phase 5 (Weeks 11-12)**: Community & Launch
- Community features
- Payments
- Full deployment
