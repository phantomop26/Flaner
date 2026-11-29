// API service for galleries
interface GalleryFilter {
  neighborhood?: string;
  specialty?: string;
  search?: string;
  limit?: number;
  offset?: number;
  includeOSM?: boolean;
}

export async function fetchGalleries(filters: GalleryFilter = {}) {
  const params = new URLSearchParams();
  
  if (filters.neighborhood) params.append('neighborhood', filters.neighborhood);
  if (filters.specialty) params.append('specialty', filters.specialty);
  if (filters.search) params.append('search', filters.search);
  if (filters.limit) params.append('limit', filters.limit.toString());
  if (filters.offset) params.append('offset', filters.offset.toString());
  if (filters.includeOSM !== undefined) params.append('includeOSM', filters.includeOSM.toString());

  const response = await fetch(`/api/galleries?${params.toString()}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch galleries');
  }
  
  return response.json();
}

export async function fetchGalleryById(id: number) {
  const response = await fetch(`/api/galleries`);
  const data = await response.json();
  return data.data.find((g: any) => g.id === id);
}

