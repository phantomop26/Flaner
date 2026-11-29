# Flaner Development Guide

## Overview

This guide covers the architecture, setup, and development workflow for the Flaner NYC Art Discovery Platform MVP.

## Project Architecture

### Frontend Architecture (Next.js)

```
Components Layer (UI)
    ↓
Hooks Layer (useGalleries, useAuth, etc.)
    ↓
State Management (Zustand)
    ↓
API Client Layer (Axios + Interceptors)
    ↓
Backend API (FastAPI - Coming Soon)
```

### File Organization

- **`app/`** - Next.js App Router pages (routing structure)
- **`src/components/`** - Reusable React components
- **`src/hooks/`** - Custom React hooks for data fetching
- **`src/lib/`** - Utilities, API clients, helpers
- **`src/store/`** - Zustand state management
- **`src/types/`** - TypeScript type definitions

## Development Workflow

### Starting the Dev Server

```bash
cd /Users/sks/Documents/flaner
npm run dev
# App available at http://localhost:3000
```

### Building for Production

```bash
npm run build      # Compile and optimize
npm run start      # Run production build locally
```

### TypeScript & Linting

```bash
npm run lint       # Run ESLint
# TypeScript checking is automatic during build
```

## Key Technologies

### Frontend Stack
- **Next.js 16+**: React framework with built-in optimization
- **TypeScript**: Type-safe code
- **Tailwind CSS**: Utility-first styling
- **Zustand**: Lightweight state management
- **Axios**: HTTP client with interceptors
- **React Map GL**: Map component (not yet implemented)

### Type-Safe Development

The project uses TypeScript with strict mode. Key type files:

- **[src/types/index.ts](/Users/sks/Documents/flaner/src/types/index.ts)** - Core data types
  - `Gallery` - Gallery information
  - `Artist` - Artist profiles
  - `User` - User accounts
  - `UserPreferences` - Personalization data

### State Management

Using **Zustand** for centralized state:

```typescript
// Access state
const { galleries, loading, selectedGallery } = useAppStore();

// Update state
useAppStore().setGalleries(newGalleries);
useAppStore().updateUserPreferences({ artStyles: ['Contemporary'] });
```

See: [src/store/appStore.ts](/Users/sks/Documents/flaner/src/store/appStore.ts)

### API Integration

The API client is set up in [src/lib/api/client.ts](/Users/sks/Documents/flaner/src/lib/api/client.ts):

```typescript
// Using the API
import { galleryApi, authApi } from '@/lib/api/client';

const galleries = await galleryApi.getAll();
const results = await galleryApi.search('contemporary');
```

**Current endpoints (not yet implemented):**
- `GET /galleries` - List all galleries
- `GET /galleries/:id` - Get gallery details  
- `GET /galleries/search` - Search galleries
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

## Adding New Features

### Add a New Page

1. Create folder in `app/`: `app/new-feature/page.tsx`
2. The route is automatically created (`/new-feature`)
3. Add navigation link in layout if needed

Example:
```typescript
// app/new-feature/page.tsx
export default function NewFeaturePage() {
  return <div>New Feature</div>;
}
```

### Add a New Component

1. Create in `src/components/`: `src/components/YourComponent.tsx`
2. Use it in pages

```typescript
'use client';

import { useState } from 'react';

export function YourComponent() {
  return <div>Your component</div>;
}
```

### Add a Custom Hook

1. Create in `src/hooks/`: `useYourHook.ts`
2. Export and use in components

```typescript
import { useState, useEffect } from 'react';

export const useYourHook = () => {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    // Your logic
  }, []);
  
  return data;
};
```

### Add New Types

1. Update or create in `src/types/`
2. Export from `src/types/index.ts`

```typescript
export interface YourType {
  id: string;
  name: string;
  // ... fields
}
```

## Current Pages

### Home Page (`/`)
- **File**: [app/page.tsx](/Users/sks/Documents/flaner/app/page.tsx)
- **Features**: Hero section, feature grid, CTA
- **Status**: ✅ Complete with mock data

