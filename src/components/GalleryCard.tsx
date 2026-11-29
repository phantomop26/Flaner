'use client';

import Link from 'next/link';
import { useState } from 'react';

interface GalleryCardProps {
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

export default function GalleryCard({
  id,
  name,
  description,
  location,
  neighborhood,
  address,
  tags = [],
  rating = 4.8,
  reviews = 24,
  featured = false,
  established,
  focus,
}: GalleryCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  const displayLocation = neighborhood || location;

  return (
    <Link href={`/gallery/${id}`}>
      <article
        className="group h-full cursor-pointer border-b border-gray-200/50 pb-8 hover:pb-12 transition-all duration-300"
      >
        {/* Header with save button */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-medium text-gray-900 group-hover:text-gray-600 transition-colors">
              {name}
            </h3>
            <div className="flex items-center gap-3 mt-2 text-sm text-gray-600">
              <span>{displayLocation}</span>
              {established && <span className="text-gray-400">•</span>}
              {established && <span>Est. {established}</span>}
            </div>
          </div>
          
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsSaved(!isSaved);
            }}
            className="ml-4 p-2 text-gray-400 hover:text-gray-900 transition-colors"
            aria-label={isSaved ? 'Remove from saves' : 'Save gallery'}
          >
            <svg
              className={`w-5 h-5 transition-all ${isSaved ? 'fill-gray-900' : ''}`}
              fill={isSaved ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 2.332a2.96 2.96 0 1 1 4.182 4.182L7.57 20.584M3 13.585V7a4 4 0 0 1 4-4h9.172a4 4 0 0 1 4 4v9.172" />
            </svg>
          </button>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 leading-relaxed mb-4 group-hover:text-gray-700 transition-colors">
          {description}
        </p>

        {/* Focus area */}
        {focus && (
          <p className="text-xs text-gray-500 mb-4 italic">
            {focus}
          </p>
        )}

        {/* Address */}
        {address && (
          <p className="text-xs text-gray-500 mb-4 font-mono">
            {address}
          </p>
        )}

        {/* Rating and Reviews */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? 'fill-gray-900' : 'fill-gray-200'}`}
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-gray-600 font-medium">
              {rating}
            </span>
          </div>
          <span className="text-xs text-gray-500">
            {reviews} reviews
          </span>
        </div>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex gap-2 flex-wrap mb-4">
            {tags.slice(0, 3).map((tag, i) => (
              <span
                key={i}
                className="inline-block px-2 py-1 text-xs text-gray-700 border border-gray-300 rounded hover:border-gray-900 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA - visible on hover */}
        <div className="flex items-center gap-2 text-sm font-medium text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Explore
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </div>
      </article>
    </Link>
  );
}
