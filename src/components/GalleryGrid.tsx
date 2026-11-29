'use client';

import GalleryCard from './GalleryCard';

interface Gallery {
  id: string;
  name: string;
  image?: string;
  description: string;
  location: string;
  tags?: string[];
  rating?: number;
  reviews?: number;
  featured?: boolean;
}

interface GalleryGridProps {
  galleries: Gallery[];
  loading?: boolean;
}

export default function GalleryGrid({ galleries, loading = false }: GalleryGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white border border-gray-200/50 rounded-2xl overflow-hidden animate-pulse">
            <div className="h-48 bg-gradient-to-r from-gray-200 to-gray-100" />
            <div className="p-5 space-y-3">
              <div className="h-5 bg-gray-200 rounded-lg w-3/4" />
              <div className="h-4 bg-gray-100 rounded-lg w-full" />
              <div className="h-4 bg-gray-100 rounded-lg w-2/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (galleries.length === 0) {
    return (
      <div className="text-center py-12 space-y-4">
        <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h3 className="text-lg font-semibold text-gray-900">No galleries found</h3>
        <p className="text-gray-600">Try adjusting your filters or search terms</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
      {galleries.map((gallery) => (
        <GalleryCard key={gallery.id} {...gallery} />
      ))}
    </div>
  );
}
