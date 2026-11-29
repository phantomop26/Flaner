'use client';

import Navbar from '@/components/Navbar';
import SearchBar from '@/components/SearchBar';
import GalleryGrid from '@/components/GalleryGrid';
import FilterPanel from '@/components/FilterPanel';
import Footer from '@/components/Footer';
import { useState } from 'react';

export default function GalleriesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<Record<string, string[]>>({});

  const mockGalleries = [
    {
      id: '1',
      name: 'Gagosian Gallery',
      description: 'Premier contemporary art gallery featuring world-class artists.',
      location: 'Manhattan',
      tags: ['Contemporary', 'High-end'],
      rating: 4.9,
      reviews: 156,
      featured: true,
    },
    {
      id: '2',
      name: 'David Castillo Gallery',
      description: 'Emerging and established artists in photography and mixed media.',
      location: 'Lower East Side',
      tags: ['Emerging', 'Photography'],
      rating: 4.7,
      reviews: 89,
    },
    {
      id: '3',
      name: 'Lehmann Maupin',
      description: 'International contemporary art with focus on Asian artists.',
      location: 'Chelsea',
      tags: ['Contemporary', 'International'],
      rating: 4.8,
      reviews: 102,
      featured: true,
    },
    {
      id: '4',
      name: 'Hauser & Wirth',
      description: 'Leading gallery for contemporary and modern art.',
      location: 'West Chelsea',
      tags: ['Contemporary', 'High-end'],
      rating: 4.9,
      reviews: 198,
      featured: true,
    },
    {
      id: '5',
      name: 'Pace Gallery',
      description: 'Cutting-edge contemporary art and digital media.',
      location: 'Chelsea',
      tags: ['Contemporary', 'Digital'],
      rating: 4.6,
      reviews: 76,
    },
    {
      id: '6',
      name: 'Marlborough Gallery',
      description: 'Established modern and contemporary art dealer.',
      location: 'Midtown',
      tags: ['Modern', 'Contemporary'],
      rating: 4.5,
      reviews: 64,
    },
    {
      id: '7',
      name: 'Thaddaeus Ropac',
      description: 'Luxury contemporary art with focus on established and emerging artists.',
      location: 'Chelsea',
      tags: ['Contemporary', 'Luxury'],
      rating: 4.8,
      reviews: 134,
      featured: true,
    },
    {
      id: '8',
      name: 'Sprüth Magers',
      description: 'International gallery representing mid-career and established artists.',
      location: 'West Chelsea',
      tags: ['Contemporary', 'International'],
      rating: 4.7,
      reviews: 98,
    },
    {
      id: '9',
      name: 'Kasmin Gallery',
      description: 'Contemporary art featuring photography, sculpture and mixed media.',
      location: 'Chelsea',
      tags: ['Contemporary', 'Photography', 'Sculpture'],
      rating: 4.6,
      reviews: 72,
    },
    {
      id: '10',
      name: 'Yossi Milo Gallery',
      description: 'Photography gallery showcasing international and emerging photographers.',
      location: 'Chelsea',
      tags: ['Photography', 'Emerging'],
      rating: 4.7,
      reviews: 85,
    },
    {
      id: '11',
      name: 'Lisson Gallery',
      description: 'Contemporary art with strong emphasis on sculpture and installations.',
      location: 'West Chelsea',
      tags: ['Contemporary', 'Sculpture', 'Installation'],
      rating: 4.8,
      reviews: 112,
    },
    {
      id: '12',
      name: 'Marian Goodman Gallery',
      description: 'Established gallery representing conceptual and contemporary artists.',
      location: 'Midtown',
      tags: ['Contemporary', 'Conceptual'],
      rating: 4.9,
      reviews: 141,
      featured: true,
    },
    {
      id: '13',
      name: 'Galerie Perrotin',
      description: 'International contemporary gallery with digital art focus.',
      location: 'Chelsea',
      tags: ['Contemporary', 'Digital', 'International'],
      rating: 4.6,
      reviews: 68,
    },
    {
      id: '14',
      name: 'Acquavella Galleries',
      description: 'Modern and contemporary art specializing in blue-chip artists.',
      location: 'Midtown',
      tags: ['Modern', 'Contemporary', 'Blue-chip'],
      rating: 4.9,
      reviews: 178,
      featured: true,
    },
    {
      id: '15',
      name: 'Paule Anglim Gallery',
      description: 'Emerging and mid-career artists in contemporary art.',
      location: 'Brooklyn',
      tags: ['Contemporary', 'Emerging'],
      rating: 4.5,
      reviews: 54,
    },
  ];

  return (
    <>
      <Navbar />

      <main className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        {/* Page Header */}
        <section className="bg-white border-b border-gray-200/50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
                Discover <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Galleries</span>
              </h1>
              <p className="text-lg text-gray-600">Explore hundreds of galleries across NYC</p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl">
              <SearchBar onSearch={setSearchQuery} />
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar Filters */}
              <div className="lg:col-span-1">
                <FilterPanel onFilterChange={setFilters} />
              </div>

              {/* Gallery Grid */}
              <div className="lg:col-span-3">
                <div className="mb-6">
                  <p className="text-gray-600 font-medium">
                    Showing {mockGalleries.length} galleries
                  </p>
                </div>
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
