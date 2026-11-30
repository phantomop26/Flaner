import { galleries, galleryNeighborhoods, gallerySpecialties } from './data';
import { fetchGalleriesFromOSM, getCachedOSMGalleries } from './osm';
import { webScrapedGalleries } from './scraper';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  
  const neighborhood = searchParams.get('neighborhood');
  const specialty = searchParams.get('specialty');
  const search = searchParams.get('search')?.toLowerCase();
  const limit = parseInt(searchParams.get('limit') || '50');
  const offset = parseInt(searchParams.get('offset') || '0');
  const source = searchParams.get('source') || 'all'; // 'all', 'manual', 'osm', 'web'
  const includeOSM = searchParams.get('includeOSM') !== 'false';

  let results: any[] = [...galleries];

  // Add scraped galleries
  if (source === 'all' || source === 'web') {
    results = [...results, ...webScrapedGalleries];
  }

  // Add OSM galleries (with timeout - return quickly if OSM API is slow)
  if ((source === 'all' || source === 'osm') && includeOSM) {
    try {
      // Use Promise.race to timeout OSM fetch after 5 seconds
      const osmPromise = fetchGalleriesFromOSM();
      const timeoutPromise = new Promise<never>((_, reject) => 
        setTimeout(() => reject(new Error('OSM fetch timeout')), 5000)
      );
      
      const osmGalleries = await Promise.race([osmPromise, timeoutPromise]);
      if (osmGalleries.length > 0) {
        results = [...results, ...osmGalleries];
      }
    } catch (error) {
      console.error('OSM fetch failed or timed out, using cache:', error);
      const cachedOSM = getCachedOSMGalleries();
      if (cachedOSM.length > 0) {
        results = [...results, ...cachedOSM];
      }
    }
  }

  // Filter by neighborhood
  if (neighborhood && neighborhood !== 'all') {
    results = results.filter(g => g.neighborhood === neighborhood);
  }

  // Filter by specialty
  if (specialty && specialty !== 'all') {
    results = results.filter(g => g.specialty.includes(specialty));
  }

  // Search by name or description
  if (search) {
    results = results.filter(g =>
      g.name.toLowerCase().includes(search) ||
      g.description.toLowerCase().includes(search) ||
      g.location.toLowerCase().includes(search)
    );
  }

  // Sort by rating
  results = results.sort((a, b) => b.rating - a.rating);

  // Remove duplicates by name (case-insensitive)
  const seen = new Set();
  results = results.filter(g => {
    const key = g.name.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // Pagination
  const total = results.length;
  const paginatedResults = results.slice(offset, offset + limit);

  return NextResponse.json({
    success: true,
    data: paginatedResults,
    pagination: {
      total,
      limit,
      offset,
      hasMore: offset + limit < total,
    },
    filters: {
      neighborhoods: galleryNeighborhoods,
      specialties: gallerySpecialties,
    },
    meta: {
      sources: includeOSM ? ['manual', 'web', 'osm'] : ['manual', 'web'],
      totalGalleries: total,
      timestamp: new Date().toISOString(),
    },
  });
}


