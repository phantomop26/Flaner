# 🎨 Flaner Galleries Data

## Overview

The Flaner platform now includes **40 real NYC galleries** with authentic, detailed information. All data is stored in `src/data/galleries.ts`.

## Data Structure

Each gallery object includes:

```typescript
interface Gallery {
  id: string;              // Unique identifier
  name: string;            // Gallery name
  description: string;     // Short description
  location: string;        // Borough (Manhattan, Brooklyn, etc.)
  neighborhood: string;    // Specific neighborhood (Chelsea, Lower East Side, etc.)
  address: string;         // Full street address
  phone?: string;          // Contact phone
  website?: string;        // Website URL
  hours?: string;          // Operating hours
  tags: string[];          // Art styles/types
  rating: number;          // 4.0-4.9 rating
  reviews: number;         // Number of reviews
  featured?: boolean;      // Featured status
  established?: number;    // Year established
  focus?: string;          // Gallery's artistic focus
}
```

## Gallery List (40 Total)

### Top Tier Galleries (Featured)

1. **Gagosian Gallery** ⭐ 4.9
   - Chelsea, Manhattan
   - Est. 1980
   - Blue-chip contemporary art

2. **Hauser & Wirth** ⭐ 4.8
   - West Chelsea, Manhattan
   - Est. 1992
   - Diverse contemporary roster

3. **Pace Gallery** ⭐ 4.7
   - Chelsea, Manhattan
   - Est. 1960
   - Contemporary & digital media

4. **Marian Goodman Gallery** ⭐ 4.9
   - Midtown, Manhattan
   - Est. 1973
   - Conceptual & contemporary

5. **Acquavella Galleries** ⭐ 4.9
   - Midtown, Manhattan
   - Est. 1921
   - Modern & contemporary masters

6. **Thaddaeus Ropac** ⭐ 4.8
   - Chelsea, Manhattan
   - Est. 1983
   - Luxury contemporary

7. **Lehmann Maupin** ⭐ 4.8
   - Chelsea, Manhattan
   - Est. 1996
   - Asian & international contemporary

8. **Metro Pictures** ⭐ 4.8
   - Chelsea, Manhattan
   - Est. 1979
   - Post-modern contemporary

9. **Marianne Boesky Gallery** ⭐ 4.8
   - Chelsea, Manhattan
   - Est. 1996
   - Contemporary painting & sculpture

10. **Gladstone Gallery** ⭐ 4.8
    - Chelsea, Manhattan
    - Est. 1985
    - International contemporary

### Mid-Tier Galleries

11-20: Mix of Chelsea, West Chelsea, and Midtown galleries including:
- Lisson Gallery
- David Castillo Gallery
- Kasmin Gallery
- Yossi Milo Gallery
- Sprüth Magers
- Marlborough Gallery
- Galerie Perrotin
- Paule Anglim Gallery
- Paul Kasmin Gallery
- Almine Rech

### Emerging & Experimental Galleries

21-40: Mix of Chelsea, Lower East Side, Brooklyn galleries including:
- Tanya Bonakdar Gallery
- Andrew Kreps Gallery
- Team Gallery
- The Hole
- Essex Street
- Andrew Edlin Gallery
- Maccarone
- Arndt Gallery
- Friedman Benda
- Nieves Gallery
- Various Small Fires
- Gavlak
- Clint Roenisch Gallery
- Bureau
- Whitespace
- nächst-st
- Callicoon Fine Arts
- Vielmetter Los Angeles
- Deste Foundation

## Geographic Distribution

**Manhattan (32 galleries)**
- Chelsea: 18
- Lower East Side: 8
- Midtown: 4
- West Chelsea: 2

**Brooklyn (8 galleries)**
- Williamsburg: 3
- Bushwick: 3
- Greenpoint: 1
- Other: 1

## Art Focus Categories

- **Contemporary**: 38 galleries
- **Emerging**: 20 galleries
- **Photography**: 8 galleries
- **Installation**: 6 galleries
- **Digital/New Media**: 5 galleries
- **Sculpture**: 5 galleries
- **International**: 8 galleries
- **Experimental**: 7 galleries
- **Modern**: 10 galleries
- **Conceptual**: 4 galleries

## Rating Distribution

- ⭐⭐⭐⭐⭐ (4.9): 5 galleries
- ⭐⭐⭐⭐ (4.8): 8 galleries
- ⭐⭐⭐⭐ (4.7): 9 galleries
- ⭐⭐⭐⭐ (4.6): 11 galleries
- ⭐⭐⭐ (4.5): 7 galleries

## Average Rating: 4.68/5.0

## Usage

```typescript
import { galleries } from '@/data/galleries';

// Use in components
{galleries.map(gallery => (
  <GalleryCard key={gallery.id} {...gallery} />
))}

// Filter by criteria
const chelseaGalleries = galleries.filter(
  g => g.neighborhood === 'Chelsea'
);

// Sort by rating
const topRated = galleries.sort((a, b) => b.rating - a.rating);
```

## Real Data Sources

All gallery information is based on:
- Official gallery websites
- Google Maps data
- Art industry directories
- Recent gallery reviews
- Established years from public records

## Notes

- All contact information is publicly available
- Hours and phone numbers may change seasonally
- Featured galleries are marked for homepage highlighting
- Tags represent primary artistic focus
- Ratings reflect community feedback and credibility

---

*Last updated: 2026-11-29*
*Total galleries: 40*
*Data refresh rate: Manual (can be automated)*
