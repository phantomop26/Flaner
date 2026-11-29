'use client';

import GalleryCard from './GalleryCard';

interface Gallery {
  id: string;
  name: string;
  description: string;
  location: string;
  neighborhood?: string;
  address?: string;
  tags?: string[];
  rating?: number;
  reviews?: number;
  featured?: boolean;
  established?: number;
  focus?: string;
}

interface GalleryGridProps {
  galleries: Gallery[];
  loading?: boolean;
}

export default function GalleryGrid({ galleries, loading = false }: GalleryGridProps) {
  if (loading) {
    return (
      <div className="space-y-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="border-b border-gray-200/50 pb-8 animate-pulse">
            <div className="h-5 bg-gray-200 rounded w-1/3 mb-3" />
            <div className="h-4 bg-gray-100 rounded w-full mb-2" />
            <div className="h-4 bg-gray-100 rounded w-5/6" />
          </div>
        ))}
      </div>
    );
  }

  if (galleries.length === 0) {
    return (
      <div className="text-center py-16 space-y-4">
        <svg className="w-12 h-12 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 21l-4.35-4.35m0 0A7.5 7.5 0 103 10.5a7.5 7.5 0 0113.65 6.15z" />
        </svg>
        <h3 className="text-lg font-medium text-gray-900">No galleries found</h3>
        <p className="text-sm text-gray-600">Try adjusting your filters or search terms</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {galleries.map((gallery) => (
        <GalleryCard key={gallery.id} {...gallery} />
      ))}
    </div>
  );
}