### Gallery Directory (`/galleries`)
- **File**: [app/galleries/page.tsx](/Users/sks/Documents/flaner/app/galleries/page.tsx)
- **Features**: Gallery grid, search, tag filtering
- **Status**: ✅ Complete with mock data
- **Next**: Connect to backend API

### Interactive Map (`/map`)
- **File**: [app/map/page.tsx](/Users/sks/Documents/flaner/app/map/page.tsx)
- **Features**: Map placeholder
- **Status**: 🚧 Placeholder - needs Mapbox implementation
- **Next**: Implement react-map-gl

### Login (`/auth/login`)
- **File**: [app/auth/login/page.tsx](/Users/sks/Documents/flaner/app/auth/login/page.tsx)
- **Features**: Email/password form
- **Status**: 🚧 UI only - needs backend
- **Next**: Connect to auth API

### Sign Up (`/auth/signup`)
- **File**: [app/auth/signup/page.tsx](/Users/sks/Documents/flaner/app/auth/signup/page.tsx)
- **Features**: Registration form
- **Status**: 🚧 UI only - needs backend
- **Next**: Connect to auth API

## Environment Setup

Create `.env.local` in project root:

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:8000

# Maps (required for map feature)
NEXT_PUBLIC_MAPBOX_TOKEN=pk_your_mapbox_token_here
```

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/your-feature-name

# Make changes and test
npm run dev

# Commit with descriptive message
git add .
git commit -m "feat: description of changes"

# Push to remote
git push origin feature/your-feature-name

# Create Pull Request
# Review and merge after CI passes
```

## Common Tasks

### Mock Data
Currently using in-memory mock data defined in page components. See [app/galleries/page.tsx](/Users/sks/Documents/flaner/app/galleries/page.tsx) for example.

**To replace with real data:**
1. Update `useGalleries()` hook in [src/hooks/useGalleries.ts](/Users/sks/Documents/flaner/src/hooks/useGalleries.ts)
2. Call `galleryApi.getAll()` instead of returning mock data

### Add Search Functionality
See [app/galleries/page.tsx](/Users/sks/Documents/flaner/app/galleries/page.tsx) for example implementation using `useState` to filter mock data.

### Add Styling
Use Tailwind CSS utility classes. Example:
```typescript
<div className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
  Button
</div>
```

## Performance Tips

1. **Use Next.js Image Component**: `import Image from 'next/image'`
2. **Code Splitting**: Pages are automatically code-split
3. **Static vs Dynamic**: Use `'use client'` only when needed
4. **Memoization**: Use `useMemo` for expensive computations
5. **Lazy Loading**: Use `React.lazy` for large components

## Debugging

### Browser DevTools
- Redux DevTools work with Zustand (optional addon)
- Network tab shows API calls (once backend is ready)

### Next.js Logging
```typescript
console.log('Debug info', variable);
```

### TypeScript Errors
Hover over errors in VS Code for detailed messages. Run:
```bash
npm run build
```
to see all TypeScript errors.

## Troubleshooting

### Port 3000 Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
npm run dev
```

### Module Not Found Errors
- Check tsconfig.json `paths` configuration
- Ensure imports use correct aliases (`@/...`)
- Run `npm install` if dependencies are missing

### Build Failures
1. Run `npm run lint` to check for issues
2. Check `.next` folder exists
3. Try `rm -rf .next node_modules && npm install && npm run build`

## Next Phase Planning

**After MVP Phase 1 is working:**

1. **Phase 2**: Build FastAPI backend with PostgreSQL
2. **Phase 3**: Implement personalized quiz and recommendations
3. **Phase 4**: Add market intelligence features
4. **Phase 5**: Community platform and payment processing

See README.md for full roadmap.

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [Axios Documentation](https://axios-http.com)

## Support & Questions

- Check git history for similar implementations
- Review existing components for patterns
- Create GitHub issues for bugs and feature requests
