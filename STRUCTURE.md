# Flaner Project Structure

## Directory Layout

```
flaner/
│
├── 📄 Documentation (Read these first!)
│   ├── README.md              ← Project overview & getting started
│   ├── QUICKSTART.md          ← Quick reference for developers
│   ├── DEVELOPMENT.md         ← Detailed development guide
│   ├── API.md                 ← Backend API specification
│   └── PROJECT_STATUS.md      ← Current status & roadmap
│
├── 🎨 App (Next.js Pages & Routes)
│   ├── layout.tsx             ← Root layout
│   ├── page.tsx               ← Home page /
│   ├── globals.css            ← Global styles
│   ├── favicon.ico
│   └── auth/
│       ├── login/
│       │   └── page.tsx       ← Login page /auth/login
│       └── signup/
│           └── page.tsx       ← Sign up page /auth/signup
│   └── galleries/
│       └── page.tsx           ← Gallery directory /galleries
│   └── map/
│       └── page.tsx           ← Map page /map
│
├── 💾 Source Code
│   └── src/
│       ├── types/
│       │   └── index.ts       ← TypeScript type definitions
│       ├── store/
│       │   └── appStore.ts    ← Zustand global state
│       ├── lib/
│       │   └── api/
│       │       └── client.ts  ← Axios API client
│       ├── hooks/
│       │   └── useGalleries.ts ← Custom React hooks
│       └── components/        ← Reusable components (not yet created)
│           ├── common/        ← Header, footer, nav
│           ├── gallery/       ← Gallery-specific
│           ├── map/           ← Map-related
│           └── auth/          ← Auth-related
│
├── 🎯 Public Assets
│   └── public/
│       └── data/              ← Mock data or static files
│
├── ⚙️ Configuration
│   ├── package.json           ← Dependencies
│   ├── package-lock.json      ← Lock file
│   ├── tsconfig.json          ← TypeScript config
│   ├── next.config.ts         ← Next.js config
│   ├── tailwind.config.ts     ← Tailwind config
│   └── postcss.config.mjs     ← PostCSS config
│
└── 📦 Generated
    ├── .next/                 ← Build output (git ignored)
    ├── node_modules/          ← Dependencies (git ignored)
    └── .git/                  ← Git history (git ignored)
```

## File Purposes

### Pages (Routes)

| File | URL | Purpose |
|------|-----|---------|
| `app/page.tsx` | `/` | Home/landing page |
| `app/galleries/page.tsx` | `/galleries` | Gallery listing & search |
| `app/map/page.tsx` | `/map` | Interactive map (placeholder) |
| `app/auth/login/page.tsx` | `/auth/login` | User login |
| `app/auth/signup/page.tsx` | `/auth/signup` | User registration |
| `app/layout.tsx` | All pages | Root layout wrapper |

### Source Code

| File | Purpose |
|------|---------|
| `src/types/index.ts` | Type definitions (Gallery, User, Artist, etc.) |
| `src/store/appStore.ts` | Global Zustand store for state |
| `src/lib/api/client.ts` | Axios HTTP client with interceptors |
| `src/hooks/useGalleries.ts` | Custom hook for gallery data fetching |

### Configuration

| File | Purpose |
|------|---------|
| `package.json` | Project metadata & dependencies |
| `tsconfig.json` | TypeScript compiler options |
| `next.config.ts` | Next.js configuration |
| `tailwind.config.ts` | Tailwind CSS customization |
| `.env.local` | Environment variables (create this file) |

## Component Hierarchy

```
Layout (app/layout.tsx)
├── Home Page (app/page.tsx)
│   ├── Navigation
│   ├── Hero Section
│   └── Features Grid
│
├── Galleries Page (app/galleries/page.tsx)
│   ├── Navigation
│   ├── Search Input
│   ├── Filter Tags
│   └── Gallery Grid
│       └── Gallery Card (repeating)
│
├── Map Page (app/map/page.tsx)
│   ├── Navigation
│   └── Map Placeholder
│
├── Login Page (app/auth/login/page.tsx)
│   ├── Form Container
│   ├── Email Input
│   ├── Password Input
│   └── Submit Button
│
└── Signup Page (app/auth/signup/page.tsx)
    ├── Form Container
    ├── Name Input
    ├── Email Input
    ├── Password Input
    ├── Confirm Password Input
    └── Submit Button
```

