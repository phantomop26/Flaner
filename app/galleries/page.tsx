'use client';

import Navbar from '@/components/Navbar';
import SearchBar from '@/components/SearchBar';
import GalleryGrid from '@/components/GalleryGrid';
import FilterPanel from '@/components/FilterPanel';
import Footer from '@/components/Footer';
import { useState, useEffect } from 'react';
import { fetchGalleries } from '@/lib/galleryApi';

interface Gallery {
  id: number;
  name: string;
  neighborhood: string;
  location: string;
  description: string;
  rating: number;
  reviewCount: number;
  specialty: string[];
  address: string;
  website?: string;
  phone?: string;
}

interface ApiResponse {
  success: boolean;
  data: Gallery[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
  filters: {
    neighborhoods: string[];
    specialties: string[];
  };
}

export default function GalleriesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalGalleries, setTotalGalleries] = useState(0);
  const [filters, setFilters] = useState<any>({});
  const [includeOSM, setIncludeOSM] = useState(true);
  const [osmLoading, setOsmLoading] = useState(false);

  // Fetch galleries from API
  useEffect(() => {
    const loadGalleries = async () => {
      setLoading(true);
      try {
        const response = await fetchGalleries({
          neighborhood: selectedNeighborhood || undefined,
          specialty: selectedSpecialty || undefined,
          search: searchQuery || undefined,
          limit: 50,
          includeOSM,
        });
        
        setGalleries(response.data);
        setTotalGalleries(response.pagination.total);
      } catch (error) {
        console.error('Error loading galleries:', error);
      } finally {
        setLoading(false);
      }
    };

    loadGalleries();
  }, [searchQuery, selectedNeighborhood, selectedSpecialty, includeOSM]);

  // Filter locally for tag-based filters (if needed)
  const filteredGalleries = galleries.filter((gallery) => {
    if (filters.style?.length) {
      const hasTag = filters.style.some((tag: string) => gallery.specialty.includes(tag));
      if (!hasTag) return false;
    }
    return true;
  });

  return (
    <>
      <Navbar />

      <main className="bg-white min-h-screen">
        {/* Page Header */}
        <section className="border-b border-neutral-200 py-16 px-6">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="space-y-3">
              <h1 className="text-32 font-artsy text-neutral-900">
                Discover NYC Galleries
              </h1>
              <p className="text-16 text-neutral-600">
                Explore {totalGalleries} contemporary and established galleries across New York City.
              </p>
            </div>

            {/* Search */}
            <div className="max-w-2xl flex flex-col gap-4">
              <SearchBar 
                onSearch={setSearchQuery} 
                placeholder="Search galleries, artists, neighborhoods..." 
              />
              
              {/* OSM Toggle */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIncludeOSM(!includeOSM)}
                  className={`flex items-center gap-2 px-3 py-2 rounded border transition-all ${
                    includeOSM
                      ? 'border-neutral-900 bg-neutral-900 text-white'
                      : 'border-neutral-200 text-neutral-600 hover:border-neutral-900'
                  }`}
                >
                  <span className="text-14">📍</span>
                  <span className="text-12 font-medium">
                    {includeOSM ? 'OSM Galleries On' : 'OSM Galleries Off'}
                  </span>
                </button>
                <span className="text-12 text-neutral-500">
                  {osmLoading ? 'Loading OSM data...' : 'Real-time OpenStreetMap data'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              {/* Sidebar Filters */}
              <div className="lg:col-span-1">
                <div className="space-y-6 sticky top-20">
                  {/* Neighborhood Filter */}
                  <div>
                    <h3 className="text-16 font-medium text-neutral-900 mb-4">Neighborhood</h3>
                    <div className="space-y-2">
                      <button
                        onClick={() => setSelectedNeighborhood('')}
                        className={`block text-14 transition-colors ${
                          selectedNeighborhood === '' 
                            ? 'text-neutral-900 font-medium' 
                            : 'text-neutral-600 hover:text-neutral-900'
                        }`}
                      >
                        All Neighborhoods
                      </button>
                      {['Chelsea', 'Lower East Side', 'Tribeca', 'Williamsburg', 'Upper East Side', 'SoHo'].map((hood) => (
                        <button
                          key={hood}
                          onClick={() => setSelectedNeighborhood(hood)}
                          className={`block text-14 transition-colors ${
                            selectedNeighborhood === hood 
                              ? 'text-neutral-900 font-medium' 
                              : 'text-neutral-600 hover:text-neutral-900'
                          }`}
                        >
                          {hood}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Specialty Filter */}
                  <div>
                    <h3 className="text-16 font-medium text-neutral-900 mb-4">Specialty</h3>
                    <div className="space-y-2">
                      <button
                        onClick={() => setSelectedSpecialty('')}
                        className={`block text-14 transition-colors ${
                          selectedSpecialty === '' 
                            ? 'text-neutral-900 font-medium' 
                            : 'text-neutral-600 hover:text-neutral-900'
                        }`}
                      >
                        All Specialties
                      </button>
                      {['Contemporary', 'Modern', 'Photography', 'Sculpture', 'Digital Art'].map((spec) => (
                        <button
                          key={spec}
                          onClick={() => setSelectedSpecialty(spec)}
                          className={`block text-14 transition-colors ${
                            selectedSpecialty === spec 
                              ? 'text-neutral-900 font-medium' 
                              : 'text-neutral-600 hover:text-neutral-900'
                          }`}
                        >
                          {spec}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Gallery Grid */}
              <div className="lg:col-span-3">
                <div className="mb-8">
                  <p className="text-14 text-neutral-500">
                    {loading ? 'Loading...' : `${filteredGalleries.length} of ${totalGalleries} galleries`}
                  </p>
                </div>

                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="bg-neutral-100 h-48 rounded mb-4"></div>
                        <div className="bg-neutral-100 h-6 rounded mb-2"></div>
                        <div className="bg-neutral-100 h-4 rounded w-3/4"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredGalleries.map((gallery) => (
                      <a
                        key={gallery.id}
                        href={`/gallery/${gallery.id}`}
                        className="group border border-neutral-200 hover:border-neutral-900 transition-all duration-300"
                      >
                        {/* Gallery Image Placeholder */}
                        <div className="bg-neutral-50 h-48 flex items-center justify-center group-hover:bg-neutral-100 transition-colors">
                          <div className="text-center space-y-2">
                            <div className="text-3xl">🎨</div>
                            <p className="text-12 text-neutral-500">Gallery preview</p>
                          </div>
                        </div>

                        {/* Gallery Info */}
                        <div className="p-6 space-y-4">
                          <div>
                            <h3 className="text-16 font-medium text-neutral-900 group-hover:text-neutral-600 transition-colors">
                              {gallery.name}
                            </h3>
                            <p className="text-12 text-neutral-500 mt-1">{gallery.neighborhood}</p>
                          </div>

                          {/* Rating */}
                          <div className="flex items-center gap-2">
                            <div className="text-14 font-medium text-neutral-900">⭐ {gallery.rating}</div>
                            <div className="text-12 text-neutral-500">({gallery.reviewCount})</div>
                          </div>

                          {/* Specialties */}
                          <div className="flex flex-wrap gap-2">
                            {gallery.specialty.slice(0, 2).map((spec) => (
                              <span
                                key={spec}
                                className="text-11 px-2 py-1 bg-neutral-50 text-neutral-600 border border-neutral-200"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>

                          {/* Description */}
                          <p className="text-12 text-neutral-600 line-clamp-2">
                            {gallery.description}
                          </p>

                          {/* Learn More Link */}
                          <div className="text-12 font-medium text-neutral-900 group-hover:translate-x-1 transition-transform">
                            Learn more →
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                )}

                {!loading && filteredGalleries.length === 0 && (
                  <div className="text-center py-16 space-y-4">
                    <p className="text-16 text-neutral-600">No galleries found matching your search.</p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedNeighborhood('');
                        setSelectedSpecialty('');
                      }}
                      className="text-14 font-medium text-neutral-900 hover:text-neutral-600 transition-colors"
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
