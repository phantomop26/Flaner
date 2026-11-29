'use client';

import { useState } from 'react';
import Link from 'next/link';

const mockGalleries = [
  {
    id: '1',
    name: 'Gagosian Gallery',
    address: '555 W 24th St',
    city: 'New York',
    image: 'https://via.placeholder.com/300x200',
    tags: ['Contemporary', 'High-end'],
  },
  {
    id: '2',
    name: 'David Castillo Gallery',
    address: '54 Orchard St',
    city: 'New York',
    image: 'https://via.placeholder.com/300x200',
    tags: ['Emerging', 'Photography'],
  },
  {
    id: '3',
    name: 'Lehmann Maupin',
    address: '501 W 24th St',
    city: 'New York',
    image: 'https://via.placeholder.com/300x200',
    tags: ['Contemporary', 'International'],
  },
  {
    id: '4',
    name: 'Hauser & Wirth',
    address: '23rd Street',
    city: 'New York',
    image: 'https://via.placeholder.com/300x200',
    tags: ['Contemporary', 'High-end'],
  },
];

export default function GalleriesPage() {
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredGalleries = mockGalleries.filter((gallery) => {
    const matchesSearch = gallery.name.toLowerCase().includes(search.toLowerCase()) ||
      gallery.address.toLowerCase().includes(search.toLowerCase());
    const matchesTag = !selectedTag || gallery.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const allTags = Array.from(new Set(mockGalleries.flatMap((g) => g.tags)));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-indigo-600">
              Flaner
            </Link>
            <div className="flex gap-4">
              <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
              <Link href="/map" className="text-gray-600 hover:text-gray-900">Map</Link>
              <Link href="/auth/login" className="bg-indigo-600 text-white px-4 py-2 rounded">Sign In</Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">NYC Galleries</h1>

        {/* Search and Filter */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search galleries by name or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedTag(null)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedTag === null
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  selectedTag === tag
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGalleries.map((gallery) => (
            <Link key={gallery.id} href={`/galleries/${gallery.id}`}>
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition cursor-pointer">
                <img
                  src={gallery.image}
                  alt={gallery.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2">{gallery.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{gallery.address}</p>
                  <div className="flex flex-wrap gap-2">
                    {gallery.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredGalleries.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No galleries found matching your search.</p>
          </div>
        )}
      </main>
    </div>
  );
}
