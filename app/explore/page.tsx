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

      <main className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        <section className="bg-white border-b border-gray-200/50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
              Advanced <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Explorer</span>
            </h1>
            <div className="max-w-2xl">
              <SearchBar onSearch={setSearchQuery} />
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
