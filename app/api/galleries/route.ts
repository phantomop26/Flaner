import { galleries, galleryNeighborhoods, gallerySpecialties } from './data';
import { fetchGalleriesFromOSM } from './osm';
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

  let results = [...galleries];

  // Add scraped galleries
  if (source === 'all' || source === 'web') {
    results = [...results, ...webScrapedGalleries];
  }

  // Note: OSM fetching is async and would need to be refactored for production
  // For now, we include web scraped galleries
  // In production, you'd want to cache OSM data or use a background job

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

  // Remove duplicates by name
  const seen = new Set();
  results = results.filter(g => {
    if (seen.has(g.name.toLowerCase())) return false;
    seen.add(g.name.toLowerCase());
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
      sources: ['manual', 'artnet', 'saatchi', 'web'],
      totalGalleries: total,
    },
  });
}