## Data Flow

```
User Interaction
       ↓
React Component
       ↓
Zustand Store (useAppStore)
       ↓
Custom Hook (useGalleries)
       ↓
API Client (axios)
       ↓
Backend API (FastAPI)
       ↓
Database (PostgreSQL)
```

## TypeScript Type Hierarchy

```
Gallery
├── id: string
├── name: string
├── address: string
├── location: { latitude, longitude }
└── tags: string[]

Artist
├── id: string
├── name: string
└── representedGalleries: string[]

User
├── id: string
├── email: string
├── preferences: UserPreferences
└── UserPreferences
    ├── artStyles: string[]
    ├── budget: { min, max }
    ├── neighborhoods: string[]
    └── investmentObjective: string
```

## Development Workflow

```
                    ┌─── QUICKSTART.md ──┐
                    │  (5-minute intro)   │
                    └────────────┬────────┘
                                 ↓
                    ┌─── Run npm run dev ──┐
                    │   (start server)      │
                    └────────────┬──────────┘
                                 ↓
                    ┌─── Make Changes ────┐
                    │  (edit files)        │
                    └────────────┬─────────┘
                                 ↓
                    ┌─── Hot Reload ───┐
                    │  (browser auto-   │
                    │   refreshes)      │
                    └────────────┬──────┘
                                 ↓
                    ┌─── DEVELOPMENT.md ──┐
                    │  (detailed guide)   │
                    └────────────┬────────┘
                                 ↓
                    ┌─── Commit Changes ──┐
                    │  (git add & commit) │
                    └────────────┬────────┘
                                 ↓
                    ┌─── Run npm build ──┐
                    │  (verify build)     │
                    └────────────┬────────┘
                                 ↓
                    ┌─── Ready for PR ──┐
                    │  (push to GitHub)  │
                    └───────────────────┘
```

## Key Technologies Used

```
Frontend
├── Next.js 16          (Framework)
├── React 19+           (UI Library)
├── TypeScript           (Type Safety)
├── Tailwind CSS         (Styling)
├── Zustand             (State Management)
├── Axios               (HTTP Client)
└── React Map GL        (Maps - Ready)

Backend (Coming Soon)
├── FastAPI             (Framework)
├── Python 3.11+        (Language)
├── PostgreSQL          (Database)
├── PostGIS             (Geographic Data)
├── SQLAlchemy          (ORM)
└── Pydantic            (Validation)
```

## Getting Started

### For Quick Start
→ Read: **QUICKSTART.md**

### For Detailed Development
→ Read: **DEVELOPMENT.md**

### For Backend API Spec
→ Read: **API.md**

### For Project Overview
→ Read: **README.md**

### Current Status
→ Read: **PROJECT_STATUS.md**

## Running the Project

```bash
# Navigate to project
cd /Users/sks/Documents/flaner

# Install dependencies (if needed)
npm install

# Start development server
npm run dev

# Open browser
http://localhost:3000

# Build for production
npm run build

# Run production build
npm run start
```

## Common Locations

| Need | Location |
|------|----------|
| Add a page | Create in `app/` folder |
| Add a component | Create in `src/components/` |
| Add a hook | Create in `src/hooks/` |
| Add a type | Update `src/types/index.ts` |
| Update state | Modify `src/store/appStore.ts` |
| API changes | Update `src/lib/api/client.ts` |
| Styling | Use Tailwind classes in JSX |
| Environment vars | Add to `.env.local` |

## Next Steps

1. **Review**: Read QUICKSTART.md
2. **Run**: `npm run dev`
3. **Explore**: Visit http://localhost:3000
4. **Understand**: Read DEVELOPMENT.md for deeper knowledge
5. **Build**: Follow API.md for backend implementation
