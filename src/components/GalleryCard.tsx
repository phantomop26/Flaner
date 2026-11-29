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
  website?: string;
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
  established,
  focus,
  website,
}: GalleryCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  const displayLocation = neighborhood || location;

  return (
    <Link href={`/gallery/${id}`}>
      <article className="group border-b border-neutral-200 py-6 hover:bg-neutral-50 px-4 -mx-4 transition-colors duration-200">
        
        {/* Header: Title + Save + Rating */}
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h3 className="text-20 font-medium text-neutral-900 flex-shrink-0">
            {name}
          </h3>
          
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Rating stars - simple, no color */}
            <div className="flex items-center gap-1 text-14 text-neutral-600">
              <span className="text-neutral-900 font-medium">{rating}</span>
              <span className="text-neutral-400">•</span>
              <span className="text-neutral-400">{reviews} reviews</span>
            </div>
            
            {/* Save button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsSaved(!isSaved);
              }}
              className="p-1 text-neutral-400 hover:text-neutral-900 transition-colors"
              aria-label="Save gallery"
            >
              <svg
                className={`w-5 h-5 ${isSaved ? 'fill-neutral-900' : ''}`}
                fill={isSaved ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 2.332a2.96 2.96 0 1 1 4.182 4.182L7.57 20.584M3 13.585V7a4 4 0 0 1 4-4h9.172a4 4 0 0 1 4 4v9.172" />
              </svg>
            </button>
          </div>
        </div>

        {/* Metadata row */}
        <div className="text-14 text-neutral-400 mb-3 flex gap-2">
          <span>{displayLocation}</span>
          {established && (
            <>
              <span>•</span>
              <span>Est. {established}</span>
            </>
          )}
        </div>

        {/* Description */}
        <p className="text-16 text-neutral-600 mb-3 leading-relaxed max-w-prose">
          {description}
        </p>

        {/* Focus area if available */}
        {focus && (
          <p className="text-14 text-neutral-400 mb-3 italic">
            {focus}
          </p>
        )}

        {/* Address */}
        {address && (
          <p className="text-14 text-neutral-400 mb-3 font-mono">
            {address}
          </p>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex gap-2 flex-wrap mb-3">
            {tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="text-14 text-neutral-600 border border-neutral-200 px-3 py-1"
              >
                {tag}
              </span>
            ))}
            {tags.length > 4 && (
              <span className="text-14 text-neutral-400">
                +{tags.length - 4} more
              </span>
            )}
          </div>
        )}

        {/* CTA - visible on hover */}
        <div className="text-14 font-medium text-neutral-900 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          Explore →
        </div>
      </article>
    </Link>
  );
}
