# Quick Start - Flaner Development

## 🚀 Get Running in 2 Minutes

```bash
cd /Users/sks/Documents/flaner
npm run dev
```

Then open: **http://localhost:3000**

## 📍 Navigation

| Page | URL | Status |
|------|-----|--------|
| Home | `/` | ✅ Done |
| Galleries | `/galleries` | ✅ Done (mock data) |
| Map | `/map` | 🚧 Placeholder |
| Login | `/auth/login` | 🚧 UI only |
| Sign Up | `/auth/signup` | 🚧 UI only |

## 🛠 Common Commands

```bash
# Start dev server (live reload)
npm run dev

# Build for production
npm run build

# Run production build locally
npm run start

# Run linter
npm run lint

# Format code
npm run format  # if available
```

## 📂 Project Structure

```
app/                    # Pages (routing)
├── page.tsx           # Home
├── galleries/page.tsx # Gallery listing
├── map/page.tsx       # Map
└── auth/
    ├── login/
    └── signup/

src/                    # Source code
├── components/        # React components
├── hooks/            # Custom hooks
├── lib/api/          # API client
├── store/            # State (Zustand)
└── types/            # TypeScript types
```

## 🎨 Pages

### Home Page `/`
- Hero section with features
- Link to explore galleries
- Nice gradient background

### Gallery Directory `/galleries`
- Browse NYC galleries
- Search by name/location
- Filter by tags (Contemporary, Emerging, etc.)
- Currently uses **mock data**

### Map `/map`
- Placeholder for Mapbox integration
- Ready to implement interactive map

### Auth Pages
- `/auth/login` - Login form
- `/auth/signup` - Registration form
- UI complete, backend not yet connected

## 🔧 Add a New Feature

### 1. Create a New Page
```bash
# Create folder and file
mkdir -p app/features/my-feature
echo "export default function MyFeature() { return <div>Hello</div> }" > app/features/my-feature/page.tsx
```

### 2. Add a Component
```typescript
// src/components/MyComponent.tsx
'use client';

export function MyComponent() {
  return <div>Your component here</div>;
}
```

### 3. Use Zustand State
```typescript
import { useAppStore } from '@/store/appStore';

function MyComponent() {
  const { galleries } = useAppStore();
  return <div>{galleries.length} galleries</div>;
}
```

## 🔌 API Integration (Coming Soon)

The API client is ready in `src/lib/api/client.ts`:

```typescript
import { galleryApi, authApi } from '@/lib/api/client';

// Fetch galleries (once backend is running)
const galleries = await galleryApi.getAll();

// Search
const results = await galleryApi.search('contemporary');

// Auth
await authApi.login(email, password);
```

**Backend needed at:** `http://localhost:8000`

## 📝 Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_MAPBOX_TOKEN=pk_your_token
```

## 🚨 Troubleshooting

### App won't start
```bash
rm -rf .next node_modules package-lock.json
npm install
npm run dev
```

### Port 3000 in use
```bash
lsof -ti:3000 | xargs kill -9
npm run dev
```

### TypeScript errors
```bash
npm run build  # See all type errors
```

## 📚 Key Files to Know

| File | Purpose |
|------|---------|
| `app/page.tsx` | Home page |
| `app/galleries/page.tsx` | Gallery listing |
| `src/types/index.ts` | Type definitions |
| `src/store/appStore.ts` | Global state |
| `src/lib/api/client.ts` | API client |
| `tsconfig.json` | TypeScript config |
| `.env.local` | Environment vars |

## ✅ What's Included

- ✅ Next.js 16 + TypeScript
- ✅ Tailwind CSS styling
- ✅ Zustand state management
- ✅ Axios HTTP client (configured)
- ✅ Project structure
- ✅ Home page & gallery listing
- ✅ Authentication UI pages
- ✅ Map placeholder
- ✅ Type definitions
- ✅ API client setup

## 🎯 Next Steps

1. **Backend**: Build FastAPI + PostgreSQL API
2. **Data**: Replace mock data with real galleries
3. **Maps**: Implement Mapbox integration
4. **Auth**: Connect authentication to backend
5. **Details**: Add gallery detail pages

## 📖 Learn More

- **README.md** - Project overview
- **DEVELOPMENT.md** - Detailed development guide
- [Next.js Docs](https://nextjs.org/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

---

**Happy coding! 🎨**
