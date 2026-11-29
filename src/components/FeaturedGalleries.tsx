'use client';

import { useState } from 'react';
import Link from 'next/link';

const galleries = [
  {
    id: 1,
    name: 'Gagosian Gallery',
    location: 'Chelsea, Manhattan',
    style: 'Contemporary',
    featured: true,
  },
  {
    id: 2,
    name: 'Hauser & Wirth',
    location: 'Meatpacking District',
    style: 'Modern & Digital',
    featured: true,
  },
  {
    id: 3,
    name: 'Pace Gallery',
    location: 'Chelsea, Manhattan',
    style: 'Contemporary Art',
    featured: true,
  },
  {
    id: 4,
    name: 'David Castillo Gallery',
    location: 'Lower East Side',
    style: 'Photography',
    featured: true,
  },
  {
    id: 5,
    name: 'Lehmann Maupin',
    location: 'Chelsea, Manhattan',
    style: 'Contemporary',
    featured: true,
  },
  {
    id: 6,
    name: 'Sperone Westwater',
    location: 'Tribeca',
    style: 'Modern Art',
    featured: true,
  },
];

export default function FeaturedGalleries() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <div className="bg-white py-20 px-6 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-100 border border-neutral-200 rounded">
            <span className="w-2 h-2 bg-neutral-900 rounded-full"></span>
            <span className="text-12 font-medium text-neutral-600">Featured galleries</span>
          </div>
          <h2 className="text-28 font-medium text-neutral-900">
            Discover curated galleries
          </h2>
          <p className="text-16 text-neutral-600 max-w-2xl">
            Explore NYC's most prestigious galleries and contemporary art spaces.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {galleries.map((gallery) => (
            <Link key={gallery.id} href={`/gallery/${gallery.id}`}>
              <div
                onMouseEnter={() => setHoveredId(gallery.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group border border-neutral-200 hover:border-neutral-900 p-6 transition-all duration-300 cursor-pointer"
              >
                {/* Gallery Icon Area */}
                <div className="mb-6 h-32 bg-neutral-100 group-hover:bg-neutral-200 transition-colors duration-300 flex items-center justify-center">
                  <svg
                    className={`w-16 h-16 text-neutral-400 group-hover:text-neutral-600 transition-all duration-300 ${
                      hoveredId === gallery.id ? 'scale-110' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>

                {/* Gallery Info */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <h3 className="text-16 font-medium text-neutral-900 group-hover:text-neutral-900 transition-colors">
                      {gallery.name}
                    </h3>
                    <p className="text-14 text-neutral-500">{gallery.location}</p>
                  </div>

                  {/* Style Badge */}
                  <div className="inline-flex items-center gap-2">
                    <span className="text-12 px-2 py-1 bg-neutral-100 text-neutral-700 rounded">
                      {gallery.style}
                    </span>
                  </div>
                </div>

                {/* Arrow Indicator */}
                <div
                  className={`mt-4 flex items-center gap-2 text-neutral-600 group-hover:text-neutral-900 transition-all duration-300 ${
                    hoveredId === gallery.id ? 'translate-x-1' : ''
                  }`}
                >
                  <span className="text-14 font-medium">View gallery</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/galleries"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-neutral-900 text-neutral-900 font-medium text-16 hover:bg-neutral-900 hover:text-white transition-all duration-300"
          >
            Explore all galleries
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
