'use client';

import Navbar from '@/components/Navbar';
import SearchBar from '@/components/SearchBar';
import GalleryGrid from '@/components/GalleryGrid';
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
  established?: number;
}

export default function GalleriesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBorough, setSelectedBorough] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalGalleries, setTotalGalleries] = useState(0);
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [includeOSM, setIncludeOSM] = useState(true);

  // Fetch galleries from API
  useEffect(() => {
    const loadGalleries = async () => {
      setLoading(true);
      try {
        const response = await fetchGalleries({
          neighborhood: selectedBorough || undefined,
          specialty: selectedSpecialty || undefined,
          search: searchQuery || undefined,
          limit: 100,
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
  }, [searchQuery, selectedBorough, selectedSpecialty, includeOSM]);

  // Filter locally for tag-based filters
  const filteredGalleries = galleries
    .filter((gallery) => {
      if (filters.style?.length) {
        const hasTag = filters.style.some((tag: string) => gallery.specialty.includes(tag));
        if (!hasTag) return false;
      }
      if (filters.location?.length) {
        const hasLocation = filters.location.some(loc => 
          gallery.location.includes(loc) || gallery.neighborhood.includes(loc)
        );
        if (!hasLocation) return false;
      }
      return true;
    })
    .map(g => ({
      id: g.id.toString(),
      name: g.name,
      description: g.description,
      location: g.location,
      neighborhood: g.neighborhood,
      address: g.address,
      tags: g.specialty,
      rating: g.rating,
      reviews: g.reviewCount,
      established: g.established,
      focus: g.specialty[0],
      website: g.website,
    }));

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

            {/* Search + OSM Toggle */}
            <div className="max-w-2xl space-y-4">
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
                  Real-time OpenStreetMap data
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
                  {/* Borough Filter */}
                  <div>
                    <h3 className="text-16 font-medium text-neutral-900 mb-4">Borough</h3>
                    <div className="space-y-2">
                      <button
                        onClick={() => setSelectedBorough('')}
                        className={`block text-14 transition-colors ${
                          selectedBorough === '' 
                            ? 'text-neutral-900 font-medium' 
                            : 'text-neutral-600 hover:text-neutral-900'
                        }`}
                      >
                        All Boroughs
                      </button>
                      {['Manhattan', 'Brooklyn', 'Queens', 'Bronx', 'Staten Island'].map((borough) => (
                        <button
                          key={borough}
                          onClick={() => setSelectedBorough(borough)}
                          className={`block text-14 transition-colors ${
                            selectedBorough === borough 
                              ? 'text-neutral-900 font-medium' 
                              : 'text-neutral-600 hover:text-neutral-900'
                          }`}
                        >
                          {borough}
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
                <div className="mb-6">
                  <p className="text-14 text-neutral-500">
                    {loading ? 'Loading...' : `${filteredGalleries.length} of ${totalGalleries} galleries`}
                  </p>
                </div>
                <GalleryGrid galleries={filteredGalleries} loading={loading} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

