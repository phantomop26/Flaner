'use client';

import Navbar from '@/components/Navbar';
import SearchBar from '@/components/SearchBar';
import GalleryGrid from '@/components/GalleryGrid';
import FilterPanel from '@/components/FilterPanel';
import Footer from '@/components/Footer';
import { useState } from 'react';

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<Record<string, string[]>>({});

  const mockGalleries = [
    {
      id: '1',
      name: 'Artspace Gallery',
      description: 'Contemporary art featuring emerging artists.',
      location: 'Manhattan',
      tags: ['Contemporary', 'Digital'],
      rating: 4.8,
      reviews: 24,
      featured: true,
    },
    {
      id: '2',
      name: 'Modern Visions',
      description: 'Abstract and modern art installations.',
      location: 'Brooklyn',
      tags: ['Abstract', 'Mixed Media'],
      rating: 4.6,
      reviews: 18,
    },
    {
      id: '3',
      name: 'Photography Plus',
      description: 'Premium photography with international exhibitions.',
      location: 'Manhattan',
      tags: ['Photography', 'International'],
      rating: 4.9,
      reviews: 42,
      featured: true,
    },
  ];

  return (
    <>
      <Navbar />

      <main className="bg-white min-h-screen">
        <section className="border-b border-neutral-200 py-12 px-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <h1 className="text-32 font-medium text-neutral-900">Explore galleries</h1>
            <div className="max-w-2xl">
              <SearchBar onSearch={setSearchQuery} />
            </div>
          </div>
        </section>

        <section className="py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-1">
                <FilterPanel onFilterChange={setFilters} />
              </div>
              <div className="lg:col-span-3">
                <GalleryGrid galleries={mockGalleries} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
