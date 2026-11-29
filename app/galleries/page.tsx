'use client';

import Navbar from '@/components/Navbar';
import SearchBar from '@/components/SearchBar';
import GalleryGrid from '@/components/GalleryGrid';
import FilterPanel from '@/components/FilterPanel';
import Footer from '@/components/Footer';
import { useState } from 'react';
import { galleries } from '@/data/galleries';

export default function GalleriesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<Record<string, string[]>>({});

  // Filter galleries based on search and filters
  const filteredGalleries = galleries.filter((gallery) => {
    const matchesSearch = gallery.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gallery.neighborhood.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gallery.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // Apply tag filters
    if (filters.style?.length) {
      const hasTag = filters.style.some(tag => gallery.tags.includes(tag));
      if (!hasTag) return false;
    }

    if (filters.location?.length) {
      const hasLocation = filters.location.some(loc => 
        gallery.neighborhood.includes(loc) || gallery.location.includes(loc)
      );
      if (!hasLocation) return false;
    }

    return true;
  });

  return (
    <>
      <Navbar />

      <main className="bg-white min-h-screen">
        {/* Page Header - Minimal, Clean */}
        <section className="border-b border-gray-200/50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="space-y-3">
              <div className="text-sm font-medium text-gray-500 tracking-wide uppercase">Discover</div>
              <h1 className="text-5xl sm:text-6xl font-light text-gray-900 tracking-tight">
                NYC Galleries
              </h1>
              <p className="text-lg text-gray-600 font-light max-w-2xl">
                Explore {galleries.length} contemporary and established galleries across New York City
              </p>
            </div>

            {/* Search */}
            <div className="max-w-2xl">
              <SearchBar onSearch={setSearchQuery} placeholder="Search galleries, neighborhoods..." />
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              {/* Sidebar Filters */}
              <div className="lg:col-span-1">
                <FilterPanel onFilterChange={setFilters} />
              </div>

              {/* Gallery Grid */}
              <div className="lg:col-span-3">
                <div className="mb-6">
                  <p className="text-sm text-gray-600">
                    Showing {filteredGalleries.length} of {galleries.length} galleries
                  </p>
                </div>
                <GalleryGrid galleries={filteredGalleries} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
