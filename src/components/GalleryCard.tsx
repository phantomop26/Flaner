'use client';

import Link from 'next/link';
import { useState } from 'react';
import Image from 'next/image';

interface GalleryCardProps {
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

export default function GalleryCard({
  id,
  name,
  image = '/gallery-placeholder.jpg',
  description,
  location,
  tags = [],
  rating = 4.8,
  reviews = 24,
  featured = false,
}: GalleryCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <Link href={`/gallery/${id}`}>
      <div
        className="group h-full cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Card Container */}
        <div className="h-full bg-white border border-gray-200/50 rounded-2xl overflow-hidden hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
          {/* Image Container */}
          <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
            {/* Featured Badge */}
            {featured && (
              <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-semibold rounded-full">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Featured
              </div>
            )}

            {/* Save Button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsSaved(!isSaved);
              }}
              className="absolute top-3 right-3 z-10 p-2 bg-white/80 hover:bg-white rounded-lg backdrop-blur-sm transition-all shadow-sm hover:shadow-md"
            >
              <svg
                className={`w-5 h-5 transition-all ${isSaved ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
                fill={isSaved ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            {/* Image */}
            <div className={`w-full h-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 ${isHovered ? 'scale-110' : 'scale-100'} transition-transform duration-300`} />
          </div>

          {/* Content */}
          <div className="p-5 space-y-3">
            {/* Title & Location */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                {name}
              </h3>
              <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {location}
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 line-clamp-2">{description}</p>

            {/* Rating */}
            <div className="flex items-center gap-2 pt-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'}`}
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs font-medium text-gray-600">
                {rating} • {reviews} reviews
              </span>
            </div>

            {/* Tags */}
            {tags.length > 0 && (
              <div className="flex gap-2 flex-wrap pt-2">
                {tags.slice(0, 2).map((tag, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100/50 text-indigo-700 border border-indigo-200/50"
                  >
                    {tag}
                  </span>
                ))}
                {tags.length > 2 && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-gray-600">
                    +{tags.length - 2} more
                  </span>
                )}
              </div>
            )}

            {/* Footer CTA */}
            <div className="pt-3 border-t border-gray-100 text-indigo-600 font-medium text-sm group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
              View Gallery
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
